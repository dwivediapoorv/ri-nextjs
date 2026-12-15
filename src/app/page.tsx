import { Footer, Header } from "@/components/chrome";
import { Hero } from "@/components/hero";
import { Pain } from "@/components/pain";
import { Offer, Owns, Search } from "@/components/offer";
import { How, Industries, Team, Tools, Wins } from "@/components/proof";
import { Book, Faq } from "@/components/close";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Pain />
        <Search />
        <Offer />
        <Owns />
        <How />
        <Team />
        <Industries />
        <Wins />
        <Tools />
        <Faq />
        <Book />
      </main>
      <Footer />
    </>
  );
}
