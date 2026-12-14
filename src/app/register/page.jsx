"use client";

import { auth, createUserWithEmailAndPassword } from "@/lib/firebase/auth";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Code2,
  MessageSquare,
  RefreshCw,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { createUserProfile } from "@/lib/firebase/firestore";

const SPECIALIZATIONS = [
  "Frontend & Web UI Engineer",
  "Backend / API Engineer",
  "Full Stack Engineer",
  "DevOps & Infrastructure",
  "Data / ML Engineer",
  "Mobile Engineer",
  "Product Designer",
  "Engineering Manager",
];

const PRIVILEGES = [
  {
    icon: ShieldCheck,
    iconBg: "bg-green-100",
    iconColor: "text-green-600",
    title: "100% Free forever for job seekers",
    desc: "Zero hidden placement deductions, subscription walls, or candidate fees.",
  },
  {
    icon: MessageSquare,
    iconBg: "bg-indigo-100",
    iconColor: "text-button",
    title: "Direct chats with verified hiring leads",
    desc: "Skip algorithmic black holes and speak straight to CTOs & Staff Directors.",
  },
  {
    icon: RefreshCw,
    iconBg: "bg-indigo-100",
    iconColor: "text-button",
    title: "1-click automated LinkedIn & GitHub sync",
    desc: "Deep parsing maps skills, projects, and architecture mastery instantly.",
  },
];

const AVATAR_COLORS = ["bg-indigo-400", "bg-pink-400", "bg-amber-400"];

// ── Left Panel ──────────────────────────────────────────────

