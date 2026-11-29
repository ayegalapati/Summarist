"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { signOut } from "firebase/auth";
import { AiOutlineHome, AiOutlineSearch, AiOutlineSetting } from "react-icons/ai";
import { BsBookmark } from "react-icons/bs";
import { RiBallPenLine } from "react-icons/ri";
import { BiHelpCircle, BiLogIn, BiLogOut } from "react-icons/bi";
import { auth } from "@/lib/firebase";
import { useAppDispatch, useAppSelector } from "@/redux/store";
import { openModal, closeSidebar } from "@/redux/modalSlice";

type Item = {
  label: string;
  icon: React.ReactNode;
  href?: string; // no href = disabled item
};

const topItems: Item[] = [
  { label: "For you", icon: <AiOutlineHome />, href: "/for-you" },
  { label: "My Library", icon: <BsBookmark />, href: "/library" },
  { label: "Highlights", icon: <RiBallPenLine /> },
  { label: "Search", icon: <AiOutlineSearch /> },
];

const bottomItems: Item[] = [
  { label: "Settings", icon: <AiOutlineSetting />, href: "/settings" },
  { label: "Help & Support", icon: <BiHelpCircle /> },
];

export default function Sidebar() {
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user);
  const isOpen = useAppSelector((state) => state.modal.sidebarOpen);

  // Close the mobile sidebar whenever the route changes
  useEffect(() => {
    dispatch(closeSidebar());
  }, [pathname, dispatch]);

  const isPlayer = pathname.startsWith("/player");

  const renderItem = (item: Item) => {
    const active = item.href && pathname.startsWith(item.href);
    const content = (
      <>
        <div className={`sidebar__link--line ${active ? "active--tab" : ""}`} />
        <div className="sidebar__icon--wrapper">{item.icon}</div>
        <div className="sidebar__link--text">{item.label}</div>
      </>
    );

    if (!item.href) {
      return (
        <div key={item.label} className="sidebar__link--wrapper sidebar__link--not-allowed">
          {content}
        </div>
      );
    }
    return (
      <Link key={item.label} href={item.href} className="sidebar__link--wrapper">
        {content}
      </Link>
    );
  };

  const handleAuthClick = () => {
    if (user.uid) signOut(auth);
    else dispatch(openModal());
  };

  return (
    <>
      <div
        className={`sidebar__overlay ${isOpen ? "sidebar__overlay--visible" : ""}`}
        onClick={() => dispatch(closeSidebar())}
      />
      <nav className={`sidebar ${isOpen ? "sidebar--opened" : ""}`}>
        <div className="sidebar__logo">
          <Link href="/for-you">
            <img src="/assets/logo.png" alt="Summarist logo" />
          </Link>
        </div>
        <div className={`sidebar__wrapper ${isPlayer ? "sidebar__wrapper--player" : ""}`}>
          <div className="sidebar__top">{topItems.map(renderItem)}</div>
          <div className="sidebar__bottom">
            {bottomItems.map(renderItem)}
            <div className="sidebar__link--wrapper" onClick={handleAuthClick}>
              <div className="sidebar__link--line" />
              <div className="sidebar__icon--wrapper">
                {user.uid ? <BiLogOut /> : <BiLogIn />}
              </div>
              <div className="sidebar__link--text">
                {user.loading ? "" : user.uid ? "Logout" : "Login"}
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}