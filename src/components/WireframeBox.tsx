import { ReactNode } from "react";

interface WireframeBoxProps {
  children: ReactNode;
  className?: string;
  label?: string;
  height?: string;
}

export default function WireframeBox({ children, className = "", label, height }: WireframeBoxProps) {
  return (
    <div className={`border-2 border-gray-400 bg-gray-50 p-4 relative ${height ? height : ''} ${className}`}>
      {label && (
        <div className="absolute -top-3 left-2 bg-gray-50 px-2 text-xs font-mono text-gray-600">
          {label}
        </div>
      )}
      {children}
    </div>
  );
}
