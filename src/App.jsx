import "./App.css";
import { Outlet, Route, Routes } from "react-router-dom";
import { lazy } from "react";
import AdminRoute from "./utils/AdminRoute";
import UserRoute from "./utils/UserRoute";
import ScrollToTop from "./utils/ScrollToTop";

const Footer = lazy(() => import("./components/Footer"));
const Nav = lazy(() => import("./components/Nav"));
const Home = lazy(() => import("./pages/Home"));
const Products = lazy(() => import("./pages/Products"));
const Cart = lazy(() => import("./pages/Cart"));
const ProductDetails = lazy(() => import("./pages/ProductDetails"));
const Register = lazy(() => import("./pages/Register"));
const Login = lazy(() => import("./pages/Login"));
const Management = lazy(() => import("./pages/Management"));

function App() {
  return (
    <>
      <ScrollToTop />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="products"
          element={
            <>
              <Outlet />
            </>
          }>
          <Route path="" element={<Products />} />
          <Route
            path=":productID"
            element={
              <UserRoute>
                <ProductDetails />
              </UserRoute>
            }
          />
        </Route>

        <Route
          path="cart"
          element={
            <UserRoute>
              <Cart />
            </UserRoute>
          }
        />

        {/* Admin Route */}
        <Route
          path="/management"
          element={
            <AdminRoute role="admin">
              <Management />
            </AdminRoute>
          }
        />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
