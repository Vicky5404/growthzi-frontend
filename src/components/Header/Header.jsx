import "./Header.css";
import logo from "../../assets/images/logo.png";

const Header = () => {
  return (
    <header className="growthzi-header">
      <div className="growthzi-header__container">
        <div className="growthzi-header__logo">
          <img
            src={logo}
            alt="My Portfolio"
            className="growthzi-header__logo-image"
          />
        </div>

        <nav className="growthzi-header__nav">
          <div className="growthzi-header__link">Home</div>
          <div className="growthzi-header__link">About Me</div>
          <div className="growthzi-header__link">Services</div>
          <div className="growthzi-header__link">Projects</div>
          <div className="growthzi-header__link">Testimonials</div>
          <div className="growthzi-header__link">Contact</div>
        </nav>

        <div className="growthzi-header__cta">
          <button className="growthzi-header__button">
            Download CV
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
