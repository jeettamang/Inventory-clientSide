import React, { useContext, useState } from "react";
import { api } from "../../utils/axios";
import { toast } from "react-toastify";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [err, setErr] = useState();
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useContext(AuthContext);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErr("");
    try {
      const res = await api.post("/auth/login", formData);
      console.log(res.data);
      const { user, token } = res.data;
      login(user, token);
      setFormData({
        email: "",
        password: "",
      });
      toast.success(res.data.message || "Login successful");
      if (user && user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/customer/dashboard");
      }
    } catch (error) {
      console.error(error);
      const errMessage =
        error?.response?.data?.message || "Something went wrong";
      setErr(errMessage);
      toast.error(errMessage);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div className="min-h-screen flex justify-center items-center p-8 bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col p-6 bg-white rounded-2xl"
      >
        <p className="text-sm text-red-500 italic text-center">{err}</p>
        <h2 className="font-semibold text-center text-2xl mb-2">
          Sign in Your Account
        </h2>
        <div>
          <label className="block mt-2 text-sm" htmlFor="email">
            Email
          </label>
          <input
            type="text"
            name="email"
            value={formData.email}
            placeholder="Enter your email"
            onChange={handleChange}
            required
            className="w-full border p-1.5 rounded-md text-sm"
          />
        </div>
        <div>
          <label className="block mt-2 text-sm" htmlFor="password">
            Password
          </label>
          <input
            type="password"
            name="password"
            value={formData.password}
            placeholder="********"
            onChange={handleChange}
            required
            className="w-full border p-1.5 rounded-md text-sm"
          />
        </div>
        <button className="w-full mt-2 bg-indigo-500 p-2 rounded-xl text-white font-semibold">
          {isLoading ? "Loading..." : "Sign In"}
        </button>
      </form>
    </div>
  );
};

export default Login;
