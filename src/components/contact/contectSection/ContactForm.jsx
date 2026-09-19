"use client";

import { useState } from "react";
import {
  User,
  Mail,
  ChevronDown,
  UploadCloud,
  Send,
  CheckCircle2,
} from "lucide-react";

const TABS = ["Candidate", "Employer", "Partner / API"];

const TOPICS = [
  "Account & Candidate Profile Support",
  "Billing & Subscription Inquiries",
  "Job Posting & Employer Tools",
  "Technical / API Integration",
  "General Feedback",
];

const INITIAL_FORM = {
  name: "",
  email: "",
  topic: TOPICS[0],
  message: "",
};

export default function ContactForm() {
  const [activeTab, setActiveTab] = useState("Candidate");

  const [form, setForm] = useState(INITIAL_FORM);

  const [agreed, setAgreed] = useState(false);
  const [dragging, setDragging] = useState(false);

  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);

  const updateField = (field, value) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));

    // Hide success message when the user starts a new message
    if (success) {
      setSuccess(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (sending) return;

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      return;
    }

    if (!agreed) {
      return;
    }

    setSending(true);
    setSuccess(false);

    // Simulate sending message
    await new Promise((resolve) => setTimeout(resolve, 1800));

    // Simulate successful submission
    setSending(false);
    setSuccess(true);

    // Clear form
    setForm(INITIAL_FORM);
    setAgreed(false);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-5 border border-gray-200 rounded-2xl p-6 bg-white h-fit"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="text-[10px] font-semibold tracking-widest uppercase text-button">
            Inquiry Pipeline
          </span>

          <h2 className="text-2xl font-bold text-heading leading-snug">
            Send Us a Direct Message
          </h2>

          <p className="text-sm text-over leading-relaxed">
            Tell us more about how we can support your tech talent search or job
            application process.
          </p>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-over shrink-0 mt-1">
          <span className="w-2 h-2 rounded-full bg-green-400 shrink-0" />
          Average Reply ~1h 45m
        </div>
      </div>

      {/* Tabs */}
      <div>
        <p className="text-xs font-medium text-heading mb-2">
          I am reaching out regarding:
        </p>

        <div className="flex border border-gray-200 rounded-xl overflow-hidden">
          {TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 text-sm font-medium transition-colors ${
                activeTab === tab
                  ? "bg-white text-button border-b-2 border-button"
                  : "text-over hover:text-heading"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Name + Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Name */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-heading">Full Name</label>

          <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2.5 focus-within:border-button focus-within:ring-2 focus-within:ring-button/10 transition">
            <User className="w-4 h-4 text-gray-400 shrink-0" />

            <input
              type="text"
              value={form.name}
              onChange={(e) => updateField("name", e.target.value)}
              placeholder="Sarah Jenkins"
              className="flex-1 min-w-0 text-sm text-heading placeholder:text-over focus:outline-none bg-transparent"
            />
          </div>
        </div>

        {/* Email */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-heading">
            Work / Personal Email
          </label>

          <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2.5 focus-within:border-button focus-within:ring-2 focus-within:ring-button/10 transition">
            <Mail className="w-4 h-4 text-gray-400 shrink-0" />

            <input
              type="email"
              value={form.email}
              onChange={(e) => updateField("email", e.target.value)}
              placeholder="sarah@company.com"
              className="flex-1 min-w-0 text-sm text-heading placeholder:text-over focus:outline-none bg-transparent"
            />
          </div>
        </div>
      </div>

      {/* Topic */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-medium text-heading">
          Topic / Category
        </label>

        <div className="relative flex items-center border border-gray-200 rounded-xl px-3 py-2.5 focus-within:border-button focus-within:ring-2 focus-within:ring-button/10 transition">
          <User className="w-4 h-4 text-gray-400 shrink-0 mr-2" />

          <select
            value={form.topic}
            onChange={(e) => updateField("topic", e.target.value)}
            className="flex-1 min-w-0 text-sm text-heading focus:outline-none bg-transparent appearance-none cursor-pointer"
          >
            {TOPICS.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>

          <ChevronDown className="w-4 h-4 text-gray-400 shrink-0 pointer-events-none" />
        </div>
      </div>

      {/* Message */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <label className="text-xs font-medium text-heading">
            How can we help?
          </label>

          <span className="text-xs text-over">{form.message.length} / 500</span>
        </div>

        <textarea
          rows={4}
          maxLength={500}
          value={form.message}
          onChange={(e) => updateField("message", e.target.value)}
          placeholder="Please provide specific details so our specialist can route your request accurately..."
          className="border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-heading placeholder:text-over focus:outline-none focus:ring-2 focus:ring-button/20 focus:border-button resize-none transition"
        />
      </div>

      {/* Upload */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-medium text-heading">
          Attach Context{" "}
          <span className="text-over font-normal">(Optional)</span>
        </label>

        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
          }}
          className={`flex flex-col items-center justify-center gap-2 border-2 border-dashed rounded-xl py-6 px-4 transition-colors cursor-pointer ${
            dragging
              ? "border-button bg-indigo-50"
              : "border-gray-200 hover:border-button/50 hover:bg-gray-50"
          }`}
        >
          <UploadCloud className="w-7 h-7 text-button" />

          <p className="text-sm font-medium text-heading">
            Click or drag files here to attach
          </p>

          <p className="text-xs text-over text-center">
            Screenshots, job briefs, or resume docs up to 10MB (PDF, PNG, JPG)
          </p>
        </div>
      </div>

      {/* Success Message */}
      {success && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 px-4 py-3"
        >
          <CheckCircle2 className="w-5 h-5 shrink-0 text-green-600" />

          <div>
            <p className="text-sm font-semibold text-green-700">
              Message sent successfully!
            </p>

            <p className="mt-0.5 text-xs text-green-600">
              Thank you for contacting us. We'll get back to you soon.
            </p>
          </div>
        </div>
      )}

      {/* Checkbox + Submit */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="w-4 h-4 accent-button rounded"
          />

          <span className="text-xs text-over">
            I agree to CareerHub's terms and privacy protocols.
          </span>
        </label>

        <button
          type="submit"
          disabled={sending || !agreed}
          className="inline-flex items-center justify-center gap-2 bg-button hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition-opacity shrink-0 min-w-[140px]"
        >
          {sending ? (
            <>
              <span className="w-4 h-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
              Sending...
            </>
          ) : (
            <>
              Send Message
              <Send className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
