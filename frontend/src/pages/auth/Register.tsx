import { useState } from "react";

import { useNavigate, Link } from "react-router-dom";

import api from "../../api/axios";

import toast from "react-hot-toast";

const Register = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [role, setRole] = useState("STUDENT");

  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/auth/register", {
        name,
        email,
        password,
        role,
      });

      setLoading(false);

      toast.success("Registration Successful");

      navigate("/");
    } catch (error: any) {
      console.log(error);

      setLoading(false);

      toast.error(error.response?.data?.message || "Registration Failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-10 rounded-xl shadow-lg w-[400px]">
        <h1 className="text-3xl font-bold mb-8 text-center">Register</h1>

        <form onSubmit={handleRegister} className="flex flex-col gap-5">
          <input
            type="text"
            placeholder="Enter name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border p-3 rounded-lg"
          />

          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border p-3 rounded-lg"
          />

          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border p-3 rounded-lg"
          />

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="border p-3 rounded-lg"
          >
            <option value="STUDENT">STUDENT</option>

            <option value="FACULTY">FACULTY</option>
          </select>

          <button
            disabled={loading}
            className="bg-black text-white p-3 rounded-lg disabled:bg-gray-500"
          >
            {loading ? "Creating Account..." : "Register"}
          </button>
        </form>

        <p className="mt-5 text-center">
          Already have account?
          <Link to="/" className="text-blue-500 ml-2">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
