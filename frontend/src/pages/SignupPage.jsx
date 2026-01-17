import React, { useState } from "react";
import { Link } from "react-router-dom";

const SignupPage = () => {
  const [formData, setFormData] = useState({
    username: "",
    name: "",
    email: "",
    password: "",
    role: "user",
  });

  const { username, name, email, password, role } = formData;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/user/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          name,
          email,
          password,
          role,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("User registered successfully");
      } else {
        alert(data.message || "Registration failed");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    }
  };

  return (
    <div className="flex items-center justify-center py-20 px-4">
      <div className="w-full max-w-sm bg-white rounded-xl shadow-2xl p-6">
        {/* Role Toggle */}
<div className="flex justify-center mb-4">
  <div className="flex bg-gray-100 rounded-lg p-1">
    <button
      type="button"
      onClick={() => setFormData({ ...formData, role: "user" })}
      className={`px-4 py-1.5 text-sm font-medium rounded-md transition
        ${
          role === "user"
            ? "bg-indigo-600 text-white shadow"
            : "text-gray-600 hover:text-gray-800"
        }`}
    >
      User
    </button>

    <button
      type="button"
      onClick={() => setFormData({ ...formData, role: "admin" })}
      className={`px-4 py-1.5 text-sm font-medium rounded-md transition
        ${
          role === "admin"
            ? "bg-indigo-600 text-white shadow"
            : "text-gray-600 hover:text-gray-800"
        }`}
    >
      Admin
    </button>
  </div>
</div>

        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">
          Create your account
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-600 mb-1">
              Username
            </label>
            <input
              type="text"
              name="username"
              value={username}
              onChange={handleChange}
              className="w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={name}
              onChange={handleChange}
              className="w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={email}
              onChange={handleChange}
              className="w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={password}
              onChange={handleChange}
              className="w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-md font-medium transition"
          >
            Register
          </button>
        </form>

        <p className="text-xs text-center text-gray-500 mt-4">
          Already have an account?{" "}
          
            <Link to={"/login"} className="text-indigo-600 cursor-pointer hover:underline">Login</Link>
          
        </p>
      </div>
    </div>
  );
};

export default SignupPage;
