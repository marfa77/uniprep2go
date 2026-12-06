import Image from "next/image";
import type { Deck } from "@/lib/decks";

type SampleCard = Deck["sampleCards"][number];

type DeckSampleCardProps = {
  card: SampleCard;
  format: Deck["format"];
};

function AudioLine({ label, src }: { label?: string; src: string }) {
  return (
    <div className="mt-4 space-y-2">
      {label ? (
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#8a7d68]">{label}</p>
      ) : null}
      <audio className="h-10 w-full" controls preload="metadata" src={src}>
        Your browser does not support the audio element.
      </audio>
    </div>
  );
}

/**
 * One sample card or PDF excerpt. Anki screenshots are tall phone captures (about 1000×2160), so they
 * render at up to 380px wide — the smallest width where card text stays readable — and open full size
 * on click. Front/back text sits beside the screenshot on desktop.
 */
export function DeckSampleCard({ card, format }: DeckSampleCardProps) {
  if (format === "PDF") {
    return (
      <article className="overflow-hidden rounded-3xl border border-[#18140f]/15 bg-[#fffaf0]">
        <div className="border-b border-[#18140f]/10 p-5 sm:p-6">
          <h3 className="text-xl font-semibold leading-tight">{card.question}</h3>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#5f5749]">{card.answer}</p>
        </div>
        {card.imageUrl ? (
          <div className="flex max-h-[700px] items-start justify-center overflow-hidden bg-[#f6efe8] p-3 sm:p-5">
            <Image
              alt={`PDF preview: ${card.question}`}
              className="h-auto w-full rounded-2xl"
              height={1780}
              sizes="(max-width: 1024px) 100vw, 896px"
              src={card.imageUrl}
              width={2200}
            />
          </div>
        ) : null}
      </article>
    );
  }

  return (
    <article
      className={`overflow-hidden rounded-3xl border border-[#18140f]/15 bg-[#fffaf0]${
        card.imageUrl ? " sm:grid sm:grid-cols-[minmax(0,380px)_1fr]" : ""
      }`}
    >
      {card.imageUrl ? (
        <div className="flex items-start justify-center bg-[#f6efe8] p-3 sm:p-4">
          <a
            aria-label={`Open sample card full size: ${card.question}`}
            className="block w-full max-w-[380px]"
            href={card.imageUrl}
            rel="noopener"
            target="_blank"
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- static webp captures, sized by CSS */}
            <img
              alt={`Sample Anki card: ${card.question}`}
              className="h-auto w-full rounded-xl"
              decoding="async"
              loading="lazy"
              src={card.imageUrl}
            />
          </a>
        </div>
      ) : (
        <div className="flex min-h-48 items-center justify-center bg-gradient-to-br from-[#f4dccf] via-[#fff8f0] to-[#f6efe8] px-6 py-10 text-center">
          <p className="text-2xl font-semibold text-[#18140f]">{card.question}</p>
        </div>
      )}
      <div className="space-y-4 p-5">
        <p className="text-xs uppercase tracking-[0.14em] text-muted">Front</p>
        <h3 className="text-lg">{card.question}</h3>
        <p className="text-xs uppercase tracking-[0.14em] text-muted">Back</p>
        <p className="text-sm leading-7 text-muted">{card.answer}</p>
        {card.imageUrl ? (
          <p className="text-xs text-[#7a6e5a]">Click the card to open it full size.</p>
        ) : null}
        {card.audioUrl ? <AudioLine src={card.audioUrl} /> : null}
        {card.audioUrlEs ? <AudioLine label="Spanish audio" src={card.audioUrlEs} /> : null}
        {card.audioUrlIt ? <AudioLine label="Italian audio" src={card.audioUrlIt} /> : null}
      </div>
    </article>
  );
}
