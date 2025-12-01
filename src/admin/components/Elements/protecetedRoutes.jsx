// src/admin/components/ProtectedRoute.jsx
import React, { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { Loader2 } from "lucide-react";

const ProtectedRoute = ({ children }) => {
  const [isChecking, setIsChecking] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Simulate checking token (bisa ditambah validasi ke backend)
    const checkAuth = () => {
      const token = localStorage.getItem("adminToken");
      
      console.log("🛡️ ProtectedRoute - Checking authentication");
      console.log("🔑 Token:", token);

      if (!token || token === "null" || token === "undefined") {
        console.warn("⚠️ No valid token found");
        setIsAuthenticated(false);
      } else {
        console.log("✅ Valid token found");
        setIsAuthenticated(true);
      }

      setIsChecking(false);
    };

    checkAuth();
  }, []);

  // Loading state
  if (isChecking) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-blue-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600 font-medium" style={{ fontFamily: "'Montserrat', sans-serif" }}>
            Memverifikasi akses...
          </p>
        </div>
      </div>
    );
  }

  // Redirect jika tidak authenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Render children jika authenticated
  return <>{children}</>;
};

export default ProtectedRoute;
