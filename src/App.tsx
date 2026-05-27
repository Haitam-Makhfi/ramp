import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import Header from "./components/Header";
import Intro from "./components/Intro";
import Nav from "./components/Nav";
import Scale from "./components/Scale";
import Outro from "./components/Outro";
import Cta from "./components/Cta";
import Footer from "./components/Footer";
gsap.registerPlugin(SplitText);
function App() {
  const testRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!testRef.current) return;
    const split = SplitText.create(testRef.current, { type: "chars" });
    console.log(
      "test split chars:",
      split.chars.length,
      split.chars[0]?.textContent,
    );
  }, []);
  return (
    <>
      <Nav />
      <Header />
      <main className="pt-15">
        <div ref={testRef}>Hello World</div>
        <Intro />
        <Scale />
        <Outro />
        <Cta />
      </main>
      <Footer />
    </>
  );
}

export default App;
