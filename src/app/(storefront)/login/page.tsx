"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { KeyRound, Phone, ShieldCheck, UserPlus } from "lucide-react";
import { apiRequest } from "@/lib/api";
import { useStore } from "@/context/StoreContext";
import type { UserProfile } from "@/types/store";

export default function LoginPage() {
  const router = useRouter();
  const { setAuthSession, showToast } = useStore();

  const [mode, setMode] = useState<"login" | "otp" | "register">("login");
  const [loading, setLoading] = useState(false);

  // Login
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");

  // 6-Box OTP Login + 60s Resend Countdown (exact auth-pages.css)
  const [otpPhone, setOtpPhone] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpDigits, setOtpDigits] = useState<string[]>(["", "", "", "", "", ""]);
  const [devOtpHint, setDevOtpHint] = useState<string | null>(null);
  const [resendSecs, setResendSecs] = useState(0);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Register
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regPassword, setRegPassword] = useState("");

  useEffect(() => {
    if (resendSecs <= 0) return;
    const t = setInterval(() => setResendSecs((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [resendSecs]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await apiRequest<{ success: boolean; token: string; user: UserProfile }>("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ identifier, password }),
      });
      setAuthSession(res.token, res.user);
      showToast(`Welcome back, ${res.user.name}!`, "success");
      router.push(res.user.role === "ADMIN" || res.user.role === "STAFF" ? "/admin" : "/account");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Login failed", "error");
    } finally {
      setLoading(false);
    }
  };

  const requestOtpNow = async () => {
    setLoading(true);
    try {
      const res = await apiRequest<{ success: boolean; message: string; devOtp?: string }>(
        "/api/auth/otp/request",
        { method: "POST", body: JSON.stringify({ phone: otpPhone }) }
      );
      setOtpSent(true);
      setDevOtpHint(res.devOtp || null);
      setResendSecs(60);
      setOtpDigits(["", "", "", "", "", ""]);
      showToast(res.message, "success");
      setTimeout(() => otpRefs.current[0]?.focus(), 100);
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to send OTP", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleRequestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    await requestOtpNow();
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = otpDigits.join("");
    if (code.length !== 6) {
      showToast("Enter all 6 OTP digits", "warning");
      return;
    }
    setLoading(true);
    try {
      const res = await apiRequest<{ success: boolean; token: string; user: UserProfile }>(
        "/api/auth/otp/verify",
        { method: "POST", body: JSON.stringify({ phone: otpPhone, code }) }
      );
      setAuthSession(res.token, res.user);
      showToast("Phone verified! Signed in.", "success");
      router.push("/account");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Invalid OTP", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    const email = prompt("Enter your Google email to continue (configure GOOGLE_CLIENT_ID for live Google Identity SDK):", "customer@adiswad.com");
    if (!email) return;
    setLoading(true);
    try {
      const res = await apiRequest<{ success: boolean; token: string; user: UserProfile }>("/api/auth/google", {
        method: "POST",
        body: JSON.stringify({ email, name: email.split("@")[0] }),
      });
      setAuthSession(res.token, res.user);
      showToast("Signed in with Google!", "success");
      router.push("/account");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Google Sign-In failed", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await apiRequest<{ success: boolean; token: string; user: UserProfile }>("/api/auth/register", {
        method: "POST",
        body: JSON.stringify({ name: regName, email: regEmail, phone: regPhone, password: regPassword }),
      });
      setAuthSession(res.token, res.user);
      showToast("Account created successfully!", "success");
      router.push("/account");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Registration failed", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="gb-container py-10 max-w-md">
      <div className="bg-[#FDF6EE] border border-[#FFD9BD] rounded-2xl p-6 sm:p-8 shadow-sm">
        <div className="text-center mb-6">
          <img src="/media/logos/adi-swad-logo.png" alt="Adi Swad (আদি স্বাদ)" className="h-14 mx-auto mb-3 object-contain" />
          <h1 className="text-xl font-extrabold text-[#1e1e1e]">Sign in to Adi Swad</h1>
          <p className="text-xs text-[#5a5550] mt-1">Manage orders, wishlists, or enterprise staff workspace</p>
        </div>

        {/* Multi-Tab Menu */}
        <div className="grid grid-cols-3 gap-1.5 bg-white p-1 rounded-xl border border-[#e8ddd2] mb-5 text-xs font-bold">
          <button
            type="button"
            onClick={() => setMode("login")}
            className={`py-2 rounded-lg transition-colors flex items-center justify-center gap-1 ${
              mode === "login" ? "bg-[#1e1e1e] text-white" : "text-gray-600"
            }`}
          >
            <KeyRound className="w-3.5 h-3.5" /> Password
          </button>
          <button
            type="button"
            onClick={() => setMode("otp")}
            className={`py-2 rounded-lg transition-colors flex items-center justify-center gap-1 ${
              mode === "otp" ? "bg-[#1e1e1e] text-white" : "text-gray-600"
            }`}
          >
            <Phone className="w-3.5 h-3.5" /> Phone OTP
          </button>
          <button
            type="button"
            onClick={() => setMode("register")}
            className={`py-2 rounded-lg transition-colors flex items-center justify-center gap-1 ${
              mode === "register" ? "bg-[#1e1e1e] text-white" : "text-gray-600"
            }`}
          >
            <UserPlus className="w-3.5 h-3.5" /> Register
          </button>
        </div>

        {mode === "login" ? (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#1e1e1e] mb-1">Email or Phone Number</label>
              <input
                type="text"
                required
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="email@example.com or 01XXXXXXXXX"
                className="w-full bg-white border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[var(--primary-color)]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#1e1e1e] mb-1">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-white border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[var(--primary-color)]"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl text-white font-bold text-sm shadow-sm hover:opacity-95 disabled:opacity-60"
              style={{ backgroundColor: "var(--primary-color)" }}
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>
        ) : mode === "otp" ? (
          !otpSent ? (
            <form onSubmit={handleRequestOtp} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#1e1e1e] mb-1">Bangladesh Mobile Number</label>
                <input
                  type="tel"
                  required
                  value={otpPhone}
                  onChange={(e) => setOtpPhone(e.target.value)}
                  placeholder="01XXXXXXXXX"
                  className="w-full bg-white border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[var(--primary-color)]"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl text-white font-bold text-sm"
                style={{ backgroundColor: "var(--primary-color)" }}
              >
                {loading ? "Sending OTP..." : "Send 6-Digit OTP"}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              {devOtpHint ? (
                <div className="p-2.5 rounded-lg bg-amber-100 border border-amber-300 text-amber-900 text-xs text-center font-bold">
                  Dev OTP Code: <span className="tracking-widest text-sm">{devOtpHint}</span>
                </div>
              ) : null}
              {/* Exact 6-Box OTP Digit Inputs (auth-pages.css .otp-input) */}
              <div className="grid grid-cols-6 gap-2">
                {otpDigits.map((digit, idx) => (
                  <input
                    key={idx}
                    ref={(el) => {
                      otpRefs.current[idx] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => {
                      const val = e.target.value.replace(/\D/g, "").slice(-1);
                      const next = [...otpDigits];
                      next[idx] = val;
                      setOtpDigits(next);
                      if (val && idx < 5) otpRefs.current[idx + 1]?.focus();
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Backspace" && !digit && idx > 0) {
                        otpRefs.current[idx - 1]?.focus();
                      }
                    }}
                    className="h-12 bg-white border-2 border-gray-300 rounded-xl text-center text-lg font-extrabold focus:outline-none focus:border-[var(--primary-color)]"
                  />
                ))}
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl text-white font-bold text-sm"
                style={{ backgroundColor: "var(--primary-color)" }}
              >
                {loading ? "Verifying..." : "Verify & Sign In"}
              </button>
              <div className="flex items-center justify-between text-xs">
                <button type="button" onClick={() => setOtpSent(false)} className="text-gray-600 underline">
                  Change number
                </button>
                {resendSecs > 0 ? (
                  <span className="text-gray-500 font-semibold">Resend OTP in {resendSecs}s</span>
                ) : (
                  <button type="button" onClick={requestOtpNow} className="font-bold text-[var(--primary-color)] underline">
                    Resend OTP
                  </button>
                )}
              </div>
            </form>
          )
        ) : (
          <form onSubmit={handleRegister} className="space-y-3.5">
            <input type="text" required value={regName} onChange={(e) => setRegName(e.target.value)} placeholder="Full Name *" className="w-full bg-white border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm" />
            <input type="tel" value={regPhone} onChange={(e) => setRegPhone(e.target.value)} placeholder="Phone Number (01XXXXXXXXX)" className="w-full bg-white border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm" />
            <input type="email" value={regEmail} onChange={(e) => setRegEmail(e.target.value)} placeholder="Email Address" className="w-full bg-white border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm" />
            <input type="password" required minLength={6} value={regPassword} onChange={(e) => setRegPassword(e.target.value)} placeholder="Password (min 6 characters) *" className="w-full bg-white border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm" />
            <button type="submit" disabled={loading} className="w-full py-3 rounded-xl text-white font-bold text-sm" style={{ backgroundColor: "var(--primary-color)" }}>
              {loading ? "Creating Account..." : "Create Account"}
            </button>
          </form>
        )}

        {/* Google OAuth Button */}
        <div className="my-4 flex items-center gap-3 text-[11px] text-[#78716c]">
          <div className="flex-1 h-px bg-[#FFD9BD]" />
          <span>OR</span>
          <div className="flex-1 h-px bg-[#FFD9BD]" />
        </div>
        <button
          type="button"
          onClick={handleGoogleSignIn}
          className="w-full py-2.5 px-4 rounded-xl bg-white border border-[#e8ddd2] text-xs font-bold text-[#1e1e1e] hover:border-[var(--primary-color)] flex items-center justify-center gap-2 transition-colors"
        >
          <span className="w-5 h-5 rounded-full bg-[#4285F4] text-white font-extrabold flex items-center justify-center text-[11px]">
            G
          </span>
          Continue with Google
        </button>

        {/* Quick Demo RBAC & Customer Autofills */}
        <div className="mt-5 pt-4 border-t border-[#FFD9BD] space-y-2 text-xs">
          <div className="font-bold text-[#1e1e1e] flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[var(--primary-color)]" />
            Demo Accounts (click to fill):
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: "Super Admin", email: "admin@adiswad.com", pass: "Admin@123456", accent: true },
              { label: "Customer", email: "customer@adiswad.com", pass: "Customer@123456", accent: false },
              { label: "Order Agent (RBAC)", email: "order.agent@adiswad.com", pass: "Staff@123456", accent: false },
              { label: "Warehouse (RBAC)", email: "warehouse@adiswad.com", pass: "Staff@123456", accent: false },
            ].map((acc) => (
              <button
                key={acc.email}
                type="button"
                onClick={() => {
                  setMode("login");
                  setIdentifier(acc.email);
                  setPassword(acc.pass);
                }}
                className="p-2 rounded-lg bg-white border border-[#e8ddd2] text-left hover:border-[var(--primary-color)]"
              >
                <div className={`font-bold ${acc.accent ? "text-[var(--primary-color)]" : "text-[#1e1e1e]"}`}>
                  {acc.label}
                </div>
                <div className="text-[10px] text-gray-500 truncate">{acc.email}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
