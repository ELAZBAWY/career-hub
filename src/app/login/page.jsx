"use client";
import { useRouter } from "next/navigation";
import { auth, signInWithEmailAndPassword } from "@/lib/firebase/auth";
import { useState } from "react";
import Link from "next/link";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Star,
  ShieldCheck,
  X,
  User,
  Building2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";

// ── Left Panel ──────────────────────────────────────────────
function LeftPanel() {
  return (
    <div className="hidden lg:flex flex-col justify-between bg-button rounded-3xl p-10 text-white min-h-full">
      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="w-5 h-5 text-white"
            stroke="currentColor"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 12l4-4 4 4 4-8 4 4" />
          </svg>
        </div>

        <span className="font-bold text-xl tracking-tight">CareerHub</span>
      </div>

      {/* Middle content */}
      <div className="flex flex-col gap-8">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 border border-white/30 rounded-full px-4 py-1.5 w-fit">
          <span className="w-2 h-2 rounded-full bg-white shrink-0" />

          <span className="text-[10px] font-semibold tracking-widest uppercase">
            Live Intelligence Network
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-4xl font-extrabold leading-tight">
          The standard in modern career acceleration.
        </h2>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/10 rounded-2xl px-5 py-4">
            <p className="text-2xl font-extrabold text-white">14,280+</p>

            <p className="text-sm text-white/70 mt-1">Verified Tech Roles</p>
          </div>

          <div className="bg-white/10 rounded-2xl px-5 py-4">
            <p className="text-2xl font-extrabold text-white">89%</p>

            <p className="text-sm text-white/70 mt-1">Interview Match Rate</p>
          </div>
        </div>

        {/* Testimonial */}
        <div className="bg-white/10 rounded-2xl p-5 flex flex-col gap-4">
          {/* Stars */}
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className="w-4 h-4 fill-yellow-400 text-yellow-400"
              />
            ))}
          </div>

          <p className="text-sm text-white/90 italic leading-relaxed">
            "CareerHub shortened our technical leadership recruiting pipeline by
            three full weeks. The candidate caliber is unrivaled."
          </p>

          {/* Author */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-white/30 flex items-center justify-center text-white font-bold text-sm shrink-0">
              E
            </div>

            <div>
              <p className="text-sm font-semibold text-white">Elena Rostova</p>

              <p className="text-xs text-white/60">Stripe Talent Acquisition</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom security badges */}
      <div className="flex items-center gap-4 flex-wrap">
        {["256-bit SSL", "SOC2 Type II", "GDPR Compliant"].map((badge) => (
          <div key={badge} className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-white/60" />

            <span className="text-xs text-white/60">{badge}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Right Panel ─────────────────────────────────────────────
function RightPanel() {
  const [activeTab, setActiveTab] = useState("Job Seeker");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // ── Login Handler ─────────────────────────────────────────
  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      await signInWithEmailAndPassword(
        auth,
        email,
        password,
      );

      setSuccess("Signed in successfully.");
      router.push("/home");
    } catch (error) {
      switch (error.code) {
        case "auth/invalid-credential":
        case "auth/wrong-password":
        case "auth/user-not-found":
          setError("Email or password is incorrect.");
          break;

        case "auth/invalid-email":
          setError("Please enter a valid email address.");
          break;

        case "auth/too-many-requests":
          setError("Too many failed attempts. Please try again later.");
          break;

        case "auth/network-request-failed":
          setError("Network error. Please check your internet connection.");
          break;

        default:
          setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col justify-center gap-7 px-4 py-10 lg:px-12 max-w-lg w-full mx-auto">
      {/* Tabs */}
      <div className="flex items-center gap-2 border border-gray-200 rounded-full p-1 w-fit">
        {[
          { label: "Job Seeker", icon: User },
          { label: "Employer", icon: Building2 },
        ].map(({ label, icon: Icon }) => (
          <Button
            key={label}
            type="button"
            onClick={() => setActiveTab(label)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
              activeTab === label
                ? "bg-button text-white shadow-sm"
                : "text-over hover:text-heading"
            }`}
          >
            <Icon className="w-4 h-4" />
            {label}
          </Button>
        ))}
      </div>

      {/* Heading */}
      <div className="flex flex-col gap-1">
        <h1 className="text-4xl font-extrabold text-heading">Welcome Back</h1>

        <p className="text-sm text-over leading-relaxed">
          Sign in to access your applications, saved jobs, and recruiter
          messages.
        </p>
      </div>

      {/* Error alert */}
      {error && (
        <div className="flex items-center justify-between gap-3 border border-red-200 bg-red-50 rounded-xl px-4 py-3">
          <div className="flex items-center gap-2">
            <X className="w-4 h-4 text-red-400 shrink-0" />

            <p className="text-sm text-red-600">{error}</p>
          </div>

          <button
            type="button"
            onClick={() => setError("")}
            className="text-red-400 hover:text-red-600 shrink-0 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Success alert */}
      {success && (
        <div className="border border-green-200 bg-green-50 rounded-xl px-4 py-3">
          <p className="text-sm text-green-600">{success}</p>
        </div>
      )}

      {/* Social login */}
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-3 gap-3">
          {[
            {
              label: "Google",
              icon: (
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4"
                  fill="currentColor"
                >
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />

                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />

                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                  />

                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  />
                </svg>
              ),
            },

            {
              label: "GitHub",
              icon: (
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 text-gray-800"
                  fill="currentColor"
                >
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              ),
            },

            {
              label: "LinkedIn",
              icon: (
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="#0A66C2">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 012.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C23.2.774 23.2.774 22.222 0h.003z" />
                </svg>
              ),
            },
          ].map(({ label, icon }) => (
            <Button
              key={label}
              type="button"
              className="flex items-center justify-center gap-2 border border-gray-200 rounded-xl py-2.5 text-sm font-medium text-heading hover:bg-gray-50 transition-colors"
            >
              {icon}
              {label}
            </Button>
          ))}
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3">
          <div className="flex-1 h-px bg-gray-200" />

          <span className="text-xs font-semibold tracking-widest text-over uppercase">
            Or continue with email
          </span>

          <div className="flex-1 h-px bg-gray-200" />
        </div>
      </div>

      {/* Login Form */}
      <form onSubmit={handleLogin} className="flex flex-col gap-4">
        {/* Email */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-heading">
            Email Address
          </label>

          <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-3 bg-gray-50 focus-within:ring-2 focus-within:ring-button/20 focus-within:border-button transition">
            <Mail className="w-4 h-4 text-gray-400 shrink-0" />

            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              required
              className="flex-1 text-sm text-heading placeholder:text-over focus:outline-none bg-transparent"
            />
          </div>
        </div>

        {/* Password */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-heading">Password</label>

            {/* <Link
              href="/forgot-password"
              className="text-sm font-semibold text-button hover:opacity-75 transition-opacity"
            >
              Forgot password?
            </Link> */}
          </div>

          <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-3 bg-gray-50 focus-within:ring-2 focus-within:ring-button/20 focus-within:border-button transition">
            <Lock className="w-4 h-4 text-gray-400 shrink-0" />

            <Input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              required
              className="flex-1 text-sm text-heading placeholder:text-over focus:outline-none bg-transparent"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="text-gray-400 hover:text-heading transition-colors shrink-0"
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Remember me */}
        <label className="flex items-center gap-2 cursor-pointer w-fit">
          <Checkbox
            id="remember-me"
            checked={remember}
            onCheckedChange={setRemember}
            className="data-checked:border-button data-checked:bg-button"
          />

          <span className="text-sm text-over">Remember me for 30 days</span>
        </label>

        {/* Submit */}
        <Button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 bg-button hover:opacity-90 disabled:opacity-50 text-white font-semibold text-sm py-3.5 rounded-xl transition-opacity"
        >
          {loading ? "Signing In..." : "Sign In to CareerHub"}

          <ArrowRight className="w-4 h-4" />
        </Button>
      </form>

      {/* Sign up link */}
      <p className="text-center text-sm text-over">
        Don't have an account?{" "}
        <Link
          href="/register"
          className="font-semibold text-button hover:opacity-75 transition-opacity"
        >
          Sign up for free
        </Link>
      </p>
    </div>
  );
}

// ── Page ────────────────────────────────────────────────────
export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-6 bg-white rounded-3xl shadow-xl overflow-hidden">
        <LeftPanel />
        <RightPanel />
      </div>
    </div>
  );
}
