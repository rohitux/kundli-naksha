import { limitParams } from "@/lib/prerender";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/shell/page-states";
import { LESSONS } from "@/lib/lessons";
import { LessonView } from "./lesson-view";

export function generateStaticParams() {
  return limitParams(LESSONS.map((l) => ({ slug: l.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = LESSONS.find((x) => x.slug === slug);
  return { title: l ? l.title.en : "Lesson", description: l?.intro.en };
}

async function Lesson({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!LESSONS.some((l) => l.slug === slug)) notFound();
  return <LessonView slug={slug} />;
}

export default function LessonPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Lesson params={params} />
    </Suspense>
  );
}
