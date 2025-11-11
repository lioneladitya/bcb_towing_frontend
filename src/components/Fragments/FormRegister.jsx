import React from "react";
import { Link } from "react-router-dom";
import Button from "../Elements/Button/Button";

const FormRegister = () => {
  return (
    <form className="space-y-4">
      <input
        type="text"
        placeholder="youremail@gmail.com"
        className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 bg-blue-50"
      />
      <input
        type="password"
        placeholder="••••••••"
        className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 bg-blue-50"
      />
      <Link to="/Login">
        <Button
          type
          variant="w-full bg-teal-500 font-semibold"
        >
          Register
        </Button>
      </Link>
    </form>
  );
};

export default FormRegister;
