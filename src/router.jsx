import { createHashRouter } from "react-router";
import Login from "./views/Login";
import Home from "./views/font/Home";
import Products from "./views/font/Products";
import SingleProduct from "./views/font/SingleProduct";
import Cart from "./views/font/Cart";
import NotFound from "./views/font/NotFound";
import FrontendLayout from "./layout/FrontendLayout";
import Service from "./views/font/service";
import ProductList from "./views/back/ProductList";
import Checkout from "./views/font/Checkout";

export const routes = ({ isAuth, setIsAuth }) =>
  createHashRouter([
    {
      path: "/",
      element: <FrontendLayout isAuth={isAuth} setIsAuth={setIsAuth} />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "product",
          element: <Products />,
        },
        {
          path: "product/:id",
          element: <SingleProduct />,
        },
        {
          path: "cart",
          element: <Cart />,
        },
        {
          path: "checkout",
          element: <Checkout />,
        },
        {
          path: "login",
          element: <Login setIsAuth={setIsAuth} />,
        },
        {
          path: "productlist",
          element: <ProductList setIsAuth={setIsAuth} />,
        },
        {
          path: "service",
          element: <Service />,
        },
      ],
    },
    {
      path: "*",
      element: <NotFound />,
    },
  ]);
