import axiosInstance from "./axiosInstance";

// ===== Login User =====
export const loginUser = async (email, password) => {
  try {
    const response = await axiosInstance.post("/auth/login", {
      email: email,
      password,
    });

    // Response assumed: { access_token, refresh_token, user: {...} }
    return response.data.data;
  } catch (error) {
    // Lempar error biar di handle di komponen
    throw error;
  }
};

// ===== Register User ===== (UBAH DI SINI)
export const registerUser = async (payload) => {
  // payload: { name, email, password }
  try {
    console.log("REGISTER PAYLOAD:", payload);
    const response = await axiosInstance.post("/auth/register", payload);
    // backend: successResponse(res, 'User registered', user, 201)
    return response.data;
  } catch (error) {
    throw error;
  }
};

// ===== Get User Profile =====
export const getUserProfile = async () => {
  try {
    const response = await axiosInstance.get("/auth/me");
    return response.data.data;
  } catch (error) {
    throw error;
  }
};

// ===== Refresh Access Token =====
export const refreshToken = async () => {
  try {
    const refresh_token = localStorage.getItem("refresh_token");
    const response = await axiosInstance.post("/users/refresh-token", {
      refreshToken: refresh_token,
    });
    const newAccessToken = response.data.data.access_token;

    // Simpan token baru ke localStorage
    localStorage.setItem("token", newAccessToken);

    return newAccessToken;
  } catch (error) {
    throw error;
  }
};

// ===== Logout User =====
export const logoutUser = async () => {
  try {
    const userId = JSON.parse(
      atob(localStorage.getItem("token").split(".")[1])
    ).id;

    await axiosInstance.post("/users/logout", { userId });

    // Bersihkan token
    localStorage.removeItem("token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("email");

    // Redirect ke halaman login
    window.location.href = "/login";
  } catch (error) {
    throw error;
  }
};
