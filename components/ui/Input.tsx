import { cn } from "@/lib/utils";
import { InputHTMLAttributes, forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  prefix?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, prefix, className, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-spice-800 mb-1.5 tracking-wide">
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          {prefix && (
            <span className="absolute left-4 text-spice-600 font-medium text-sm select-none">
              {prefix}
            </span>
          )}
          <input
            ref={ref}
            className={cn(
              "w-full bg-white border-2 border-spice-200 rounded-xl px-4 py-3.5 text-spice-900",
              "placeholder:text-spice-300 focus:outline-none focus:border-haldi-500",
              "transition-colors duration-200 text-sm",
              prefix && "pl-12",
              error && "border-red-400 focus:border-red-400",
              className
            )}
            {...props}
          />
        </div>
        {error && (
          <p className="mt-1.5 text-xs text-red-500 font-medium">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
export default Input;
