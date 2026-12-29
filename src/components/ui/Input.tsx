import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = ({
  label,
  error,
  className = "",
  id,
  ...props
}: InputProps) => {
  const inputId = id || props.name;

  return (
    <div className="w-full flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="text-sm font-medium text-text-main"
        >
          {label}
        </label>
      )}

      <input
        id={inputId}
        {...props}
        className={`w-full rounded-lg border bg-app-input-bg px-3 py-2 text-sm text-text-main outline-none placeholder:text-text-ghost transition-colors focus:border-blue-500 disabled:cursor-not-allowed disabled:opacity-50 ${
          error
            ? "border-red-500"
            : "border-app-border"
        } ${className}`}
      />

      {error && (
        <span className="text-xs text-red-500">{error}</span>
      )}
    </div>
  );
};