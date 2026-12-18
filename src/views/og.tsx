import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { markPath } from "@/lib/lens-mark";

export const ogSize = { width: 1200, height: 630 };
export const ogType = "image/png";

const FONTS = join(process.cwd(), "src/assets/fonts");

async function fonts() {
  const files = [
    ["latin-500", 500],
    ["latin-ext-500", 500],
    ["latin-400", 400],
    ["latin-ext-400", 400],
  ] as const;
  return Promise.all(
    files.map(async ([file, weight]) => ({
      name: "Hanken Grotesk",
      data: await readFile(join(FONTS, `hanken-grotesk-${file}-normal.woff`)),
      weight,
      style: "normal" as const,
    })),
  );
}

type Card = { title: string; line: string; note: string };

export async function renderCard({ title, line, note }: Card) {
  const long = title.length > 18;
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 72px",
        background: "#ecefec",
        color: "#111613",
        fontFamily: "Hanken Grotesk",
      }}
    >
      <svg width="146" height="96" viewBox="0 0 97 64">
        <path d={markPath("logo")} fill="#111613" fillRule="evenodd" />
      </svg>
      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        <div
          style={{
            fontSize: long ? 96 : 124,
            fontWeight: 500,
            letterSpacing: "-0.05em",
            lineHeight: 0.95,
          }}
        >
          {title}
        </div>
        <div style={{ fontSize: 36, color: "#56605a", lineHeight: 1.3, maxWidth: 900 }}>{line}</div>
      </div>
      <div
        style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#56605a" }}
      >
        <span>{note}</span>
        <span style={{ color: "#1b6a4c" }}>vyshnevsky.com</span>
      </div>
    </div>,
    { ...ogSize, fonts: await fonts() },
  );
}
