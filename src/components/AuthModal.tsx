"use client";

import { useEffect, useState, FormEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { FirebaseError } from "firebase/app";
import { AiOutlineClose } from "react-icons/ai";
import { BsPersonFill } from "react-icons/bs";
import { auth } from "@/lib/firebase";
import { useAppDispatch, useAppSelector } from "@/redux/store";
import { closeModal } from "@/redux/modalSlice";

// Change these to match the guest user you created in Firebase
const GUEST_EMAIL = "guest@gmail.com";
const GUEST_PASSWORD = "guest123";

type Mode = "login" | "register";

function authErrorMessage(err: unknown): string {
  const code = err instanceof FirebaseError ? err.code : "";
  switch (code) {
    case "auth/invalid-email":
      return "Invalid email";
    case "auth/missing-password":
      return "Please enter a password";
    case "auth/weak-password":
      return "Password should be at least 6 characters";
    case "auth/user-not-found":
    case "auth/invalid-credential": // returned instead of user-not-found on newer projects
    case "auth/wrong-password":
      return "User not found";
    case "auth/email-already-in-use":
      return "Email already in use";
    case "auth/too-many-requests":
      return "Too many attempts. Please try again later.";
    default:
      return "Something went wrong. Please try again.";
  }
}

// The wrapper only decides whether to show the modal. Because AuthModalContent
// unmounts when the modal closes, its form state starts fresh every time it opens.
export default function AuthModal() {
  const isOpen = useAppSelector((state) => state.modal.isOpen);
  if (!isOpen) return null;
  return <AuthModalContent />;
}

function AuthModalContent() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const pathname = usePathname();

  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Lock page scroll and listen for Escape while the modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dispatch(closeModal());
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [dispatch]);

  const onSuccess = () => {
    dispatch(closeModal());
    // From the home page, go into the app. Elsewhere (e.g. a book page), stay put.
    if (pathname === "/") router.push("/for-you");
  };

  const run = async (action: () => Promise<unknown>) => {
    setError("");
    setLoading(true);
    try {
      await action();
      onSuccess();
    } catch (err) {
      setError(authErrorMessage(err));
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    run(() =>
      mode === "login"
        ? signInWithEmailAndPassword(auth, email, password)
        : createUserWithEmailAndPassword(auth, email, password)
    );
  };

  const handleGuestLogin = () =>
    run(() => signInWithEmailAndPassword(auth, GUEST_EMAIL, GUEST_PASSWORD));

  const switchMode = () => {
    setMode(mode === "login" ? "register" : "login");
    setError("");
  };

  return (
    <div className="auth__overlay" onClick={() => dispatch(closeModal())}>
      <div
        className="auth"
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()} // clicks inside don't close it
      >
        <div className="auth__content">
          <div className="auth__title">
            {mode === "login" ? "Log in to Summarist" : "Sign up to Summarist"}
          </div>

          {mode === "login" && (
            <>
              <button
                className="btn auth__btn--guest"
                onClick={handleGuestLogin}
                disabled={loading}
              >
                <figure className="auth__btn--icon">
                  <BsPersonFill />
                </figure>
                <span>Login as a Guest</span>
              </button>
              <div className="auth__separator">
                <span className="auth__separator--text">or</span>
              </div>
            </>
          )}

          <form className="auth__main--form" onSubmit={handleSubmit}>
            <input
              className="auth__main--input"
              type="text"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
            <input
              className="auth__main--input"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete={mode === "login" ? "current-password" : "new-password"}
            />
            {error && <div className="auth__error">{error}</div>}
            <button className="btn" type="submit" disabled={loading}>
              {loading ? (
                <span className="auth__spinner" />
              ) : (
                <span>{mode === "login" ? "Login" : "Sign up"}</span>
              )}
            </button>
          </form>
        </div>

        <button className="auth__switch--btn" onClick={switchMode} disabled={loading}>
          {mode === "login" ? "Don't have an account?" : "Already have an account?"}
        </button>

        <button
          className="auth__close--btn"
          onClick={() => dispatch(closeModal())}
          aria-label="Close"
        >
          <AiOutlineClose />
        </button>
      </div>
    </div>
  );
}