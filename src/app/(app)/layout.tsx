import { Suspense } from "react";
import Sidebar from "@/components/Sidebar";
import SearchBar from "@/components/SearchBar";

// Every page inside src/app/(app)/ gets the sidebar and search bar.
// The home page (/) and sales page (/choose-plan) live outside this folder, so they don't.
export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="app">
      {/* Sidebar reads the current URL (to highlight the active tab), so it needs a
          Suspense boundary for dynamic routes like /book/[id] */}
      <Suspense fallback={null}>
        <Sidebar />
      </Suspense>
      <div className="app__main">
        <SearchBar />
        <main className="app__content">{children}</main>
      </div>
    </div>
  );
}
