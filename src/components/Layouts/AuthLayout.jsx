import React from "react";
import { Link } from "react-router-dom";

const AuthLayoutReusable = ({ children, type = "login", title, image }) => {
  const isLogin = type === "login";

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-50">
      <div className="w-full max-w-5xl flex shadow-2xl rounded-2xl overflow-hidden bg-white">
        {/* KIRI: FORM */}
        <div className="w-full md:w-1/2 p-10">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
              {title || (isLogin ? "Welcome Back" : "Create Account")}
            </h2>

            <p className="text-center text-gray-500">
              {isLogin
                ? "Sign in to continue to your account"
                : "Sign up to create your account"}
            </p>
          </div>

          {/* Children form (input & button) */}
          {children}

          {/* Link Tanya Admin hanya saat login */}
          {isLogin && (
            <p className="text-center text-sm text-gray-600 mt-6">
              Lupa Password?{" "}
              <Link 
                to="/tanyaadmin" 
                className="text-blue-600 hover:text-blue-700 font-medium hover:underline transition-colors"
              >
                Tanya Admin
              </Link>
            </p>
          )}

          {/* Switch login/register */}
          <div className="mt-6 text-sm text-center text-gray-600">
            {isLogin ? (
              <>
                Belum punya akun?
                <Link 
                  to="/register" 
                  className="text-blue-600 hover:text-blue-700 font-medium ml-1 hover:underline transition-colors"
                >
                  Register
                </Link>
              </>
            ) : (
              <>
                Sudah Punya Akun?
                <Link 
                  to="/login" 
                  className="text-blue-600 hover:text-blue-700 font-medium ml-1 hover:underline transition-colors"
                >
                  Login
                </Link>
              </>
            )}
          </div>
        </div>

        {/* KANAN: ILUSTRASI */}
        <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-blue-600 to-blue-700 items-center justify-center relative overflow-hidden">
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full opacity-20 -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-800 rounded-full opacity-20 -ml-32 -mb-32"></div>
          
          <img
            src={image || "/images/logo_bcb1.png"}
            alt="Login Illustration"
            className="w-4/5 object-contain relative z-10"
          />
        </div>
      </div>
    </div>
  );
};

export default AuthLayoutReusable;