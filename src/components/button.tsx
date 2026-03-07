import React from "react";

type ButtonProps = {
  id: string;
  type?: "button" | "submit" | "reset";
  children: React.ReactNode;
  onClick?: () => void;
};

const Button = ({ id, type = "button", children, onClick }: ButtonProps) => {
  return (
    <button
      id={id}
      type={type}
      className="bg-white border border-primary p-5 pt-1 pb-1 rounded text-primary hover:bg-primary hover:text-white transition duration-300 ease-in-out"
      
    >
      {children}
    </button>
  );
};

export default Button;
