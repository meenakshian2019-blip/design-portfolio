import Hero from "./components/Hero";
import Gallery from "./components/Gallery";
import Footer from "./components/Footer";

function App() {
  return (
    <main className="bg-black text-white">
      <div className="fixed top-8 right-8 z-40 hidden md:block">
  <p className="text-xs tracking-[5px] text-gray-500">
    DESIGN COLLECTION
  </p>
  <p className="text-xs tracking-[5px] text-gray-700 mt-1">
    2026
  </p>
</div>
      <Hero />
      <Gallery />
      <Footer/>
    </main>
  );
}

export default App;