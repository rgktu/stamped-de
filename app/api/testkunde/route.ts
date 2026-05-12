import { emailShell, escapeHtml, reviewCta, row } from "@/lib/email-templates";
import { SITE } from "@/lib/seo";

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const TESTKUNDE_EMAIL = process.env.TESTKUNDE_EMAIL || "testkunde@stampedapp.de";

type TestkundePayload = {
  name?: string;
  restaurant?: string;
  email?: string;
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
    const data = (await request.json()) as TestkundePayload;
    const name = clean(data.name);
    const restaurant = clean(data.restaurant);
    const email = clean(data.email).toLowerCase();
    const honeypot = clean(data.website);

    if (honeypot) {
      return Response.json({ ok: true });
    }

    if (!name || !restaurant || !email) {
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

    const from = `Stamped App <${TESTKUNDE_EMAIL}>`;

    await Promise.all([
      sendMail(apiKey, {
        from,
        to: TESTKUNDE_EMAIL,
        reply_to: email,
        subject: "Neue Testkunden-Anfrage",
        html: buildInternalTestkundeEmail({ name, restaurant, email }),
      }),
      sendMail(apiKey, {
        from,
        to: email,
        subject: "Danke für deine Testkunden-Anfrage bei Stamped",
        html: buildTestkundeAutoReplyEmail({
          name,
          restaurant,
          fromEmail: TESTKUNDE_EMAIL,
          googleReviewUrl: process.env.GOOGLE_REVIEW_URL,
        }),
      }),
    ]);

    return Response.json({ ok: true });
  } catch (error) {
    console.error("Testkunde form error", error);
    return Response.json(
      { ok: false, error: "Die Anfrage konnte nicht gesendet werden." },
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

function buildInternalTestkundeEmail({
  name,
  restaurant,
  email,
}: {
  name: string;
  restaurant: string;
  email: string;
}) {
  return emailShell(`
    <div style="display:inline-block;margin:0 0 14px;padding:7px 11px;border-radius:999px;background:#F2E4D2;color:#5B3A29;font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;">Testkunde</div>
    <h1 style="margin:0 0 14px;font-size:28px;line-height:1.15;color:#1A0F08;">Neue Testkunden-Anfrage</h1>
    <p style="margin:0 0 24px;color:#5B3A29;line-height:1.65;">Ein Betrieb möchte Stamped als Testkunde kennenlernen. Antworte am besten direkt über die E-Mail-Adresse des Interessenten.</p>
    <table role="presentation" style="width:100%;border-collapse:collapse;margin:0 0 24px;background:#FFFBF5;border:1px solid #E8D2B8;border-radius:18px;overflow:hidden;">
      ${row("Name", escapeHtml(name))}
      ${row("Betrieb", escapeHtml(restaurant))}
      ${row("E-Mail", `<a href="mailto:${escapeHtml(email)}" style="color:#5B3A29;">${escapeHtml(email)}</a>`)}
      ${row("Quelle", "Startseite · Testkunde Section")}
    </table>
  `);
}

function buildTestkundeAutoReplyEmail({
  name,
  restaurant,
  fromEmail,
  googleReviewUrl,
}: {
  name: string;
  restaurant: string;
  fromEmail: string;
  googleReviewUrl?: string;
}) {
  return emailShell(`
    <div style="display:inline-block;margin:0 0 14px;padding:7px 11px;border-radius:999px;background:#F2E4D2;color:#5B3A29;font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;">Anfrage erhalten</div>
    <h1 style="margin:0 0 16px;font-size:30px;line-height:1.15;color:#1A0F08;">Danke, ${escapeHtml(name)}.</h1>
    <p style="margin:0 0 16px;color:#5B3A29;line-height:1.7;">Wir haben deine Testkunden-Anfrage für <strong>${escapeHtml(restaurant)}</strong> erhalten.</p>
    <p style="margin:0 0 18px;color:#5B3A29;line-height:1.7;">Diese automatische Bestätigung wurde von <strong>${escapeHtml(fromEmail)}</strong> gesendet. Das Stamped Team meldet sich persönlich bei dir, um die nächsten Schritte für digitale Stempelkarten, QR-Code-Stempel und Kundenbindung zu besprechen.</p>
    <p style="margin:0 0 24px;color:#5B3A29;line-height:1.7;">Bis dahin kannst du dir Stamped ansehen und überlegen, welche Belohnungen für deine Stammkunden am besten passen.</p>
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
