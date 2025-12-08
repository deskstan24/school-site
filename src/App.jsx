import { useState } from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Title from "./components/Title/Title";
import Program from "./components/Programs/Program";
import About from "./components/About/About";
import Gallery from "./components/Gallery/Gallery";
import Testimonials from "./components/Testimonials/Testimonials";
import VideoPlayer from "./components/VideoPlayer/VideoPlayer";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

function App() {
  const [playState, setPlayState] = useState(false);

  return (
    <div>
      <Navbar />
      <Hero />
      <div className="container">
        <Title subTitle="OUR PROGRAMS" title="What We Offer" />
        <Program />
        <About setPlayState={setPlayState} />
        <Title subTitle="GALLERY" title="Campus Photos" />
        <Gallery />
        <Title subTitle="TESTIMONIALS" title="What Our Students Say" />
        <Testimonials />
        <Title subTitle="CONTACT US" title="Get in touch" />
        <Contact />
        <Footer />
      </div>
      <VideoPlayer playState={playState} setPlayState={setPlayState} />
    </div>
  );
}
export default App;
