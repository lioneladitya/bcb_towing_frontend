// src/components/Fragments/TawkControl.jsx
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function TawkControl() {
  const location = useLocation();

  useEffect(() => {
    // List halaman yang boleh tampil widget
    const allowedPaths = [
      '/pemesanan',
      '/pesan-sekarang', 
      '/cek-pemesanan'
    ];

    // Fungsi untuk cek apakah path saat ini diizinkan
    const isAllowedPath = () => {
      return allowedPaths.some(path => location.pathname.startsWith(path));
    };

    // Tunggu sampai Tawk_API ready
    const checkAndControlWidget = () => {
      if (window.Tawk_API && window.Tawk_API.showWidget && window.Tawk_API.hideWidget) {
        if (isAllowedPath()) {
          window.Tawk_API.showWidget();
        } else {
          window.Tawk_API.hideWidget();
        }
        return true;
      }
      return false;
    };

    // Coba langsung
    if (checkAndControlWidget()) {
      return;
    }

    // Kalau belum ready, coba setiap 100ms
    const intervalId = setInterval(() => {
      if (checkAndControlWidget()) {
        clearInterval(intervalId);
      }
    }, 100);

    // Timeout setelah 10 detik
    const timeoutId = setTimeout(() => {
      clearInterval(intervalId);
    }, 10000);

    return () => {
      clearInterval(intervalId);
      clearTimeout(timeoutId);
    };
  }, [location.pathname]);

  return null;
}

export default TawkControl;
