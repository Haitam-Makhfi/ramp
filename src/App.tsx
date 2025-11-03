import Header from "./components/Header";
import Intro from "./components/Intro";
import Nav from "./components/Nav";
function App() {
  return (
    <>
      <Nav />
      <Header />
      <main className="pt-15">
        <Intro />
      </main>
    </>
  );
}

export default App;
