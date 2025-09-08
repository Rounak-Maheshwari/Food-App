import { createContext, useReducer, useState } from "react";
import { food_list } from "../assets/assets";

export let FoodContext = createContext({
  foodList: [],
  sortFoodList: () => {},
});

function foodListReducer(prevState, action) {
  let allFoodList = food_list;
  let currentState = [...prevState];
  if (action.type === "CATEGORY") {
    if (action.payload === "All") {
      currentState = [...allFoodList];
    } else {
      currentState = allFoodList.filter((itemDetails) => {
        return itemDetails.category === action.payload;
      });
    }
    // console.log(currentState);
    return currentState;
  }
}

function FoodStoreContextProvider({ children }) {
  let [foodList, dispatchFoodList] = useReducer(foodListReducer, [
    ...food_list,
  ]);

  function sortFoodList(category_type) {
    dispatchFoodList({
      type: "CATEGORY",
      payload: category_type,
    });
  }

  return (
    <FoodContext.Provider
      value={{ foodList: foodList, sortFoodList: sortFoodList }}
    >
      {children}
    </FoodContext.Provider>
  );
}

export default FoodStoreContextProvider;
