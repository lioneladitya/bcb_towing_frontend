import React from "react";
import Button from "../Elements/Button/Button";
import { loginUser } from "../../api/auth";
import { useState } from "react";

const FormLogin = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleLogin = async (event) => {
    event.preventDefault();
    setIsLoading(true); // mulai loading
    setError(null); // reset error message

    const email = event.target.email.value;
    const password = event.target.password.value;

    try {
      const data = await loginUser(email, password);

      // Simpan token ke localStorage
      localStorage.setItem("token", data.access_token); // asumsi API ngasih access_token
      localStorage.setItem("refresh_token", data.refresh_token); // kalau ada refresh_token
      localStorage.setItem("email", email); // optional, kalau mau simpan email user

      // Redirect ke halaman setelah login
      window.location.href = "/admin";
    } catch (error) {
      console.error("Error saat login:", error);

      // Jika API error, biasanya error.response.data.message
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Terjadi kesalahan saat login.";
      setError(errorMessage);
    } finally {
      setIsLoading(false); // selesai loading
    }
  };

  return (
    <form onSubmit={handleLogin} className="space-y-4">
      {error && <p className="text-red-500">{error}</p>}
      <input
        label="Email"
        name="email"
        type="email"
        placeholder="youremail@gmailcom"
        className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 bg-blue-50"
      />
      <input
        label="Password"
        name="password"
        type="password"
        placeholder="*********"
        className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 bg-blue-50"
      />

      <Button
        variant="w-full bg-teal-500 font-semibold"
        type="submit"
        disabled={isLoading}
      >
        {isLoading ? "Loading..." : "Login"}
      </Button>
    </form>
  );
};

export default FormLogin;
