import { useContext } from "react";
import "./PlaceOrder.css";
import { CartStore } from "../../store/CartStore";

function PlaceOrder() {
  let { calculatCarteSubtotal, isPromoCorrect } = useContext(CartStore);
  return (
    <form action="" className="place-order">
      <div className="place-order-left">
        <p className="title">Delivary Information</p>
        <div className="multifields">
          <input type="text" placeholder="Enter your First Name" required />
          <input type="text" placeholder="Enter your Last Name" required />
        </div>
        <input
          type="email"
          name=""
          id=""
          placeholder="Enter your email id"
          required
        />
        <input type="text" name="" id="" placeholder="Street Name" required />
        <div className="multifields">
          <input type="text" placeholder="City" required />
          <input type="text" placeholder="State" required />
        </div>
        <div className="multifields">
          <input type="text" placeholder="Pin Code" required />
          <input type="text" placeholder="Country" required />
        </div>
        <input
          type="tel"
          name=""
          id=""
          placeholder="Enter your phone number"
          required
        />
      </div>
      <div className="place-order-right">
        <div className="cart-total">
          <h2>Cart Total</h2>
          <div className="cart-total-details">
            <p>Subtotal</p>
            <p>${calculatCarteSubtotal()}</p>
          </div>
          <hr />
          <div className="cart-total-details">
            <p>Delivary Fee</p>
            <p>${2}</p>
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
              {isPromoCorrect
                ? calculatCarteSubtotal() +
                  2 -
                  (calculatCarteSubtotal() * 5) / 100
                : calculatCarteSubtotal() + 2}
            </p>
          </div>
          <button>PROCEED TO PAYMENT</button>
        </div>
      </div>
    </form>
  );
}

export default PlaceOrder;
