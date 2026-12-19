import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Solutions from "./components/Solutions";
import Products from "./components/Products";
import Challenges from "./components/Challenges";
import CaseStudy from "./components/CaseStudy";
import Insights from "./components/Insights";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Solutions />
        <Products />
        <Challenges />
        <CaseStudy />
        <Insights />
      </main>
      <Footer />
    </>
  );
}
