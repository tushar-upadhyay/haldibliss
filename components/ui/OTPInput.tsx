"use client";

import { useRef, KeyboardEvent, ClipboardEvent, useState } from "react";
import { cn } from "@/lib/utils";

interface OTPInputProps {
  value: string;
  onChange: (value: string) => void;
  length?: number;
  error?: boolean;
}

export default function OTPInput({
  value,
  onChange,
  length = 6, // Default to 6 digits
  error = false,
}: OTPInputProps) {
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  const [digits, setDigits] = useState(["", "", "", "", "", ""]); // Initialize with empty strings
  console.log("Digits array:", digits); // Debugging
  const focus = (i: number) => inputs.current[i]?.focus();

  const handleChange = (i: number, val: string) => {
    const _digits = [...digits];
    _digits[i] = val;
    setDigits(_digits);
    if (val && i < length - 1) focus(i + 1);
    onChange(_digits.join("")); // Update parent with combined digits
  };

  const handleKeyDown = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !digits[i] && i > 0){
      digits[i] = ""; // Clear previous digit
      setDigits([...digits]);
      focus(i - 1);
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, length);
    onChange(pasted);
    focus(Math.min(pasted.length, length - 1));
  };

  return (
    <div className="flex gap-2 justify-center"> {/* Reduced gap between boxes */}
      {Array.from({ length }).map((_, i) => (
        <input
          key={i}
          ref={(el) => { inputs.current[i] = el; }}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={digits[i]?.trim() || ""}
          onChange={(e) => handleChange(i, e.target.value)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          onPaste={handlePaste}
          onFocus={(e) => e.target.select()}
          className={cn(
            "w-10 h-10 text-center text-lg font-bold border-2 rounded-lg", // Reduced width and height
            "bg-white text-spice-900 focus:outline-none transition-colors duration-200",
            error
              ? "border-red-400 focus:border-red-500"
              : "border-spice-200 focus:border-haldi-500"
          )}
        />
      ))}
    </div>
  );
}
