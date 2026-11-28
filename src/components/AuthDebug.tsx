// src/components/AuthDebug.tsx  (temporary: delete after testing)
"use client";
import { useAppSelector } from "@/redux/store";

export default function AuthDebug() {
  const user = useAppSelector((state) => state.user);
  return (
    <pre style={{ position: "fixed", bottom: 0, right: 0, background: "#000",
                  color: "#0f0", padding: 8, fontSize: 12, zIndex: 9999 }}>
      {JSON.stringify(user, null, 2)}
    </pre>
  );
}