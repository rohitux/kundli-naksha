import { Suspense } from "react";
import type { Metadata } from "next";
import { PageFallback } from "@/components/site/site-chrome";
import { AnimalBody, animalMeta } from "@/components/world/server";
import { limitParams } from "@/lib/prerender";
import { WORLD_SLUGS } from "@/lib/world/slugs";

export function generateStaticParams() {
  return limitParams(WORLD_SLUGS.animal.map((animal) => ({ animal })));
}

export async function generateMetadata({ params }: { params: Promise<{ animal: string }> }): Promise<Metadata> {
  const { animal } = await params;
  return animalMeta(animal);
}

async function PageInner({ params }: { params: Promise<{ animal: string }> }) {
  const { animal } = await params;
  return <AnimalBody slug={animal} />;
}

export default function Page(props: Parameters<typeof PageInner>[0]) {
  return (
    <Suspense fallback={<PageFallback />}>
      <PageInner {...props} />
    </Suspense>
  );
}
