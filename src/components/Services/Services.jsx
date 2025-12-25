import "./Services.css";

import uiux from "../../assets/images/uiux.png";
import web from "../../assets/images/web-design.png";
import app from "../../assets/images/app-design.png";
import graphic from "../../assets/images/graphic-design.png";

const Services = () => {
  return (
    <section className="services">
      <h2 className="services__title">Services</h2>
      <p className="services__subtitle">
        Lorem ipsum dolor sit amet consectetur. Tristique amet sed massa nibh
        lectus netus in. Aliquet donec morbi convallis pretium
      </p>

      <div className="services__grid">
        <div className="service__card">
          <img src={uiux} className="service__icon" alt="UI UX" />
          <h3>UI/UX</h3>
          <p>Lorem ipsum dolor sit amet consectetur. Morbi diam nisi nam diam interdum</p>
        </div>

        <div className="service__card">
          <img src={web} className="service__icon" alt="Web Design" />
          <h3>Web Design</h3>
          <p>Lorem ipsum dolor sit amet consectetur. Morbi diam nisi nam diam interdum</p>
        </div>

        <div className="service__card">
          <img src={app} className="service__icon" alt="App Design" />
          <h3>App Design</h3>
          <p>Lorem ipsum dolor sit amet consectetur. Morbi diam nisi nam diam interdum</p>
        </div>

        <div className="service__card">
          <img src={graphic} className="service__icon" alt="Graphic Design" />
          <h3>Graphic Design</h3>
          <p>Lorem ipsum dolor sit amet consectetur. Morbi diam nisi nam diam interdum</p>
        </div>
      </div>
    </section>
  );
};

export default Services;
