import axiosInstance from './axiosInstance';

// ===== Login User =====
export const loginUser = async (email, password) => {
  try {
    const response = await axiosInstance.post('/users/login', {
      email: email,  // sesuai controller kamu
      password,
    });

    // Response assumed: { access_token, refresh_token, user: {...} }
    return response.data.data;
  } catch (error) {
    // Lempar error biar di handle di komponen
    throw error;
  }
};

// ===== Get User Profile =====
export const getUserProfile = async () => {
  try {
    const response = await axiosInstance.get('/users/profile');
    return response.data.data;
  } catch (error) {
    throw error;
  }
};

// ===== Refresh Access Token =====
export const refreshToken = async () => {
  try {
    const refresh_token = localStorage.getItem('refresh_token');
    const response = await axiosInstance.post('/users/refresh-token', {
      refreshToken: refresh_token,
    });
    const newAccessToken = response.data.data.access_token;

    // Simpan token baru ke localStorage
    localStorage.setItem('token', newAccessToken);

    return newAccessToken;
  } catch (error) {
    throw error;
  }
};

// ===== Logout User =====
export const logoutUser = async () => {
  try {
    const userId = JSON.parse(atob(localStorage.getItem('token').split('.')[1])).id;

    await axiosInstance.post('/users/logout', { userId });

    // Bersihkan token
    localStorage.removeItem('token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('email');

    // Redirect ke halaman login
    window.location.href = '/login';
  } catch (error) {
    throw error;
  }
};
