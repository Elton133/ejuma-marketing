import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cleanName } from "@/lib/christmas";
import { Tree } from "../Tree";

/**
 * The card as a picture to save and post (Instagram, WhatsApp Status):
 * 1080 × 1350, the cream card on red. /christmas/image?to=Ama&from=Kofi
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const to = cleanName(searchParams.get("to"));
  const from = cleanName(searchParams.get("from"));

  const fonts = join(process.cwd(), "app/christmas/og");
  const [script, regular, italic, logo] = await Promise.all([
    readFile(join(fonts, "ImperialScript-Regular.ttf")),
    readFile(join(fonts, "Lora-Regular.ttf")),
    readFile(join(fonts, "Lora-Italic.ttf")),
    readFile(join(process.cwd(), "public/beagine-logo-dark.png")),
  ]);
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  const ink = "#2b2523";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "radial-gradient(ellipse at 50% 35%, #c42430 0%, #9b141c 70%)",
          fontFamily: "Lora",
        }}
      >
        <div
          style={{
            width: 900,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            background: "#f3ebdd",
            borderRadius: 48,
            padding: "64px 80px 56px",
            color: ink,
            textAlign: "center",
          }}
        >
          {to ? (
            <div style={{ display: "flex", fontSize: 26, letterSpacing: 7, color: "#B3122E", textTransform: "uppercase", marginBottom: 8 }}>
              For {to}
            </div>
          ) : null}
          <Tree width={420} height={280} />
          <div style={{ display: "flex", fontStyle: "italic", fontSize: 44, lineHeight: 1.3, marginTop: 24, maxWidth: 680, justifyContent: "center" }}>
            “Once in our world, a stable had something in it that was bigger than our whole world.”
          </div>
          <div style={{ display: "flex", fontSize: 22, letterSpacing: 5, color: "rgba(43,37,35,0.5)", marginTop: 14 }}>C.S. LEWIS</div>
          <svg width="22" height="22" viewBox="-12 -12 24 24" style={{ marginTop: 28 }}>
            <path d="M0 -12 C 1.5 -3, 3 -1.5, 12 0 C 3 1.5, 1.5 3, 0 12 C -1.5 3, -3 1.5, -12 0 C -3 -1.5, -1.5 -3, 0 -12 Z" fill="#B3122E" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", fontSize: 34, lineHeight: 1.45, color: "rgba(43,37,35,0.85)", marginTop: 20 }}>
            <div style={{ display: "flex" }}>May your Christmas be filled with</div>
            <div style={{ display: "flex" }}>love, laughter, and joy.</div>
            <div style={{ display: "flex", marginTop: 10 }}>Merry Christmas to you 🎉🎉</div>
            <div style={{ display: "flex", marginTop: 10 }}>Have a beautiful holiday season!</div>
          </div>
          {from ? (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 26 }}>
              <div style={{ display: "flex", fontSize: 26, color: "rgba(43,37,35,0.6)" }}>With love,</div>
              <div style={{ display: "flex", fontFamily: "Imperial Script", fontSize: 64, lineHeight: 1.1 }}>{from}</div>
            </div>
          ) : null}
          <div style={{ display: "flex", width: "100%", height: 1, background: "rgba(43,37,35,0.12)", marginTop: 34 }} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={176} height={51} alt="Beagine" style={{ marginTop: 30 }} />
        </div>
      </div>
    ),
    {
      width: 1080,
      height: 1350,
      fonts: [
        { name: "Imperial Script", data: script, weight: 400, style: "normal" },
        { name: "Lora", data: regular, weight: 400, style: "normal" },
        { name: "Lora", data: italic, weight: 400, style: "italic" },
      ],
      headers: {
        "Cache-Control": "public, max-age=86400, s-maxage=86400, immutable",
        "Content-Disposition": `inline; filename="beagine-christmas${to ? `-${to.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}` : ""}.png"`,
      },
    },
  );
}
