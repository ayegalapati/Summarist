import { Suspense } from "react";
import PlayerPageClient, { PlayerSkeleton } from "./PlayerPageClient";

// Same pattern as the book page: server wrapper, client content inside <Suspense>.
export default function PlayerPage() {
  return (
    <Suspense fallback={<PlayerSkeleton />}>
      <PlayerPageClient />
    </Suspense>
  );
}