function LeftPanel() {
  return (
    <div className="w-full hidden lg:flex flex-col justify-between py-10 px-8 bg-gray-50">
      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-button rounded-xl flex items-center justify-center shrink-0">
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

        <span className="font-bold text-xl text-heading tracking-tight">
          CareerHub
        </span>
      </div>

      {/* Middle */}
      <div className="flex flex-col gap-8">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 border border-gray-200 rounded-full px-4 py-1.5 w-fit bg-gray-50">
          <span className="w-2 h-2 rounded-full bg-button shrink-0" />

          <span className="text-[10px] font-semibold tracking-widest uppercase text-content">
            New Journey Begins
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-4xl font-extrabold text-heading leading-tight">
          Join 85,000+ tech professionals accelerating their careers with
          verified global teams.
        </h2>

        {/* Social proof */}
        <div className="flex items-center gap-4 border border-gray-200 rounded-2xl p-4 bg-gray-50">
          <div className="flex -space-x-2 shrink-0">
            {AVATAR_COLORS.map((color, i) => (
              <div
                key={i}
                className={`w-9 h-9 rounded-full ${color} border-2 border-white flex items-center justify-center text-white text-xs font-bold`}
              >
                {String.fromCharCode(65 + i)}
              </div>
            ))}

            <div className="w-9 h-9 rounded-full bg-button border-2 border-white flex items-center justify-center text-white text-xs font-bold">
              +840
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-heading">
              <span className="text-button">840+ landed jobs</span> this month
            </p>

            <p className="text-xs text-over mt-0.5">
              Average offer turnaround: 14 business days
            </p>
          </div>
        </div>

        {/* Privileges */}
        <div className="flex flex-col gap-1">
          <p className="text-[10px] font-semibold tracking-widest uppercase text-over mb-2">
            Member Privileges & Guarantees
          </p>

          <div className="flex flex-col gap-3">
            {PRIVILEGES.map((p) => {
              const Icon = p.icon;

              return (
                <div key={p.title} className="flex items-start gap-3">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${p.iconBg}`}
                  >
                    <Icon className={`w-4 h-4 ${p.iconColor}`} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-heading">
                      {p.title}
                    </p>

                    <p className="text-xs text-over leading-relaxed mt-0.5">
                      {p.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom badges */}
      <div className="flex items-center gap-6 flex-wrap">
        <div className="flex items-center gap-2 border border-gray-200 rounded-full px-4 py-2 bg-gray-50">
          <ShieldCheck className="w-4 h-4 text-green-500" />

          <span className="text-xs font-semibold text-content">
            SOC2 Type II Certified Platform
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Lock className="w-3.5 h-3.5 text-gray-400" />

          <span className="text-xs text-over">
            End-to-end 256-bit Encrypted
          </span>
        </div>
      </div>
    </div>
  );
}

// ── Right Panel ─────────────────────────────────────────────

function RightPanel() {
  const router = useRouter();

  const [activeTab, setActiveTab] = useState("Job Seeker");
  const [showPassword, setShowPassword] = useState(false);

  const [salary, setSalary] = useState([125000]);

  const [agreed, setAgreed] = useState(true);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [specialization, setSpecialization] = useState(SPECIALIZATIONS[0]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const formatSalary = (val) => {
    if (val >= 250000) return "$250k+";

    return `$${(val / 1000).toFixed(0)}k`;
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!agreed) {
      setError("Please agree to the Terms of Service.");
      return;
    }

    if (!name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!email.trim()) {
      setError("Please enter your work email.");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    if (!auth) {
      setError(
        "Firebase Authentication is not configured. Please add your NEXT_PUBLIC_FIREBASE_* keys to .env.local and restart the dev server.",
      );
      return;
    }

    setLoading(true);

    try {
      // 1. Create Firebase Auth account
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password,
      );

      const uid = userCredential.user.uid;

      // 2. Split full name
      const nameParts = name.trim().split(/\s+/);

      const firstName = nameParts[0] || "";

      const lastName = nameParts.slice(1).join(" ") || "";

      // 3. Save Register data
      //    inside the same Firestore document
      //    used by the Onboarding
      try {
        await createUserProfile(uid, {
          personalContact: {
            firstName,
            lastName,
            workEmail: email.trim(),
          },

          professionalIdentity: {
            targetRole: specialization,
          },

          workPreferences: {
            minimumSalary: salary[0],
          },
        });
      } catch (profileError) {
        console.error(
          "Profile creation error after account creation:",
          profileError?.code,
          profileError?.message,
          profileError,
        );
      }

      setSuccess("Account created successfully.");

      // 4. Go to onboarding
      router.push("/onboarding");
    } catch (error) {
      console.error("Registration error:", error?.code, error?.message, error);

      const errorMessages = {
        "auth/email-already-in-use":
          "This email is already registered. Please sign in instead.",

        "auth/invalid-email": "Please enter a valid email address.",

        "auth/weak-password":
          "Your password is too weak. Please use at least 8 characters.",

        "auth/network-request-failed":
          "Network error. Please check your internet connection and try again.",

        "auth/too-many-requests":
          "Too many attempts. Please wait a moment and try again.",

        "auth/operation-not-allowed":
          "Email registration is currently unavailable. Please try again later.",

        "auth/invalid-api-key":
          "Firebase API key is invalid. Please check NEXT_PUBLIC_FIREBASE_API_KEY in .env.local.",
      };

      setError(
        errorMessages[error?.code] ||
          "Unable to create your account. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 px-4 py-10 lg:px-10 max-w-2xl w-full mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-extrabold text-heading">
            Create your profile
          </h1>

          <p className="text-sm text-over mt-1">
            Begin matching with top tier companies
          </p>
        </div>

        {/* Tabs */}
        {/* <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden shrink-0">
          {["Job Seeker", "Employer"].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 text-sm font-semibold transition-all ${
                activeTab === tab
                  ? "bg-button text-white"
                  : "text-over hover:text-heading bg-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div> */}
      </div>

      {/* Social login */}
      {/* <div className="flex flex-col gap-4"> */}
      {/* <div className="grid grid-cols-3 gap-3">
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
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              ),
            },

            {
              label: "LinkedIn",
              icon: (
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="#0A66C2">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 11-2.063-2.065 2.064 2.064 0 012.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 24 .0 22.222 0h.003z" />
                </svg>
              ),
            },
          ].map(({ label, icon }) => (
            <Button
              key={label}
              type="button"
              variant="outline"
              className="flex items-center justify-center gap-2 rounded-xl py-5 text-sm font-medium text-heading hover:bg-gray-50"
            >
              {icon}
              {label}
            </Button>
          ))}
        </div> */}

      {/* Divider */}
      {/* <div className="flex items-center gap-3">
          <div className="flex-1 h-px bg-gray-200" />

          <span className="text-xs font-semibold tracking-widest text-over uppercase">
            Or register with email
          </span>

          <div className="flex-1 h-px bg-gray-200" />
        </div> */}
      {/* </div> */}

      {/* Form */}
      <form onSubmit={handleRegister} className="flex flex-col gap-5">
        {/* Name + Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Full Name */}
          <div className="flex flex-col gap-1.5">
            <Label className="text-sm font-medium text-heading">
              Full Name
            </Label>

            <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2.5 bg-gray-50 focus-within:ring-2 focus-within:ring-button/20 focus-within:border-button transition">
              <User className="w-4 h-4 text-gray-400 shrink-0" />

              <Input
                type="text"
                placeholder="Alex Morgan"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="border-0 bg-transparent p-0 text-sm text-heading placeholder:text-over focus-visible:ring-0 shadow-none"
              />
            </div>
          </div>

          {/* Work Email */}
          <div className="flex flex-col gap-1.5">
            <Label className="text-sm font-medium text-heading">
              Work Email
            </Label>

            <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2.5 bg-gray-50 focus-within:ring-2 focus-within:ring-button/20 focus-within:border-button transition">
              <Mail className="w-4 h-4 text-gray-400 shrink-0" />

              <Input
                type="email"
                placeholder="alex@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="border-0 bg-transparent p-0 text-sm text-heading placeholder:text-over focus-visible:ring-0 shadow-none"
              />
            </div>
          </div>
        </div>

        {/* Specialization */}
        <div className="flex flex-col gap-2">
          <Label className="text-sm font-medium text-heading">
            Primary Specialization
          </Label>

          <div className="flex h-11 items-center rounded-xl border border-gray-200 bg-white px-3 transition-all focus-within:border-button/40 focus-within:ring-4 focus-within:ring-button/10">
            <Code2 className="mr-2.5 h-4 w-4 shrink-0 text-gray-400" />

            <Select value={specialization} onValueChange={setSpecialization}>
              <SelectTrigger className="h-full flex-1 border-0 bg-transparent p-0 text-sm font-medium text-heading shadow-none outline-none focus:border-0 focus:ring-0 focus:ring-offset-0">
                <SelectValue placeholder="Select specialization" />
              </SelectTrigger>

              <SelectContent className="rounded-xl">
                {SPECIALIZATIONS.map((specializationItem) => (
                  <SelectItem
                    key={specializationItem}
                    value={specializationItem}
                    className="rounded-lg text-sm"
                  >
                    {specializationItem}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        {/* Salary */}
        <div className="flex flex-col gap-3 border border-gray-200 rounded-2xl p-5 bg-gray-50">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-sm font-semibold text-heading">
                Desired Minimum Base Salary
              </p>

              <p className="text-xs text-over mt-0.5">
                Only show matches meeting or exceeding this
              </p>
            </div>

            <span className="text-base font-extrabold text-button shrink-0">
              {formatSalary(salary[0])} / yr
            </span>
          </div>

          <Slider
            min={70000}
            max={250000}
            step={5000}
            value={salary}
            onValueChange={setSalary}
            className="w-full"
          />

          <div className="flex items-center justify-between text-xs text-over">
            <span>$70k</span>
            <span>$160k</span>
            <span>$250k+</span>
          </div>
        </div>

        {/* Password */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium text-heading">Password</Label>

            <span className="text-xs text-over">8+ characters</span>
          </div>

          <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2.5 bg-gray-50 focus-within:ring-2 focus-within:ring-button/20 focus-within:border-button transition">
            <Lock className="w-4 h-4 text-gray-400 shrink-0" />

            <Input
              type={showPassword ? "text" : "password"}
              placeholder="Create strong passphrase"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={8}
              required
              className="border-0 bg-transparent p-0 text-sm text-heading placeholder:text-over focus-visible:ring-0 shadow-none flex-1"
            />

            <Button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="text-gray-400 hover:text-heading transition-colors shrink-0"
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </Button>
          </div>

          {/* Password strength */}
          {/* <div className="grid grid-cols-4 gap-1.5 mt-1">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className={`h-1 rounded-full ${
                  i < 2 ? "bg-button" : "bg-gray-200"
                }`}
              />
            ))}
          </div> */}
        </div>

        {/* Checkbox */}
        <div className="flex items-start gap-2.5">
          <Checkbox
            id="terms"
            checked={agreed}
            onCheckedChange={setAgreed}
            className="mt-0.5 data-[state=checked]:bg-button data-[state=checked]:border-button"
          />

          <label
            htmlFor="terms"
            className="text-sm text-over leading-relaxed cursor-pointer"
          >
            I agree to the{" "}
            <Link
              href="/terms"
              className="text-button font-medium hover:opacity-75"
            >
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy"
              className="text-button font-medium hover:opacity-75"
            >
              Privacy Policy
            </Link>
            , including candidate match analytics and verification
            notifications.
          </label>
        </div>

        {/* Error */}
        {error && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
            {error}
          </p>
        )}

        {/* Success */}
        {success && (
          <p className="rounded-lg bg-green-50 px-3 py-2 text-sm text-green-600">
            {success}
          </p>
        )}

        {/* Submit */}
        <Button
          type="submit"
          disabled={!agreed || loading}
          className="w-full bg-button hover:opacity-90 disabled:opacity-50 text-white font-semibold text-sm py-6 rounded-xl flex items-center justify-center gap-2 transition-opacity"
        >
          {loading ? "Creating Account..." : "Create Free Account"}

          <ArrowRight className="w-4 h-4" />
        </Button>
      </form>

      {/* Sign in */}
      <p className="text-center text-sm text-over">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-button hover:opacity-75 transition-opacity"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}

// ── Page ────────────────────────────────────────────────────

export default function RegisterPage() {
  return (
    <div className="w-full min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="border-[5px] border-[#3525cd] w-full grid grid-cols-1 lg:grid-cols-2 gap-0 bg-white rounded-3xl shadow-xl overflow-hidden">
        <LeftPanel />

        <div className="border-l border-gray-100 overflow-y-auto max-h-screen">
          <RightPanel />
        </div>
      </div>
    </div>
  );
}
