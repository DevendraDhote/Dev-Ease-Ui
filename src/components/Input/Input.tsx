import React from "react";

type InputProps = {
  placeholder?: string;
  type?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  disabled?: boolean;
};

const Input = ({ placeholder, type = "text", value, onChange }: InputProps) => {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full px-4 py-2 rounded border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none transition-all duration-200"
    />
  );
};

export default Input;
