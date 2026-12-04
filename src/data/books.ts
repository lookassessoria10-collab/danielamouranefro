/**
 * ESTANTE — sugestões de leitura do Nefroflix.
 *
 * Para adicionar um livro, copie uma linha e troque o id, o título e o autor.
 * - Capa: salve a imagem em public/livros/<id>.jpg e acrescente `capa: true`.
 *   Sem capa, o site desenha uma capa no estilo do Nefroflix.
 * - Livro de uma série: `serie: "Nome da série", volume: 1`.
 * - Série inteira indicada como um item só: `colecao: true` (o título é o nome da série;
 *   a capa, se houver, é a do primeiro volume).
 * A página organiza a estante pela inicial do autor, em ordem alfabética.
 */

type Entry = {
  /** Identificador estável, usado no nome do arquivo da capa. */
  id: string;
  title: string;
  author: string;
  capa?: boolean;
  serie?: string;
  volume?: number;
  colecao?: boolean;
};

const entries: Entry[] = [
  { id: "a-vida-e-muito-curta", title: "A vida é muito curta", author: "Abby Jimenez", capa: true },
  { id: "para-sempre-seu", title: "Para sempre seu", author: "Abby Jimenez", capa: true },
  { id: "parte-do-seu-mundo", title: "Parte do seu mundo", author: "Abby Jimenez", capa: true },
  { id: "morte-no-nilo", title: "Morte no Nilo", author: "Agatha Christie", capa: true },
  { id: "a-cidadela", title: "A cidadela", author: "A. J. Cronin", capa: true },
  { id: "o-conde-de-monte-cristo", title: "O conde de Monte Cristo", author: "Alexandre Dumas", capa: true },
  { id: "a-paciente-silenciosa", title: "A paciente silenciosa", author: "Alex Michaelides", capa: true },
  { id: "o-diario-de-anne-frank", title: "O diário de Anne Frank", author: "Anne Frank", capa: true },
  { id: "um-estudo-em-vermelho", title: "Um estudo em vermelho", author: "Arthur Conan Doyle", serie: "Sherlock Holmes", volume: 1, capa: true },
  { id: "o-signo-dos-quatro", title: "O signo dos quatro", author: "Arthur Conan Doyle", serie: "Sherlock Holmes", volume: 2, capa: true },
  { id: "o-cao-dos-baskervilles", title: "O cão dos Baskervilles", author: "Arthur Conan Doyle", serie: "Sherlock Holmes", volume: 3, capa: true },
  { id: "o-vale-do-medo", title: "O vale do medo", author: "Arthur Conan Doyle", serie: "Sherlock Holmes", volume: 4, capa: true },
  { id: "tudo-e-rio", title: "Tudo é rio", author: "Carla Madeira", capa: true },
  { id: "um-verao-radiante", title: "Um verão radiante", author: "Carley Fortune", capa: true },
  { id: "verity", title: "Verity", author: "Colleen Hoover", capa: true },
  { id: "flores-para-algernon", title: "Flores para Algernon", author: "Daniel Keyes", capa: true },
  { id: "a-bailarina-de-auschwitz", title: "A bailarina de Auschwitz", author: "Edith Eva Eger", capa: true },
  { id: "o-morro-dos-ventos-uivantes", title: "O morro dos ventos uivantes", author: "Emily Brontë", capa: true },
  { id: "o-que-dizem-seus-olhos", title: "O que dizem seus olhos", author: "Florencia Bonelli", capa: true },
  { id: "a-metamorfose", title: "A metamorfose", author: "Franz Kafka", capa: true },
  { id: "a-empregada", title: "A empregada", author: "Freida McFadden", colecao: true, capa: true },
  { id: "nunca-minta", title: "Nunca minta", author: "Freida McFadden", capa: true },
  { id: "o-amor-nos-tempos-do-colera", title: "O amor nos tempos do cólera", author: "Gabriel García Márquez", capa: true },
  { id: "1984", title: "1984", author: "George Orwell", capa: true },
  { id: "a-revolucao-dos-bichos", title: "A revolução dos bichos", author: "George Orwell", capa: true },
  { id: "o-sol-e-para-todos", title: "O sol é para todos", author: "Harper Lee", capa: true },
  { id: "a-crisalida-dourada", title: "A crisálida dourada", author: "Helena Lopes", capa: true },
  { id: "violeta", title: "Violeta", author: "Isabel Allende", capa: true },
  { id: "torto-arado", title: "Torto arado", author: "Itamar Vieira Junior", capa: true },
  { id: "orgulho-e-preconceito", title: "Orgulho e preconceito", author: "Jane Austen", capa: true },
  { id: "a-loucura-do-mel", title: "A loucura do mel", author: "Jennifer Finney Boylan e Jodi Picoult", capa: true },
  { id: "a-verdade-sobre-o-caso-harry-quebert", title: "A verdade sobre o caso Harry Quebert", author: "Joël Dicker", capa: true },
  { id: "o-boneco-de-neve", title: "O boneco de neve", author: "Jo Nesbø", capa: true },
  { id: "capitaes-da-areia", title: "Capitães da Areia", author: "Jorge Amado", capa: true },
  { id: "ensaio-sobre-a-cegueira", title: "Ensaio sobre a cegueira", author: "José Saramago", capa: true },
  { id: "trilogia-o-seculo", title: "Trilogia O Século", author: "Ken Follett", colecao: true, capa: true },
  { id: "a-cidade-do-sol", title: "A cidade do sol", author: "Khaled Hosseini", capa: true },
  { id: "o-rouxinol", title: "O rouxinol", author: "Kristin Hannah", capa: true },
  { id: "o-livro-dos-nomes-perdidos", title: "O livro dos nomes perdidos", author: "Kristin Harmel", capa: true },
  { id: "a-tranca", title: "A trança", author: "Laetitia Colombani", capa: true },
  { id: "exodus", title: "Exodus", author: "Leon Uris", capa: true },
  { id: "adeus-china", title: "Adeus, China", author: "Li Cunxin", capa: true },
  { id: "os-irmaos-trewlove", title: "Os irmãos Trewlove", author: "Lorraine Heath", colecao: true, capa: true },
  { id: "as-brumas-de-avalon", title: "As brumas de Avalon", author: "Marion Zimmer Bradley", colecao: true, capa: true },
  { id: "o-poderoso-chefao", title: "O poderoso chefão", author: "Mario Puzo", capa: true },
  { id: "herdeiras-do-mar", title: "Herdeiras do mar", author: "Mary Lynn Bracht", capa: true },
  { id: "a-biblioteca-da-meia-noite", title: "A biblioteca da meia-noite", author: "Matt Haig", capa: true },
  { id: "a-amendoeira", title: "A amendoeira", author: "Michelle Cohen Corasanti", capa: true },
  { id: "um-homem-de-sorte", title: "Um homem de sorte", author: "Nicholas Sparks", capa: true },
  { id: "o-fisico", title: "O físico", author: "Noah Gordon", serie: "O físico", volume: 1, capa: true },
  { id: "xama", title: "Xamã", author: "Noah Gordon", serie: "O físico", volume: 2, capa: true },
  { id: "trilogia-da-gratidao", title: "Trilogia da Gratidão", author: "Nora Roberts", colecao: true, capa: true },
  { id: "o-retrato-de-dorian-gray", title: "O retrato de Dorian Gray", author: "Oscar Wilde", capa: true },
  { id: "sete-veroes", title: "Sete verões", author: "Paige Toon", capa: true },
  { id: "as-cronicas-de-jupiter", title: "As crônicas de Júpiter", author: "Patrícia Criado", colecao: true, capa: true },
  { id: "as-tres-marias", title: "As três Marias", author: "Rachel de Queiroz", capa: true },
  { id: "o-quinze", title: "O quinze", author: "Rachel de Queiroz", capa: true },
  { id: "uma-familia-feliz", title: "Uma família feliz", author: "Raphael Montes", capa: true },
  { id: "the-empyrean", title: "The Empyrean", author: "Rebecca Yarros", colecao: true, capa: true },
  { id: "tudo-o-que-deixamos-inacabado", title: "Tudo o que deixamos inacabado", author: "Rebecca Yarros", capa: true },
  { id: "um-caso-improvavel", title: "Um caso improvável", author: "Rebecca Yarros", capa: true },
  { id: "a-guerra-da-papoula", title: "A guerra da papoula", author: "R. F. Kuang", capa: true },
  { id: "o-massacre-da-familia-hope", title: "O massacre da família Hope", author: "Riley Sager", capa: true },
  { id: "extraordinario", title: "Extraordinário", author: "R. J. Palacio", capa: true },
  { id: "cidade-da-lua-crescente", title: "Cidade da Lua Crescente", author: "Sarah J. Maas", colecao: true, capa: true },
  { id: "corte-de-espinhos-e-rosas", title: "Corte de espinhos e rosas", author: "Sarah J. Maas", colecao: true, capa: true },
  { id: "trono-de-vidro", title: "Trono de vidro", author: "Sarah J. Maas", colecao: true, capa: true },
  { id: "para-nova-york-com-amor", title: "Para Nova York, com amor", author: "Sarah Morgan", colecao: true, capa: true },
  { id: "anjo-da-escuridao", title: "Anjo da escuridão", author: "Sidney Sheldon", capa: true },
  { id: "em-busca-de-um-novo-amanha", title: "Em busca de um novo amanhã", author: "Sidney Sheldon", capa: true },
  { id: "millennium", title: "Millennium", author: "Stieg Larsson", colecao: true, capa: true },
  { id: "a-livraria-dos-achados-e-perdidos", title: "A livraria dos achados e perdidos", author: "Susan Wiggs", capa: true },
  { id: "medico-de-homens-e-de-almas", title: "Médico de homens e de almas", author: "Taylor Caldwell", capa: true },
  { id: "os-sete-maridos-de-evelyn-hugo", title: "Os sete maridos de Evelyn Hugo", author: "Taylor Jenkins Reid", capa: true },
  { id: "agua-fresca-para-as-flores", title: "Água fresca para as flores", author: "Valérie Perrin", capa: true },
];

