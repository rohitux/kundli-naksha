import type { Metadata, Viewport } from "next";
import { Figtree, Poppins } from "next/font/google";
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
  metadataBase: new URL("https://naksha.example"),
  title: {
    default: "Naksha: your Kundli, better understood",
    template: "%s | Naksha",
  },
  description:
    "Generate an accurate Vedic Kundli, understand every part of it in plain language, ask questions about your own chart, and match two Kundlis with a documented method.",
  applicationName: "Naksha",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "Naksha", statusBarStyle: "black-translucent" },
  openGraph: {
    type: "website",
    title: "Naksha: your Kundli, better understood",
    description: "Accurate Vedic charts, explained simply. Ask questions in English or Hindi.",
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
      </body>
    </html>
  );
}
