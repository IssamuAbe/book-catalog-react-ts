import type { Book } from "../types/Book";

interface Props {
  book: Book;
  onDelete: (id: string) => void;
}

export function BookItem({ book, onDelete }: Props) {
  return (
    <div className="flex justify-between items-center border-b py-4">
  <div>
    <h3 className="font-semibold text-lg">{book.title}</h3>
    <p className="text-gray-500 text-sm">{book.author}</p>
    <span className="text-sm">
      {book.status === "Lido" ? "✅ Lido" : "📖 Não lido"}
    </span>
  </div>

  <button
    onClick={() => book._id && onDelete(book._id)}
    className="bg-red-500 text-white px-4 py-1 rounded-lg hover:bg-red-600 transition"
  >
    Remover
  </button>
</div>
  );
}