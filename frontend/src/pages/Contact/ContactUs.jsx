import React, { useMemo, useState } from "react";
import Header from "../../component/Header";
import Footer from "../../component/Footer";

export default function ContactUs() {
  const heroImg =
    "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200";

 
  const directionsUrl =
    "https://www.google.com/maps/dir//Vrit+Jobs,+Kathmandu+44600/@27.6693364,85.3273005,15z/data=!4m8!4m7!1m0!1m5!1m1!1s0x39eb19714b7708e3:0xd36bbd091645accf!2m2!1d85.3317143!2d27.6814349?entry=ttu&g_ep=EgoyMDI2MDMwOC4wIKXMDSoASAFQAw%3D%3D";

  
  const mapEmbedSrc =
    "https://www.google.com/maps?q=Vrit%20Jobs,%20Kathmandu%2044600&output=embed";

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    preferred: "Email",
  });

  const [toast, setToast] = useState({
    open: false,
    type: "success",
    message: "",
  });

  const showToast = (message, type = "success") => {
    setToast({ open: true, type, message });
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(
      () => setToast((p) => ({ ...p, open: false })),
      2500
    );
  };

  const contactCards = useMemo(
    () => [
      {
        title: "Email Us",
        sub: "Drop us a line anytime",
        value: "vrit.hr@gmail.com",
        href: "mailto:vrit.hr@gmail.com",
        accent: "border-t-[#00A3FF]",
        iconBg: "bg-[#eaf6ff] text-[#00A3FF]",
        icon: (
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
            <path d="M4 6h16v12H4V6Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          </svg>
        ),
      },
      {
        title: "Call Us",
        sub: "sun-fri, 10AM-6PM",
        value: ["+9779812420125", 
                ", 9766386586"],
        href: "tel:+9779800000000",
        accent: "border-t-[#ffb300]",
        iconBg: "bg-[#fff7e6] text-[#ffb300]",
        icon: (
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
            <path
              d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.86 19.86 0 0 1 2.08 4.18 2 2 0 0 1 4.06 2h3a2 2 0 0 1 2 1.72c.12.86.3 1.7.54 2.5a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.58-1.06a2 2 0 0 1 2.11-.45c.8.24 1.64.42 2.5.54A2 2 0 0 1 22 16.92Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        ),
      },
      {
        title: "Visit Us",
        sub: "Get Directions (Google Maps)",
        value: " Kathmandu-sankhamul",
        href: directionsUrl,
        accent: "border-t-[#0c5fd4]",
        iconBg: "bg-[#eaf3ff] text-[#0c5fd4]",
        icon: (
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
            <path
              d="M12 21s7-4.5 7-11a7 7 0 1 0-14 0c0 6.5 7 11 7 11Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M12 10.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        ),
      },
      {
        title: "Working Hours",
        sub: "sunday - friday",
        value: "10:00 AM - 6:00 PM",
        href: "#",
        accent: "border-t-[#00C853]",
        iconBg: "bg-[#eaf8ef] text-[#00C853]",
        icon: (
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
            <path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z" stroke="currentColor" strokeWidth="2" />
            <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        ),
      },
    ],
    [directionsUrl]
  );

  const handleChange = (key) => (e) =>
    setForm((p) => ({ ...p, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.firstName.trim() || !form.lastName.trim()) {
      showToast("Please enter your first and last name.", "error");
      return;
    }
    if (!form.email.trim()) {
      showToast("Please enter your email address.", "error");
      return;
    }
    if (!form.phone.trim()) {
      showToast("Please enter your phone number.", "error");
      return;
    }
    if (!form.subject.trim()) {
      showToast("Please enter a subject.", "error");
      return;
    }
    if (!form.message.trim()) {
      showToast("Please enter your message.", "error");
      return;
    }

    showToast("Message sent successfully! We’ll contact you soon.", "success");

    setForm({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
      preferred: "Email",
    });
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 flex flex-col">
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
      <section className="bg-[radial-gradient(1200px_circle_at_10%_10%,_#1f7cff_0%,_#0b58c7_35%,_#044393_100%)]">
        <div className="max-w-6xl mx-auto px-4 lg:px-0 py-16 md:py-20 grid md:grid-cols-2 gap-10 items-center">
          <div className="text-white">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#ffb300] text-gray-900 px-4 py-2 text-xs font-extrabold">
              <span className="inline-block w-2 h-2 rounded-full bg-gray-900" />
              We&apos;re Here to Help
            </div>

            <h1 className="mt-8 text-4xl md:text-6xl font-extrabold leading-tight">
              Let&apos;s Start Your <span className="text-[#ffb300]">Success</span>
              <br />
              <span className="text-[#ffb300]">Journey</span> Together
            </h1>

            <p className="mt-6 text-white/85 text-sm md:text-base max-w-xl leading-relaxed">
              Have questions about our training programs? Want to discuss your career goals?
              Our team is ready to guide you every step of the way.
            </p>

            <div className="mt-10 flex gap-16">
              <div>
                <div className="text-3xl font-extrabold text-[#ffb300]">24/7</div>
                <div className="text-xs text-white/80 mt-1">Support Available</div>
              </div>
              <div>
                <div className="text-3xl font-extrabold text-[#ffb300]">98%</div>
                <div className="text-xs text-white/80 mt-1">Satisfaction Rate</div>
              </div>
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <div className="w-full max-w-xl rounded-3xl overflow-hidden shadow-[0_20px_70px_rgba(0,0,0,0.35)] bg-white">
              <img
                src={heroImg}
                alt="Contact support"
                className="w-full h-[260px] md:h-[320px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ✅ CONTACT CARDS (FIXED: no overlap) */}
      <section className="bg-[#f8f9fc]">
        <div className="max-w-6xl mx-auto px-4 lg:px-0 pt-12 pb-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactCards.map((card) => (
              <a
                key={card.title}
                href={card.href}
                target={card.href?.startsWith("http") ? "_blank" : undefined}
                rel={card.href?.startsWith("http") ? "noreferrer" : undefined}
                className={`bg-white rounded-2xl shadow-[0_12px_30px_rgba(15,23,42,0.10)] border border-gray-100 border-t-4 ${card.accent} p-6 hover:shadow-[0_18px_45px_rgba(15,23,42,0.14)] transition-shadow`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${card.iconBg}`}>
                  {card.icon}
                </div>
                <div className="mt-6 font-extrabold text-gray-900 text-xl">{card.title}</div>
                <div className="mt-3 text-sm text-gray-500">{card.sub}</div>
                <div className="mt-4 text-sm font-bold text-[#0c5fd4] break-words">
                  {card.value}
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* GET IN TOUCH + MAP */}
      <section className="bg-white pb-16">
        <div className="max-w-6xl mx-auto px-4 lg:px-0 grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-4xl font-extrabold">
              Get In <span className="text-[#00A3FF]">Touch</span>
            </h2>

            <p className="mt-6 text-gray-600 leading-relaxed max-w-xl">
              Fill out the form and our team will get back to you within 24 hours.
              We&apos;re excited to hear from you!
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex gap-4">
                {/* <div className="w-11 h-11 rounded-xl bg-[#eaf6ff] text-[#00A3FF] flex items-center justify-center">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                    <path d="M7 7h10v10H7V7Z" stroke="currentColor" strokeWidth="2" />
                    <path d="M9 11h6" stroke="currentColor" strokeWidth="2" />
                    <path d="M9 14h4" stroke="currentColor" strokeWidth="2" />
                  </svg>
                </div> */}
                <div>
                  <div className="font-extrabold text-gray-900">Course Guidance</div>
                  <div className="text-sm text-gray-600 mt-1">
                    Get personalized recommendations for your career path
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                {/* <div className="w-11 h-11 rounded-xl bg-[#fff7e6] text-[#ffb300] flex items-center justify-center">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                    <path
                      d="M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                  </svg>
                </div> */}
                <div>
                  <div className="font-extrabold text-gray-900">Career Counseling</div>
                  <div className="text-sm text-gray-600 mt-1">
                    One-on-one sessions with industry experts
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                {/* <div className="w-11 h-11 rounded-xl bg-[#eaf8ef] text-[#00C853] flex items-center justify-center">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M9 11l3 3L22 4"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div> */}
                <div>
                  <div className="font-extrabold text-gray-900">Placement Support</div>
                  <div className="text-sm text-gray-600 mt-1">
                    Get help with job applications and interviews
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-4xl font-extrabold text-right lg:text-left">
              Visit Our <span className="text-[#00A3FF]">Office</span>
            </h2>
            <p className="mt-6 text-gray-600 text-right lg:text-left">
              Drop by for a cup of coffee and a chat about your future
            </p>

            <div className="mt-8 rounded-2xl overflow-hidden border border-gray-100 shadow-[0_12px_30px_rgba(15,23,42,0.10)]">
              <iframe
                title="Vrit Jobs Location"
                className="w-full h-[320px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={mapEmbedSrc}
              />
            </div>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center justify-center w-full rounded-xl bg-[#0c5fd4] hover:bg-[#0a53b8] text-white font-extrabold py-3"
            >
              Get Directions on Google Maps →
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="bg-white pb-20">
        <div className="max-w-6xl mx-auto px-4 lg:px-0 grid lg:grid-cols-2 gap-10 items-start">
          <div className="pt-6">
            <h2 className="text-5xl font-extrabold">
              Contact <span className="text-[#00A3FF]">us</span>
            </h2>
            <p className="mt-6 text-gray-600 text-lg leading-relaxed max-w-xl">
              Contact us for course details and career support — we&apos;re here to help.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl border border-gray-100 shadow-[0_18px_50px_rgba(15,23,42,0.14)] p-7 md:p-9"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="text-sm font-bold text-gray-700">
                  First Name <span className="text-red-500">*</span>
                </label>
                <input
                  value={form.firstName}
                  onChange={handleChange("firstName")}
                  placeholder="abc"
                  className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-blue-200"
                />
              </div>

              <div>
                <label className="text-sm font-bold text-gray-700">
                  Last Name <span className="text-red-500">*</span>
                </label>
                <input
                  value={form.lastName}
                  onChange={handleChange("lastName")}
                  placeholder="cde"
                  className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-blue-200"
                />
              </div>

              <div>
                <label className="text-sm font-bold text-gray-700">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  value={form.email}
                  onChange={handleChange("email")}
                  placeholder="abc@example.com"
                  className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-blue-200"
                />
              </div>

              <div>
                <label className="text-sm font-bold text-gray-700">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  value={form.phone}
                  onChange={handleChange("phone")}
                  placeholder="+977 9800000000"
                  className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-blue-200"
                />
              </div>

              <div className="md:col-span-2">
                <label className="text-sm font-bold text-gray-700">
                  Subject <span className="text-red-500">*</span>
                </label>
                <input
                  value={form.subject}
                  onChange={handleChange("subject")}
                  className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-blue-200"
                />
              </div>

              <div className="md:col-span-2">
                <label className="text-sm font-bold text-gray-700">
                  Your Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={form.message}
                  onChange={handleChange("message")}
                  placeholder="Tell us more about your inquiry..."
                  rows={6}
                  className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-blue-200 resize-none"
                />
              </div>
            </div>

            <div className="mt-6">
              <div className="text-sm font-bold text-gray-700">
                Preferred Contact Method
              </div>
              <div className="mt-3 flex items-center gap-8 text-sm font-semibold text-gray-700">
                {["Email", "Phone", "WhatsApp"].map((m) => (
                  <label key={m} className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="preferred"
                      value={m}
                      checked={form.preferred === m}
                      onChange={handleChange("preferred")}
                      className="accent-[#0c5fd4]"
                    />
                    {m}
                  </label>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="mt-7 w-full rounded-xl bg-gradient-to-r from-[#00A3FF] to-[#0c5fd4] hover:from-[#0797e6] hover:to-[#0a53b8] text-white font-extrabold py-3 shadow-lg"
            >
              Send Message
            </button>

            <div className="mt-4 text-center text-xs text-gray-500">
              By submitting this form, you agree to our Privacy Policy and Terms of Service.
            </div>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
}