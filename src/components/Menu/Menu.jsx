import "./Menu.css";
import { menu_list } from "../../assets/assets";
import { useContext, useState } from "react";
import { FoodContext } from "../../store/FoodStore";

function Menu() {
  let { sortFoodList } = useContext(FoodContext);
  let [category, setCategory] = useState("All");
  return (
    <div className="menu" id="menu">
      <h1>Explore our Menu</h1>
      <p className="menu-text">
        Choose from a diverse menu featuring a delectable array of dishes
        crafted with the finest ingredients and culinary expertise. Our mission
        is to satisfy your cravings and elevate your dining experience, one
        delicious meal at a time.
      </p>
      <div className="menu-list">
        {menu_list.map((item, index) => {
          return (
            <div
              className="menu-list-item"
              key={index}
              onClick={() => {
                console.log("clicked", item.menu_name);
                sortFoodList(item.menu_name);
                setCategory(item.menu_name);
              }}
            >
              <img
                src={item.menu_image}
                alt={`${item.menu_name}-img`}
                className={category === item.menu_name ? "active" : ""}
              />
              <p>{item.menu_name}</p>
            </div>
          );
        })}
      </div>
      <hr />
    </div>
  );
}

export default Menu;
