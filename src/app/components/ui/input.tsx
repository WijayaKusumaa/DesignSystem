import React, { useState } from "react";
import { Eye, EyeOff, AlertCircle } from "lucide-react";
import { cn } from "./Button";

export function InputLabel({ children }: { children: React.ReactNode }) {
  return <div className="text-[11px] font-semibold mb-1.5 text-neutral-400">{children}</div>;
}

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  state?: "default" | "focused" | "error" | "disabled";
  errorText?: string;
  helperText?: string;
  prefixStr?: string;
  suffixStr?: string;
  icon?: React.ReactNode;
}

export function InputField({
  label,
  type = "text",
  state = "default",
  errorText = "",
  helperText = "",
  prefixStr,
  suffixStr,
  icon,
  className,
  ...props
}: InputFieldProps) {
  const [showPass, setShowPass] = useState(false);
  const [isFocusedLocal, setIsFocusedLocal] = useState(false);
  
  const isError = state === "error";
  const isDisabled = state === "disabled" || props.disabled;
  const isFocused = state === "focused" || isFocusedLocal;

  const borderColor = isError ? "border-red-600" : isFocused ? "border-blue-500" : "border-neutral-800";
  const ringStyle = isFocused ? "ring-2 ring-blue-500/20" : isError ? "ring-2 ring-red-600/15" : "";

  return (
    <div>
      <InputLabel>{label}</InputLabel>
      <div
        className={cn(
          "flex items-center rounded-md overflow-hidden border transition-all duration-150",
          borderColor,
          ringStyle,
          isDisabled ? "bg-neutral-900" : "bg-neutral-950"
        )}
      >
        {prefixStr && (
          <span className="px-3 text-sm border-r border-neutral-800 shrink-0 text-neutral-400 bg-neutral-900">
            {prefixStr}
          </span>
        )}
        {icon && (
          <span className="pl-3 shrink-0 text-neutral-400">{icon}</span>
        )}
        <input
          type={type === "password" && showPass ? "text" : type}
          disabled={isDisabled}
          className={cn(
            "flex-1 bg-transparent text-sm px-3 py-2 outline-none caret-blue-500",
            isDisabled ? "text-neutral-500" : "text-neutral-200",
            className
          )}
          onFocus={(e) => {
            setIsFocusedLocal(true);
            props.onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocusedLocal(false);
            props.onBlur?.(e);
          }}
          {...props}
        />
        {suffixStr && (
          <span className="px-3 text-sm border-l border-neutral-800 shrink-0 text-neutral-400 bg-neutral-900">
            {suffixStr}
          </span>
        )}
        {type === "password" && (
          <button 
            type="button" 
            onClick={() => setShowPass(!showPass)} 
            className="px-3 shrink-0 text-neutral-500 hover:text-neutral-300 transition-colors focus:outline-none"
            aria-label={showPass ? "Hide password" : "Show password"}
          >
            {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
          </button>
        )}
        {isError && (
          <span className="px-3 shrink-0 text-red-600">
            <AlertCircle size={14} />
          </span>
        )}
      </div>
      {isError && errorText && (
        <p className="text-[11px] mt-1.5 text-red-600">{errorText}</p>
      )}
      {helperText && !isError && (
        <p className="text-[11px] mt-1.5 text-neutral-500">{helperText}</p>
      )}
    </div>
  );
}
