import { useState } from "react";

import api from "../../api/axios";

import { useNavigate, Link } from "react-router-dom";

import toast from "react-hot-toast";

const Login = () => {
  const [email, setEmail] = useState("");

  const [loading, setLoading] = useState(false);

  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await api.post("/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", response.data.data.token);

      localStorage.setItem("user", JSON.stringify(response.data.data.user));

      toast.success("Login Successful");
      setLoading(false);

      const user = response.data.data.user;

      if (user.role === "ADMIN") {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }
    } catch (error: any) {
      console.log(error);

      toast.error(error.response?.data?.message || "Login Failed");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-10 rounded-xl shadow-lg w-[400px]">
        <h1 className="text-3xl font-bold mb-8 text-center">
          Campus Booking Login
        </h1>

        <form onSubmit={handleLogin} className="flex flex-col gap-5">
          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border p-3 rounded-lg outline-none"
          />

          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border p-3 rounded-lg outline-none"
          />

          <button
            disabled={loading}
            className="bg-black text-white p-3 rounded-lg hover:bg-gray-800 disabled:bg-gray-500"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="mt-5 text-center">
          Don't have an account?
          <Link to="/register" className="text-blue-500 ml-2">
            Register
          </Link>
        </p>

        <p className="mt-3 text-center">
          <Link to="/forgot-password" className="text-red-500">
            Forgot Password?
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
