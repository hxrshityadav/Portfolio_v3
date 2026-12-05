import type { Book } from "@/config/types";

/**
 * The Bookshelf section on the home page.
 *
 * It stays hidden until `booksConfig` has at least one book. To add a book:
 * 1. Put its front cover and spine images in public/images/books/
 *    (e.g. clean-code.webp and clean-code-spine.webp).
 * 2. Add an entry below. `spine.width` and `spine.height` set the book's
 *    display size. Artwork can use higher resolution at the same ratio.
 *
 * Example:
 * {
 *   id: "clean-code",
 *   title: "Clean Code",
 *   author: "Robert C. Martin",
 *   cover: { src: "/images/books/clean-code.webp", width: 1000, height: 1500, alt: "Clean Code cover" },
 *   sourceUrl: "https://www.oreilly.com/library/view/clean-code-a/9780136083238/",
 *   coverSourceUrl: "https://…",   // where the cover image came from
 *   spine: { src: "/images/books/clean-code-spine.webp", width: 30, height: 250 },
 *   order: 0,
 * }
 */
export const bookshelfConfig = {
  title: "Bookshelf",
  href: "/#bookshelf",
  /** Book open by default; null starts with every book closed. */
  defaultBookId: "48-laws-of-power",
  coverUnavailable: "Cover unavailable",
  empty: "More books will find their way here.",
  /** Margin note beside the shelf. Keep it true to the list. */
  note: "Books I keep\ncoming back to",
};

