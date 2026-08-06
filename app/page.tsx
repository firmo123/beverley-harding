import { Suspense } from "react";
import Image from "next/image";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Ticker from "@/components/Ticker";
import Problem from "@/components/Problem";
import ItLooksLike from "@/components/ItLooksLike";
import CalmOps from "@/components/CalmOps";
import Intensive from "@/components/Intensive";
import About from "@/components/About";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import { BookingProvider } from "@/components/BookingContext";
import { StaticModeProvider } from "@/components/StaticModeContext";
import BookingModal from "@/components/BookingModal";

export default function Home() {
  return (
    <Suspense>
      <StaticModeProvider>
        <BookingProvider>
          <Header />
          <main>
            <Hero />
            <div className="relative w-full h-[180px] md:h-[320px]">
              <Image
                src="/Images/Keyboard-typing.jpeg"
                alt="Hands typing on a laptop keyboard"
                fill
                className="object-cover"
                sizes="100vw"
              />
            </div>
            <Ticker />
            <Problem />
            <ItLooksLike />
            <CalmOps />
            <Intensive />
            <About />
            <FinalCTA />
          </main>
          <Footer />
          <BookingModal />
        </BookingProvider>
      </StaticModeProvider>
    </Suspense>
  );
}
