"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  AiOutlineStar,
  AiOutlineClockCircle,
  AiOutlineRead,
  AiOutlineAudio,
} from "react-icons/ai";
import { HiOutlineLightBulb } from "react-icons/hi";
import { BsBookmark, BsBookmarkFill } from "react-icons/bs";
import { getBook } from "@/lib/api";
import { useAudioDuration } from "@/hooks/useAudioDuration";
import { formatTime } from "@/lib/format";
import { useAppDispatch, useAppSelector } from "@/redux/store";
import { openModal } from "@/redux/modalSlice";
import Skeleton from "@/components/Skeleton";
import type { Book } from "@/types/book";

export default function BookPageClient() {
  const { id } = useParams<{ id: string }>();
  // Store which id the book belongs to, so navigating to another book shows the skeleton again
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

  if (!data || data.id !== id) return <BookSkeleton />;
  if (!data.book) return <div className="inner-book__error">Book not found.</div>;
  return <BookDetails book={data.book} />;
}

function BookDetails({ book }: { book: Book }) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user);
  const duration = useAudioDuration(book.audioLink);
  const [saved, setSaved] = useState(false); // Phase 5 will persist this in Firestore

  const handleReadOrListen = () => {
    if (!user.uid) {
      dispatch(openModal());
      return;
    }
    const isSubscribed = user.plan !== "basic"; // real once Phase 4 sets the plan
    if (book.subscriptionRequired && !isSubscribed) {
      router.push("/choose-plan");
    } else {
      router.push(`/player/${book.id}`);
    }
  };

  const handleSave = () => {
    if (!user.uid) {
      dispatch(openModal());
      return;
    }
    setSaved((s) => !s);
  };

  return (
    <div className="inner-book">
      <div className="inner-book__content">
        <div className="inner-book__title">
          {book.title}
          {book.subscriptionRequired && " (Premium)"}
        </div>
        <div className="inner-book__author">{book.author}</div>
        <div className="inner-book__sub--title">{book.subTitle}</div>

        <div className="inner-book__wrapper">
          <div className="inner-book__description--wrapper">
            <div className="inner-book__description">
              <AiOutlineStar className="inner-book__icon" />
              <span>
                {book.averageRating} ({book.totalRating} ratings)
              </span>
            </div>
            <div className="inner-book__description">
              <AiOutlineClockCircle className="inner-book__icon" />
              <span>{formatTime(duration)}</span>
            </div>
            <div className="inner-book__description">
              <AiOutlineAudio className="inner-book__icon" />
              <span>{book.type}</span>
            </div>
            <div className="inner-book__description">
              <HiOutlineLightBulb className="inner-book__icon" />
              <span>{book.keyIdeas} Key ideas</span>
            </div>
          </div>
        </div>

        <div className="inner-book__read--btn-wrapper">
          <button className="inner-book__read--btn" onClick={handleReadOrListen}>
            <AiOutlineRead className="inner-book__read--icon" />
            <span>Read</span>
          </button>
          <button className="inner-book__read--btn" onClick={handleReadOrListen}>
            <AiOutlineAudio className="inner-book__read--icon" />
            <span>Listen</span>
          </button>
        </div>

        <button className="inner-book__bookmark" onClick={handleSave}>
          {saved ? <BsBookmarkFill /> : <BsBookmark />}
          <span>{saved ? "Saved in My Library" : "Add title to My Library"}</span>
        </button>

        <div className="inner-book__secondary--title">What&apos;s it about?</div>
        <div className="inner-book__tags--wrapper">
          {book.tags?.map((tag) => (
            <div className="inner-book__tag" key={tag}>
              {tag}
            </div>
          ))}
        </div>
        <div className="inner-book__book--description">{book.bookDescription}</div>

        <div className="inner-book__secondary--title">About the author</div>
        <div className="inner-book__author--description">{book.authorDescription}</div>
      </div>

      <figure className="inner-book__image--wrapper">
        <img className="inner-book__image" src={book.imageLink} alt={book.title} />
      </figure>
    </div>
  );
}

export function BookSkeleton() {
  return (
    <div className="inner-book">
      <div className="inner-book__content">
        <Skeleton height={36} width="70%" style={{ marginBottom: 16 }} />
        <Skeleton height={18} width="30%" style={{ marginBottom: 16 }} />
        <Skeleton height={22} width="85%" style={{ marginBottom: 24 }} />
        <Skeleton height={80} style={{ marginBottom: 24 }} />
        <Skeleton height={48} width={300} style={{ marginBottom: 24 }} />
        <Skeleton height={200} />
      </div>
      <div className="inner-book__image--wrapper">
        <Skeleton height={300} width={300} />
      </div>
    </div>
  );
}
