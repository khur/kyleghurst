import Header from "@/components/header";
import Hero from "@/components/hero";
import About from "@/components/about";
import Ai from "@/components/ai";
import Experience from "@/components/experience";
import Products from "@/components/products";
import SideProjects from "@/components/side-projects";
import EarlierProjects from "@/components/earlier-projects";
import Skills from "@/components/skills";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import Reveal from "@/components/reveal";

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-fg)]">
      <Header />
      <main>
        <Hero />
        <Reveal>
          <About />
        </Reveal>
        <Reveal>
          <Ai />
        </Reveal>
        <Reveal>
          <Products />
        </Reveal>
        <Reveal>
          <SideProjects />
        </Reveal>
        <Reveal>
          <EarlierProjects />
        </Reveal>
        <Reveal>
          <Experience />
        </Reveal>
        <Reveal>
          <Skills />
        </Reveal>
        <Reveal>
          <Contact />
        </Reveal>
      </main>
      <Footer />
    </div>
  );
}
