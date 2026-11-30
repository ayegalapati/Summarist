import { addDoc, collection, onSnapshot } from "firebase/firestore";
import { db } from "./firebase";

export type BillingPlan = "monthly" | "yearly";

// Creates a checkout session document. The Stripe extension sees it, creates a real
// Stripe Checkout session, and writes its `url` back onto the same document.
export async function startCheckout(uid: string, plan: BillingPlan): Promise<void> {
  const price =
    plan === "yearly"
      ? process.env.NEXT_PUBLIC_STRIPE_PRICE_YEARLY
      : process.env.NEXT_PUBLIC_STRIPE_PRICE_MONTHLY;

  if (!price) throw new Error("Missing Stripe price ID in environment variables");

  const sessionRef = await addDoc(collection(db, "customers", uid, "checkout_sessions"), {
    price,
    success_url: `${window.location.origin}/for-you`,
    cancel_url: window.location.href,
    ...(plan === "yearly" && { trial_period_days: 7 }),
  });

  return new Promise((resolve, reject) => {
    const unsubscribe = onSnapshot(sessionRef, (snap) => {
      const data = snap.data() as { url?: string; error?: { message: string } } | undefined;
      if (data?.error) {
        unsubscribe();
        reject(new Error(data.error.message));
      } else if (data?.url) {
        unsubscribe();
        window.location.assign(data.url); // off to Stripe's hosted checkout page
        resolve();
      }
    });
  });
}
