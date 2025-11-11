import React from "react";
import { Link } from "react-router-dom";

const AuthLayoutReusable = ({ children, type = "login", title, image }) => {
  const isLogin = type === "login";

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="w-full max-w-5xl flex shadow-lg rounded-lg overflow-hidden">
        {/* KIRI: FORM */}
        <div className="w-full md:w-1/2 p-10">
          <h2 className="text-2xl font-bold text-center text-[#5C4033] mb-2">
            {title || (isLogin ? "Login Page" : "Register Page")}
          </h2>

          <p className="text-center text-gray-500 mb-6">
            {isLogin
              ? "Selamat datang, silakan buat akun Anda"
              : "Selamat datang, silakan masuk ke akun Anda"}
          </p>

          {/* Children form (input & button) */}
          {children}

          {/* Link Tanya Admin hanya saat login */}
          {isLogin && (
            <p className="text-center text-sm text-gray-600 mt-4">
              Lupa Password?{" "}
              <Link to="/tanyaadmin" className="text-blue-600 hover:underline">
                Tanya Admin
              </Link>
            </p>
          )}

          {/* Switch login/register */}
          <div className="mt-4 text-sm text-center text-gray-600">
            {isLogin ? (
              <>
                Belum punya akun?
                <Link to="/register" className="text-blue-600 ml-1">
                  Register
                </Link>
              </>
            ) : (
              <>
                Sudah Punya Akun?
                <Link to="/login" className="text-blue-600 ml-1">
                  Login
                </Link>
              </>
            )}
          </div>
        </div>

        {/* KANAN: ILUSTRASI */}
        <div className="hidden md:flex md:w-1/2 bg-teal-500 items-center justify-center">
          <img
            src={image || "/images/loginpuskes.png"}
            alt="Login Illustration"
            className="w-4/5 object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default AuthLayoutReusable;
