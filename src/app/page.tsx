// src/app/page.tsx
import Nav from "@/components/home/Nav";
import Landing from "@/components/home/Landing";
import Features from "@/components/home/Features";
import Reviews from "@/components/home/Reviews";
import Numbers from "@/components/home/Numbers";
import Footer from "@/components/home/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <Landing />
      <Features />
      <Reviews />
      <Numbers />
      <Footer />
    </>
  );
}
