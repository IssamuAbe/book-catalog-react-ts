import type { Book } from "../types/Book";

const API_URL = "https://crudcrud.com/api/40a648fd75d146d8a1e2aa40013e3f88/livros";

export const getBooks = async (): Promise<Book[]> => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Erro ao buscar livros");
  }

  return response.json();
};

export const createBook = async (
  book: Omit<Book, "_id">
): Promise<Book> => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(book),
  });

  if (!response.ok) {
    throw new Error("Erro ao criar livro");
  }

  return response.json();
};

export const deleteBook = async (id: string): Promise<void> => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Erro ao deletar livro");
  }
};