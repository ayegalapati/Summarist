// src/app/Providers.tsx
"use client";

import { Provider } from "react-redux";
import { store } from "@/redux/store";
import AuthListener from "@/components/AuthListener";
import AuthModal from "@/components/AuthModal";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <AuthListener />
      <AuthModal />
      {children}
    </Provider>
  );
}