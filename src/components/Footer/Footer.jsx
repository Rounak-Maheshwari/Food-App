import { assets } from "../../assets/assets";
import "./Footer.css";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <div className="footer" id="footer">
      <div className="footer-content">
        <div className="footer-content-left">
          <img src={assets.logo} alt="" />
          <p>Fresh food, fast delivery. Always satisfying. 🍴</p>
          <div className="footer-social-icons">
            <FaLinkedin className="social-icon" />
            <FaGithub className="social-icon" />
          </div>
        </div>
        <div className="footer-content-center">
          <h2>COMPANY</h2>
          <ul>
            <Link to={"/"}>
              <li>Home</li>
            </Link>
            <Link to={"/about-us"}>
              {" "}
              <li>About us</li>
            </Link>
            <li>Delivary</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
        <div className="footer-content-right">
          <h2>Get in touch</h2>
          <ul>
            <li>+91 0000000000</li>
            <li>hello@tomato.com</li>
          </ul>
        </div>
      </div>
      <hr />
      <p className="footer-copyright">
        Copyright 2025 © Tomato.in - All Rights Reserved.
      </p>
    </div>
  );
}

export default Footer;
