import Header from "../components/Header";
import Hero from "../components/Hero";
import ContactForm from "../components/ContactForm";
import Reveal from "../components/Reveal";
import { Expertises, Methode, Services, Realisations, Equipe, Faq, Footer } from "../components/Sections";

export default function Home() {
  return (
    <Reveal>
      <Header />
      <main>
        <Hero />
        <Expertises />
        <Methode />
        <Services />
        <Realisations />
        <Equipe />
        <Faq />
        <ContactForm />
      </main>
      <Footer />
    </Reveal>
  );
}
