import React from "react";
import { Link, NavLink } from "react-router-dom";

export default function AboutUs() {
  const navLinks = [
    { label: "Home", to: "/" },
    { label: "certificate", to: "/certificate" },
    { label: "verification", to: "/verification" },
    { label: "About US", to: "/about" },
    { label: "contact us", to: "/contact" },
  ];

  const stats = [
    { num: "10,000+", label: "Students Trained" },
    { num: "500+", label: "Partner Companies" },
    { num: "95%", label: "Placement Success Rate" },
  ];

  const story = [
    {
      year: "2021",
      title: "The Beginning",
      text: "VrittJob Nepal was founded with a vision to bridge the gap between academic education and industry requirements. Started with training programs to equip youth with practical skills and connect them to career opportunities in Nepal.",
      image:
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1600&auto=format&fit=crop",
      reverse: false,
    },
    {
      year: "2022",
      title: "Finance Training Launch",
      text: "Despite evolving industry demands, VrittJob Nepal expanded its training programs with a focus on finance skills development. We reached hundreds of learners across Nepal and partnered with organizations to create more career and internship opportunities.",
      image:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1600&auto=format&fit=crop",
      reverse: true,
    },
    {
      year: "2023",
      title: "Expanding Our Reach",
      text: "We continued to grow training programs and partnerships, helping more learners gain in-demand skills and connect with real opportunities through internships and projects.",
      image:
        "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1600&auto=format&fit=crop",
      reverse: false,
    },
    {
      year: "2024",
      title: "Scaling IT Training",
      text: "VrittJob Nepal expanded its IT programs nationwide, offering advanced digital skills training and industry-linked projects to prepare students for tech careers.",
      image:
        "https://www.uperform.com/wp-content/uploads/2022/11/How-to-Scale_Optimize-Blog-scaled-e1712593195292-768x512.jpg",
      reverse: true,
    },
  ];

  const features = [
    {
      title: "Practical Focus",
      text: "Our training emphasizes hands-on experience and real-world projects.",
    },
    {
      title: "Real industry Based Project",
      text: "Our training focuses on practical learning through real industry-based projects.",
    },
    {
      title: "Innovation",
      text: "Fostering innovation through hands-on, industry-based projects.",
    },
  ];

  const avatars = [
    "https://images.unsplash.com/photo-1550525811-e5869dd03032?q=80&w=400&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=400&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=400&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop",
  ];

  return (
    <div className="bg-white text-slate-900">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
          <Link
            to="/"
            className="text-2xl font-extrabold tracking-tight text-sky-500"
          >
            vrittjob
          </Link>

          <nav className="flex flex-wrap items-center justify-end gap-2 text-[14.5px]">
            {navLinks.map((l) => (
              <NavLink
                key={l.label}
                to={l.to}
                className={({ isActive }) =>
                  [
                    "rounded-xl px-3 py-2 transition",
                    isActive
                      ? "font-semibold text-sky-500"
                      : "text-slate-700 hover:bg-sky-50",
                  ].join(" ")
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="py-7">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid min-h-[420px] grid-cols-1 items-center gap-8 overflow-hidden rounded-3xl bg-gradient-to-b from-sky-200 via-sky-200 to-sky-300 p-8 lg:grid-cols-[1.1fr_.9fr] lg:p-12">
              <div>
                <h1 className="text-5xl font-extrabold leading-[1.02] tracking-[-1px] lg:text-6xl">
                  By students,
                  <br />
                  <span className="text-sky-500">for careers</span>
                </h1>

                <p className="mt-4 max-w-xl text-[16.5px] text-slate-900/80">
                  VrittJob Nepal A community dedicated to helping young people
                  gain practical skills and connect with real career
                  opportunities.
                </p>

                <button
                  type="button"
                  className="mt-7 inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-3.5 font-semibold text-white shadow-[0_10px_20px_rgba(14,165,233,.25)] transition hover:-translate-y-0.5 hover:bg-sky-600"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path d="M8 5v14l12-7-12-7Z" fill="white" />
                  </svg>
                  Watch Our Video
                </button>
              </div>

              {/* Avatar cluster */}
              <div className="relative h-[240px] lg:h-[320px]" aria-hidden="true">
                <div className="absolute bottom-10 right-10 h-60 w-60 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,.35),rgba(255,255,255,0)_62%)]" />

                <div className="absolute right-40 top-10 h-24 w-24 overflow-hidden rounded-full border-[5px] border-white shadow-2xl">
                  <img className="h-full w-full object-cover" src={avatars[0]} alt="" />
                </div>
                <div className="absolute right-16 top-14 h-[92px] w-[92px] overflow-hidden rounded-full border-[5px] border-white shadow-2xl">
                  <img className="h-full w-full object-cover" src={avatars[1]} alt="" />
                </div>
                <div className="absolute right-28 top-28 h-24 w-24 overflow-hidden rounded-full border-[5px] border-white shadow-2xl">
                  <img className="h-full w-full object-cover" src={avatars[2]} alt="" />
                </div>
                <div className="absolute right-40 top-[210px] h-[92px] w-[92px] overflow-hidden rounded-full border-[5px] border-white shadow-2xl">
                  <img className="h-full w-full object-cover" src={avatars[3]} alt="" />
                </div>
                <div className="absolute right-10 top-[220px] h-[92px] w-[92px] overflow-hidden rounded-full border-[5px] border-white shadow-2xl">
                  <img className="h-full w-full object-cover" src={avatars[4]} alt="" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="pb-9">
          <div className="mx-auto max-w-6xl px-6">
            <div className="relative overflow-hidden rounded-2xl border border-sky-100">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url(https://images.unsplash.com/photo-1521295121783-8a321d551ad2?q=80&w=1600&auto=format&fit=crop)",
                }}
              />
              <div className="absolute inset-0 bg-white/70" />

              <div className="relative grid grid-cols-1 gap-6 px-6 py-8 text-left lg:grid-cols-3 lg:text-center">
                {stats.map((s) => (
                  <div key={s.label}>
                    <div className="text-5xl font-extrabold tracking-[-1px] text-sky-500 lg:text-[56px]">
                      {s.num}
                    </div>
                    <div className="mt-1 font-semibold text-slate-700">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-6">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="mb-4 text-center text-4xl font-extrabold tracking-[-.8px] lg:text-[44px]">
              Our Story
            </h2>

            <div className="divide-y divide-slate-100">
              {story.map((ev) => (
                <div
                  key={ev.year}
                  className={[
                    "grid grid-cols-1 items-center gap-7 py-10 lg:grid-cols-2",
                    ev.reverse
                      ? "lg:[&>*:first-child]:order-2 lg:[&>*:last-child]:order-1"
                      : "",
                  ].join(" ")}
                >
                  <div>
                    <span className="inline-flex items-center rounded-full bg-sky-500 px-4 py-2 text-xs font-bold text-white shadow-[0_10px_20px_rgba(14,165,233,.22)]">
                      {ev.year}
                    </span>

                    <h3 className="mt-4 text-3xl font-extrabold tracking-[-.4px]">
                      {ev.title}
                    </h3>

                    <p className="mt-2 max-w-xl text-[15.5px] text-slate-500">
                      {ev.text}
                    </p>
                  </div>

                  <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-[0_18px_40px_rgba(12,35,64,.12)]">
                    <img
                      src={ev.image}
                      alt={ev.title}
                      className="h-[270px] w-full object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission / Vision */}
        <section className="py-6">
          <div className="mx-auto max-w-6xl px-6">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-sky-500 via-sky-400 to-sky-500 p-8 text-white lg:p-12">
              <div className="pointer-events-none absolute -bottom-40 -right-28 h-96 w-96 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,.22),rgba(255,255,255,0)_64%)]" />

              <div className="relative grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div className="rounded-2xl border border-white/15 bg-white/10 p-7">
                  <h4 className="mt-1 text-2xl font-extrabold tracking-[-.3px]">
                    Our Mission
                  </h4>
                  <p className="mt-2 text-[15px] leading-7 text-white/90">
                    To equip Nepal’s youth with in-demand skills, hands-on
                    training, and real career opportunities, helping them excel
                    professionally and drive the country’s economic progress.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/15 bg-white/10 p-7">
                  <h4 className="mt-1 text-2xl font-extrabold tracking-[-.3px]">
                    Our Vision
                  </h4>
                  <p className="mt-2 text-[15px] leading-7 text-white/90">
                    To become Nepal’s leading career development platform, known
                    for connecting education with employment and preparing a
                    skilled, industry-ready workforce for the digital age.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature cards */}
        <section className="py-8">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {features.map((f) => (
                <div
                  key={f.title}
                  className="min-h-[180px] rounded-2xl border border-sky-100 bg-gradient-to-b from-sky-300 via-sky-200 to-white p-7 shadow-[0_14px_28px_rgba(12,35,64,.08)]"
                >
                  <h5 className="text-xl font-extrabold tracking-[-.2px]">
                    {f.title}
                  </h5>
                  <p className="mt-2 text-[14.5px] text-slate-500">{f.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="pb-16 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <div className="min-h-[260px] rounded-3xl border border-sky-100 bg-gradient-to-b from-sky-500 via-sky-300 to-transparent px-6 py-14 text-center">
              <h2 className="text-4xl font-extrabold tracking-[-.8px] lg:text-[44px]">
                Ready to Start Your Career Journey?
              </h2>
              <p className="mx-auto mt-2 max-w-2xl text-[16px] text-slate-900/70">
                Join thousands of students who have transformed their careers
                with CareerPath Nepal
              </p>

              <div className="mt-7 flex justify-center">
                <Link
                  to="/certificate"
                  className="inline-flex items-center rounded-xl bg-sky-500 px-6 py-3.5 font-semibold text-white shadow-[0_10px_20px_rgba(14,165,233,.25)] transition hover:-translate-y-0.5 hover:bg-sky-600"
                >
                  Explore
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}