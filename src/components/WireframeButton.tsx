import { ReactNode } from "react";

interface WireframeButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
}

export default function WireframeButton({ children, variant = "primary", className = "" }: WireframeButtonProps) {
  const bgColor = variant === "primary" ? "bg-gray-800" : "bg-white";
  const textColor = variant === "primary" ? "text-white" : "text-gray-800";
  const border = variant === "secondary" ? "border-2 border-gray-800" : "";
  
  return (
    <div className={`${bgColor} ${textColor} ${border} px-6 py-3 text-center font-mono text-sm ${className}`}>
      [ {children} ]
    </div>
  );
}
