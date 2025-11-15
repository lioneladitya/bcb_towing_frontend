// src/hooks/useAlert.js
import { useState } from "react";

/**
 * Custom hook untuk manage alert state
 * 
 * @returns {object} { alert, showAlert, hideAlert }
 */
export const useAlert = () => {
  const [alert, setAlert] = useState({
    show: false,
    type: "info",
    title: "",
    message: "",
    duration: 5000,
  });

  const showAlert = ({ type, title, message, duration = 5000 }) => {
    setAlert({
      show: true,
      type,
      title,
      message,
      duration,
    });
  };

  const hideAlert = () => {
    setAlert((prev) => ({ ...prev, show: false }));
  };

  return { alert, showAlert, hideAlert };
};
