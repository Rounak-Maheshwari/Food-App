import { useContext, useEffect, useRef, useState } from "react";
import { CartStore } from "../../store/CartStore";
import "./Cart.css";
import { MdDelete } from "react-icons/md";
import { useNavigate } from "react-router-dom";

function Cart() {
  let {
    cartItems,
    removeFromCart,
    calculatCarteSubtotal,
    promoCode,
    setIsPromoCorrect,
    isPromoCorrect,
  } = useContext(CartStore);

  let [promoMessage, setPromoMessage] = useState("");

  let navigate = useNavigate();

  let promocode = useRef();

  useEffect(() => {
    setTimeout(() => {
      setPromoMessage("");
    }, 4000);
  }, [promoMessage]);

  return (
    <div className="cart ">
      <div className="cart-items">
        <div className="cart-items-title">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Qty</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br />
        <hr />
        {cartItems.map((item, index) => {
          return (
            <div key={index}>
              <div className="cart-items-title cart-items-item">
                <img src={item.image} alt="" />
                <p>{item.name}</p>
                <p>${item.price}</p>
                <p>{item.quantity}</p>
                <p>${item.price * item.quantity}</p>
                <p
                  className="delete"
                  onClick={() => {
                    removeFromCart(item._id);
                  }}
                >
                  <MdDelete />
                </p>
              </div>
              <hr />
            </div>
          );
        })}
      </div>
      <div className="cart-bottom">
        <div className="cart-total">
          <h2>Cart Total</h2>
          <div className="cart-total-details">
            <p>Subtotal</p>
            <p>${calculatCarteSubtotal()}</p>
          </div>
          <hr />
          <div className="cart-total-details">
            <p>Delivary Fee</p>
            <p>${calculatCarteSubtotal() != 0 ? 2 : 0}</p>
          </div>
          <hr />
          {isPromoCorrect && (
            <>
              <div className="cart-total-details">
                <p>Promo Applied (5% off)</p>
                <p>-${(calculatCarteSubtotal() * 5) / 100}</p>
              </div>
              <hr />
            </>
          )}
          <div className="cart-total-details">
            <p>Total {isPromoCorrect && " (after discount)"}</p>
            <p>
              $
              {calculatCarteSubtotal() === 0
                ? 0
                : isPromoCorrect
                ? calculatCarteSubtotal() +
                  2 -
                  (calculatCarteSubtotal() * 5) / 100
                : calculatCarteSubtotal() + 2}
            </p>
          </div>
          <button
            onClick={() => {
              navigate("/place-order");
            }}
          >
            PROCEED TO CHECKOUT
          </button>
        </div>
        <div className="cart-promo-code">
          <div>
            <p>Enter your promo code here</p>
            <div className="cart-promo-input">
              <input type="text" placeholder="Promo Code" ref={promocode} />
              <button
                onClick={() => {
                  if (promocode.current.value === promoCode) {
                    setIsPromoCorrect(true);
                    setPromoMessage("Promo code applied successfully! 🎉");
                  } else {
                    setIsPromoCorrect(false);
                    setPromoMessage("Invalid promo code. Please try again.");
                    promocode.current.value = "";
                  }
                }}
              >
                Submit
              </button>
            </div>
            <span
              style={{
                color: isPromoCorrect ? "green" : "red",
                marginTop: "10px",
                display: "block",
              }}
            >
              {promoMessage}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
