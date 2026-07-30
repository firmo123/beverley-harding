import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Credibility from "@/components/Credibility";
import Problem from "@/components/Problem";
import ItLooksLike from "@/components/ItLooksLike";
import CalmOps from "@/components/CalmOps";
import Intensive from "@/components/Intensive";
import About from "@/components/About";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import { BookingProvider } from "@/components/BookingContext";
import BookingModal from "@/components/BookingModal";

export default function Home() {
  return (
    <BookingProvider>
      <Header />
      <main>
        <Hero />
        <Credibility />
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
  );
}
