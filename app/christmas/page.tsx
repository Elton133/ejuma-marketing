import type { Metadata } from "next";
import { Lora } from "next/font/google";
import Image from "next/image";
import { CHRISTMAS_PATH, cleanName } from "@/lib/christmas";
import { CardActions, SendCard } from "./SendCard";
import { Tree } from "./Tree";
import styles from "./christmas.module.css";

const lora = Lora({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"] });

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

export default async function ChristmasPage({ searchParams }: Props) {
  const query = await searchParams;
  const to = cleanName(query.to);
  const from = cleanName(query.from);

  return (
    <main className={`${styles.page} relative min-h-screen overflow-hidden text-white`}>
      <div className="relative z-10 mx-auto flex max-w-md flex-col items-center px-5 pb-16 pt-24 sm:pt-28">
        {from ? (
          <p className={`${styles.rise} mb-4 text-center text-sm text-white/85`}>
            <span className="font-semibold text-white">{from}</span> sent you a Christmas card 🎁
          </p>
        ) : null}

        {/* The card */}
        <article className={`${styles.card} ${lora.className} w-full rounded-[28px] px-6 pb-6 pt-7 text-center text-[#2b2523] sm:px-10`}>
          {to ? <p className="mb-1 text-xs font-medium uppercase tracking-[0.25em] text-[#B3122E]">For {to}</p> : null}

          <Tree className="mx-auto w-40 sm:w-48" />

          <p className="mx-auto mt-2 max-w-[19rem] text-[1.15rem] italic leading-snug">
            &ldquo;Once in our world, a stable had something in it that was bigger than our whole world.&rdquo;
          </p>
          <p className="mt-1.5 text-[11px] uppercase tracking-[0.2em] text-[#2b2523]/50">C.S. Lewis</p>

          <p aria-hidden className="my-3 text-sm text-[#B3122E]">✦</p>

          <div className="mx-auto max-w-[19rem] space-y-1 text-[15px] leading-relaxed text-[#2b2523]/85">
            <p>May your Christmas be filled with love, laughter, and joy.</p>
            <p>Merry Christmas to you 🎉🎉</p>
            <p>Have a beautiful holiday season!</p>
          </div>

          {from ? (
            <p className="mt-4 text-sm text-[#2b2523]/60">
              With love,
              <span className="mt-1 block font-[family-name:var(--font-imperial-script)] text-3xl text-[#2b2523]">{from}</span>
            </p>
          ) : null}

          <div className="mt-5 flex justify-center border-t border-[#2b2523]/10 pt-4">
            <Image src="/beagine-logo-dark.png" alt="Beagine" width={735} height={213} className="h-6 w-auto" />
          </div>
        </article>

        <CardActions to={to} from={from} />
        <SendCard initialFrom={to} />
      </div>
    </main>
  );
}
