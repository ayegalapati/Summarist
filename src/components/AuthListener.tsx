"use client";

import { useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { useAppDispatch } from "@/redux/store";
import { setUser, clearUser, setPlan, Plan } from "@/redux/userSlice";

export default function AuthListener() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    let unsubscribeSubs: (() => void) | null = null;

    const unsubscribeAuth = onAuthStateChanged(auth, (firebaseUser) => {
      // Stop listening to the previous user's subscriptions, if any
      unsubscribeSubs?.();
      unsubscribeSubs = null;

      if (!firebaseUser) {
        dispatch(clearUser());
        return;
      }

      dispatch(setUser({ uid: firebaseUser.uid, email: firebaseUser.email }));

      // The Stripe extension keeps customers/{uid}/subscriptions up to date.
      // Each subscription carries a `role` copied from the product's firebaseRole metadata.
      const activeSubs = query(
        collection(db, "customers", firebaseUser.uid, "subscriptions"),
        where("status", "in", ["trialing", "active"])
      );
      unsubscribeSubs = onSnapshot(
        activeSubs,
        (snap) => {
          const role = snap.docs[0]?.data().role as Plan | undefined;
          dispatch(setPlan(role === "premium" || role === "premium-plus" ? role : "basic"));
        },
        (err) => {
          console.error("Could not read subscription", err);
          dispatch(setPlan("basic"));
        }
      );
    });

    return () => {
      unsubscribeAuth();
      unsubscribeSubs?.();
    };
  }, [dispatch]);

  return null;
}