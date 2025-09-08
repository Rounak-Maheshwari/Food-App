import { useEffect, useRef, useState } from "react";
import "./LoginPopup.css";
import { assets } from "../../assets/assets";
import { FaEye, FaEyeSlash } from "react-icons/fa";

function LoginPopup({ setShowLogin }) {
  let [auth, setAuth] = useState("Login");
  let [showPassword, setShowPassword] = useState(false);
  let passwarodValue = useRef();

  useEffect(() => {
    let password = "";
    if (showPassword === true) {
      password = passwarodValue.current.value;
    }
  }, [showPassword]);

  return (
    <div className="login-popup">
      <form action="" className="login-popup-container">
        <div className="login-popup-title">
          <h2>{auth}</h2>
          <img
            onClick={() => {
              setShowLogin(false);
            }}
            src={assets.cross_icon}
            alt=""
          />
        </div>
        <div className="login-popup-inputs">
          {auth === "Sign Up" && (
            <input type="text" placeholder="Enter your name" required />
          )}
          <input type="email" placeholder="Enter your email" required />
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            required
            className="password-input"
          />
          {showPassword ? (
            <FaEye
              className="eye-icon"
              onClick={() => {
                setShowPassword(false);
              }}
            />
          ) : (
            <FaEyeSlash
              className="eye-icon"
              onClick={() => {
                setShowPassword(true);
              }}
            />
          )}
        </div>
        <button>{auth === "Sign Up" ? "Create Account" : "Login"}</button>
        <div className="login-popup-condition">
          <input type="checkbox" name="" id="" required ref={passwarodValue} />
          <p>By continuing, I agree the terms of use & the privacy policy.</p>
        </div>
        {auth === "Login" ? (
          <p>
            Create a new account?{" "}
            <span
              onClick={() => {
                setAuth("Sign Up");
              }}
            >
              Click here
            </span>
          </p>
        ) : (
          <p>
            Already have an account?{" "}
            <span
              onClick={() => {
                setAuth("Login");
              }}
            >
              Login here
            </span>
          </p>
        )}
      </form>
    </div>
  );
}

export default LoginPopup;
