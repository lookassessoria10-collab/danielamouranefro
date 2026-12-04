"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { Search, X } from "lucide-react";
import { BookObject } from "./book";
import { books, booksByInitial, type Book } from "@/data/books";
import { normalize } from "@/lib/search";
import { cn, pluralize } from "@/lib/utils";

type Filter = "todos" | "series";

/** Estante em ordem alfabética de autor, com busca, filtro de séries e índice de A a Z. */
export function Bookshelf() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("todos");

  const sections = useMemo(() => {
    const q = normalize(query);
    const list = books.filter(
      (b) =>
        (filter === "todos" || b.collection || b.series) &&
        (!q || normalize(`${b.title} ${b.author} ${b.series ?? ""}`).includes(q)),
    );
    return booksByInitial(list);
  }, [query, filter]);

  const total = sections.reduce((n, s) => n + s.books.length, 0);
  const seriesCount = books.filter((b) => b.collection || b.series).length;

  return (
    <section aria-label="Estante" className="shell pb-10">
      <div className="sticky top-14 z-20 -mx-(--gutter) bg-ink/85 px-(--gutter) py-3 backdrop-blur-md md:top-[76px] md:mx-0 md:rounded-full md:px-3">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <label className="flex h-11 flex-1 items-center gap-3 rounded-full bg-surface px-5 ring-1 ring-white/10 transition-shadow focus-within:ring-2 focus-within:ring-orange md:max-w-sm">
            <Search size={18} className="shrink-0 text-fog" aria-hidden />
            <span className="sr-only">Buscar livro, autor ou série</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar livro, autor ou série"
              className="h-full min-w-0 flex-1 bg-transparent font-medium text-snow placeholder:text-fog focus:outline-none [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button type="button" onClick={() => setQuery("")} aria-label="Limpar busca" className="text-fog hover:text-snow">
                <X size={16} aria-hidden />
              </button>
            )}
          </label>
          <div className="flex min-w-0 items-center gap-2">
            <div role="group" aria-label="Filtrar" className="flex shrink-0 gap-2">
              <Chip active={filter === "todos"} onClick={() => setFilter("todos")}>
                Todos
              </Chip>
              <Chip active={filter === "series"} onClick={() => setFilter(filter === "series" ? "todos" : "series")}>
                Séries <span className="ml-1.5 opacity-60">{seriesCount}</span>
              </Chip>
            </div>
            <nav aria-label="Autores de A a Z" className="no-scrollbar -mr-4 flex min-w-0 gap-1 overflow-x-auto pr-4 md:mr-0 md:pr-0">
              {sections.map((s) => (
                <a
                  key={s.letter}
                  href={`#letra-${s.letter}`}
                  className="grid size-9 shrink-0 place-items-center rounded-full text-sm font-bold text-mist transition-colors hover:bg-white/[0.08] hover:text-orange-bright"
                >
                  {s.letter}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </div>

      <p className="mt-5 text-sm text-fog" aria-live="polite">
        {pluralize(total, "livro", "livros")}
        {filter === "series" && " em séries"}
        {query && ` para “${query}”`}
      </p>

      {sections.map((s) => (
        <section key={`${s.letter}-${filter}-${query}`} id={`letra-${s.letter}`} aria-label={`Autores com ${s.letter}`} className="mt-10 scroll-mt-40 md:scroll-mt-36">
          <div className="flex items-center gap-4">
            <span aria-hidden className="text-display text-[3.2rem] leading-none text-transparent [-webkit-text-stroke:1.5px_var(--color-orange)]">
              {s.letter}
            </span>
            <span className="h-px flex-1 bg-white/[0.08]" />
            <span className="text-sm font-semibold text-fog">{pluralize(s.books.length, "livro", "livros")}</span>
          </div>
          <ul className="mt-7 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 sm:gap-x-8 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {s.books.map((b, i) => (
              <BookCard key={b.id} book={b} index={i} />
            ))}
          </ul>
        </section>
      ))}

      {total === 0 && (
        <p className="mt-10 rounded-2xl bg-surface px-6 py-10 text-center text-mist">Nenhum livro encontrado para “{query}”.</p>
      )}
    </section>
  );
}

function BookCard({ book, index }: { book: Book; index: number }) {
  const badge = book.series ? `${book.series} · ${book.volume}` : book.collection ? "Série" : null;
  return (
    <motion.li
      initial={{ opacity: 0, y: 28, rotate: -1.5 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: "0px 0px -40px 0px" }}
      transition={{ duration: 0.5, delay: (index % 6) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group min-w-0"
    >
      <BookObject book={book} />
      {badge && (
        <span className="mt-5 inline-flex rounded-full bg-orange/15 px-2.5 py-0.5 text-[0.7rem] font-bold uppercase tracking-[0.08em] text-orange-bright">
          {badge}
        </span>
      )}
      <h3 className={cn("font-bold leading-snug text-snow transition-colors group-hover:text-orange-bright", badge ? "mt-2" : "mt-5")}>
        {book.title}
      </h3>
      <p className="mt-0.5 text-sm text-fog">{book.author}</p>
    </motion.li>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "inline-flex h-9 shrink-0 items-center rounded-full px-4 text-sm font-semibold transition-colors",
        active ? "bg-snow text-ink" : "bg-white/[0.07] text-mist hover:bg-white/[0.12] hover:text-snow",
      )}
    >
      {children}
    </button>
  );
}
