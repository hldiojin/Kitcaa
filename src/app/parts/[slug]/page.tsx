import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { parts, partBySlug, partSlugs } from "@/data/parts";
import type { PartSlug } from "@/lib/phases";
import { PartArticle } from "@/components/parts-page/PartArticle";

// Only the eight known parts are valid routes; anything else 404s.
export const dynamicParams = false;

export function generateStaticParams() {
  return partSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/parts/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const part = partBySlug[slug as PartSlug];
  if (!part) return {};
  return {
    title: part.nameVi,
    description: part.role,
  };
}

export default async function PartPage({ params }: PageProps<"/parts/[slug]">) {
  const { slug } = await params;
  const part = partBySlug[slug as PartSlug];
  if (!part) notFound();

  const index = parts.findIndex((p) => p.slug === part.slug);
  const prev = index > 0 ? parts[index - 1] : null;
  const next = index < parts.length - 1 ? parts[index + 1] : null;

  return <PartArticle part={part} prev={prev} next={next} />;
}
