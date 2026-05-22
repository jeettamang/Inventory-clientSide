import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  List,
  Package,
  Truck,
  ShoppingCart,
  Users,
  User,
  LogOut,
} from "lucide-react";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";

const adminMenus = [
  {
    name: "Dashboard",
    path: "/admin",
    icon: <LayoutDashboard />,
    isParent: true,
  },
  {
    name: "Categories",
    path: "/admin/categories",
    icon: <List />,
    isParent: false,
  },
  {
    name: "Products",
    path: "/admin/products",
    icon: <Package />,
    isParent: false,
  },
  {
    name: "Suppliers",
    path: "/admin/suppliers",
    icon: <Truck />,
    isParent: false,
  },
  {
    name: "Orders",
    path: "/admin/orders",
    icon: <ShoppingCart />,
    isParent: false,
  },
  {
    name: "Users",
    path: "/admin/users",
    icon: <Users />,
    isParent: false,
  },
  {
    name: "Profile",
    path: "/admin/profile",
    icon: <User />,
    isParent: false,
  },
  {
    name: "Logout",
    path: "/login",
    icon: <LogOut />,
    isParent: false,
  },
];
const userMenus = [
  {
    name: "Dashboard",
    path: "/customer",
    icon: <LayoutDashboard />,
    isParent: true,
  },
  {
    name: "Products",
    path: "/customer/products",
    icon: <Package />,
    isParent: false,
  },

  {
    name: "Orders",
    path: "/customer/orders",
    icon: <ShoppingCart />,
    isParent: false,
  },
  {
    name: "Profile",
    path: "/customer/profile",
    icon: <User />,
    isParent: false,
  },
  {
    name: "Logout",
    path: "/login",
    icon: <LogOut />,
    isParent: false,
  },
];

const Sidebar = () => {
  const navigate = useNavigate();
  const { user, logOut } = useContext(AuthContext);
  const activeMenu = user?.role === "admin" ? adminMenus : userMenus;

  const handleLogOut = (e) => {
    if (logOut) {
      e.preventDefault();
      logOut();
      navigate("/login");
    }
  };
  return (
    <div className="w-64 bg-gray-800 min-h-screen text-white flex flex-col shadow-xl fixed">
      <div className="pt-6 text-center text-2xl font-bold border-b border-gray-600">
        <span className="hidden sm:block">Inventory MS</span>
        <span className="md:hidden sm:hidden lg:hidden">IMS</span>
      </div>
      <nav className="p-4">
        <ul className="flex flex-col gap-2">
          {activeMenu.map((item) => (
            <li key={item.name}>
              <NavLink
                end={item.isParent}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-4 p-3 rounded-lg transition-colors ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "hover:bg-gray-700 text-gray-300"
                  }`
                }
              >
                <span className="text-xl">{item.icon}</span>
                <span className="font-medium">{item.name}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;
