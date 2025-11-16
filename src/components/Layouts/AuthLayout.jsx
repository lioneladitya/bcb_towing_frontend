import React from "react";
import { motion } from "framer-motion";

const AuthLayout = ({ children, type = "login" }) => {
  const isLogin = type === "login";

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  const contentVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        delay: 0.2,
      },
    },
  };

  const blobVariants = {
    hidden: { x: 100, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.7,
        ease: "easeOut",
      },
    },
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#e0e7f3] px-4 py-8">
      <motion.div
        className="w-full max-w-[640px] min-h-[480px] bg-white rounded-[40px] shadow-[0_20px_60px_rgba(0,0,0,0.12)] overflow-hidden relative"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="flex flex-col md:flex-row h-full min-h-[480px]">
          {/* LEFT PANEL - Form Section */}
          <motion.div
            className="w-full md:w-[52%] px-8 py-10 md:px-12 md:py-12 flex flex-col justify-center relative z-10 order-2 md:order-1"
            variants={contentVariants}
          >
            {/* Branding */}
            <motion.div
              className="mb-6"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <h1 className="text-[28px] md:text-[32px] font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-1">
                BCB TOWING
              </h1>
              <p className="text-slate-600 text-sm">
                {isLogin ? "Login into your account" : "Create your account"}
              </p>
            </motion.div>

            {children}
          </motion.div>

          {/* RIGHT PANEL - Blob Shape (Desktop & Mobile) */}
          <div className="w-full md:w-[48%] relative order-1 md:order-2 min-h-[200px] md:min-h-0">
            {/* Mobile: Top section with rounded blob */}
            <motion.div
              className="block md:hidden absolute inset-0 overflow-hidden rounded-t-[40px]"
              variants={blobVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-[60px]"
                animate={{
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* Content on mobile */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-6 pt-8 pb-6">
                <motion.h1
                  className="text-[32px] font-bold mb-3 text-center"
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                >
                  {isLogin ? "Welcome Back!" : "Hello, Welcome!"}
                </motion.h1>
                <motion.p
                  className="text-[13px] text-white/90 mb-6 text-center"
                  initial={{ y: -10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                >
                  {isLogin
                    ? "Don't have an account?"
                    : "Already have an account?"}
                </motion.p>
                <motion.button
                  type="button"
                  onClick={() =>
                    (window.location.href = isLogin ? "/register" : "/login")
                  }
                  className="px-8 py-2 border-2 border-white rounded-full text-[13px] font-semibold hover:bg-white hover:text-cyan-600 transition-all duration-300"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    delay: 0.7,
                    type: "spring",
                    stiffness: 200,
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {isLogin ? "Register" : "Login"}
                </motion.button>
              </div>
            </motion.div>

            {/* Desktop: Side blob with rounded curve */}
            <motion.div
              className="hidden md:block absolute right-0 top-0 w-full h-full overflow-hidden rounded-r-[40px]"
              variants={blobVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-l-[120px]"
                animate={{
                  scale: [1, 1.02, 1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* Content on desktop */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-8">
                <motion.h1
                  className="text-[38px] font-bold mb-3 text-center"
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                >
                  {isLogin ? "Welcome Back!" : "Hello, Welcome!"}
                </motion.h1>
                <motion.p
                  className="text-[14px] text-white/90 mb-8 text-center"
                  initial={{ y: -10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                >
                  {isLogin
                    ? "Don't have an account?"
                    : "Already have an account?"}
                </motion.p>
                <motion.button
                  type="button"
                  onClick={() =>
                    (window.location.href = isLogin ? "/register" : "/login")
                  }
                  className="px-10 py-2.5 border-2 border-white rounded-full text-[14px] font-semibold hover:bg-white hover:text-cyan-600 transition-all duration-300"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    delay: 0.7,
                    type: "spring",
                    stiffness: 200,
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {isLogin ? "Register" : "Login"}
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AuthLayout;
