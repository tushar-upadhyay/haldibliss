"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { ArrowRight, Phone } from "lucide-react";
import { auth } from "@/lib/firebase";
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";

export default function LoginPage() {
  const router = useRouter();
  const { setPendingPhone, setLoading, isLoading } = useAuthStore();
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const isValid = /^[6-9]\d{9}$/.test(phone);

  const handleSendOTP = async () => {
    if (!isValid) {
      setError("Enter a valid 10-digit Indian mobile number");
      return;
    }
    setError("");
    setLoading(true);

    try {
      // Initialize reCAPTCHA
      if (!window.recaptchaVerifier) {
        window.recaptchaVerifier = new RecaptchaVerifier(
          auth,
          "recaptcha-container",
          {
            size: "invisible",
            callback: (response: string) => {
              console.log("reCAPTCHA solved:", response);
            },
          },

        );
      }

      const appVerifier = window.recaptchaVerifier;
      const confirmationResult = await signInWithPhoneNumber(auth, `+91${phone}`, appVerifier);

      setPendingPhone(phone);
      router.push("/verify");
      window.confirmationResult = confirmationResult; // Save for OTP verification
    } catch (err) {
      console.error("Error sending OTP:", err);
      setError("Failed to send OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-sm">
      <div className="bg-white rounded-3xl p-8 shadow-xl shadow-spice-200/40 border border-spice-100">
        {/* Icon */}
        <div className="w-14 h-14 bg-haldi-100 rounded-2xl flex items-center justify-center mb-6">
          <Phone className="w-7 h-7 text-haldi-600" />
        </div>

        <h1 className="font-heading font-black text-2xl text-spice-900 uppercase mb-1">
          Welcome Back
        </h1>
        <p className="text-sm text-spice-500 mb-7">
          Enter your mobile number to receive a 6-digit OTP.
        </p>

        <div className="space-y-5">
          <Input
            label="Mobile Number"
            type="tel"
            inputMode="numeric"
            maxLength={10}
            placeholder="9876543210"
            prefix="+91"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value.replace(/\D/g, ""));
              setError("");
            }}
            error={error}
          />

          <Button
            variant="secondary"
            size="lg"
            loading={isLoading}
            disabled={!isValid}
            onClick={handleSendOTP}
            className="w-full justify-center gap-2"
          >
            Send OTP <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="mt-6 pt-5 border-t border-spice-100">
          <div className="flex items-start gap-3">
            <span className="text-2xl">🔒</span>
            <p className="text-xs text-spice-400 leading-relaxed">
              We&apos;ll send a one-time password to this number. Standard SMS rates may apply.
            </p>
          </div>
        </div>
      </div>

      {/* Decorative tagline */}
      <p className="text-center text-xs text-spice-400 mt-6 tracking-widest uppercase">
        Your golden wellness journey awaits ✨
      </p>

      <div id="recaptcha-container"></div>
    </div>
  );
}
