import React from "react"; 
import FormRegister from "../components/Fragments/FormRegister";
import AuthLayoutReusable from "../components/Layouts/AuthLayout";

const RegisterPage = () => {
  return (
    <div>
      <AuthLayoutReusable title="UPT PUSKESMAS SUKABUMI" type="register">
        <FormRegister/>
      </AuthLayoutReusable>
    </div>
  );
};

export default RegisterPage;
