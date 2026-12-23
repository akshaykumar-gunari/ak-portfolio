import About from "@/components/About";
import Blog from "@/components/Blog";
import Contact from "@/components/Contact";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import GitHubActivity from "@/components/GitHubActivity";
import Hero from "@/components/Hero";
import Milestones from "@/components/Milestones";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Publications from "@/components/Publications";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="top">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Publications />
        <Education />
        <Milestones />
        <Blog />
        <GitHubActivity />
        <Contact />
      </main>
    </>
  );
}
