import { useEffect, useState } from "react";
import type { Book } from "./types/Book";
import { BookForm } from "./components/BookForm";
import { BookList } from "./components/BookList";
import { getBooks, createBook, deleteBook } from "./services/api";

function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async () => {
    try {
      const data = await getBooks();
      setBooks(data);
    } catch (err) {
      setError("Erro ao carregar livros");
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (book: Omit<Book, "_id">) => {
    try {
      const newBook = await createBook(book);
      setBooks((prev) => [...prev, newBook]);
    } catch {
      setError("Erro ao adicionar livro");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteBook(id);
      setBooks((prev) => prev.filter((b) => b._id !== id));
    } catch {
      setError("Erro ao remover livro");
    }
  };

  if (loading) return <p>Carregando...</p>;
  if (error) return <p>{error}</p>;

  return (
  <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 flex justify-center items-start py-10">
    <div className="w-full max-w-2xl">
      
      <h1 className="text-4xl font-bold text-center mb-8">
        📚 Catálogo de Livros
      </h1>

      <div className="bg-white p-6 rounded-2xl shadow-md mb-6">
        <BookForm onAdd={handleAdd} />
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-md">
        <BookList books={books} onDelete={handleDelete} />
      </div>

    </div>
  </div>
);
}

export default App;
