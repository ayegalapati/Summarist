"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BsFillPlayFill } from "react-icons/bs";
import { getBooksByStatus } from "@/lib/api";
import { useAudioDuration } from "@/hooks/useAudioDuration";
import { formatDurationLong } from "@/lib/format";
import BookCard, { BookCardSkeleton } from "@/components/BookCard";
import Skeleton from "@/components/Skeleton";
import type { Book } from "@/types/book";

// The docs say "selected" returns a single book; handle an array too, just in case
const firstBook = (data: Book | Book[]): Book | null =>
  Array.isArray(data) ? data[0] ?? null : data;
const asArray = (data: Book | Book[]): Book[] => (Array.isArray(data) ? data : [data]);

export default function ForYouPage() {
  const [selected, setSelected] = useState<Book | null>(null);
  const [recommended, setRecommended] = useState<Book[]>([]);
  const [suggested, setSuggested] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      getBooksByStatus("selected"),
      getBooksByStatus("recommended"),
      getBooksByStatus("suggested"),
    ])
      .then(([sel, rec, sug]) => {
        setSelected(firstBook(sel));
        setRecommended(asArray(rec));
        setSuggested(asArray(sug));
      })
      .catch((err) => console.error("Failed to load books", err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="for-you">
      <div className="for-you__title">Selected just for you</div>
      {loading ? (
        <Skeleton height={180} style={{ maxWidth: 680, marginBottom: 24 }} />
      ) : (
        selected && <SelectedBook book={selected} />
      )}

      <div className="for-you__title">Recommended For You</div>
      <div className="for-you__sub--title">We think you&apos;ll like these</div>
      <BookRow books={recommended} loading={loading} />

      <div className="for-you__title">Suggested Books</div>
      <div className="for-you__sub--title">Browse those books</div>
      <BookRow books={suggested} loading={loading} />
    </div>
  );
}

function SelectedBook({ book }: { book: Book }) {
  const duration = useAudioDuration(book.audioLink);

  return (
    <Link href={`/book/${book.id}`} className="selected__book">
      <div className="selected__book--sub-title">{book.subTitle}</div>
      <div className="selected__book--line" />
      <div className="selected__book--content">
        <figure className="selected__book--image-wrapper">
          <img className="selected__book--image" src={book.imageLink} alt={book.title} />
        </figure>
        <div className="selected__book--text">
          <div className="selected__book--title">{book.title}</div>
          <div className="selected__book--author">{book.author}</div>
          <div className="selected__book--duration-wrapper">
            <div className="selected__book--icon">
              <BsFillPlayFill />
            </div>
            <div className="selected__book--duration">{formatDurationLong(duration)}</div>
          </div>
        </div>
      </div>
    </Link>
  );
}

function BookRow({ books, loading }: { books: Book[]; loading: boolean }) {
  return (
    <div className="for-you__recommended--books">
      {loading
        ? Array.from({ length: 5 }).map((_, i) => <BookCardSkeleton key={i} />)
        : books.map((book) => <BookCard key={book.id} book={book} />)}
    </div>
  );
}
