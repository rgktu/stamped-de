import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { POSTS } from "@/lib/blog";
import { buildMetadata } from "@/lib/seo";
import { BreadcrumbsLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = buildMetadata({
  title: "Blog, Stamped App Insights für Gastronomie & lokale Betriebe",
  description:
    "Blog rund um digitale Stempelkarten, Loyalty Programme und Kundenbindung in der Gastronomie. Praxis-Tipps, Tutorials und Branchen-Insights.",
  path: "/blog",
  keywords: [
    "Stamped App Blog",
    "digitale Stempelkarte Blog",
    "Loyalty Gastronomie Blog",
    "Stempelkarte Tipps",
  ],
});

export default function BlogPage() {
  return (
    <>
      <BreadcrumbsLd
        items={[
          { name: "Start", url: "/" },
          { name: "Blog", url: "/blog" },
        ]}
      />
      <Navbar />
      <main>
        {/* Hero */}
        <section
          className="relative pt-32 pb-16 overflow-hidden text-center"
          style={{
            background:
              "radial-gradient(ellipse 1100px 600px at 50% 30%, #FFFBF5 0%, #FBF4E8 50%, #F4E9D6 100%)",
          }}
        >
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[700px] h-[400px] bg-coffee-300/30 rounded-full blur-[120px]" />
          </div>
          <div className="relative max-w-3xl mx-auto px-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-cream-50/90 text-coffee-800 border border-coffee-300/60 backdrop-blur-sm shadow-warm mb-6">
              Blog
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-coffee-950 tracking-[-0.02em] leading-[1.05] mb-5">
              Insights zur
              <br />
              <span className="gradient-text">digitalen Kundenbindung.</span>
            </h1>
            <p className="text-coffee-800/85 text-xl leading-relaxed">
              Wir bieten Ihnen auf unserem Experten-Blog regelmäßig aktuelle Insights sowie fundierte Praxis-Tipps, detaillierte Tutorials und erprobte Strategien für eine erfolgreiche digitale Kundenbindung, die speziell auf die individuellen Bedürfnisse von inhabergeführten Cafés, Restaurants und kleinen lokalen Betrieben im deutschsprachigen Raum zugeschnitten sind.
            </p>
          </div>
        </section>

        {/* Posts grid */}
        <section className="py-24 bg-cream-50">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {POSTS.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col h-full p-6 rounded-3xl bg-cream-50 border border-coffee-200/70 shadow-warm hover:shadow-warm-lg hover:border-coffee-300 hover:-translate-y-1 transition-all duration-300"
                >
                  <span className="inline-block self-start px-3 py-1 rounded-full bg-coffee-100 text-coffee-800 text-[10px] font-bold uppercase tracking-widest mb-4">
                    {post.category}
                  </span>
                  <h3 className="text-coffee-950 text-lg font-bold leading-tight mb-3 group-hover:gradient-text transition-all">
                    {post.title}
                  </h3>
                  <p className="text-coffee-800/85 text-sm leading-relaxed mb-5 flex-1">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-coffee-700/85 text-xs font-medium">
                    <time dateTime={post.datePublished}>
                      {new Date(post.datePublished).toLocaleDateString("de-DE", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </time>
                    <span>{post.readingTime}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
