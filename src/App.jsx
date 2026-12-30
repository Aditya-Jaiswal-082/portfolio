import { inkTaps } from "./touch";
import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { spreadInk } from "./ink";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Explode from "./components/Explode";
import Intro from "./components/Intro";
import Work from "./components/Work";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Questions from "./components/Questions";
import Contact from "./components/Contact";
import { titles } from "./questions";

const root = document.documentElement;

// index.html decides before the first paint: once per visit, and never for
// people who ask for less motion.
// /developer opens on the developer view, so clients and hiring teams can each
// be sent, and find, the right one. Older ?view=dev links still work.
const hosted = location.protocol.startsWith("http") && /^\/(developer\/?)?$/.test(location.pathname);
const firstRole = (hosted && location.pathname !== "/") || /[?&]view=dev\b/.test(location.search) || location.hash === "#dev" ? "dev" : "data";

const playIntro = root.hasAttribute("data-intro");

export default function App() {
  const [theme, setTheme] = useState(root.dataset.theme === "dark" ? "dark" : "light");
  const [role, setRole] = useState(firstRole);
  const [stage, setStage] = useState(playIntro ? "intro" : "site"); // intro, opening, site

  const changeTheme = (origin) => {
    const next = theme === "dark" ? "light" : "dark";
    spreadInk(origin, () => {
      root.dataset.theme = next;
      setTheme(next);
    });
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Private windows may refuse storage. The theme still changes.
    }
  };

  const reveal = () => {
    root.removeAttribute("data-intro");
    setStage("opening");
  };
  const endIntro = () => {
    setStage("site");
    try {
      sessionStorage.setItem("intro", "seen");
    } catch {
      // It just plays again next time.
    }
  };

  useEffect(() => {
    document.title = titles[role];
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", `https://jaiswaladitya.vercel.app/${role === "dev" ? "developer" : ""}`);
  }, [role]);

  useEffect(inkTaps, []);

  const changeRole = (next, origin) => {
    spreadInk(origin, () => setRole(next));
    try {
      history.replaceState(null, "", hosted ? (next === "dev" ? "/developer" : "/") : next === "dev" ? "?view=dev" : location.pathname);
    } catch {
      // Some previews don't allow changing the address. The view still changes.
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      {stage !== "site" && <Intro onReveal={reveal} onDone={endIntro} />}
      <Nav role={role} theme={theme} onTheme={changeTheme} />
      <main inert={stage !== "site"}>
        <Hero role={role} onRole={changeRole} shown={stage !== "intro"} theme={theme} />
        {role === "dev" && <Services />}
        {/* Hiring teams get results first. Clients see how a project works first. */}
        {role === "data" ? (
          <>
            <Experience role={role} />
            <Work role={role} onRole={changeRole} />
            <Explode key={role} role={role} />
          </>
        ) : (
          <>
            <Explode key={role} role={role} />
            <Work role={role} onRole={changeRole} />
            <Experience role={role} />
          </>
        )}
        <Skills role={role} />
        <Questions key={`questions-${role}`} role={role} />
        <Contact role={role} />
      </main>
      <div className="ink-rim" aria-hidden="true" />
    </MotionConfig>
  );
}
