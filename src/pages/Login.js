import { useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [data, setData] = useState({ username: "", password: "" });
  const { login } = useAuth();
  const nav = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        "https://crud-jwt-api.onrender.com/auth/login",
        data,
        { withCredentials: true },
      );

      login(res.data.accessToken);
      nav("/");
    } catch (err) {
        if (err.response?.data?.status_code === 409){
            alert(err.response?.data?.message || "No user found. Please register first.");
            nav("/register")
        } else{
            alert(err.response?.data?.message || "Login failed");
        }
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="bg-white p-6 shadow rounded w-80 flex flex-col gap-2">
        <h2 className="text-lg font-bold">Login</h2>
        <input
          className="border p-2 w-full"
          placeholder="Username"
          onChange={(e) => setData({ ...data, username: e.target.value })}
        />
        <input
          className="border p-2 w-full"
          type="password"
          placeholder="Password"
          onChange={(e) => setData({ ...data, password: e.target.value })}
        />
        <button
          onClick={handleLogin}
          className="bg-blue-500 text-white w-full p-2 rounded"
        >
          Login
        </button>
        <div className="flex flow-row justify-between items-center">
          <p className="text-sm">Don't have an account?</p>
          <a href="/register" className="text-sm text-blue-500">
            Register
          </a>
        </div>
      </div>
    </div>
  );
}
