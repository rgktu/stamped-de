import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { VERTICALS, VERTICAL_SLUGS } from "@/lib/verticals";
import { buildMetadata, SITE } from "@/lib/seo";
import { BreadcrumbsLd, FaqLd, ServiceLd } from "@/components/seo/JsonLd";
import LoesungContent from "./LoesungContent";

type Params = { slug: string };

export function generateStaticParams() {
  return VERTICAL_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const vertical = VERTICALS[slug];
  if (!vertical) return {};
  return buildMetadata({
    title: vertical.title,
    description: vertical.metaDescription,
    path: `/loesungen/${slug}`,
    keywords: vertical.keywords,
  });
}

export default async function LoesungPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const vertical = VERTICALS[slug];
  if (!vertical) notFound();

  return (
    <>
      <BreadcrumbsLd
        items={[
          { name: "Start", url: "/" },
          { name: "Lösungen", url: "/loesungen" },
          { name: vertical.useCaseLabel, url: `/loesungen/${slug}` },
        ]}
      />
      <ServiceLd
        name={vertical.title}
        description={vertical.metaDescription}
        url={`${SITE.url}/loesungen/${slug}`}
        audience={vertical.audience}
      />
      <FaqLd
        faqs={vertical.faqs.map((f) => ({ question: f.question, answer: f.answer }))}
      />
      <Navbar />
      <main>
        <LoesungContent vertical={vertical} />
      </main>
      <Footer />
    </>
  );
}
