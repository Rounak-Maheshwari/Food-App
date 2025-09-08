import { useContext } from "react";
import "./FoodDisplay.css";
import { FoodContext } from "../../store/FoodStore";
import FoodItemCard from "../FoodItemCard/FoodItemCard";

function FoodDisplay() {
  let { foodList } = useContext(FoodContext);
  return (
    <div className="food-display" id="food-display">
      <h2>Top dishes near you</h2>
      <div className="food-display-list">
        {foodList.map((item, index) => {
          return (
            <FoodItemCard
              key={index}
              price={item.price}
              id={item._id}
              name={item.name}
              description={item.description}
              image={item.image}
            />
          );
        })}
      </div>
    </div>
  );
}

export default FoodDisplay;
