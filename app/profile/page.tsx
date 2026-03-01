"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Link from "next/link";
import { Shield } from "lucide-react";

interface ProfileResponse {
  id: string;
  phone: string;
  name: string | null;
  email: string | null;
  role: "CUSTOMER" | "ADMIN";
  createdAt: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ProfilePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState<"CUSTOMER" | "ADMIN">("CUSTOMER");
  const [form, setForm] = useState({ name: "", email: "" });
  const [initialForm, setInitialForm] = useState({ name: "", email: "" });

  const emailError = useMemo(() => {
    if (!form.email.trim()) return "";
    return EMAIL_RE.test(form.email.trim()) ? "" : "Enter a valid email address";
  }, [form.email]);

  const dirty = form.name !== initialForm.name || form.email !== initialForm.email;

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        router.replace("/login?redirect=/profile");
        return;
      }

      try {
        setLoading(true);
        setError("");
        const idToken = await user.getIdToken();
        const res = await fetch("/api/users", {
          headers: { Authorization: `Bearer ${idToken}` },
        });

        if (!res.ok) {
          throw new Error("Failed to fetch profile");
        }

        const data = (await res.json()) as ProfileResponse;
        const next = {
          name: data.name ?? "",
          email: data.email ?? "",
        };
        setPhone(data.phone);
        setRole(data.role);
        setForm(next);
        setInitialForm(next);
      } catch {
        setError("Could not load your profile.");
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [router]);

  const onChange =
    (key: "name" | "email") =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setError("");
      setSuccess("");
      setForm((prev) => ({ ...prev, [key]: e.target.value }));
    };

  const handleSave = async () => {
    if (emailError) return;

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const user = auth.currentUser;
      if (!user) {
        router.replace("/login?redirect=/profile");
        return;
      }

      const idToken = await user.getIdToken();
      const res = await fetch("/api/users", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
        }),
      });

      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(body.error || "Failed to update profile");
      }

      const updated = (await res.json()) as ProfileResponse;
      const next = {
        name: updated.name ?? "",
        email: updated.email ?? "",
      };
      setForm(next);
      setInitialForm(next);
      setSuccess("Profile updated successfully.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to update profile.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-xl mx-auto px-4 md:px-8 py-10">
        <h1 className="font-heading font-black text-3xl text-spice-900 uppercase mb-2">My Profile</h1>
        <p className="text-sm text-spice-500 mb-8">Manage your account details.</p>

        <div className="bg-white rounded-2xl p-6 border-2 border-spice-100 space-y-5">
          {loading ? (
            <p className="text-sm text-spice-500">Loading profile...</p>
          ) : (
            <>
              <Input label="Phone Number" value={phone} prefix="+91" readOnly />
              <Input
                label="Full Name"
                placeholder="Your name"
                value={form.name}
                onChange={onChange("name")}
              />
              <Input
                label="Email"
                placeholder="you@example.com"
                value={form.email}
                onChange={onChange("email")}
                error={emailError}
              />

              {error && <p className="text-sm text-red-500">{error}</p>}
              {success && <p className="text-sm text-green-600">{success}</p>}

              <Button
                variant="secondary"
                size="lg"
                className="w-full"
                onClick={handleSave}
                loading={saving}
                disabled={!dirty || !!emailError}
              >
                Save Changes
              </Button>
            </>
          )}
        </div>

        <div className="bg-white rounded-2xl p-6 border-2 border-spice-100 mt-6">
          <h2 className="font-heading font-bold text-lg text-spice-900 uppercase mb-4">Quick Access</h2>
          <div className="space-y-3">
            {role === "ADMIN" && (
              <Link
                href="/admin/orders"
                className="flex items-center gap-3 p-3 rounded-xl border-2 border-spice-100 hover:border-haldi-300 transition-colors"
              >
                <Shield className="w-5 h-5 text-haldi-600" />
                <div>
                  <p className="text-sm font-semibold text-spice-900">Admin Orders</p>
                  <p className="text-xs text-spice-500">Manage all customer orders</p>
                </div>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
