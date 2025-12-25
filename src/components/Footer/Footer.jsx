import "./Footer.css";

import logo from "../../assets/images/logo.png";
import facebook from "../../assets/images/facebook.png";
import twitter from "../../assets/images/twitter.png";
import instagram from "../../assets/images/instagram.png";
import linkedin from "../../assets/images/linkedin.png";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-logo">
        <img src={logo} alt="logo" />
      </div>

      <ul className="footer-nav">
        <li>Home</li>
        <li>About Me</li>
        <li>Services</li>
        <li>Projects</li>
        <li>Testimonials</li>
        <li>Contact</li>
      </ul>

      <div className="footer-socials">
        <img src={facebook} alt="facebook" />
        <img src={twitter} alt="twitter" />
        <img src={instagram} alt="instagram" />
        <img src={linkedin} alt="linkedin" />
      </div>

      <div className="footer-bottom">
        © 2023 <span>FawziUIUX</span> All Rights Reserved , Inc.
      </div>
    </footer>
  );
};

export default Footer;
