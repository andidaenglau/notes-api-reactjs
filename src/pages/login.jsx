import React from "react";
import AuthLayouts from "../layouts/AuthLayouts";
import FormLogin from "../components/Fragments/FormLogin";

function LoginPage() {
  return (
    <div>
      <AuthLayouts title="Welcome Back ✨" type="Login">
        <FormLogin />
      </AuthLayouts>
    </div>
  );
}

export default LoginPage;