export type BookTone = "laranja" | "marrom" | "areia" | "grafite" | "terracota" | "creme";
const TONE_CYCLE: BookTone[] = ["terracota", "grafite", "areia", "marrom", "laranja", "creme"];

export type Book = {
  id: string;
  title: string;
  author: string;
  /** Caminho da capa em /public, quando há imagem. */
  cover?: string;
  /** Cor da capa desenhada, quando não há imagem. */
  tone: BookTone;
  series?: string;
  volume?: number;
  /** Item que representa uma série inteira. */
  collection: boolean;
};

const collator = new Intl.Collator("pt-BR", { sensitivity: "base", numeric: true });

/** Todos os livros, em ordem alfabética de autor e, dentro do autor, na ordem da lista. */
export const books: Book[] = entries
  .map((e, i) => ({ e, i }))
  .sort((a, b) => collator.compare(a.e.author, b.e.author) || a.i - b.i)
  .map(({ e, i }) => ({
    id: e.id,
    title: e.title,
    author: e.author,
    cover: e.capa ? `/livros/${e.id}.jpg` : undefined,
    tone: TONE_CYCLE[i % TONE_CYCLE.length],
    series: e.serie,
    volume: e.volume,
    collection: Boolean(e.colecao),
  }));

/** Inicial usada para organizar a estante (sem acento). */
export function initialOf(author: string) {
  return author.normalize("NFD").replace(/[̀-ͯ]/g, "").charAt(0).toUpperCase();
}

/** Livros agrupados pela inicial do autor. */
export function booksByInitial(list: Book[] = books) {
  const map = new Map<string, Book[]>();
  for (const b of list) {
    const k = initialOf(b.author);
    map.set(k, [...(map.get(k) ?? []), b]);
  }
  return [...map.entries()].map(([letter, items]) => ({ letter, books: items }));
}

export const authorCount = new Set(books.map((b) => b.author)).size;
