import type { Metadata } from "next";
import { BookObject } from "@/components/books/book";
import { Bookshelf } from "@/components/books/bookshelf";
import { MetaChip } from "@/components/page-header";
import { authorCount, books } from "@/data/books";
import { pluralize } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Leituras",
  description: "Sugestões de leitura do Nefroflix: livros organizados por autor.",
  alternates: { canonical: "/leituras" },
};

export default function ReadingPage() {
  // Destaque do topo: três capas da estante.
  const featured = ["torto-arado", "a-biblioteca-da-meia-noite", "os-sete-maridos-de-evelyn-hugo"]
    .map((id) => books.find((b) => b.id === id))
    .filter((b) => b !== undefined);
  const series = books.filter((b) => b.collection || b.series).length;

  return (
    <>
      <header className="relative isolate overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute -top-40 right-[10%] -z-10 h-[460px] w-[680px] rounded-full bg-orange/10 blur-[140px]" />
        <div className="shell grid items-center gap-10 pb-10 pt-28 md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] md:pb-16 md:pt-36">
          <div>
            <p className="rise eyebrow text-orange-bright">Sugestões de leitura</p>
            <h1 className="rise mt-3 text-display text-[2.8rem] text-snow sm:text-[3.8rem] lg:text-[4.6rem]" style={{ animationDelay: "60ms" }}>
              Estante Nefroflix
            </h1>
            <p className="rise mt-4 max-w-lg text-[1.05rem] leading-relaxed text-mist" style={{ animationDelay: "120ms" }}>
              Livros para ler além dos vídeos, em ordem alfabética de autor. A estante cresce aos poucos.
            </p>
            <div className="rise mt-6 flex flex-wrap gap-2" style={{ animationDelay: "180ms" }}>
              <MetaChip>{pluralize(books.length, "livro", "livros")}</MetaChip>
              <MetaChip>{pluralize(authorCount, "autor", "autores")}</MetaChip>
              <MetaChip>{pluralize(series, "item de série", "itens de séries")}</MetaChip>
            </div>
          </div>

          <div aria-hidden className="relative mx-auto hidden h-[340px] w-full max-w-[460px] sm:block">
            {featured.map((b, i) => (
              <div
                key={b.id}
                className="nf-float absolute top-1/2 w-[170px]"
                style={{
                  left: `${8 + i * 30}%`,
                  translate: "0 -50%",
                  rotate: `${(i - 1) * 7}deg`,
                  zIndex: i === 1 ? 2 : 1,
                  animationDelay: `${i * -2.3}s`,
                }}
              >
                <BookObject book={b} priority />
              </div>
            ))}
          </div>
        </div>
      </header>

      <Bookshelf />
    </>
  );
}
