import React from "react";
import AuthLayouts from "../layouts/AuthLayouts";
import FormRegister from "../components/Fragments/Formregister";

function RegisterPage() {
  return (
    <div>
      <AuthLayouts title="Create Account ✨" type="RegisterPage">
        <FormRegister />
      </AuthLayouts>
    </div>
  );
}

export default RegisterPage;
