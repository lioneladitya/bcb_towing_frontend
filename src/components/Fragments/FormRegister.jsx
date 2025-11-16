// src/components/Fragments/FormRegister.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { registerUser } from "../../api/auth";

const FormRegister = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleRegister = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    setError(null);
    setSuccess(false);

    const username = event.target.username.value;
    const email = event.target.email.value;
    const password = event.target.password.value;

    // Backend butuh "name", bukan "username"
    const payload = {
      name: username,
      email,
      password,
    };

    try {
      await registerUser(payload); // kirim 1 object
      setSuccess(true);
      event.target.reset();

      setTimeout(() => {
        window.location.href = "/login";
      }, 2000);
    } catch (error) {
      console.error("Error saat register:", error);

      let errorMessage = "Terjadi kesalahan saat registrasi.";

      if (!error.response) {
        errorMessage = "Tidak dapat terhubung ke server.";
      } else if (error.response.status === 409) {
        errorMessage = "Email atau username sudah terdaftar.";
      } else if (error.response.status === 400) {
        // Ambil pesan detail dari backend kalau ada
        errorMessage =
          error.response.data?.message ||
          "Data tidak valid. Periksa kembali form Anda.";
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      }

      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const inputVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  };

  const buttonVariants = {
    hover: {
      scale: 1.02,
      boxShadow: "0 20px 40px rgba(8, 145, 178, 0.4)",
      transition: {
        duration: 0.2,
      },
    },
    tap: {
      scale: 0.98,
    },
  };

  return (
    <>
      {/* Error Alert */}
      {error && (
        <motion.div
          className="mb-6 bg-red-50 border-l-4 border-red-500 p-3 rounded-r-lg"
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -50, opacity: 0 }}
        >
          <div className="flex items-center">
            <svg
              className="w-4 h-4 text-red-500 mr-2 flex-shrink-0"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                clipRule="evenodd"
              />
            </svg>
            <p className="text-xs text-red-700 font-medium">{error}</p>
          </div>
        </motion.div>
      )}

      {/* Success Alert */}
      {success && (
        <motion.div
          className="mb-6 bg-green-50 border-l-4 border-green-500 p-3 rounded-r-lg"
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
        >
          <div className="flex items-center">
            <svg
              className="w-4 h-4 text-green-500 mr-2 flex-shrink-0"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            <p className="text-xs text-green-700 font-medium">
              Registrasi berhasil! Mengalihkan ke login...
            </p>
          </div>
        </motion.div>
      )}

      {/* Form */}
      <form onSubmit={handleRegister} className="space-y-4">
        {/* Username Field */}
        <motion.div
          variants={inputVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.4 }}
        >
          <div className="relative">
            <motion.input
              name="username"
              type="text"
              placeholder="Username"
              className="w-full px-4 py-3 pr-11 bg-[#f0f2f5] border-0 rounded-lg text-slate-700 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/30 transition-all duration-200"
              required
              minLength={3}
              whileFocus={{ scale: 1.01 }}
            />
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <svg
                className="w-5 h-5 text-slate-400"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
          </div>
        </motion.div>

        {/* Email Field */}
        <motion.div
          variants={inputVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.5 }}
        >
          <div className="relative">
            <motion.input
              name="email"
              type="email"
              placeholder="Email"
              className="w-full px-4 py-3 pr-11 bg-[#f0f2f5] border-0 rounded-lg text-slate-700 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/30 transition-all duration-200"
              required
              whileFocus={{ scale: 1.01 }}
            />
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <svg
                className="w-5 h-5 text-slate-400"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
            </div>
          </div>
        </motion.div>

        {/* Password Field */}
        <motion.div
          variants={inputVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.6 }}
        >
          <div className="relative">
            <motion.input
              name="password"
              type="password"
              placeholder="Password"
              className="w-full px-4 py-3 pr-11 bg-[#f0f2f5] border-0 rounded-lg text-slate-700 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/30 transition-all duration-200"
              required
              minLength={8}
              whileFocus={{ scale: 1.01 }}
            />
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <svg
                className="w-5 h-5 text-slate-400"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
          </div>
        </motion.div>

        {/* Register Button */}
        <motion.button
          type="submit"
          disabled={isLoading || success}
          className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold py-3 rounded-lg shadow-lg shadow-cyan-500/25 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed text-sm mt-2"
          variants={buttonVariants}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          whileHover="hover"
          whileTap="tap"
        >
          {isLoading ? (
            <span className="flex items-center justify-center">
              <motion.svg
                className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </motion.svg>
              Registering...
            </span>
          ) : success ? (
            "Success!"
          ) : (
            "Register"
          )}
        </motion.button>
      </form>
    </>
  );
};

export default FormRegister;
