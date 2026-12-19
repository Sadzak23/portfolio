import { Header } from "@/components/header/Header";
import { Footer } from "@/components/Footer";
import { ThemeBtn } from "@/components/ThemeBtn";
import { Hero } from "@/sections/hero/Hero";
import { Experience } from "@/sections/experience/Experience";
import { Sentio } from "@/sections/sentio/Sentio";
import { Projects } from "@/sections/projects/Projects";
import { Approach } from "@/sections/approach/Approach";
import { About } from "@/sections/about/About";
import { Contact } from "@/sections/contact/Contact";

const Home = () => (
  <div className="page">
    <a href="#main" className="skip-link">
      Skip to content
    </a>
    <ThemeBtn />
    <Header />
    <main id="main">
      <Hero />
      <Experience />
      <Projects />
      <Approach />
      <About />
      <Sentio />
      <Contact />
    </main>
    <Footer />
  </div>
);

export default Home;
