import { useState } from "react";
import type { Book, BookStatus } from "../types/Book";

interface Props {
  onAdd: (book: Omit<Book, "_id">) => void;
}

export function BookForm({ onAdd }: Props) {
  const [title, setTitle] = useState<string>("");
  const [author, setAuthor] = useState<string>("");
  const [status, setStatus] = useState<BookStatus>("Não lido");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !author) return;

    onAdd({ title, author, status });

    setTitle("");
    setAuthor("");
    setStatus("Não lido");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
  <input
    className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
    placeholder="Título"
    value={title}
    onChange={(e) => setTitle(e.target.value)}
  />

  <input
    className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
    placeholder="Autor"
    value={author}
    onChange={(e) => setAuthor(e.target.value)}
  />

  <select
    className="border border-gray-300 p-3 rounded-lg"
    value={status}
    onChange={(e) => setStatus(e.target.value as BookStatus)}
  >
    <option value="Não lido">📖 Não lido</option>
    <option value="Lido">✅ Lido</option>
  </select>

  <button className="bg-blue-500 text-white p-3 rounded-lg font-semibold hover:bg-blue-600 transition">
    Adicionar Livro
  </button>
</form>
  );
}