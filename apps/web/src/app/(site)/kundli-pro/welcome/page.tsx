import { Sparkles } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { SitePage } from "@/components/site/site-chrome";
import { GlassIcon } from "@/components/ui/primitives";

/** Where the payment page sends buyers after a successful ₹251 payment. Not indexed. */
export const metadata: Metadata = {
  title: "Welcome to Kundli Pro",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <SitePage appPromo={false}>
      <section className="mx-auto mt-14 flex max-w-xl flex-col items-center text-center">
        <span className="relative grid size-28 place-items-center">
          <span className="halo halo-pulse absolute inset-0 rounded-full" aria-hidden />
          <GlassIcon name="kundli" size={84} className="relative" />
        </span>
        <span className="pro-chip mt-6">PRO</span>
        <h1 className="mt-3 text-[2.2rem] leading-[1.05] font-semibold tracking-[-0.04em] sm:text-[3rem]">Thank you. Your Kundli Pro is ready.</h1>
        <p className="mt-4 text-body-lg text-ink-2">Add your birth details to open your full dashboard. Your chart is calculated on this device and saved here only.</p>
        <Link href="/start" className="pro-glow pressable mt-8 inline-flex h-14 items-center gap-2 rounded-full px-8 text-body-lg font-semibold">
          <Sparkles className="size-5" aria-hidden />
          Create my Kundli Pro
        </Link>
        <p className="mt-4 text-caption text-ink-3">
          Need help? Write to{" "}
          <a href="mailto:hello@kundlinaksha.com" className="text-violet hover:underline">
            hello@kundlinaksha.com
          </a>
          .
        </p>
      </section>
    </SitePage>
  );
}
