import Header from "./components/Header";
import Intro from "./components/Intro";
import Nav from "./components/Nav";
import Scale from "./components/Scale";
function App() {
  return (
    <>
      <Nav />
      <Header />
      <main className="pt-15">
        <Intro />
        <Scale />
      </main>
    </>
  );
}

export default App;
