import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [data, setData] = useState({ username: "", password: "" });
  const nav = useNavigate();

  const register = async () => {
    try {
      await axios.post("https://crud-jwt-api.onrender.com/auth/register", {
        ...data,
        role: "user",
      });
      alert("Registered! Now login.");
      nav("/login");
    } catch (err) {
        if (err.response?.data?.status_code === 401){
            alert(err.response?.data?.message || "Enter valid credentials")
        } else if (err.response?.data?.status_code === 409){
            alert(err.response?.data?.message || "User already exists")
            nav("/login");
        } else if (err.response?.data?.status_code === 400){
            alert(err.response?.data?.message || "Registration failed")
        } else{
            alert(err.response?.data?.message)
        }
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="bg-white p-6 shadow rounded w-80 flex flex-col gap-2">
        <h2 className="text-lg font-bold">Register</h2>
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
          onClick={register}
          className="bg-green-500 text-white w-full p-2 rounded"
        >
          Register
        </button>
        <div className="flex flow-row justify-between items-center">
          <p className="text-sm">Already have an account?</p>
          <a href="/login" className="text-sm text-blue-500">
            Login
          </a>
        </div>
      </div>
    </div>
  );
}
