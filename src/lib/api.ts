import type { Book } from "@/types/book";

const BASE = "https://us-central1-summaristt.cloudfunctions.net";

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}/${path}`);
  if (!res.ok) throw new Error(`API error ${res.status}`);
  return res.json();
}

export const getBooksByStatus = (status: Book["status"]) =>
  get<Book[] | Book>(`getBooks?status=${status}`);

export const getBook = (id: string) => get<Book>(`getBook?id=${id}`);

export const searchBooks = (query: string) =>
  get<Book[]>(`getBooksByAuthorOrTitle?search=${encodeURIComponent(query)}`);