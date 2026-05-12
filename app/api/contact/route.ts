import { SITE } from "@/lib/seo";
import { emailShell, escapeHtml, reviewCta, row } from "@/lib/email-templates";

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const SUBJECT_ROUTES = {
  "Allgemeine Anfrage": {
    env: "CONTACT_INFO_EMAIL",
    email: "info@stampedapp.de",
    label: "Allgemeine Anfrage",
  },
  "Technischer Support": {
    env: "CONTACT_SUPPORT_EMAIL",
    email: "support@stampedapp.de",
    label: "Technischer Support",
  },
  Partnerschaft: {
    env: "CONTACT_PARTNER_EMAIL",
    email: "partner@stampedapp.de",
    label: "Partnerschaft",
  },
} as const;

type ContactPayload = {
  firstName?: string;
  lastName?: string;
  email?: string;
  subject?: string;
  message?: string;
  privacyAccepted?: boolean;
  website?: string;
};

type MailPayload = {
  from: string;
  to: string | string[];
  subject: string;
  html: string;
  reply_to?: string;
};

export async function POST(request: Request) {
  try {
    const data = (await request.json()) as ContactPayload;
    const firstName = clean(data.firstName);
    const lastName = clean(data.lastName);
    const email = clean(data.email).toLowerCase();
    const subject = clean(data.subject || "Allgemeine Anfrage");
    const message = clean(data.message);
    const privacyAccepted = data.privacyAccepted === true;
    const honeypot = clean(data.website);
    const route = getSubjectRoute(subject);

    if (honeypot) {
      return Response.json({ ok: true });
    }

    if (!firstName || !lastName || !email || !message) {
      return Response.json(
        { ok: false, error: "Bitte fülle alle Pflichtfelder aus." },
        { status: 400 },
      );
    }

    if (!isValidEmail(email)) {
      return Response.json(
        { ok: false, error: "Bitte gib eine gültige E-Mail-Adresse ein." },
        { status: 400 },
      );
    }

    if (!privacyAccepted) {
      return Response.json(
        {
          ok: false,
          error:
            "Bitte bestätige, dass du die Datenschutzhinweise gelesen hast.",
        },
        { status: 400 },
      );
    }

    if (!route) {
      return Response.json(
        { ok: false, error: "Bitte wähle einen gültigen Betreff aus." },
        { status: 400 },
      );
    }

    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
      return Response.json(
        {
          ok: false,
          error:
            "Der Mailversand ist noch nicht konfiguriert. Bitte RESEND_API_KEY setzen.",
        },
        { status: 500 },
      );
    }

    const to = process.env[route.env] || route.email;
    const from = `Stamped App <${to}>`;
    const fullName = `${firstName} ${lastName}`.trim();

    await Promise.all([
      sendMail(apiKey, {
        from,
        to,
        reply_to: email,
        subject: `Neue Kontaktanfrage: ${route.label}`,
        html: buildInternalEmail({ fullName, email, subject: route.label, message, to }),
      }),
      sendMail(apiKey, {
        from,
        to: email,
        subject: "Danke für deine Anfrage bei Stamped",
        html: buildAutoReplyEmail({
          firstName,
          subject: route.label,
          fromEmail: to,
          googleReviewUrl: process.env.GOOGLE_REVIEW_URL,
        }),
      }),
    ]);

    return Response.json({ ok: true });
  } catch (error) {
    console.error("Contact form error", error);
    return Response.json(
      { ok: false, error: "Die Nachricht konnte nicht gesendet werden." },
      { status: 500 },
    );
  }
}

async function sendMail(apiKey: string, payload: MailPayload) {
  const response = await fetch(RESEND_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Resend failed: ${response.status} ${errorText}`);
  }
}

function buildInternalEmail({
  fullName,
  email,
  subject,
  message,
  to,
}: {
  fullName: string;
  email: string;
  subject: string;
  message: string;
  to: string;
}) {
  return emailShell(`
    <div style="display:inline-block;margin:0 0 14px;padding:7px 11px;border-radius:999px;background:#F2E4D2;color:#5B3A29;font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;">${escapeHtml(subject)}</div>
    <h1 style="margin:0 0 14px;font-size:28px;line-height:1.15;color:#1A0F08;">Neue Kontaktanfrage</h1>
    <p style="margin:0 0 24px;color:#5B3A29;line-height:1.65;">Über die Kontaktseite von Stamped wurde eine neue Nachricht gesendet. Diese Anfrage wurde automatisch an <strong>${escapeHtml(to)}</strong> geroutet.</p>
    <table role="presentation" style="width:100%;border-collapse:collapse;margin:0 0 24px;background:#FFFBF5;border:1px solid #E8D2B8;border-radius:18px;overflow:hidden;">
      ${row("Name", escapeHtml(fullName))}
      ${row("E-Mail", `<a href="mailto:${escapeHtml(email)}" style="color:#5B3A29;">${escapeHtml(email)}</a>`)}
      ${row("Betreff", escapeHtml(subject))}
    </table>
    <div style="border:1px solid #E8D2B8;border-radius:18px;padding:20px;background:#FFFBF5;">
      <div style="margin:0 0 8px;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#9C6B45;font-weight:700;">Nachricht</div>
      <p style="margin:0;color:#2C1A11;line-height:1.7;white-space:pre-wrap;">${escapeHtml(message)}</p>
    </div>
  `);
}

function buildAutoReplyEmail({
  firstName,
  subject,
  fromEmail,
  googleReviewUrl,
}: {
  firstName: string;
  subject: string;
  fromEmail: string;
  googleReviewUrl?: string;
}) {
  return emailShell(`
    <div style="display:inline-block;margin:0 0 14px;padding:7px 11px;border-radius:999px;background:#F2E4D2;color:#5B3A29;font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;">Nachricht erhalten</div>
    <h1 style="margin:0 0 16px;font-size:30px;line-height:1.15;color:#1A0F08;">Danke für deine Anfrage, ${escapeHtml(firstName)}.</h1>
    <p style="margin:0 0 16px;color:#5B3A29;line-height:1.7;">Wir haben deine Nachricht zum Thema <strong>${escapeHtml(subject)}</strong> erhalten.</p>
    <p style="margin:0 0 18px;color:#5B3A29;line-height:1.7;">Diese automatische Bestätigung wurde von <strong>${escapeHtml(fromEmail)}</strong> gesendet. Das passende Stamped Team meldet sich in der Regel innerhalb von 24 Stunden persönlich bei dir.</p>
    <p style="margin:0 0 24px;color:#5B3A29;line-height:1.7;">Bis dahin kannst du dir unsere digitale Stempelkarte und die Möglichkeiten für Online-Stempelkarten in Ruhe ansehen.</p>
    <a href="${SITE.url}" style="display:inline-block;background:#5B3A29;color:#FFFBF5;text-decoration:none;border-radius:14px;padding:14px 20px;font-weight:700;">Stamped App ansehen</a>
    ${reviewCta({ googleReviewUrl })}
  `);
}

function clean(value: unknown) {
  return typeof value === "string" ? value.trim().slice(0, 5000) : "";
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function getSubjectRoute(subject: string) {
  return SUBJECT_ROUTES[subject as keyof typeof SUBJECT_ROUTES];
}
