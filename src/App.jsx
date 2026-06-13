import React from "react";
import { Routes, Route } from "react-router-dom";
import Root from "./components/Root";
import Login from "./pages/auth/Login";
import { ToastContainer } from "react-toastify";
import ProtectedRoute from "./routes/ProtectedRoute";
import Product from "./features/admin/Product";
import Categories from "./features/admin/Categories";
import Users from "./features/admin/Users";
import Profile from "./features/admin/Profile";
import Suppliers from "./features/admin/Suppliers";
import EditCategory from "./features/admin/EditCategory";
import Dashboard from "./pages/Dashboard";
import CustomerProducts from "./features/customer/CustomerProducts";
import Orders from "./features/customer/Orders";
import CustomerProfile from "./features/customer/CustomerProfile";
import Summary from "./features/admin/Summary";
import CheckOutButton from "./payment/CheckOutButton";
import Success from "./payment/Success";
import Failure from "./payment/Failure";
import Navbar from "./components/Navbar";
import GetProducts from "./pages/products/GetProducts";
import ProductDetails from "./pages/products/ProductDetails";
import CartPage from "./pages/products/CartPage";

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Root />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute requiredRole={["admin"]}>
              <Dashboard />
            </ProtectedRoute>
          }
        >
          <Route index element={<Summary />} />
          <Route path="products" element={<Product />} />
          <Route path="categories" element={<Categories />} />
          <Route path="suppliers" element={<Suppliers />} />
          <Route path="orders" element={<Orders />} />
          <Route path="users" element={<Users />} />
          <Route path="profile" element={<Profile />} />
          <Route path="category/:categoryId" element={<EditCategory />} />
        </Route>
        <Route
          path="/customer"
          element={
            <ProtectedRoute requiredRole={["customer"]}>
              <Dashboard />
            </ProtectedRoute>
          }
        >
          <Route index element={<>Customer Dashboard / Home Overview</>} />
          <Route path="products" element={<CustomerProducts />} />
          <Route path="orders" element={<Orders />} />
          <Route path="profile" element={<CustomerProfile />} />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/unauthorized" element={<>Unauthorized</>} />
        <Route path="/payment" element={<CheckOutButton />} />
        <Route path="/success" element={<Success />} />
        <Route path="/failure" element={<Failure />} />
        <Route path="/products" element={<GetProducts />} />
        <Route
          path="/products-detail/:productId"
          element={<ProductDetails />}
        />
        <Route path="/cart" element={<CartPage />} />
      </Routes>
      <ToastContainer />
    </div>
  );
};

export default App;
