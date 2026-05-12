import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { POSTS, getPost } from "@/lib/blog";
import { buildMetadata } from "@/lib/seo";
import { ArticleLd, BreadcrumbsLd } from "@/components/seo/JsonLd";

type Params = { slug: string };

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return buildMetadata({
    title: post.title,
    description: post.metaDescription,
    path: `/blog/${slug}`,
    keywords: post.keywords,
  });
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = POSTS.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <BreadcrumbsLd
        items={[
          { name: "Start", url: "/" },
          { name: "Blog", url: "/blog" },
          { name: post.title, url: `/blog/${slug}` },
        ]}
      />
      <ArticleLd
        title={post.title}
        description={post.metaDescription}
        slug={slug}
        datePublished={post.datePublished}
      />
      <Navbar />
      <main>
        {/* Article header */}
        <article className="bg-cream-50">
          <header
            className="relative pt-32 pb-12 overflow-hidden"
            style={{
              background:
                "radial-gradient(ellipse 1100px 600px at 50% 30%, #FFFBF5 0%, #FBF4E8 50%, #F4E9D6 100%)",
            }}
          >
            <div className="relative max-w-3xl mx-auto px-6 lg:px-8">
              <nav aria-label="Breadcrumb" className="mb-8">
                <ol className="flex items-center gap-2 text-xs text-coffee-700/85">
                  <li>
                    <Link href="/" className="hover:text-coffee-950 font-medium">
                      Stamped Blog-Startseite
                    </Link>
                  </li>
                  <li aria-hidden>/</li>
                  <li>
                    <Link href="/blog" className="hover:text-coffee-950 font-medium">
                      Blog
                    </Link>
                  </li>
                  <li aria-hidden>/</li>
                  <li className="text-coffee-950 font-semibold truncate" aria-current="page">
                    {post.title}
                  </li>
                </ol>
              </nav>

              <span className="inline-block px-3 py-1 rounded-full bg-coffee-100 text-coffee-800 text-[10px] font-bold uppercase tracking-widest mb-5">
                {post.category}
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-[3.4rem] font-bold text-coffee-950 leading-[1.1] tracking-[-0.02em] mb-5">
                {post.title}
              </h1>
              <p className="text-coffee-800/85 text-lg leading-relaxed mb-6">{post.excerpt}</p>
              <div className="flex items-center gap-4 text-coffee-700/85 text-sm">
                <time dateTime={post.datePublished} className="font-medium">
                  {new Date(post.datePublished).toLocaleDateString("de-DE", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
                <span aria-hidden>·</span>
                <span className="font-medium">{post.readingTime}</span>
              </div>
            </div>
          </header>

          {/* Body */}
          <div className="py-16">
            <div className="max-w-3xl mx-auto px-6 lg:px-8 space-y-10">
              {post.body.map((section) => (
                <section key={section.heading}>
                  <h2 className="text-2xl md:text-3xl font-bold text-coffee-950 mb-4 leading-tight tracking-tight">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((p, idx) => (
                    <p
                      key={idx}
                      className="text-coffee-800/90 text-base leading-relaxed mb-4 last:mb-0"
                    >
                      {p}
                    </p>
                  ))}
                </section>
              ))}

              {/* CTA */}
              <div className="my-12 p-7 rounded-3xl bg-cream-100 border border-coffee-200/70 shadow-warm flex flex-col sm:flex-row items-start sm:items-center gap-5">
                <div className="flex-1">
                  <h3 className="text-coffee-950 text-lg font-bold mb-1">
                    Stamped App selbst ausprobieren?
                  </h3>
                  <p className="text-coffee-800/85 text-sm">
                    5 Tage kostenlos testen, keine Kreditkarte, kein Risiko.
                  </p>
                </div>
                <Link
                  href="/stamped-app"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-coffee-900 hover:bg-coffee-950 text-cream-50 font-semibold rounded-xl btn-glow-primary hover:-translate-y-0.5 whitespace-nowrap"
                >
                  Stamped kostenlos testen
                </Link>
              </div>
            </div>
          </div>
        </article>

        {/* Related posts */}
        <section className="py-20 bg-cream-100">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-coffee-950 mb-8 tracking-tight">
              Weitere Artikel
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="group p-5 rounded-2xl bg-cream-50 border border-coffee-200/70 shadow-warm hover:shadow-warm-lg hover:-translate-y-1 transition-all duration-300"
                >
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-coffee-100 text-coffee-800 text-[9px] font-bold uppercase tracking-widest mb-3">
                    {p.category}
                  </span>
                  <h3 className="text-coffee-950 text-base font-bold leading-tight mb-2 group-hover:gradient-text transition-all">
                    {p.title}
                  </h3>
                  <p className="text-coffee-800/85 text-xs leading-relaxed">{p.excerpt}</p>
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
