import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login } from "../../services/auth.service";
import Swal from "sweetalert2";
import InputForm from "../Elements/Input/Index";
import Button from "../Elements/Button/Index";

function FormLogin() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  // Handle input change
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // Handle form submit
  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await login(form);

      // Notifikasi sukses
      Swal.fire({
        icon: "success",
        title: "Login Successful",
        text: "Welcome back!",
        timer: 1500,
        showConfirmButton: false,
      });

      navigate("/notes");
    } catch (err) {
      console.error(err);

      // Notifikasi gagal
      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: err.response?.data?.message || "Invalid credentials",
      });
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <InputForm
          htmlFor="email"
          label="Email"
          name="email"
          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          type="email"
          placeholder="Enter your email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <InputForm
          htmlFor="password"
          label="Password"
          name="password"
          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          type="password"
          placeholder="Enter your password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <Button
          type="submit"
          className="w-full bg-yellow-400 text-blue-900 font-semibold py-3 rounded-full shadow-md transform transition hover:scale-105 hover:bg-yellow-300"
        >
          Login
        </Button>
      </form>
    </div>
  );
}

export default FormLogin;
