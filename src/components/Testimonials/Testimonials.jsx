import "./Testimonials.css";

import img1 from "../../assets/images/testimonial-1.png";
import img2 from "../../assets/images/testimonial-2.png";
import img3 from "../../assets/images/testimonial-3.png";

import dot from "../../assets/images/dot.png";

const Testimonials = () => {
  return (
    <section className="testimonials">
      <h2 className="testimonials-title">Testimonials</h2>
      <p className="testimonials-subtitle">
        Lorem ipsum dolor sit amet consectetur. Tristique amet sed massa nibh
        lectus netus in. Aliquet donec morbi convallis pretium
      </p>

      <div className="testimonial-images">
        <img src={img1} alt="testimonial" className="side-image left" />
        <img src={img2} alt="testimonial" className="center-image" />
        <img src={img3} alt="testimonial" className="side-image right" />
      </div>

      <div className="testimonial-dots">
        <img src={dot} alt="dot" />
    </div>
    </section>
  );
};

export default Testimonials;
