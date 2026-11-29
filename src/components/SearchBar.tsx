"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AiOutlineSearch, AiOutlineClose, AiOutlineClockCircle } from "react-icons/ai";
import { HiOutlineMenu } from "react-icons/hi";
import { searchBooks } from "@/lib/api";
import { useDebounce } from "@/hooks/useDebounce";
import { useAudioDuration } from "@/hooks/useAudioDuration";
import { formatTime } from "@/lib/format";
import { useAppDispatch } from "@/redux/store";
import { toggleSidebar } from "@/redux/modalSlice";
import type { Book } from "@/types/book";

export default function SearchBar() {
  const dispatch = useAppDispatch();
  const [query, setQuery] = useState("");
  const debounced = useDebounce(query.trim(), 300);

  // Results remember which search they belong to, so "loading" can be derived:
  // we're loading whenever the latest debounced query has no results yet.
  const [results, setResults] = useState<{ query: string; books: Book[] } | null>(null);

  useEffect(() => {
    if (!debounced) return;
    let cancelled = false; // ignore responses that arrive after a newer search started
    searchBooks(debounced)
      .then((books) => {
        if (!cancelled) setResults({ query: debounced, books });
      })
      .catch(() => {
        if (!cancelled) setResults({ query: debounced, books: [] });
      });
    return () => {
      cancelled = true;
    };
  }, [debounced]);

  const showDropdown = query.trim() !== "";
  const loading = showDropdown && results?.query !== debounced;
  const books = results?.query === debounced ? results.books : [];

  return (
    <div className="search__background">
      <div className="search__wrapper">
        <div className="search__content">
          <div className="search">
            <div className="search__input--wrapper">
              <input
                className="search__input"
                type="text"
                placeholder="Search for books"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <div className="search__icon">
                {query ? (
                  <AiOutlineClose onClick={() => setQuery("")} style={{ cursor: "pointer" }} />
                ) : (
                  <AiOutlineSearch />
                )}
              </div>
            </div>
          </div>
          <div className="sidebar__toggle--btn" onClick={() => dispatch(toggleSidebar())}>
            <HiOutlineMenu />
          </div>
        </div>

        {showDropdown && (
          <div className="search__books--wrapper">
            {loading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <div className="search__book--skeleton" key={i} />
              ))
            ) : books.length === 0 ? (
              <div className="search__empty">No books found</div>
            ) : (
              books.map((book) => (
                <SearchResult key={book.id} book={book} onSelect={() => setQuery("")} />
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// Its own component so each result can call the duration hook
function SearchResult({ book, onSelect }: { book: Book; onSelect: () => void }) {
  const duration = useAudioDuration(book.audioLink);
  return (
    <Link href={`/book/${book.id}`} className="search__book--link" onClick={onSelect}>
      <figure className="search__book--image-wrapper">
        <img className="search__book--image" src={book.imageLink} alt={book.title} />
      </figure>
      <div>
        <div className="search__book--title">{book.title}</div>
        <div className="search__book--author">{book.author}</div>
        <div className="search__book--duration">
          <AiOutlineClockCircle />
          <span>{formatTime(duration)}</span>
        </div>
      </div>
    </Link>
  );
}
