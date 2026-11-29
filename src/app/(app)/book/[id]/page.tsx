import { Suspense } from "react";
import BookPageClient, { BookSkeleton } from "./BookPageClient";

// The page itself is a server component. The client part reads the book id from the URL,
// which Next.js only knows at request time, so it renders inside <Suspense>.
export default function BookPage() {
  return (
    <Suspense fallback={<BookSkeleton />}>
      <BookPageClient />
    </Suspense>
  );
}