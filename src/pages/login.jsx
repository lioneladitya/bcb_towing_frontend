import React from "react"; 
import FormLogin from "../components/Fragments/FormLogin.jsx";
import AuthLayoutReusable from "../components/Layouts/AuthLayout";

const LoginPage = () => {
  return (
    <div>
      <AuthLayoutReusable title="BCB TOWING" type="login">
        <FormLogin/>
      </AuthLayoutReusable>
    </div>
  );
};

export default LoginPage;