export const booksConfig: Book[] = [
  {
    id: "atomic-habits",
    title: "Atomic Habits",
    author: "James Clear",
    cover: {
      src: "/images/books/atomic-habits.webp",
      width: 298,
      height: 450,
      alt: "Cover of Atomic Habits",
    },
    sourceUrl: "https://www.penguinrandomhouse.com/books/543993/atomic-habits-by-james-clear/",
    coverSourceUrl: "https://images3.penguinrandomhouse.com/cover/9780735211292",
    spine: { src: "/images/books/atomic-habits-spine.webp", width: 29, height: 252 },
    order: 1,
  },
  {
    id: "48-laws-of-power",
    title: "The 48 Laws of Power",
    author: "Robert Greene",
    cover: {
      src: "/images/books/48-laws-of-power.webp",
      width: 316,
      height: 450,
      alt: "Cover of The 48 Laws of Power",
    },
    sourceUrl: "https://www.penguinrandomhouse.com/books/330912/the-48-laws-of-power-by-robert-greene/9780140280197/",
    coverSourceUrl: "https://images1.penguinrandomhouse.com/cover/9780140280197",
    spine: { src: "/images/books/48-laws-of-power-spine.webp", width: 43, height: 278 },
    order: 2,
  },
  {
    id: "shoe-dog",
    title: "Shoe Dog",
    author: "Phil Knight",
    cover: {
      src: "/images/books/shoe-dog.webp",
      width: 265,
      height: 400,
      alt: "Cover of Shoe Dog",
    },
    sourceUrl: "https://www.simonandschuster.com/books/Shoe-Dog/Phil-Knight/9781501135910",
    coverSourceUrl: "https://d28hgpri8am2if.cloudfront.net/book_images/onix/cvr9781501135910/shoe-dog-9781501135910_lg.jpg",
    spine: { src: "/images/books/shoe-dog-spine.webp", width: 35, height: 260 },
    order: 3,
  },
  {
    id: "book-of-elon",
    title: "The Book of Elon",
    author: "Eric Jorgenson",
    cover: {
      src: "/images/books/book-of-elon.webp",
      width: 388,
      height: 600,
      alt: "Cover of The Book of Elon",
    },
    sourceUrl: "https://harpercollins.co.in/product/the-book-of-elon-a-guide-to-purpose-and-success/",
    coverSourceUrl: "https://harpercollins.co.in/wp-content/uploads/2026/07/61-hb82q3oL._SL1500_.jpg",
    spine: { src: "/images/books/book-of-elon-spine.webp", width: 34, height: 266 },
    order: 4,
  },
  {
    id: "steve-jobs",
    title: "Steve Jobs",
    author: "Walter Isaacson",
    cover: {
      src: "/images/books/steve-jobs.webp",
      width: 263,
      height: 400,
      alt: "Cover of Steve Jobs",
    },
    sourceUrl: "https://www.simonandschuster.com/books/Steve-Jobs/Walter-Isaacson/9781451648539",
    coverSourceUrl: "https://d28hgpri8am2if.cloudfront.net/book_images/onix/cvr9781451648539/steve-jobs-9781451648539_lg.jpg",
    spine: { src: "/images/books/steve-jobs-spine.webp", width: 44, height: 286 },
    order: 5,
  },
  {
    id: "subtle-art",
    title: "The Subtle Art of Not Giving a F*ck",
    author: "Mark Manson",
    cover: {
      src: "/images/books/subtle-art.webp",
      width: 400,
      height: 600,
      alt: "Cover of The Subtle Art of Not Giving a F*ck",
    },
    sourceUrl: "https://www.harpercollins.com/products/the-subtle-art-of-not-giving-a-fck-mark-manson",
    coverSourceUrl: "https://i.harperapps.com/covers/9780062457714/y648.jpg",
    spine: { src: "/images/books/subtle-art-spine.webp", width: 34, height: 242 },
    order: 6,
  },
  {
    id: "psychology-of-money",
    title: "The Psychology of Money",
    author: "Morgan Housel",
    cover: {
      src: "/images/books/psychology-of-money.webp",
      width: 307,
      height: 500,
      alt: "Cover of The Psychology of Money",
    },
    sourceUrl: "https://www.harriman-house.com/authors/morgan-housel/the-psychology-of-money/9780857197689",
    coverSourceUrl: "https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg?default=false",
    spine: { src: "/images/books/psychology-of-money-spine.webp", width: 33, height: 254 },
    order: 7,
  },
  {
    id: "meditations",
    title: "Meditations",
    author: "Marcus Aurelius",
    cover: {
      src: "/images/books/meditations.webp",
      width: 293,
      height: 450,
      alt: "Cover of Meditations",
    },
    sourceUrl: "https://www.penguinrandomhouse.com/books/6367/meditations-by-marcus-aurelius/",
    coverSourceUrl: "https://images3.penguinrandomhouse.com/cover/9780812968255",
    spine: { src: "/images/books/meditations-spine.webp", width: 34, height: 254 },
    order: 8,
  },
  {
    id: "if-anyone-builds-it",
    title: "If Anyone Builds It, Everyone Dies",
    author: "Eliezer Yudkowsky and Nate Soares",
    cover: {
      src: "/images/books/if-anyone-builds-it.webp",
      width: 387,
      height: 600,
      alt: "Cover of If Anyone Builds It, Everyone Dies",
    },
    sourceUrl: "https://www.hachettebookgroup.com/titles/eliezer-yudkowsky/if-anyone-builds-it-everyone-dies/9780316595643/",
    coverSourceUrl: "https://www.hachettebookgroup.com/wp-content/uploads/2025/12/9780316595643.jpg?w=413",
    spine: { src: "/images/books/if-anyone-builds-it-spine.webp", width: 34, height: 254 },
    order: 9,
  },
  {
    id: "habit-of-winning",
    title: "The Habit of Winning",
    author: "Prakash Iyer",
    cover: {
      src: "/images/books/habit-of-winning.webp",
      width: 409,
      height: 600,
      alt: "Cover of The Habit of Winning",
    },
    sourceUrl: "https://www.penguin.co.in/book/the-habit-of-winning/",
    coverSourceUrl: "https://www.penguin.co.in/wp-content/uploads/2026/09/9780143068280.jpg",
    spine: { src: "/images/books/habit-of-winning-spine.webp", width: 30, height: 252 },
    order: 10,
  },
];

export function getEnabledBooks(): Book[] {
  return booksConfig
    .filter((book) => book.enabled !== false)
    .sort((a, b) => a.order - b.order);
}
