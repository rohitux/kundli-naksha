import type { Metadata, Viewport } from "next";
import { Figtree, Poppins } from "next/font/google";
import { Analytics } from "@/components/analytics";
import { Providers } from "@/components/providers";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin", "latin-ext"],
  variable: "--font-figtree",
  display: "swap",
});

// Devanagari only: shares Figtree's geometric construction.
const poppins = Poppins({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kundlinaksha.com"),
  title: {
    default: "Kundli Naksha: Free Janam Kundli, Panchang & Kundli Milan",
    template: "%s | Kundli Naksha",
  },
  description:
    "Make your free Janam Kundli in English or Hindi, check today's Panchang, festival dates and muhurat for your city, and match Kundlis with every guna explained. Accurate Vedic calculations you can understand.",
  applicationName: "Kundli Naksha",
  keywords: ["kundli", "janam kundli", "kundli in hindi", "kundli milan", "kundli matching", "panchang", "aaj ka panchang", "muhurat", "rashifal", "vedic astrology"],
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "Kundli Naksha", statusBarStyle: "black-translucent" },
  openGraph: {
    type: "website",
    title: "Kundli Naksha: Free Janam Kundli, Panchang & Kundli Milan",
    description: "Accurate Vedic Kundli, daily Panchang and Kundli matching, explained simply in English and Hindi.",
    siteName: "Kundli Naksha",
    url: "https://kundlinaksha.com",
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2f2f6" },
    { media: "(prefers-color-scheme: dark)", color: "#06070c" },
  ],
};

// Resolve theme and language before first paint so nothing flashes.
const bootScript = `(function(){try{var d=document.documentElement;var t=localStorage.getItem('naksha-theme')||'system';var dark=t==='dark'||(t==='system'&&matchMedia('(prefers-color-scheme: dark)').matches);d.dataset.theme=dark?'dark':'light';var l=localStorage.getItem('naksha-locale');if(l)d.lang=l;}catch(e){}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${figtree.variable} ${poppins.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body className="min-h-dvh bg-bg text-ink">
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  );
}
