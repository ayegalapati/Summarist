"use client";

import Link from "next/link";
import { useAppDispatch, useAppSelector } from "@/redux/store";
import { openModal } from "@/redux/modalSlice";
import Skeleton from "@/components/Skeleton";
import type { Plan } from "@/redux/userSlice";

const planNames: Record<Plan, string> = {
  basic: "Basic",
  premium: "Premium",
  "premium-plus": "Premium Plus",
};

export default function SettingsPage() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user);

  if (user.loading || (user.uid && user.planLoading)) {
    return (
      <div className="settings">
        <div className="section__title page__title">Settings</div>
        <Skeleton height={20} width={200} style={{ marginBottom: 12 }} />
        <Skeleton height={20} width={120} style={{ marginBottom: 32 }} />
        <Skeleton height={20} width={200} style={{ marginBottom: 12 }} />
        <Skeleton height={20} width={240} />
      </div>
    );
  }

  if (!user.uid) {
    return (
      <div className="settings">
        <div className="section__title page__title">Settings</div>
        <div className="settings__login--wrapper">
          <img src="/assets/login.png" alt="login" />
          <div className="settings__login--text">Log in to your account to see your details.</div>
          <button className="btn settings__login--btn" onClick={() => dispatch(openModal())}>
            Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="settings">
      <div className="section__title page__title">Settings</div>

      <div className="setting__content">
        <div className="settings__sub--title">Your Subscription plan</div>
        <div className="settings__text">{planNames[user.plan]}</div>
        {user.plan === "basic" && (
          <Link href="/choose-plan" className="btn settings__upgrade--btn">
            Upgrade to Premium
          </Link>
        )}
      </div>

      <div className="setting__content">
        <div className="settings__sub--title">Email</div>
        <div className="settings__text">{user.email}</div>
      </div>
    </div>
  );
}
