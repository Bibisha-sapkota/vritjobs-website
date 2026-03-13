import React, { useState } from "react";
import Header from "../component/Header";
import Footer from "../component/Footer";
import { useNavigate } from "react-router-dom";

export default function Certificate() {
  const navigate = useNavigate();

  const [tab, setTab] = useState("verify"); // "verify" | "find"
  const [certificateNumber, setCertificateNumber] = useState("");
  const [email, setEmail] = useState("");

  // Toast state
  const [toast, setToast] = useState({
    open: false,
    type: "success", // "success" | "error"
    message: "",
  });

  const showToast = (message, type = "success") => {
    setToast({ open: true, type, message });
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(() => {
      setToast((prev) => ({ ...prev, open: false }));
    }, 2500);
  };

  // ✅ Verify submit -> toast -> open new page
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!certificateNumber.trim()) {
      showToast("Please enter a certificate number.", "error");
      return;
    }

    showToast("Submitted successfully. Opening verification page...", "success");

    // Open new page after short delay (so toast is visible)
    window.setTimeout(() => {
      navigate("/verification", {
        state: {
          data: {
            completedBy: "Rajesh Kumar Sharma",
            issueDate: "Dec 30, 2024",
            totalHours: "52",
            infoTitle:
              "Data Analytics & Business Intelligence Complete Bootcamp",
            infoSubtitle: "With: Networking Basics",
            certificateNumber: certificateNumber.trim(),
          },
        },
      });
    }, 700);
  };

  // ✅ email submit -> toast + clear email
  const handleForgotSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      showToast("Please enter your email address.", "error");
      return;
    }

    showToast("Submitted successfully. We will contact you soon!", "success");
    setEmail("");
  };

  return (
    <div className="min-h-screen bg-[#f8f9fc] text-gray-900 flex flex-col">
      {/* 
         CSS OVERRIDE: 
         This style block forces the dashed borders inside the Footer to disappear 
         without needing to edit the Footer.js file directly. 
      */}
      <style>{`
        footer .border-dashed, 
        footer [class*="border-dashed"] {
          border: none !important;
          border-style: none !important;
        }
      `}</style>

      <Header />

      {/* Toast */}
      {toast.open && (
        <div className="fixed top-5 right-5 z-[9999]">
          <div
            className={`rounded-xl px-4 py-3 shadow-lg border text-sm font-semibold flex items-start gap-3 ${
              toast.type === "success"
                ? "bg-green-50 border-green-200 text-green-800"
                : "bg-red-50 border-red-200 text-red-800"
            }`}
          >
            <div className="mt-[2px]">{toast.type === "success" ? "✓" : "!"}</div>
            <div className="max-w-[260px]">{toast.message}</div>
            <button
              onClick={() => setToast((p) => ({ ...p, open: false }))}
              className="ml-2 text-current/70 hover:text-current"
              aria-label="Close"
              type="button"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* HERO */}
      <section className="bg-gradient-to-r from-[#1f6feb] via-[#4f46e5] to-[#7c3aed]">
        <div className="max-w-5xl mx-auto px-4 py-16 text-center text-white">
          <div className="mx-auto w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-5">
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 2l7 4v6c0 5-3 9-7 10-4-1-7-5-7-10V6l7-4z"
                stroke="white"
                strokeWidth="1.8"
              />
            </svg>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold">
            Certificate Verification
          </h1>
          <p className="mt-4 text-sm md:text-base text-white/80 max-w-3xl mx-auto leading-relaxed">
            Verify the authenticity of VRIT Jobs certificates instantly. Enter
            the certificate number to confirm its legitimacy.
          </p>
        </div>
      </section>

      {/* MAIN */}
      <main className="flex-1">
        <section className="mt-8 pb-12">
          <div className="max-w-6xl mx-auto px-4">
            <div className="bg-white rounded-2xl shadow-[0_18px_45px_rgba(15,23,42,0.18)] border border-gray-100 overflow-hidden">
              {/* Tabs */}
              <div className="bg-gray-100 p-2">
                <div className="grid grid-cols-2 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setTab("verify")}
                    className={`py-3 text-sm md:text-base font-bold flex items-center justify-center gap-2 ${
                      tab === "verify"
                        ? "bg-[#fb923c] text-gray-900"
                        : "bg-gray-200/70 text-gray-700 hover:bg-gray-200"
                    }`}
                    type="button"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M12 2l7 4v6c0 5-3 9-7 10-4-1-7-5-7-10V6l7-4z"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      />
                    </svg>
                    Verify Certificate
                  </button>

                  <button
                    onClick={() => setTab("find")}
                    className={`py-3 text-sm md:text-base font-bold flex items-center justify-center gap-2 ${
                      tab === "find"
                        ? "bg-[#fb923c] text-gray-900"
                        : "bg-gray-200/70 text-gray-700 hover:bg-gray-200"
                    }`}
                    type="button"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M4 6h16v12H4V6Z" stroke="currentColor" strokeWidth="1.8" />
                      <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.8" />
                    </svg>
                    Find Certificate
                  </button>
                </div>
              </div>

              {/* SAME UI for both tabs */}
              <div className="px-6 md:px-10 pt-20 pb-10 md:pt-28 md:pb-14">
                <form onSubmit={handleSubmit} className="max-w-3xl mx-auto">
                  <h2 className="text-2xl md:text-3xl font-extrabold text-center">
                    Verify Your Certificate
                  </h2>
                  <p className="mt-3 text-sm text-gray-500 text-center">
                    Enter the certificate number printed on your certificate
                  </p>

                  <div className="mt-16">
                    <label className="text-sm font-bold text-gray-700">
                      Certificate Number
                    </label>

                    <div className="mt-3 relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                          <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
                          <path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                      </span>

                      <input
                        value={certificateNumber}
                        onChange={(e) => setCertificateNumber(e.target.value)}
                        placeholder="e.g., VRIT2026001234"
                        className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 bg-gray-50 outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-300"
                      />
                    </div>

                    <p className="mt-3 text-xs text-gray-500">
                      Format: VRIT followed by year and unique number
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="mt-7 w-full rounded-xl bg-[#1d4ed8] hover:bg-[#1e40af] text-white font-extrabold py-3 flex items-center justify-center gap-2"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M12 2l7 4v6c0 5-3 9-7 10-4-1-7-5-7-10V6l7-4z"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      />
                    </svg>
                    Verify Certificate
                  </button>

                  <div className="mt-6 rounded-xl border border-blue-100 bg-[#eff6ff] p-5">
                    <div className="text-sm font-extrabold text-[#1e3a8a]">
                      Demo Credentials:
                    </div>
                    <div className="mt-2 text-sm text-blue-700">
                      VRIT2026001234
                    </div>
                  </div>
                </form>
              </div>
            </div>

            <div className="mt-14 max-w-4xl mx-auto text-center">
              <h3 className="text-2xl md:text-3xl font-extrabold">
                Forgot your certificate number? Fill out the form and we&apos;ll find it.
              </h3>

              <form onSubmit={handleForgotSubmit} className="mt-6">
                <div className="relative max-w-3xl mx-auto">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
                      <path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </span>

                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="vrit.hr@gmail.com"
                    className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 bg-gray-100 outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-300"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-4 px-10 py-3 rounded-xl bg-[#1d4ed8] hover:bg-[#1e40af] text-white font-extrabold"
                >
                  Submit
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}