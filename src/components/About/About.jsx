import "./About.css";
import profile from "../../assets/images/profile.png";
import profiles from "../../assets/images/about-profile.png";
import uxBar from "../../assets/images/ux-bar.png";
import webBar from "../../assets/images/web-bar.png";
import appBar from "../../assets/images/app-bar.png";
import facebook from "../../assets/images/facebook.png";
import twitter from "../../assets/images/twitter.png";
import instagram from "../../assets/images/instagram.png";
import linkedin from "../../assets/images/linkedin.png";


const About = () => {
  return (
    <>
  
      <section className="about">
        <div className="about__container">

          <div className="about__content">
            <span className="about__intro">Hi I am</span>
            <h3 className="about__name">Fawzi Sayed</h3>

            <h1 className="about__title">
              UI & UX <br />
              <span className="about__designer">Designer</span>
            </h1>

            <p className="about__description">
              Lorem ipsum dolor sit amet consectetur. Tristique amet sed
              massa nibh lectus netus in. Aliquet donec morbi convallis
              pretium. Turpis tempus pharetra
            </p>

            <button className="about__button">Hire Me</button>
          </div>

          <div className="about__image-wrapper">
            <img src={profile} alt="Profile" className="about__image" />

            <div className="about__socials">
             <img src={facebook} alt="facebook" />
        <img src={twitter} alt="twitter" />
        <img src={instagram} alt="instagram" />
        <img src={linkedin} alt="linkedin" />
            </div>
          </div>

        </div>
      </section>

      <section className="about about--details">
        <div className="about__containers">

<div className="about__left">
  <img src={profiles} alt="About Profile" className="about__image-normal" />
</div>

          <div className="about__right">
            <h2 className="about__heading">About Me</h2>

            <p className="about__text">
              Lorem ipsum dolor sit amet consectetur. Tristique amet sed massa
              nibh lectus netus in. Aliquet donec morbi convallis pretium.
              Turpis tempus pharetra
            </p>

            <div className="about__skills">
              <div className="about__skill">
                <span>UX</span>
                <img src={uxBar} alt="UX Skill" />
              </div>

              <div className="about__skill">
                <span>Website Design</span>
                <img src={webBar} alt="Website Design" />
              </div>

              <div className="about__skill">
                <span>App Design</span>
                <img src={appBar} alt="App Design" />
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
};

export default About;
