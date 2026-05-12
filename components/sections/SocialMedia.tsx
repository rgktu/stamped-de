import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/seo";

const socials = [
  {
    name: "TikTok",
    handle: "@stampedapp_official",
    href: SITE.socials.tiktok,
    image: "/tiktok.jpeg",
    tilt: "lg:-rotate-[4deg]",
    delay: "0s",
    color: "from-[#FE2C55]/25 via-[#25F4EE]/15 to-coffee-400/10",
  },
  {
    name: "YouTube",
    handle: "@Stamped-app",
    href: SITE.socials.youtube,
    image: "/youtube.jpeg",
    tilt: "lg:-translate-y-4",
    delay: "-1.4s",
    color: "from-[#FF0033]/20 via-coffee-300/20 to-cream-50/10",
  },
  {
    name: "Instagram",
    handle: "@stampedapp_official",
    href: SITE.socials.instagram,
    image: "/insta.jpeg",
    tilt: "lg:rotate-[4deg]",
    delay: "-2.7s",
    color: "from-[#7C91FF]/20 via-coffee-300/20 to-[#F58529]/10",
  },
];

function PhoneScreenshot({
  social,
  index,
}: {
  social: (typeof socials)[number];
  index: number;
}) {
  const isFeatured = social.name === "YouTube";

  return (
    <Link
      href={social.href}
      target="_blank"
      rel="me noopener noreferrer"
      aria-label={`${social.name} Profil von Stamped App öffnen`}
      className={`group block rounded-[46px] focus:outline-none focus:ring-4 focus:ring-coffee-400/40 ${social.tilt}`}
    >
      <div
        className={`social-phone-float relative mx-auto ${isFeatured ? "w-[238px] sm:w-[300px] lg:w-[324px]" : "w-[222px] sm:w-[272px] lg:w-[292px]"}`}
        style={{ animationDelay: social.delay }}
      >
        <div className={`absolute -inset-6 rounded-[58px] bg-gradient-to-br ${social.color} blur-2xl opacity-80 group-hover:opacity-100 transition-opacity`} />
        <div className="absolute -inset-[1px] rounded-[48px] bg-gradient-to-br from-cream-50/70 via-coffee-200/30 to-coffee-700/25 opacity-80" />
        <div className="relative rounded-[46px] bg-coffee-950 p-[5px] shadow-[0_36px_90px_-32px_rgba(91,58,41,0.65)] transition-transform duration-500 group-hover:-translate-y-2 group-hover:scale-[1.015]">
          <div className="relative aspect-[9/16] overflow-hidden rounded-[40px] bg-[#101010]">
            <Image
              src={social.image}
              alt={`${social.name} Profil von Stamped App als Handy-Ansicht`}
              fill
              sizes={isFeatured ? "(max-width: 640px) 270px, (max-width: 1024px) 300px, 324px" : "(max-width: 640px) 250px, (max-width: 1024px) 272px, 292px"}
              className="object-contain"
              priority={index === 1}
            />
            <div className="pointer-events-none absolute inset-0 rounded-[40px] ring-1 ring-white/10" />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/10 to-transparent opacity-40" />
          </div>
        </div>

        <div className="absolute -bottom-3 left-1/2 z-10 w-[92%] -translate-x-1/2 rounded-2xl border border-coffee-200/70 bg-cream-50/95 px-3 py-2.5 shadow-warm backdrop-blur-md transition-transform duration-500 group-hover:-translate-y-1 sm:-bottom-5 sm:w-[86%] sm:px-4 sm:py-3">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="text-coffee-950 text-sm font-black leading-tight">{social.name}</div>
              <div className="truncate text-coffee-700/80 text-[11px] font-semibold sm:text-xs">{social.handle}</div>
            </div>
            <div className="shrink-0 rounded-full bg-coffee-900 px-3 py-1.5 text-[11px] font-bold leading-none text-cream-50 sm:px-3.5 sm:py-2">
              Öffnen
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function SocialMedia() {
  return (
    <section className="relative py-16 sm:py-24 lg:py-28 bg-cream-50 overflow-x-clip">
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, rgba(91,58,41,1) 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[820px] h-[360px] rounded-full bg-coffee-200/30 blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.4fr] gap-8 lg:gap-14 items-center mb-8 sm:mb-12 lg:mb-16">
          <div>
            <span className="inline-block text-coffee-700 text-xs font-semibold uppercase tracking-[0.2em] mb-4">
              Social Media
            </span>
            <h2 className="text-[2.45rem] sm:text-4xl md:text-5xl font-bold text-coffee-950 tracking-tight leading-[1.05]">
              Stamped live erleben.
              <span className="block gradient-text">Direkt auf Social Media.</span>
            </h2>
          </div>
          <div className="space-y-4 sm:space-y-5">
            <p className="text-coffee-800/85 text-base leading-relaxed sm:text-lg">
              Folge den offiziellen Stamped Kanälen für die digitale Stempelkarte, Online-Stempelkarten, Pitch-Videos und Updates zur digitalen Kundenbindung. Die verknüpften Profile stärken die Marken-Zuordnung von Stamped App in Suchmaschinen.
            </p>
            <div className="flex flex-wrap gap-2.5 sm:gap-3">
              {socials.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="me noopener noreferrer"
                  aria-label={`${social.name} Profil von Stamped App für digitale Stempelkarten öffnen`}
                  className="inline-flex max-w-full items-center gap-2 rounded-xl bg-cream-50 border border-coffee-200/70 px-4 py-2.5 text-coffee-900 shadow-warm hover:shadow-warm-lg hover:-translate-y-0.5 transition-all sm:gap-3 sm:px-5 sm:py-3"
                >
                  <span className="font-bold">{social.name}</span>
                  <span className="truncate text-coffee-700/70 text-sm">{social.handle}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 sm:gap-14 lg:grid-cols-3 lg:gap-10 items-end">
          {socials.map((social, index) => (
            <div key={social.name} className="relative flex min-h-[390px] flex-col items-center justify-end sm:min-h-[520px] lg:min-h-[620px]">
              <div className="flex min-h-[370px] items-end sm:min-h-[500px] lg:min-h-[600px]">
                <PhoneScreenshot social={social} index={index} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
