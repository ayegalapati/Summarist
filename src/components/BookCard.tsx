"use client";

import Link from "next/link";
import { AiOutlineClockCircle, AiOutlineStar } from "react-icons/ai";
import { useAudioDuration } from "@/hooks/useAudioDuration";
import { formatTime } from "@/lib/format";
import Skeleton from "./Skeleton";
import type { Book } from "@/types/book";

export default function BookCard({ book }: { book: Book }) {
  const duration = useAudioDuration(book.audioLink);

  return (
    <Link href={`/book/${book.id}`} className="book">
      {book.subscriptionRequired && <div className="book__pill">Premium</div>}
      <figure className="book__image--wrapper">
        <img className="book__image" src={book.imageLink} alt={book.title} />
      </figure>
      <div className="book__title">{book.title}</div>
      <div className="book__author">{book.author}</div>
      <div className="book__sub--title">{book.subTitle}</div>
      <div className="book__details--wrapper">
        <div className="book__details">
          <AiOutlineClockCircle />
          <span>{formatTime(duration)}</span>
        </div>
        <div className="book__details">
          <AiOutlineStar />
          <span>{book.averageRating}</span>
        </div>
      </div>
    </Link>
  );
}

export function BookCardSkeleton() {
  return (
    <div className="book">
      <Skeleton height={172} style={{ marginBottom: 12 }} />
      <Skeleton height={18} style={{ marginBottom: 8 }} />
      <Skeleton width="60%" height={14} style={{ marginBottom: 8 }} />
      <Skeleton height={28} />
    </div>
  );
}
