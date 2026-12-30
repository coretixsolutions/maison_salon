import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ServiceDetailView } from "@/components/services/service-detail-view";
import { SectionLoading } from "@/components/ui/skeleton";
import { services } from "@/lib/data/services";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  return {
    title: service ? service.name : "Service",
    description: service?.tagline,
  };
}

async function ServiceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const known = services.some((s) => s.slug === slug);
  if (!known) notFound();
  return <ServiceDetailView slug={slug} />;
}

export default function ServicePage({ params }: PageProps<"/services/[slug]">) {
  return (
    <Suspense fallback={<SectionLoading label="Loading service" />}>
      <ServiceDetail params={params} />
    </Suspense>
  );
}
