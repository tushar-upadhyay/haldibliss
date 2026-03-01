"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import OTPInput from "@/components/ui/OTPInput";
import Button from "@/components/ui/Button";
import { ShieldCheck, RefreshCw } from "lucide-react";
import { getAuth, onAuthStateChanged } from "firebase/auth";

const auth = getAuth();

// Update the User type to include the token property
interface User {
  id: string;
  phone: string;
  token: string; // Added token property
}

export default function VerifyPage() {
  const router = useRouter();
  const { pendingPhone, setUser, setLoading, isLoading } = useAuthStore();
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [resendTimer, setResendTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);

  // Countdown timer
  useEffect(() => {
    if (resendTimer <= 0) { setCanResend(true); return; }
    const t = setTimeout(() => setResendTimer((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [resendTimer]);

  // Redirect if no pending phone
  useEffect(() => {
    if (!pendingPhone) router.replace("/login");
  }, [pendingPhone, router]);

  // Firebase auth state listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const idToken = await firebaseUser.getIdToken();
        // Ensure phone is always a string
        const phone = firebaseUser.phoneNumber || "";

        setUser({
          id: firebaseUser.uid,
          phone, // Assigning the non-nullable phone value
          token: idToken,
          
        });
      } else {
        setUser(null);
      }
    });

    return () => unsubscribe();
  }, [setUser]);

  const handleVerify = async () => {
    if (otp.length < 6) {
      setError("Please enter the complete 6-digit OTP.");
      return;
    }
    setError("");
    setLoading(true);

    try {
      // Use Firebase confirmationResult to verify OTP
      const confirmationResult = window.confirmationResult;
      if (!confirmationResult) {
        throw new Error("No confirmation result available. Please resend the OTP.");
      }

      const result = await confirmationResult.confirm(otp);
      const firebaseUser = result.user;

      // Get Firebase ID token
      const idToken = await firebaseUser.getIdToken();

      // Call backend API to create or update the user
      const response = await fetch("/api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({
          phone: firebaseUser.phoneNumber,
          role: "CUSTOMER", // Default role
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to update user in the database.");
      }

      const dbUser = await response.json();

      // Update the user in your auth store
      setUser({
        id: dbUser.id,
        phone: dbUser.phone,
        role: dbUser.role,
        createdAt: dbUser.createdAt,
      });

      // Set auth cookies for route protection
      document.cookie = `haldi_session=${idToken}; Max-Age=${60 * 60 * 24 * 7}; path=/; SameSite=Strict`;
      document.cookie = `haldi_role=${dbUser.role}; Max-Age=${60 * 60 * 24 * 7}; path=/; SameSite=Strict`;
      router.push("/");
    } catch (err) {
      console.error("Error verifying OTP:", err);
      setError("Verification failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = () => {
    setOtp("");
    setError("");
    setResendTimer(30);
    setCanResend(false);
    // Re-trigger Firebase OTP here
  };

  return (
    <div className="w-full max-w-sm">
      <div className="bg-white rounded-3xl p-8 shadow-xl shadow-spice-200/40 border border-spice-100">
        {/* Icon */}
        <div className="w-14 h-14 bg-haldi-100 rounded-2xl flex items-center justify-center mb-6">
          <ShieldCheck className="w-7 h-7 text-haldi-600" />
        </div>

        <h1 className="font-heading font-black text-2xl text-spice-900 uppercase mb-1">
          Verify OTP
        </h1>
        <p className="text-sm text-spice-500 mb-2">
          We sent a 4-digit code to
        </p>
        <p className="text-sm font-bold text-spice-900 mb-7">
          +91 {pendingPhone}
        </p>

        <div className="mb-6">
          <OTPInput value={otp} onChange={setOtp} error={!!error} />
          {error && (
            <p className="text-center text-xs text-red-500 font-medium mt-3">{error}</p>
          )}
        </div>

        <Button
          variant="secondary"
          size="lg"
          loading={isLoading}
          disabled={otp.length !== 6} // Enable only when OTP is 6 digits
          onClick={handleVerify}
          className="w-full justify-center"
        >
          Verify & Continue
        </Button>

        {/* Resend */}
        <div className="mt-5 text-center">
          {canResend ? (
            <button
              onClick={handleResend}
              className="inline-flex items-center gap-2 text-sm font-semibold text-haldi-600 hover:text-haldi-700 transition-colors"
            >
              <RefreshCw className="w-4 h-4" /> Resend OTP
            </button>
          ) : (
            <p className="text-sm text-spice-400">
              Resend OTP in{" "}
              <span className="font-bold text-spice-700">{resendTimer}s</span>
            </p>
          )}
        </div>

        <div className="mt-5 pt-4 border-t border-spice-100 text-center">
          <button
            onClick={() => router.push("/login")}
            className="text-xs text-spice-400 hover:text-spice-700 transition-colors"
          >
            ← Change mobile number
          </button>
        </div>
      </div>

      <p className="text-center text-xs text-spice-400 mt-6 tracking-widest uppercase">
        Your golden wellness journey awaits ✨
      </p>
    </div>
  );
}
