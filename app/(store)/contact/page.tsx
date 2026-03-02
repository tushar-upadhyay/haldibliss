"use client";

import { useState } from "react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const onChange =
    (key: "name" | "email" | "phone" | "message") =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setSubmitted(false);
      setForm((prev) => ({ ...prev, [key]: e.target.value }));
    };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-12">
        <div className="text-center mb-10">
          <p className="text-xs font-bold tracking-[0.3em] uppercase text-haldi-700 mb-2">
            We&apos;re Here To Help
          </p>
          <h1 className="font-heading font-black text-4xl md:text-5xl text-spice-900 uppercase">
            Contact Us
          </h1>
          <p className="text-sm text-spice-600 mt-3 max-w-xl mx-auto">
            Questions about products, orders, or wellness routines? Reach out and our team will get
            back to you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl border-2 border-spice-100 p-6 md:p-8">
            <h2 className="font-heading font-bold text-xl text-spice-900 uppercase mb-5">Send a Message</h2>
            <form onSubmit={onSubmit} className="space-y-4">
              <Input label="Name" placeholder="Your full name" value={form.name} onChange={onChange("name")} required />
              <Input
                label="Email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={onChange("email")}
                required
              />
              <Input
                label="Phone"
                type="tel"
                placeholder="9876543210"
                value={form.phone}
                onChange={onChange("phone")}
              />
              <div>
                <label className="block text-sm font-medium text-spice-800 mb-1.5 tracking-wide">
                  Message
                </label>
                <textarea
                  value={form.message}
                  onChange={onChange("message")}
                  rows={5}
                  placeholder="How can we help you?"
                  required
                  className="w-full bg-white border-2 border-spice-200 rounded-xl px-4 py-3 text-sm text-spice-900 placeholder:text-spice-300 focus:outline-none focus:border-haldi-500 transition-colors resize-none"
                />
              </div>
              <Button type="submit" variant="secondary" size="lg" className="w-full">
                Send Message
              </Button>
            </form>
            {submitted && (
              <p className="text-sm text-green-700 mt-4">
                Thanks for reaching out. We&apos;ll get back to you shortly.
              </p>
            )}
          </div>

          <div className="bg-white rounded-2xl border-2 border-spice-100 p-6 md:p-8">
            <h2 className="font-heading font-bold text-xl text-spice-900 uppercase mb-5">Reach Us</h2>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-haldi-600 mt-0.5" />
                <div>
                  <p className="font-semibold text-spice-900">Email</p>
                  <p className="text-spice-600">care@haldibliss.com</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-haldi-600 mt-0.5" />
                <div>
                  <p className="font-semibold text-spice-900">Phone</p>
                  <p className="text-spice-600">+91 98765 43210</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-haldi-600 mt-0.5" />
                <div>
                  <p className="font-semibold text-spice-900">Address</p>
                  <p className="text-spice-600">Bengaluru, Karnataka, India</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
