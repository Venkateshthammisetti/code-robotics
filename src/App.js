import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import Loader from "./components/Loader";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Courses from "./components/Courses";
import Creations from "./components/Creations";
import Skills from "./components/Skills";
import Anywhere from "./components/Anywhere";
import Enroll from "./components/Enroll";
import Footer from "./components/Footer";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.body.style.overflow = loading ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [loading]);

  return (
    <>
      <AnimatePresence>{loading && <Loader onComplete={() => setLoading(false)} />}</AnimatePresence>

      <div className="min-h-screen bg-bg font-body text-ink">
        <Nav />
        <main>
          <Hero />
          <About />
          <Courses />
          <Creations />
          <Skills />
          <Anywhere />
          <Enroll />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
