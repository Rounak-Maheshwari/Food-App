import "./Navbar.css";
import { assets } from "../../assets/assets";
import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { CartStore } from "../../store/CartStore";

function Navbar({ setShowLogin }) {
  let [menu, setMenu] = useState("home");
  let { getCartItemsQuantity } = useContext(CartStore);

  function handleSignInBtn() {
    setShowLogin(true);
  }

  return (
    <div className="navbar">
      <Link to={"/"}>
        <img src={assets.logo} alt="" className="logo" />
      </Link>
      <ul className="navbar-menu">
        <Link
          to={"/"}
          className={menu === "home" ? "active" : ""}
          onClick={() => {
            setMenu("home");
          }}
        >
          Home
        </Link>
        <a
          href={"#menu"}
          className={menu === "menu" ? "active" : ""}
          onClick={() => {
            setMenu("menu");
          }}
        >
          Menu
        </a>
        <a
          href={"#app-download"}
          className={menu === "mobile-app" ? "active" : ""}
          onClick={() => {
            setMenu("mobile-app");
          }}
        >
          Mobile-App
        </a>
        <a
          href="#footer"
          className={menu === "contact-us" ? "active" : ""}
          onClick={() => {
            setMenu("contact-us");
          }}
        >
          Contact Us
        </a>
      </ul>
      <div className="navbar-right">
        {/* <img src={assets.search_icon} alt="" /> */}
        <div className="navbar-search-icon">
          <Link to={"/cart"}>
            <img src={assets.basket_icon} alt="" />
            {getCartItemsQuantity() >= 1 && (
              <div className="dot">{getCartItemsQuantity()}</div>
            )}
          </Link>
        </div>
        <button onClick={handleSignInBtn}>sign in</button>
      </div>
    </div>
  );
}

export default Navbar;
