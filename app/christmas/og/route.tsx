import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cleanName } from "@/lib/christmas";

/**
 * The picture WhatsApp, iMessage, X and others show for a card link:
 * "Merry Christmas, Ama" and who sent it. /christmas/og?to=Ama&from=Kofi
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const to = cleanName(searchParams.get("to"));
  const from = cleanName(searchParams.get("from"));

  const dir = join(process.cwd(), "app/christmas/og");
  const [script, lora] = await Promise.all([readFile(join(dir, "ImperialScript-Regular.ttf")), readFile(join(dir, "Lora.ttf"))]);

  const colors = ["#ff5f15", "#f43f5e", "#facc15", "#22c55e", "#38bdf8"];
  const bulbs = Array.from({ length: 17 }, (_, i) => ({
    x: 30 + i * 71.25,
    y: 40 + Math.sin((i / 16) * Math.PI * 3) * 14,
    color: colors[i % colors.length],
  }));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "radial-gradient(ellipse at 50% 35%, #3a1606 0%, #120804 45%, #000000 80%)",
          color: "white",
          position: "relative",
          fontFamily: "Lora",
        }}
      >
        {bulbs.map((b, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: b.x,
              top: b.y,
              width: 18,
              height: 26,
              borderRadius: 12,
              background: b.color,
              boxShadow: `0 0 28px 8px ${b.color}`,
            }}
          />
        ))}
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 8, color: "#ff5f15", textTransform: "uppercase", marginTop: 40 }}>
          Afehyia pa · Season&apos;s greetings
        </div>
        <div style={{ display: "flex", fontFamily: "Imperial Script", fontSize: 150, lineHeight: 1.1, marginTop: 10 }}>Merry Christmas</div>
        {to ? (
          <div style={{ display: "flex", fontFamily: "Lora", fontSize: 76, color: "#ff5f15", marginTop: -6 }}>{to}</div>
        ) : null}
        <div style={{ display: "flex", fontSize: 30, color: "rgba(255,255,255,0.7)", marginTop: 28 }}>
          {from ? `${from} sent you a little card · tap to open` : "A little card from all of us at Beagine"}
        </div>
        <div style={{ position: "absolute", bottom: 36, display: "flex", fontSize: 24, color: "rgba(255,255,255,0.45)", letterSpacing: 2 }}>beagine.com</div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Imperial Script", data: script, weight: 400, style: "normal" },
        { name: "Lora", data: lora, weight: 600, style: "normal" },
      ],
      headers: { "Cache-Control": "public, max-age=86400, s-maxage=86400, immutable" },
    },
  );
}
