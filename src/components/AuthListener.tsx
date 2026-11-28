// src/components/AuthListener.tsx
"use client";

import { useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useAppDispatch } from "@/redux/store";
import { setUser, clearUser } from "@/redux/userSlice";

export default function AuthListener() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        dispatch(setUser({ uid: firebaseUser.uid, email: firebaseUser.email }));
      } else {
        dispatch(clearUser());
      }
    });
    return unsubscribe; // stop listening if the component unmounts
  }, [dispatch]);

  return null; // renders nothing; it only syncs state
}