import type { Book } from "../types/Book";
import { BookItem } from "./BookItem";

interface Props {
  books: Book[];
  onDelete: (id: string) => void;
}

export function BookList({ books, onDelete }: Props) {
  if (books.length === 0) {
    return <p>Nenhum livro cadastrado.</p>;
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Seus livros</h2>

      {books.map((book) => (
        <BookItem
          key={book._id}
          book={book}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}