"use client";

// TEMPORARY placeholder so the post-login redirect has somewhere to land.
// You'll replace this with the real For You page in Phase 3
// (and move it into src/app/(app)/for-you/ in Phase 2).

import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/firebase";
import { useAppSelector } from "@/redux/store";

export default function ForYouPlaceholder() {
  const user = useAppSelector((state) => state.user);
  const router = useRouter();

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/");
  };

  if (user.loading) return <p style={{ padding: 40 }}>Loading...</p>;

  return (
    <div style={{ padding: 40, display: "flex", flexDirection: "column", gap: 16, maxWidth: 400 }}>
      <h1>For You (placeholder)</h1>
      {user.uid ? (
        <>
          <p>Logged in as: {user.email}</p>
          <button className="btn" onClick={handleLogout}>
            Logout
          </button>
        </>
      ) : (
        <p>You are logged out.</p>
      )}
    </div>
  );
}