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
      <div style="margin:28px 0 0;padding:22px;border-radius:20px;background:linear-gradient(135deg,#2C1A11 0%,#7A5238 100%);color:#FFFBF5;">
        <div style="font-size:12px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#E8D2B8;margin:0 0 8px;">Google Rezension</div>
        <h2 style="margin:0 0 10px;font-size:22px;line-height:1.2;color:#FFFBF5;">Ihre Erfahrung hilft anderen Betrieben.</h2>
        <p style="margin:0 0 18px;color:#F2E4D2;line-height:1.6;">Wenn Sie mit Stamped zufrieden sind, freuen wir uns sehr über eine kurze Bewertung auf Google.</p>
        <a href="${googleReviewUrl}" style="display:inline-block;background:#FFFBF5;color:#2C1A11;text-decoration:none;border-radius:14px;padding:13px 18px;font-weight:800;">Stamped auf Google bewerten</a>
      </div>
    `;
  }

  return `
    <div style="margin:28px 0 0;padding:22px;border-radius:20px;background:#F2E4D2;border:1px solid #E8D2B8;">
      <div style="font-size:12px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#7A5238;margin:0 0 8px;">Google Rezension</div>
      <h2 style="margin:0 0 10px;font-size:22px;line-height:1.2;color:#1A0F08;">Bewertungslink wird vorbereitet.</h2>
      <p style="margin:0;color:#5B3A29;line-height:1.6;">Sobald das Google Unternehmensprofil bestätigt ist, wird dieser Bereich direkt zur Stamped Google Rezension führen.</p>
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
