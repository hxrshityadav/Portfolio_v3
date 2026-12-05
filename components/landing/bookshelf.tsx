import { BookshelfLazy } from "@/components/landing/bookshelf-lazy";
import { bookshelfConfig } from "@/config/books";
import type { Book } from "@/config/types";

export function Bookshelf({ books }: { books: Book[] }) {
  return (
    <section
      className="cv-auto"
      aria-labelledby="bookshelf-heading"
    >
      <h2 id="bookshelf-heading" className="section-heading">{bookshelfConfig.title}</h2>
      <BookshelfLazy
        books={books}
        defaultBookId={bookshelfConfig.defaultBookId}
        label={bookshelfConfig.title}
        emptyMessage={bookshelfConfig.empty}
        coverUnavailableMessage={bookshelfConfig.coverUnavailable}
        revealOnScroll
      />
    </section>
  );
}
