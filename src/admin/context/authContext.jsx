// src/admin/context/AuthContext.jsx
import React, {
    createContext,
    useContext,
    useEffect,
    useState,
  } from "react";
  import authAdminApi from "../../api/admin/authAdminApi";
  
  const AuthContext = createContext(null);
  
  export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
  
    useEffect(() => {
      const loadMe = async () => {
        try {
          // ⬅️ Cek token dulu sebelum hit API
          const token = localStorage.getItem("adminToken");
          if (!token) {
            setUser(null);
            setLoading(false);
            return;
          }
  
          const res = await authAdminApi.me();
          if (res?.success) {
            setUser(res.data);
          } else {
            setUser(null);
          }
        } catch (err) {
          console.error("Gagal load profil:", err);
          setUser(null);
          
          // ⬅️ Kalau 401, hapus token yang expired
          if (err.response?.status === 401) {
            localStorage.removeItem("adminToken");
          }
        } finally {
          setLoading(false);
        }
      };
  
      loadMe();
    }, []);
  
    return (
      <AuthContext.Provider value={{ user, setUser, loading }}>
        {children}
      </AuthContext.Provider>
    );
  };
  
  export const useAuth = () => useContext(AuthContext);
  