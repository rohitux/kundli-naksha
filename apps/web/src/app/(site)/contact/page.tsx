import { CONTACT_EMAIL } from "@/components/site/legal";
import { PageIntro, SitePage } from "@/components/site/site-chrome";
import { pageMeta } from "@/lib/site/seo";

export const metadata = pageMeta({ title: "Contact", description: "Contact the Kundli Naksha team with questions, feedback, corrections or help with a Kundli Pro purchase.", path: "/contact" });

export default function Page() {
  return (
    <SitePage crumbs={[{ name: "Contact", href: "/contact" }]}>
      <PageIntro title="Contact us">We read every message. Found a date or calculation that looks wrong? Tell us the city and date, and we will check it.</PageIntro>
      <div className="mt-8 grid max-w-3xl gap-3 sm:grid-cols-2">
        <a href={`mailto:${CONTACT_EMAIL}`} className="surface pressable rounded-[24px] p-5 hover:bg-card-2">
          <p className="text-title-3">Email</p>
          <p className="mt-1 text-body text-violet">{CONTACT_EMAIL}</p>
        </a>
        <a href={`mailto:${CONTACT_EMAIL}?subject=Calculation%20check`} className="surface pressable rounded-[24px] p-5 hover:bg-card-2">
          <p className="text-title-3">Report a calculation</p>
          <p className="mt-1 text-body-sm text-ink-2">Include the page, city, date and what you expected.</p>
        </a>
        <a href={`mailto:${CONTACT_EMAIL}?subject=Kundli%20Pro%20purchase`} className="surface pressable rounded-[24px] p-5 hover:bg-card-2 sm:col-span-2">
          <p className="text-title-3">Help with Kundli Pro</p>
          <p className="mt-1 text-body-sm text-ink-2">Questions about a ₹251 purchase? Include the email or phone number you paid with.</p>
        </a>
      </div>
    </SitePage>
  );
}
