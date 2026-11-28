"use client";

import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/redux/store";
import { openModal } from "@/redux/modalSlice";

// Opens the auth modal, or goes straight into the app if already logged in.
// Being its own small client component lets the home page sections stay server components.
export default function LoginButton({
  className,
  as = "button",
}: {
  className?: string;
  as?: "button" | "li";
}) {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const user = useAppSelector((state) => state.user);

  const handleClick = () => {
    if (user.uid) router.push("/for-you");
    else dispatch(openModal());
  };

  if (as === "li") {
    return (
      <li className={className} onClick={handleClick}>
        Login
      </li>
    );
  }
  return (
    <button className={className} onClick={handleClick}>
      Login
    </button>
  );
}