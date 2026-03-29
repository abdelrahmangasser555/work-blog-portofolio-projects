"use client";

import { ButtonHTMLAttributes, ReactNode } from "react";

interface RaisedButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  color?: string;
  size?: "sm" | "default" | "lg";
  className?: string;
}

const sizeStyles = {
  sm: "px-3 py-2 text-xs gap-2",
  default: "px-4 py-2.5 text-sm gap-3",
  lg: "px-6 py-3 text-base gap-3",
};

export function RaisedButton({
  children,
  color = "#1c1c1c",
  size = "default",
  className = "",
  ...props
}: RaisedButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-between rounded-xl border border-white/10 font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 ${sizeStyles[size]} ${className}`}
      style={{ backgroundColor: color }}
      {...props}
    >
      {children}
    </button>
  );
}
