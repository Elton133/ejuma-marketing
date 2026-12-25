import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CHRISTMAS_PATH, cleanName } from "@/lib/christmas";
import { SendCard } from "./SendCard";
import styles from "./christmas.module.css";

type Props = { searchParams: Promise<{ [key: string]: string | string[] | undefined }> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const query = await searchParams;
  const to = cleanName(query.to);
  const from = cleanName(query.from);
  const title = to ? `Merry Christmas, ${to}` : "Merry Christmas from Beagine";
  const description = from
    ? `${from} sent you a little Christmas card. Open it 🎄`
    : "A little Christmas card from all of us at Beagine. Open it, then pass it on 🎄";
  const image = new URLSearchParams();
  if (to) image.set("to", to);
  if (from) image.set("from", from);
  const imageUrl = `${CHRISTMAS_PATH}/og${image.size ? `?${image}` : ""}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: CHRISTMAS_PATH },
    openGraph: {
      title,
      description,
      url: CHRISTMAS_PATH,
      siteName: "Beagine",
      type: "website",
      images: [{ url: imageUrl, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [imageUrl] },
  };
}

/** Lights along the wire at the top: colours repeat, each twinkles on its own beat. */
const BULB_COLORS = ["#ff5f15", "#f43f5e", "#facc15", "#22c55e", "#38bdf8"];
const BULBS = Array.from({ length: 21 }, (_, i) => {
  const x = (i / 20) * 100;
  // The wire sags between hooks: bulbs follow a gentle wave.
  const y = 18 + Math.sin((i / 20) * Math.PI * 4) * 6;
  return { x, y, color: BULB_COLORS[i % BULB_COLORS.length], delay: ((i * 7) % 11) * 0.27 };
});

/** Golden sparkles drifting down. Fixed values, so the server and browser draw the same. */
const SPARKLES = Array.from({ length: 28 }, (_, i) => ({
  left: (i * 37) % 100,
  size: 2 + ((i * 13) % 4),
  duration: 9 + ((i * 7) % 9),
  delay: -((i * 5) % 14),
  drift: ((i % 5) - 2) * 12,
}));

export default async function ChristmasPage({ searchParams }: Props) {
  const query = await searchParams;
  const to = cleanName(query.to);
  const from = cleanName(query.from);

  return (
    <main className="relative min-h-screen overflow-hidden bg-black text-white">
      {/* Warm glow behind the card */}
      <div aria-hidden className={styles.glow} />

      {/* String lights */}
      <svg aria-hidden className="pointer-events-none absolute inset-x-0 top-16 z-10 h-16 w-full sm:top-20" viewBox="0 0 100 32" preserveAspectRatio="none">
        <path d={`M ${BULBS.map((b) => `${b.x} ${b.y - 3}`).join(" L ")}`} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="0.25" vectorEffect="non-scaling-stroke" />
      </svg>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-16 z-10 h-16 sm:top-20">
        {BULBS.map((bulb, i) => (
          <span
            key={i}
            className={styles.bulb}
            style={{ left: `${bulb.x}%`, top: `${(bulb.y / 32) * 100}%`, "--bulb": bulb.color, animationDelay: `${bulb.delay}s` } as React.CSSProperties}
          />
        ))}
      </div>

      {/* Sparkles */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        {SPARKLES.map((s, i) => (
          <span
            key={i}
            className={styles.sparkle}
            style={{ left: `${s.left}%`, width: s.size, height: s.size, animationDuration: `${s.duration}s`, animationDelay: `${s.delay}s`, "--drift": `${s.drift}px` } as React.CSSProperties}
          />
        ))}
      </div>

      <div className="relative z-20 mx-auto flex max-w-2xl flex-col items-center px-6 pb-24 pt-40 text-center sm:pt-48">
        {from ? (
          <p className={`${styles.rise} mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80`}>
            <span aria-hidden>🎁</span>
            <span>
              <span className="font-semibold text-white">{from}</span> sent you a Christmas card
            </span>
          </p>
        ) : null}

        {/* Ben in his Santa hat */}
        <div className={`${styles.rise} ${styles.ben} relative mb-6 h-28 w-28 sm:h-32 sm:w-32`} style={{ animationDelay: "0.1s" }}>
          <Image src="/beaver.png" alt="Ben the Beaver in a Santa hat" fill sizes="128px" className="object-contain invert" priority />
          <svg aria-hidden viewBox="0 0 100 80" className="absolute -top-[30%] left-[22%] w-[58%] -rotate-12">
            <path d="M8 62 C 20 20, 55 0, 86 18 C 70 22, 62 36, 60 62 Z" fill="#e11d48" />
            <path d="M60 62 C 62 40, 72 26, 86 18" fill="none" stroke="#be123c" strokeWidth="2" />
            <rect x="2" y="56" width="66" height="16" rx="8" fill="#fafafa" />
            <circle cx="88" cy="18" r="9" fill="#fafafa" />
          </svg>
        </div>

        <p className={`${styles.rise} text-xs font-semibold uppercase tracking-[0.3em] text-[#ff5f15]`} style={{ animationDelay: "0.2s" }}>
          Afehyia pa · Season&apos;s greetings
        </p>

        <h1 className={`${styles.rise} mt-4 leading-none`} style={{ animationDelay: "0.3s" }}>
          <span className="block font-[family-name:var(--font-imperial-script)] text-7xl text-white sm:text-8xl">Merry Christmas</span>
          {to ? <span className="font-accent mt-3 block text-4xl font-semibold text-[#ff5f15] sm:text-5xl">{to}</span> : null}
        </h1>

        <div className={`${styles.rise} mt-10 space-y-5 text-left text-lg leading-relaxed text-white/80 sm:text-center`} style={{ animationDelay: "0.45s" }}>
          <p>
            This year, you let us into your homes. You trusted us with your wiring, your taps, your AC in the heat of the
            afternoon, and every specialist came back talking about the kind people they met.
          </p>
          <p>So before the jollof, the carols and the fireworks, we just want to say <span className="font-accent font-semibold text-white">thank you</span>.</p>
          <p>
            May your lights stay on, your taps keep running, and your home be full of the people you love. And if something
            breaks over the holidays, rest. We&apos;re here.
          </p>
        </div>

        <p className={`${styles.rise} mt-10 text-white/60`} style={{ animationDelay: "0.6s" }}>
          With love,
          <span className="mt-1 block font-[family-name:var(--font-imperial-script)] text-4xl text-white">
            {from ? `${from} & everyone at Beagine` : "everyone at Beagine"}
          </span>
        </p>

        <SendCard initialFrom={to} />

        <Link href="/" className="mt-16 text-sm text-white/40 transition-colors hover:text-white/70">
          Beagine · Trusted specialists for every home
        </Link>
      </div>
    </main>
  );
}
