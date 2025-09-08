import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home/Home.jsx";
import Cart from "./pages/Cart/Cart.jsx";
import PlaceOrder from "./pages/PlaceOrder/PlaceOrder.jsx";
import FoodStoreContext from "./store/FoodStore.jsx";
import FoodStoreContextProvider from "./store/FoodStore.jsx";
import CartStoreProvider from "./store/CartStore.jsx";
import About from "./pages/About Us/About.jsx";

let router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/cart",
        element: <Cart />,
      },
      {
        path: "/place-order",
        element: <PlaceOrder />,
      },
      {
        path: "/about-us",
        element: <About />,
      },
    ],
  },
]);
createRoot(document.getElementById("root")).render(
  <FoodStoreContextProvider>
    <CartStoreProvider>
      <RouterProvider router={router} />
    </CartStoreProvider>
  </FoodStoreContextProvider>
);
