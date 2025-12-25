import Header from "../../components/Header/Header";
import About from "../../components/About/About";
import Services from "../../components/Services/Services";
import Projects from "../../components/Projects/Projects";
import Experience from "../../components/Experience/Experience";
import Testimonials from "../../components/Testimonials/Testimonials";
import DesignTogether from "../../components/DesignTogether/DesignTogether";
import Footer from "../../components/Footer/Footer";

const Home = () => (
  <div className="growthzi-home">
    <Header/>
    <About/>
    <Services/>
    <Projects/>
    <Experience/>
    <Testimonials/>
    <DesignTogether/>
    <Footer/>
  </div>
);

export default Home;

