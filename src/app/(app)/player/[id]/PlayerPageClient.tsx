"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getBook } from "@/lib/api";
import { useAppSelector } from "@/redux/store";
import AudioPlayer from "@/components/AudioPlayer";
import Skeleton from "@/components/Skeleton";
import type { Book } from "@/types/book";

export default function PlayerPageClient() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const user = useAppSelector((state) => state.user);
  const [data, setData] = useState<{ id: string; book: Book | null } | null>(null);

  useEffect(() => {
    let cancelled = false;
    getBook(id)
      .then((book) => !cancelled && setData({ id, book }))
      .catch(() => !cancelled && setData({ id, book: null }));
    return () => {
      cancelled = true;
    };
  }, [id]);

  const book = data && data.id === id ? data.book : undefined;

  // Someone typing /player/<premium id> directly still has to be subscribed
  useEffect(() => {
    if (!book || user.loading || user.planLoading) return; // wait until we know their plan
    if (book.subscriptionRequired && user.plan === "basic") {
      router.replace("/choose-plan");
    }
  }, [book, user.loading, user.planLoading, user.plan, router]);

  if (book === undefined) return <PlayerSkeleton />;
  if (book === null) return <div className="summary">Book not found.</div>;

  return (
    <>
      <div className="summary">
        <div className="audio__book--summary-title">{book.title}</div>
        <div className="audio__book--summary-text">{book.summary}</div>
      </div>
      <AudioPlayer key={book.id} book={book} />
    </>
  );
}

export function PlayerSkeleton() {
  return (
    <div className="summary">
      <Skeleton height={36} width="60%" style={{ marginBottom: 24 }} />
      {Array.from({ length: 8 }).map((_, i) => (
        <Skeleton key={i} height={16} style={{ marginBottom: 12 }} />
      ))}
    </div>
  );
}