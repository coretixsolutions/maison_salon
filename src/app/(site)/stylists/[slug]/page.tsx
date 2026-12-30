import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { StylistProfileView } from "@/components/stylists/stylist-profile-view";
import { SectionLoading } from "@/components/ui/skeleton";
import { stylists } from "@/lib/data/stylists";

export function generateStaticParams() {
  return stylists.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/stylists/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const stylist = stylists.find((s) => s.slug === slug);
  return {
    title: stylist ? stylist.name : "Stylist",
    description: stylist?.bio,
  };
}

async function StylistDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const known = stylists.some((s) => s.slug === slug);
  if (!known) notFound();
  return <StylistProfileView slug={slug} />;
}

export default function StylistPage({ params }: PageProps<"/stylists/[slug]">) {
  return (
    <Suspense fallback={<SectionLoading label="Loading stylist" />}>
      <StylistDetail params={params} />
    </Suspense>
  );
}
