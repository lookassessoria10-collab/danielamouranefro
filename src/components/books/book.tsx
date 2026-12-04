import Image from "next/image";
import type { Book, BookTone } from "@/data/books";
import { cn } from "@/lib/utils";

const TONES: Record<BookTone, { bg: string; ink: string; accent: string }> = {
  laranja: { bg: "linear-gradient(160deg,#ff8a2b,#c85400)", ink: "#1c0f08", accent: "#3a1c12" },
  marrom: { bg: "linear-gradient(160deg,#6b3420,#3a1c12)", ink: "#f6f2ec", accent: "#ff8424" },
  areia: { bg: "linear-gradient(160deg,#ece7df,#cfc5bb)", ink: "#3a1c12", accent: "#e86a00" },
  grafite: { bg: "linear-gradient(160deg,#3c312b,#171311)", ink: "#f3eee8", accent: "#e86a00" },
  terracota: { bg: "linear-gradient(160deg,#c9653a,#7a3018)", ink: "#fff4ea", accent: "#ffd2a8" },
  creme: { bg: "linear-gradient(160deg,#fbf6ee,#e7ddd0)", ink: "#5a2b1b", accent: "#e86a00" },
};

/** Capa desenhada no estilo do Nefroflix, usada enquanto não há a imagem da capa real. */
function DesignedCover({ book }: { book: Book }) {
  const t = TONES[book.tone];
  return (
    <div className="absolute inset-0 flex flex-col p-[9%]" style={{ background: t.bg, color: t.ink }}>
      <span className="h-[3px] w-[28%] rounded-full" style={{ background: t.accent }} aria-hidden />
      <span className="mt-[14%] text-[clamp(1rem,7.5cqw,1.6rem)] font-extrabold leading-[1.02] tracking-[-0.03em] [overflow-wrap:anywhere]">
        {book.title}
      </span>
      <span className="mt-auto text-[clamp(0.62rem,4.2cqw,0.8rem)] font-bold uppercase tracking-[0.14em] opacity-80">
        {book.author}
      </span>
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-[18%] -right-[22%] size-[70%] rounded-full opacity-25"
        style={{ border: `2px solid ${t.accent}` }}
      />
    </div>
  );
}

/** Livro em 3D: capa, lombada e páginas; endireita e sobe ao passar o mouse. */
export function BookObject({ book, priority = false, className }: { book: Book; priority?: boolean; className?: string }) {
  return (
    <div className={cn("nf-book [container-type:inline-size]", className)}>
      <div className="nf-book__body">
        <span className="nf-book__spine" aria-hidden />
        <span className="nf-book__pages" aria-hidden />
        <div className="nf-book__cover">
          {book.cover ? (
            <Image
              src={book.cover}
              alt={`Capa de “${book.title}”, de ${book.author}`}
              fill
              priority={priority}
              sizes="(min-width: 1024px) 200px, (min-width: 640px) 180px, 40vw"
              className="object-cover"
            />
          ) : (
            <>
              <span className="sr-only">
                {book.title}, de {book.author}
              </span>
              <DesignedCover book={book} />
            </>
          )}
          <span className="nf-book__shine" aria-hidden />
        </div>
      </div>
    </div>
  );
}
