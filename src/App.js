import DealsSelection from "./Components/DealsSelection";
import Navbar from "./Components/Navbar";
import HeroSection from "./Components/HeroSection";
import WhyChooseUs from "./Components/WhyChooseUs";
import Footer from "./Components/Footer";
 const App=()=>{
  return (
    <div>
      <Navbar/>
      <HeroSection/>
      <DealsSelection/>
      <WhyChooseUs/>
      <Footer/>
    </div>
  );
 };
 export default App;
