import { CONTACT_EMAIL, LegalPage } from "@/components/site/legal";
import { pageMeta } from "@/lib/site/seo";

export const metadata = pageMeta({ title: "Privacy Policy", description: "How Kundli Naksha handles your birth details and other data: kept on your device by default, no account required, no sale of data.", path: "/privacy" });

export default function Page() {
  return (
    <LegalPage
      title="Privacy Policy"
      path="/privacy"
      intro="Kundli Naksha is built so that your birth details stay with you. This policy explains what we collect, where it is stored and the choices you have."
      sections={[
        {
          h: "What stays on your device",
          body: (
            <>
              <p>Birth details, profiles, Kundli calculations, matches, journal entries, chat history and settings are stored in your browser or phone (local storage) and are not sent to our servers. You can export or delete them at any time from Settings.</p>
              <p>Free calculators on this website compute results in your browser.</p>
            </>
          ),
        },
        {
          h: "What reaches our servers",
          body: (
            <ul>
              <li>Place search: the text you type is sent to our server to look up matching cities. It is not stored with any identity.</li>
              <li>Questions to the AI assistant (part of Kundli Pro): your question and the relevant chart facts (positions, dashas; never your name) are sent to our AI provider, Anthropic, to generate an answer. Anthropic does not use this data to train models under its commercial terms.</li>
              <li>Uploaded Kundli images or PDFs, if you choose AI reading: the file is sent for reading and not kept afterwards.</li>
              <li>Standard server logs (IP address, browser type, pages requested), kept for a short period for security.</li>
              <li>Payments for Kundli Pro: handled by our payment provider, which collects the details it needs for the payment and receipt (such as your email or phone number). We never see or store your card, UPI or bank details.</li>
            </ul>
          ),
        },
        {
          h: "Cookies and tracking",
          body: <p>We do not use advertising cookies or sell data. We use Google Analytics to count page visits so we can improve the site. It only sets cookies if you choose &ldquo;Allow&rdquo;; until then Google receives anonymous, cookieless pings. We never send your name, birth details or charts to Google. You can change your choice by clearing this site&apos;s data in your browser.</p>,
        },
        {
          h: "Notifications",
          body: <p>On the phone apps, reminders (morning brief, festivals, dasha changes) are scheduled on your device. No notification data is sent to our servers.</p>,
        },
        {
          h: "Other people's details",
          body: <p>If you add a family member or partner, please make sure they are happy for their birth details to be stored on your device. Partner invite links carry only the details of the person who shares them.</p>,
        },
        {
          h: "Children",
          body: <p>Kundli Naksha is intended for users aged 18 and over. Parents may create profiles for their children; those details stay on the parent&apos;s device.</p>,
        },
        {
          h: "Your rights",
          body: <p>Under India&apos;s Digital Personal Data Protection Act, 2023 (and the GDPR for users in Europe) you may ask what data we hold about you, correct it or have it erased. Because most data lives only on your device, you can also delete it yourself from Settings at any time.</p>,
        },
        {
          h: "Contact",
          body: (
            <p>
              Questions or requests: <a className="text-violet hover:underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </p>
          ),
        },
      ]}
    />
  );
}
