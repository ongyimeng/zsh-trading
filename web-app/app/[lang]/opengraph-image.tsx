import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { languages } from "@/components/siteContent";

export const alt = "Zhen Soon Heng Trading — Dry Cleaning, Laundry and Alterations at Blk 253 Jurong East";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return languages.map((language) => ({ lang: language.code }));
}

export default async function OpenGraphImage() {
  const photo = await readFile(path.join(process.cwd(), "public/images/owner-at-work.png"));

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#ffffff", color: "#0f172a" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`data:image/png;base64,${photo.toString("base64")}`}
          alt=""
          width={540}
          height={630}
          style={{ objectFit: "cover" }}
        />
        <div style={{ display: "flex", width: 660, flexDirection: "column", padding: "48px 44px", borderLeft: "16px solid #0f766e", justifyContent: "center" }}>
          <div style={{ fontSize: 58, fontWeight: 700, lineHeight: 1.1 }}>Zhen Soon Heng Trading</div>
          <div style={{ fontSize: 30, color: "#0f766e", marginTop: 28, lineHeight: 1.4 }}>Dry Cleaning · Laundry · Alterations</div>
          <div style={{ fontSize: 29, marginTop: 36, lineHeight: 1.4 }}>Blk 253 Jurong East St 24 #01-245</div>
          <div style={{ fontSize: 26, marginTop: 28, lineHeight: 1.5 }}>Tel 6560 3221 · WhatsApp 9660 0065</div>
        </div>
      </div>
    ),
    size,
  );
}
