/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"
import { useState } from "react";
import { UseFormRegister } from "react-hook-form";
import { PasswordButton } from "./PasswordButton";
const CustomInput = ({
  type,
  name,
  placeholder,
  className,
  label,
  register,
  error,
}:CustomInputProps) => {
  const [showPassword, setShowPassword] = useState(true);

  const handleTogglePassword = () => {
    setShowPassword((prev) => !prev);
  };
  return (
    <div className="space-y-2">
      {label && <label>{label}</label>}

      {type === "textarea" ? (
        <textarea
          placeholder={placeholder}
          className={`w-full px-4 py-2 border  rounded border-gray-300 focus:border-blue-900 transition-all ease-in-out duration-300 focus:outline-none ${className}`}
          {...register(name)}
        />
      ) : (
        <div className="relative w-full">
          <input
            type={showPassword ? "text" : type}
            placeholder={placeholder}
            className={`w-full px-4 py-2 border rounded border-gray-300 focus:border-blue-900 transition-all ease-in-out duration-300 focus:outline-none ${className}`}
            {...register(name)}
          />
          {type === "password" && (
            <PasswordButton
              handleTogglePassword={handleTogglePassword}
              showPassword={showPassword}
            />
          )}
        </div>
      )}

      {error && <p className="text-red-500 text-sm">{error}</p>}
    </div>
  );
};
export default CustomInput;

interface CustomInputProps {
  type: inputType;
  name: string;
  placeholder: string;
  className?: string;
  label?: string;
  register: UseFormRegister<any>;
  error?: string;
}
export type inputType = "text" | "password" | "textarea" | "email" | "input";
