import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { register } from "../../services/auth.service";
import Swal from "sweetalert2";
import InputForm from "../Elements/Input/Index";
import Button from "../Elements/Button/Index";

function FormRegister() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Handle input change
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // Handle form submit
  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      await register(form);
      Swal.fire({
        icon: "success",
        title: "Registered!",
        text: "Your account has been created successfully.",
        timer: 2000,
        showConfirmButton: false,
      });
      navigate("/login");
    } catch (err) {
      console.error("Registration failed:", err);

      let message = "Registration failed.";
      if (err.response?.data?.errors) {
        message = Object.values(err.response.data.errors)
          .flat()
          .join(", ");
      } else if (err.response?.data?.message) {
        message = err.response.data.message;
      }

      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: message,
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <InputForm
          htmlFor="name"
          label="Full Name"
          name="name"
          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          placeholder="Full Name"
          type="text"
          value={form.name}
          onChange={handleChange}
          required
        />

        <InputForm
          htmlFor="email"
          label="Email Address"
          name="email"
          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          placeholder="Email Address"
          type="email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <InputForm
          htmlFor="password"
          label="Password"
          name="password"
          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          placeholder="Password"
          type="password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <InputForm
          htmlFor="password_confirmation"
          label="Password Confirmation"
          name="password_confirmation"
          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          placeholder="Password Confirmation"
          type="password"
          value={form.password_confirmation}
          onChange={handleChange}
          required
        />

        <Button
          type="submit"
          disabled={loading}
          className={`w-full bg-yellow-400 text-blue-900 font-semibold py-3 rounded-full shadow-md transform transition hover:scale-105 hover:bg-yellow-300 ${
            loading ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          {loading ? "Registering..." : "Register"}
        </Button>
      </form>
    </div>
  );
}

export default FormRegister;
