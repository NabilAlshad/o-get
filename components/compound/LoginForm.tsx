"use client";
import Input from "../root/Input";
import Button from "../root/Button";
import React, { useState } from "react";

interface LoginFormData {
  email: string;
  password: string;
}
interface LoginFormProps {
  data: LoginFormData;
  setData: React.Dispatch<React.SetStateAction<LoginFormData>>;
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  loading: boolean;
  error: string | null;
}

const LoginForm: React.FC<LoginFormProps> = ({
  data,
  setData,
  handleSubmit,
  loading,
  error,
}) => {
  const [show, setShow] = useState<boolean>(false);

  const handleShowPassword = (
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    e.preventDefault();

    setShow(!show);
  };
  return (
    <div className="w-[50%] mx-auto my-[10%] p-4 border border-gray-300 rounded-lg shadow-lg">
      <form onSubmit={handleSubmit} data-testid="login-form">
        <div className="mb-2">
          <label
            htmlFor="email"
            className="mb-2.5 text-sm font-bold text-heading"
          >
            Email
          </label>
          <Input
            required
            value={data.email}
            onChange={(e: { target: { value: string } }) =>
              setData({ ...data, email: e.target.value })
            }
            className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-2.5 py-2 rounded-lg shadow-xs placeholder:text-body"
            type="email"
            name="email"
            id="email"
          />
        </div>
        <div className="mb-6">
          <label
            htmlFor="password"
            className="mb-2.5 text-sm font-bold text-heading"
          >
            Password
          </label>
          <Input
            type={show ? "text" : "password"}
            required
            value={data.password}
            onChange={(e: { target: { value: string } }) =>
              setData({ ...data, password: e.target.value })
            }
            className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-lg focus:ring-brand focus:border-brand block w-full px-2.5 py-2 shadow-xs placeholder:text-body"
            name="password"
            id="password"
          />
          <Button
            onClick={handleShowPassword}
            className="cursor-pointer text-sm text-blue-600 mt-1 underline"
          >
            {show ? "Hide Password" : "Show Password"}
          </Button>
        </div>
        <p className="text-red-700">{error ? error : null}</p>
        <Button
          disabled={loading}
          type="submit"
          className="cursor-pointer w-[100px] bg-green-600 text-white px-4 py-2 ring-4 outline-2 rounded-xl"
        >
          {loading ? "Submitting..." : "Login"}
        </Button>
      </form>
    </div>
  );
};

export default LoginForm;
