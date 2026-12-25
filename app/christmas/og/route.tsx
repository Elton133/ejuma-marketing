import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cleanName } from "@/lib/christmas";
import { Tree } from "../Tree";

/**
 * The picture WhatsApp, iMessage, X and others show for a card link: the
 * cream card on red, the tree, and the friend's name. /christmas/og?to=Ama&from=Kofi
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const to = cleanName(searchParams.get("to"));
  const from = cleanName(searchParams.get("from"));

  const dir = join(process.cwd(), "app/christmas/og");
  const [script, lora] = await Promise.all([readFile(join(dir, "ImperialScript-Regular.ttf")), readFile(join(dir, "Lora.ttf"))]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "radial-gradient(ellipse at 50% 40%, #c42430 0%, #9b141c 70%)",
          fontFamily: "Lora",
        }}
      >
        <div
          style={{
            width: 1000,
            height: 520,
            display: "flex",
            alignItems: "center",
            background: "#f3ebdd",
            borderRadius: 36,
            padding: "0 64px",
            color: "#2b2523",
          }}
        >
          <Tree width={380} height={253} />
          <div style={{ display: "flex", flexDirection: "column", marginLeft: 48, flex: 1 }}>
            <div style={{ display: "flex", fontFamily: "Imperial Script", fontSize: 96, lineHeight: 1 }}>Merry Christmas</div>
            {to ? <div style={{ display: "flex", fontSize: 56, color: "#B3122E", marginTop: 8 }}>{to}</div> : null}
            <div style={{ display: "flex", fontSize: 30, color: "rgba(43,37,35,0.7)", marginTop: 28, lineHeight: 1.35 }}>
              {from ? `${from} sent you a little card. Tap to open.` : "A little card from all of us at Beagine. Tap to open."}
            </div>
            <div style={{ display: "flex", fontSize: 24, color: "rgba(43,37,35,0.45)", marginTop: 36, letterSpacing: 2 }}>beagine.com</div>
          </div>
        </div>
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
