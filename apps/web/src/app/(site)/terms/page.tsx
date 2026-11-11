import { CONTACT_EMAIL, LegalPage } from "@/components/site/legal";
import { pageMeta } from "@/lib/site/seo";

export const metadata = pageMeta({ title: "Terms of Use", description: "The terms for using Kundli Naksha's website and apps.", path: "/terms" });

export default function Page() {
  return (
    <LegalPage
      title="Terms of Use"
      path="/terms"
      intro="By using the Kundli Naksha website or apps you agree to these terms. Please read them with our Disclaimer and Privacy Policy."
      sections={[
        { h: "The service", body: <p>Kundli Naksha provides Vedic astrology calculations (Kundli, matching, Panchang, festivals, muhurat and related tools), explanations and learning material. The free tools are provided without charge and may change or be withdrawn.</p> },
        { h: "Not professional advice", body: <p>Astrology is a traditional system of interpretation, not a science. Nothing on Kundli Naksha is medical, legal, financial, psychological or other professional advice, and it must not be used as a substitute for it. Do not make decisions about health, money, relationships or safety based only on astrological content.</p> },
        { h: "Your responsibilities", body: <ul><li>Enter details you are entitled to use, and only add other people&apos;s details with their permission.</li><li>Do not misuse the service: no scraping at scale, no attempts to disrupt it, no unlawful content in uploads or questions.</li><li>You are responsible for keeping your own device and exported files safe.</li></ul> },
        { h: "Accuracy", body: <p>We take care to calculate correctly and document our methods, but we do not guarantee that every result, festival date or timing is free of error or matches every tradition. Regional calendars can differ.</p> },
        {
          h: "Kundli Pro (paid)",
          body: (
            <>
              <p>Kundli Pro costs ₹251 for one Kundli, paid once. It is not a subscription and does not renew. It gives you the Kundli Pro dashboard, AI answers and reports for the one set of birth details you enter after purchase; each additional Kundli is a separate purchase.</p>
              <p>Payments are processed by our payment provider. The price, what is included and the provider&apos;s terms are shown before you pay. If something goes wrong with a purchase, write to us and we will help; refunds are handled under applicable Indian consumer law.</p>
              <p>The free tools on this website stay free and may change or be withdrawn.</p>
            </>
          ),
        },
        { h: "Intellectual property", body: <p>The Kundli Naksha name, design, artwork, text and software belong to Kundli Naksha or its licensors. Open data and software we use are credited on the About page under their own licences.</p> },
        { h: "Limitation of liability", body: <p>To the extent the law allows, Kundli Naksha is provided “as is”, and we are not liable for indirect or consequential loss, or for decisions made based on the content.</p> },
        { h: "Changes and law", body: <p>We may update these terms and will change the date above when we do. These terms are governed by the laws of India.</p> },
        { h: "Contact", body: <p>Questions: <a className="text-violet hover:underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p> },
      ]}
    />
  );
}
