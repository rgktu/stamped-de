import { SITE } from "@/lib/seo";

type ReviewCtaOptions = {
  googleReviewUrl?: string;
};

export function emailShell(content: string) {
  const bannerUrl = `${SITE.url}/email-banner-stamped.png`;
  const logoUrl = `${SITE.url}/icon-192.png`;

  return `
    <!doctype html>
    <html lang="de">
      <body style="margin:0;background:#FBF4E8;font-family:Arial,Helvetica,sans-serif;color:#2C1A11;">
        <div style="max-width:720px;margin:0 auto;padding:28px 16px;">
          <div style="overflow:hidden;border-radius:24px;background:#FFFBF5;border:1px solid #E8D2B8;box-shadow:0 18px 50px rgba(91,58,41,.12);">
            <div style="padding:18px 22px;background:#1A0F08;color:#FFFBF5;">
              <table role="presentation" style="width:100%;border-collapse:collapse;">
                <tr>
                  <td style="vertical-align:middle;">
                    <img src="${logoUrl}" alt="Stamped App Logo" width="42" height="42" style="display:inline-block;vertical-align:middle;border-radius:12px;margin-right:12px;" />
                    <span style="display:inline-block;vertical-align:middle;font-size:20px;font-weight:900;letter-spacing:.04em;color:#FFFBF5;">STAMPED</span>
                  </td>
                  <td align="right" style="vertical-align:middle;color:#E8D2B8;font-size:12px;font-weight:700;">Digitale Stempelkarten</td>
                </tr>
              </table>
            </div>
            <div>
              <img src="${bannerUrl}" alt="Stamped, digitale Stempelkarten für Gastronomie" width="720" style="display:block;width:100%;height:auto;border:0;" />
            </div>
            <div style="padding:28px;">
              ${content}
            </div>
          </div>
          <p style="margin:18px 8px 0;color:#7A5238;font-size:12px;line-height:1.6;text-align:center;">
            Stamped App · Digitale Stempelkarten und Online-Stempelkarten für lokale Betriebe<br />
            <a href="${SITE.url}" style="color:#5B3A29;text-decoration:none;">stampedapp.de</a>
          </p>
        </div>
      </body>
    </html>
  `;
}

export function reviewCta({ googleReviewUrl }: ReviewCtaOptions) {
  if (googleReviewUrl) {
    return `
      <div style="margin:30px 0 0;padding:0;border-radius:24px;background:linear-gradient(135deg,#1A0F08 0%,#5B3A29 46%,#B68A66 100%);color:#FFFBF5;overflow:hidden;box-shadow:0 16px 36px rgba(91,58,41,.24);">
        <div style="padding:24px 24px 22px;background:radial-gradient(circle at top right,rgba(255,251,245,.22),transparent 36%),linear-gradient(135deg,rgba(255,255,255,.06),rgba(255,255,255,0));">
          <div style="display:inline-block;margin:0 0 12px;padding:7px 11px;border-radius:999px;background:rgba(255,251,245,.16);color:#FFFBF5;font-size:12px;font-weight:900;letter-spacing:.14em;text-transform:uppercase;">⭐ Google Rezension</div>
          <h2 style="margin:0 0 10px;font-size:24px;line-height:1.18;color:#FFFBF5;">Deine Bewertung macht Stamped sichtbarer.</h2>
          <p style="margin:0 0 20px;color:#F2E4D2;line-height:1.65;">Wenn dir Stamped gefällt, freuen wir uns riesig über eine kurze Google-Bewertung. Das hilft anderen Geschäften, digitale Stempelkarten schneller zu entdecken. 🙌</p>
          <a href="${googleReviewUrl}" style="display:inline-block;background:#FFFBF5;color:#1A0F08;text-decoration:none;border-radius:16px;padding:15px 22px;font-weight:900;box-shadow:0 10px 24px rgba(26,15,8,.28);">⭐ Jetzt auf Google bewerten →</a>
        </div>
      </div>
    `;
  }

  return `
    <div style="margin:30px 0 0;padding:0;border-radius:24px;background:linear-gradient(135deg,#2C1A11 0%,#7A5238 100%);color:#FFFBF5;overflow:hidden;box-shadow:0 16px 36px rgba(91,58,41,.2);">
      <div style="padding:24px;background:radial-gradient(circle at top right,rgba(255,251,245,.18),transparent 38%);">
        <div style="display:inline-block;margin:0 0 12px;padding:7px 11px;border-radius:999px;background:rgba(255,251,245,.16);color:#FFFBF5;font-size:12px;font-weight:900;letter-spacing:.14em;text-transform:uppercase;">⭐ Google Rezension</div>
        <h2 style="margin:0 0 10px;font-size:24px;line-height:1.18;color:#FFFBF5;">Bewertungslink wird vorbereitet.</h2>
        <p style="margin:0;color:#F2E4D2;line-height:1.65;">Sobald unser Google Unternehmensprofil bestätigt ist, erscheint hier automatisch der direkte Button zur Stamped Google Rezension. ✨</p>
      </div>
    </div>
  `;
}

export function row(label: string, value: string) {
  return `
    <tr>
      <td style="padding:10px 12px;border-bottom:1px solid #F2E4D2;color:#9C6B45;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;width:140px;">${label}</td>
      <td style="padding:10px 12px;border-bottom:1px solid #F2E4D2;color:#2C1A11;font-size:15px;">${value}</td>
    </tr>
  `;
}

export function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
