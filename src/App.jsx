import { SmoothScroll } from "./motion.jsx";
import Hero from "./Hero.jsx";
import { Strip, Nav, Marquee, Gap, Try, How, Next, Wall, Final } from "./Sections.jsx";

export default function App() {
  return (
    <>
      <SmoothScroll />
      <Strip />
      <Nav />
      <main id="top" className="pt-[104px]">
        <Hero />
        <Marquee />
        <Gap />
        <Try />
        <How />
        <Next />
        <Wall />
        <Final />
      </main>
    </>
  );
}
