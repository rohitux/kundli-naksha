import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Kundli Naksha: Free Janam Kundli, Panchang and Kundli Milan";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The default share image for every page. */
export default async function Image() {
  const orb = await readFile(join(process.cwd(), "public/art/orb.png")).catch(() => null);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "70px 80px", background: "linear-gradient(135deg, #0b0a1f 0%, #241a55 55%, #0b1830 100%)", color: "#f4f2ff", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 700 }}>
          <div style={{ fontSize: 30, letterSpacing: 6, color: "#b9b2ff" }}>KUNDLINAKSHA.COM</div>
          <div style={{ fontSize: 92, fontWeight: 700, lineHeight: 1.02, marginTop: 24 }}>Kundli Naksha</div>
          <div style={{ fontSize: 40, marginTop: 24, color: "rgba(244,242,255,0.82)", lineHeight: 1.25 }}>Free Janam Kundli, today&apos;s Panchang, Rashifal and Kundli Milan. Explained simply.</div>
        </div>
        {orb ? <img src={`data:image/png;base64,${orb.toString("base64")}`} width={360} height={360} alt="" style={{ objectFit: "contain" }} /> : null}
      </div>
    ),
    size,
  );
}
