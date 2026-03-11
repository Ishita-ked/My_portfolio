import { Navbar }     from "@/components/Navbar";
import { Hero }        from "@/components/Hero";
import { About }       from "@/components/About";
import { Experience }  from "@/components/Experience";
import { Projects }    from "@/components/Projects";
import { Photography } from "@/components/Photography";
import { Education }   from "@/components/Education";
import { Contact }     from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Photography />
        <Education />
        <Contact />
      </main>
    </>
  );
}
