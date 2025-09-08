import { useContext, useEffect, useState } from "react";
import { assets } from "../../assets/assets";
import "./FoodItemCard.css";
import { CartStore } from "../../store/CartStore";

function FoodItemCard({ id, name, price, description, image }) {
  let { addToCart, cartItems, removeFromCart } = useContext(CartStore);
  let [itemCount, setItemCount] = useState(0);

  return (
    <div className="food-card">
      <div className="food-img-container">
        <img src={image} alt="" className="food-item-image" />
        {itemCount === 0 ? (
          <img
            src={assets.add_icon_white}
            alt=""
            className="add"
            onClick={() => {
              setItemCount(1);
              addToCart(id, 1);
            }}
          />
        ) : (
          <div className="food-item-counter">
            <img
              src={assets.remove_icon_red}
              onClick={() => {
                setItemCount((prevCount) => {
                  let newCount = prevCount - 1;
                  removeFromCart(id);
                  return newCount;
                });
              }}
              alt=""
            />
            <p>{itemCount}</p>
            <img
              src={assets.add_icon_green}
              onClick={() => {
                setItemCount((prevCount) => {
                  let newCount = prevCount + 1;
                  addToCart(id, newCount);
                  return newCount;
                });
              }}
              alt=""
            />
          </div>
        )}
      </div>
      <div className="food-item-info">
        <div className="food-item-name-rating">
          <p>{name}</p>
          <img src={assets.rating_starts} alt="" />
        </div>
        <p className="food-item-description">{description}</p>
        <p className="food-item-price">${price}</p>
      </div>
    </div>
  );
}

export default FoodItemCard;
