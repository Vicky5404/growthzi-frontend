import "./Experience.css";
import timeline from "../../assets/images/timeline-line.png";

const Experience = () => {
  return (
    <section className="experience">
      <h2 className="experience__title">My Work Experience</h2>
      <p className="experience__subtitle">
        Lorem ipsum dolor sit amet consectetur. Tristique amet sed massa nibh
        lectus netus in. Aliquet donec morbi convallis pretium
      </p>

      <div className="experience__wrapper">
        
        <div className="experience__left">
          <div className="experience__item">
            <h4>Cognizant, Mumbai</h4>
            <span>Sep 2016 - July 2020</span>
          </div>

          <div className="experience__item">
            <h4>Sugee Pvt limited, Mumbai</h4>
            <span>Sep 2020 - July 2023</span>
          </div>

          <div className="experience__item">
            <h4>Cinetstox, Mumbai</h4>
            <span>Sep 2023</span>
          </div>
        </div>

        <div className="experience__center">
          <img src={timeline} alt="timeline" />
        </div>

        <div className="experience__right">
          <div className="experience__item">
            <h3>Experience Designer</h3>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Duis lacus nunc, posuere in justo vulputate.
            </p>
          </div>

          <div className="experience__item">
            <h3>UI/UX Designer</h3>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Duis lacus nunc, posuere in justo vulputate.
            </p>
          </div>

          <div className="experience__item">
            <h3>Lead UX Designer</h3>
           
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
