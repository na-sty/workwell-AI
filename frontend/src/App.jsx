import"./App.css";
import Navbar from"./components/Navbar";
import Hero from"./components/Hero";
import Features from"./components/Features";
import About from"./components/About";
import Footer from"./components/Footer";
import Card from"./components/Card";
function App(){
  return(
   <>
    <Navbar/> 
    <Hero/>
    <Card
      title = "Eye Care"
      description = "Protect your eyes while coding"

    />
    <Card
    title = "Posture Detection"
    description = "Sit correctly while working"
    />
    <Features/>
    <About/>
    <Footer/>
    </>
  );
}
export default App;