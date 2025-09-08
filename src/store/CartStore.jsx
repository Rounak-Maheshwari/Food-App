import { createContext, useEffect, useState } from "react";
import { food_list } from "../assets/assets";

export const CartStore = createContext({
  cartItems: [],
  addToCart: () => {},
  removeFromCart: () => {},
  calculatCarteSubtotal: () => {},
  promoCode: "",
  getCartItemsQuantity: () => {},
  isPromoCorrect: null,
});

function CartStoreProvider({ children }) {
  let [cartItems, setCartItems] = useState([]);
  let [isPromoCorrect, setIsPromoCorrect] = useState(false);
  function addToCart(id, quantity) {
    // console.log("id is: ", id);
    let allCartItems = [...cartItems];
    let isItemPresent = false;
    allCartItems.forEach((item) => {
      if (item._id === id) {
        isItemPresent = true;
        // console.log("true");
        return;
      }
    });
    if (isItemPresent) {
      // console.log("Item present: yes");
      setCartItems((prevItems) => {
        return prevItems.map((item) => {
          if (item._id === id) {
            // console.log("item_id: ", item._id);
            let updateItem = { ...item, quantity: quantity };
            // console.log("Updated Item: ", updateItem);
            return updateItem;
          }
          return item;
        });
      });
    } else {
      // console.log("Item present: false");
      // console.log("id: ", id);

      let item = food_list.find((item) => item._id === id);
      let newItem = { ...item, quantity: quantity };
      // console.log("New Item Added: ", newItem);
      setCartItems((prevItems) => {
        return [...prevItems, newItem];
      });
    }
  }

  function removeFromCart(id) {
    setCartItems((prevItems) => {
      return prevItems
        .map((item) => {
          if (item._id === id) {
            if (item.quantity >= 1) {
              let updatedItem = { ...item, quantity: item.quantity - 1 };
              if (updatedItem.quantity <= 0) {
                return null;
              } else {
                return updatedItem;
              }
            }
          }
          return item;
        })
        .filter(Boolean);
    });
  }

  function calculatCarteSubtotal() {
    let subtotal = 0;
    cartItems.forEach((item) => {
      let itemTotal = item.price * item.quantity;
      subtotal += itemTotal;
    });
    return subtotal;
  }

  function getCartItemsQuantity() {
    let quantity = 0;
    cartItems.forEach((item) => {
      quantity += item.quantity;
    });
    return quantity;
  }

  // used useEffect to render cartItems just to know whether it works properly.
  useEffect(() => {
    console.log("cart items updated", cartItems);
  }, [cartItems]);

  return (
    <CartStore.Provider
      value={{
        cartItems: cartItems,
        addToCart: addToCart,
        removeFromCart: removeFromCart,
        calculatCarteSubtotal: calculatCarteSubtotal,
        promoCode: "FIRSTORDER",
        getCartItemsQuantity: getCartItemsQuantity,
        isPromoCorrect: isPromoCorrect,
        setIsPromoCorrect: setIsPromoCorrect,
      }}
    >
      {children}
    </CartStore.Provider>
  );
}

export default CartStoreProvider;
