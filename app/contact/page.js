"use client";
import { useState } from "react";
import ContactAnimation from "@/components/ContactAnimation";

const reasons = ["Just saying hi", "Job Opportunity"];

const contactLinks = [
  {
    label: "Email",
    value: "nk3484@nyu.edu",
    href: "mailto:nk3484@nyu.edu",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2"/>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    value: "namuunaa-khishigjargal",
    href: "https://www.linkedin.com/in/namuunaa-khishigjargal%F0%9F%8E%A7%E0%BE%80%E0%BD%B2%E2%98%85-414766293/",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
        <rect x="2" y="9" width="4" height="12"/>
        <circle cx="4" cy="4" r="2"/>
      </svg>
    ),
  },
  {
    label: "Instagram",
    value: "@namuunaa.kh",
    href: "https://www.instagram.com/namuunaa.kh/",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <circle cx="12" cy="12" r="4"/>
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
      </svg>
    ),
  },
];

export default function Contact() {
  const [selected, setSelected] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const toggleReason = (reason) => {
    setSelected((prev) =>
      prev.includes(reason) ? prev.filter((r) => r !== reason) : [...prev, reason]
    );
  };

  const handleSubmit = async () => {
    if (!firstName || !email) {
      setError("First name and email are required.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstName, lastName, email, reasons: selected, message }),
      });
      const data = await res.json();
      if (data.success) {
        setSubmitted(true);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="bg-[#f8f7f4] min-h-screen px-12 py-32">
      <div className="max-w-[1100px] mx-auto flex flex-col gap-12">

        {/* TOP — Header + Contact Info */}
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[0.7rem] tracking-[0.2em] uppercase text-[#9a9a97] mb-4">Contact</p>
            <h1 className="font-serif text-[clamp(3rem,6vw,5.5rem)] leading-[1.0] tracking-tight">
              Let's talk.<br />
              <em className="text-[#9a9a97]">Don't be shy.</em>
            </h1>
          </div>

          {/* Contact links */}
          <div className="flex flex-col gap-3 pb-2">
            {contactLinks.map(({ label, value, href, icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto") ? "_self" : "_blank"}
                rel="noopener noreferrer"
                className="flex items-center gap-3 group"
              >
                <div className="w-9 h-9 rounded-full border border-[#e8e7e3] flex items-center justify-center text-[#9a9a97] group-hover:bg-[#0e0e0e] group-hover:border-[#0e0e0e] group-hover:text-white transition-all duration-200">
                  {icon}
                </div>
                <div>
                  <p className="text-[0.62rem] tracking-[0.1em] uppercase text-[#9a9a97]">{label}</p>
                  <p className="text-[0.82rem] font-medium text-[#0e0e0e] group-hover:text-[#9a9a97] transition-colors duration-200">{value}</p>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="border-t border-[#e8e7e3]" />

        {/* BOTTOM — Form + Animation */}
        <div className="grid grid-cols-2 gap-4 h-[560px]">

          {/* LEFT — Contact Form Card */}
          <div className="bg-[#0e0e0e] rounded-3xl p-9 flex flex-col justify-between">
            {!submitted ? (
              <>
                <div>
                  <h2 className="font-serif text-[1.5rem] text-white mb-6 tracking-tight">
                    Send a message.
                  </h2>

                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <div>
                      <label className="text-[0.62rem] tracking-[0.1em] uppercase text-[#9a9a97] mb-2 block">
                        First name <span className="text-white">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="First name"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="w-full bg-[#1a1a1a] border border-[#2e2e2e] rounded-xl px-4 py-2.5 text-[0.8rem] text-white placeholder-[#4a4a47] outline-none focus:border-[#9a9a97] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-[0.62rem] tracking-[0.1em] uppercase text-[#9a9a97] mb-2 block">
                        Last name
                      </label>
                      <input
                        type="text"
                        placeholder="Last name"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        className="w-full bg-[#1a1a1a] border border-[#2e2e2e] rounded-xl px-4 py-2.5 text-[0.8rem] text-white placeholder-[#4a4a47] outline-none focus:border-[#9a9a97] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="text-[0.62rem] tracking-[0.1em] uppercase text-[#9a9a97] mb-2 block">
                      Email <span className="text-white">*</span>
                    </label>
                    <input
                      type="email"
                      placeholder="your@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#1a1a1a] border border-[#2e2e2e] rounded-xl px-4 py-2.5 text-[0.8rem] text-white placeholder-[#4a4a47] outline-none focus:border-[#9a9a97] transition-colors"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="text-[0.62rem] tracking-[0.1em] uppercase text-[#9a9a97] mb-2 block">
                      Reason
                    </label>
                    <div className="flex gap-2">
                      {reasons.map((reason) => (
                        <button
                          key={reason}
                          onClick={() => toggleReason(reason)}
                          className={`text-[0.72rem] px-4 py-1.5 rounded-full border transition-all duration-200 ${
                            selected.includes(reason)
                              ? "bg-white text-[#0e0e0e] border-white"
                              : "border-[#2e2e2e] text-[#9a9a97] hover:border-[#9a9a97] hover:text-white"
                          }`}
                        >
                          {reason}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="text-[0.62rem] tracking-[0.1em] uppercase text-[#9a9a97] mb-2 block">
                      Message
                    </label>
                    <textarea
                      placeholder="Say something nice..."
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-[#1a1a1a] border border-[#2e2e2e] rounded-xl px-4 py-2.5 text-[0.8rem] text-white placeholder-[#4a4a47] outline-none focus:border-[#9a9a97] transition-colors resize-none"
                    />
                  </div>

                  {error && <p className="text-red-400 text-[0.72rem] mb-3">{error}</p>}
                </div>

                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="w-full bg-white text-[#0e0e0e] rounded-xl py-3 text-[0.82rem] font-medium hover:opacity-90 hover:-translate-y-px transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? "Sending..." : "Send it →"}
                </button>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center h-full gap-5 text-center">
                <p className="font-serif text-[3rem] text-white leading-none">✓</p>
                <p className="font-serif text-[1.6rem] text-white">Message sent!</p>
                <p className="text-[0.82rem] font-light text-[#9a9a97] max-w-xs leading-relaxed">
                  Thanks for reaching out. I'll get back to you soon — probably after a cheesecake break.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-[0.72rem] text-[#9a9a97] border-b border-[#3a3a3a] pb-0.5 hover:text-white transition-colors mt-2"
                >
                  Send another
                </button>
              </div>
            )}
          </div>

          {/* RIGHT — Constellation animation */}
          <ContactAnimation />

        </div>
      </div>
    </main>
  );
}