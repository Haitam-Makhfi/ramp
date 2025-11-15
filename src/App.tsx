import Header from "./components/Header";
import Intro from "./components/Intro";
import Nav from "./components/Nav";
import Scale from "./components/Scale";
import Cta from "./components/Cta";
import Footer from "./components/Footer";
function App() {
  return (
    <>
      <Nav />
      <Header />
      <main className="pt-15">
        <Intro />
        <Scale />
        <Cta />
      </main>
      <Footer />
    </>
  );
}

export default App;
