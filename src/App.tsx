import Hero from "./components/Hero";
import MailDialog from "./components/MailDialog";
import Experience from "./components/Experience";
import { Contact } from "./components/Sections";
import Skills from "./components/Skills";

export default function App() {
  return (
    <>
      <Hero />
      <main>
        <Experience />
        <Skills />
        <Contact />
      </main>
      <MailDialog />
    </>
  );
}
