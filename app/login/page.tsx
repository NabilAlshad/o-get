"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { validateLogin } from "@/utils/validation";
import LoginForm from "@/components/compound/LoginForm";
import { LoginService } from "@/services/LoginService";

interface LoginFormData {
  email: string;
  password: string;
}

const Login = () => {
  const router = useRouter();
  const [data, setData] = useState<LoginFormData>({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState<boolean>(false);

  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: { preventDefault: () => void }) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const validateLoginFormError = validateLogin(data.email, data.password);

    if (validateLoginFormError) {
      setError(validateLoginFormError);
      setLoading(false);
      return;
    }
    const email: string = data?.email;
    const password: string = data?.password;

    const res = await LoginService(email, password);
    if (res?.message === "Login successful") {
      router.push("/dashboard");
    } if(res?.error) {
      setError(res?.error || "Login failed");
      setLoading(false);
    }
    setLoading(false);
  };

  console.log(error);


  return (
    <div className="w-full flex items-center">
      <LoginForm
        error={error}
        loading={loading}
        handleSubmit={handleSubmit}
        setData={setData}
        data={data}
      />
    </div>
  );
};

export default Login;
