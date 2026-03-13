import React, { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import { Link } from "react-router-dom";

import certificateImg from "../assets/certificate.png";
import vritjobsLogoImg from "../assets/vritjobs-logo.png";

const upcomingCourses = [
  {
    id: 1,
    badge: "Placement courses",
    title: "Data Analytics & Business Intelligence",
    levelLabel: "Core Skills",
    skills: [
      "Python for Data Analysis",
      "Placement courses",
      "Tableau",
      "SQL & Database Management",
      "Advanced Excel",
    ],
    image: "https://datasketch.blog/uploads/imagen-blog-en.jpg",
  },
  {
    id: 2,
    badge: "Placement courses",
    title: "Full Stack Developer (MERN Stack)",
    levelLabel: "Core Skills",
    skills: [
      "JavaScript (ES6+)",
      "SQL & Database Management",
      "MongoDB & Database Design",
    ],
    image: "https://www.rlogical.com/wp-content/uploads/2020/12/MERN.webp",
  },
  {
    id: 3,
    badge: "Placement courses",
    title: "HR & Talent Acquisition",
    levelLabel: "Core Skills",
    skills: [
      "HR Software Training (HRIS Systems)",
      "Recruitment & Selection Process",
      "Human Resource Management (HRM) Basics",
    ],
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTy7epi81hwDFLpgfxGPGuQMN5bHqkyfM75cg&s",
  },
  {
    id: 4,
    badge: "Placement courses",
    title: "Data Science Master program",
    levelLabel: "Core Skills",
    skills: [
      "Python",
      "Machine Learning",
      "Deep Learning",
      "Data Visualization",
      "Big Data Technologies",
      "Data Science Capstone Project",
    ],
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtSCW7dQex_3KhGPuQeQZDTYibNEl_A39wng&s",
  },
  {
    id: 5,
    badge: "Placement courses",
    title: "Accounting & Finance",
    levelLabel: "Core Skills",
    skills: [
      "Tally",
      "Financial Reporting",
      "Taxation",
      "Financial Analysis",
      "Accounting Principles,",
      "Auditing",
    ],
    image:
      "https://cdn-ilagggb.nitrocdn.com/bcPPdcwkJPtwVRoplnSFoMYDXtQrxOyR/assets/images/optimized/rev-cdd09d9/vidya.ac.in/wp-content/uploads/2023/03/Accounts-Banking-and-Finance-Course-750x458-1.jpg",
  },
];

const jobReadyStats = [
  { label: "Students Trained", value: "10K+", color: "text-[#00C853]" },
  { label: "Placement Rate", value: "95%", color: "text-[#00C853]" },
  { label: "Hiring Partners", value: "500+", color: "text-[#FF6D00]" },
  { label: "Average Rating", value: "4.8★", color: "text-[#2962FF]" },
];

const jobReadyCourses = [
  {
    id: 1,
    title: "Data Analytics Program",
    subtitle: "From Zero to Data Analyst, Job‑Ready",
    rating: "4.8 (856 reviews)",
    enrolled: "2,450+ enrolled",
    price: "NPR 19,999",
    oldPrice: "NPR 40,000",
    duration: "12 Weeks",
    level: "Beginner to Advanced",
    learn: [
      "Live Interactive Classes",
      "Real Industry Projects",
      "1‑on‑1 Mentorship",
      "Placement Assistance",
    ],
    outcomes: ["Master Excel, SQL, Python", "Create Power BI Dashboards"],
  },
  {
    id: 2,
    title: "Full Stack Developer Accelerator (MERN Stack)",
    subtitle: "Become a job‑ready MERN Stack Developer",
    rating: "4.7 (542 reviews)",
    enrolled: "1,880+ enrolled",
    price: "NPR 24,999",
    oldPrice: "NPR 39,999",
    duration: "16 Weeks",
    level: "Intermediate",
    learn: [
      "Frontend with React",
      "Backend with Node & Express",
      "MongoDB & Database Design",
      "Deployment & CI/CD",
    ],
    outcomes: ["Build Production‑Ready Web Apps", "Crack Full‑Stack Interviews"],
  },
  {
    id: 3,
    title: "SQL for Data Analysis",
    subtitle: "Query, Analyse & Manage Databases",
    rating: "4.8 (1024 reviews)",
    enrolled: "3,120+ enrolled",
    price: "NPR 4,999",
    oldPrice: "NPR 10,000",
    duration: "6 Weeks",
    level: "Beginner",
    learn: [
      "MySQL & PostgreSQL",
      "Advanced Query Techniques",
      "Database Design",
      "Practice Assignments",
    ],
    outcomes: ["Write Complex SQL Queries", "Optimize Database Performance"],
  },
  {
    id: 4,
    title: "Python for Data Science",
    subtitle: "Master Python, Pandas & Data Visualization",
    rating: "4.8 (987 reviews)",
    enrolled: "2,850+ enrolled",
    price: "NPR 24,999",
    oldPrice: "NPR 49,999",
    duration: "10 Weeks",
    level: "Beginner to Intermediate",
    learn: [
      "Python Fundamentals",
      "Pandas & NumPy",
      "Data Visualization (Matplotlib, Seaborn)",
      "Real‑World Projects",
    ],
    outcomes: ["Automate Data Tasks", "Analyze & Visualize Data"],
  },
];

const successStats = [
  { label: "Partner Companies", value: "40+", color: "text-[#2962FF]" },
  { label: "Active Job Openings", value: "150+", color: "text-[#FF8A00]" },
  { label: "Placement Success Rate", value: "95%", color: "text-[#00C853]" },
];

const internships = [
  {
    id: 1,
    title: "Data Analytics Intern",
    company: "Analytics Pro",
    badge: "On‑site",
    badgeColor: "bg-[#e3f2fd] text-[#1e88e5]",
    duration: "3 Months",
    stipend: "NPR 15,000/month",
    location: "Kathmandu",
    skills: ["Excel", "SQL", "Power BI"],
  },
  {
    id: 2,
    title: "Business Intelligence Intern",
    company: "Data Insights Ltd",
    badge: "Remote",
    badgeColor: "bg-[#e8f5e9] text-[#43a047]",
    duration: "3–6 Months",
    stipend: "NPR 20,000/month",
    location: "Remote",
    skills: ["Python", "Tableau", "SQL"],
  },
  {
    id: 3,
    title: "Junior Analyst Intern",
    company: "Tech Innovations",
    badge: "Hybrid",
    badgeColor: "bg-[#fff3e0] text-[#fb8c00]",
    duration: "4 Months",
    stipend: "NPR 18,000/month",
    location: "Lalitpur",
    skills: ["Excel", "Python", "Data Visualization"],
  },
];

const blogPosts = [
  {
    id: 1,
    category: "Career Guide",
    title: "Top 10 Data Analytics Tools to Master in 2026",
    date: "Feb 15, 2026",
    readTime: "5 min read",
    image:
      "https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 2,
    category: "Career Tips",
    title: "How to Become a Data Analyst with No Experience",
    date: "Feb 12, 2026",
    readTime: "8 min read",
    image:
      "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 3,
    category: "Career Tips",
    title: "HR Training: Practical Skills for Recruitment & Payroll",
    date: "Feb 12, 2026",
    readTime: "8 min read",
    image:
      "https://images.pexels.com/photos/1181562/pexels-photo-1181562.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
];

const certificateItems = [
  {
    title: "Course Completion Certificate",
    desc: "Awarded upon successful completion of the training program with projects.",
  },
  {
    title: "Internship Certificate",
    desc: "Receive an official internship certificate from our partner companies.",
  },
  {
    title: "Digital Verification Badge",
    desc: "Shareable digital badge for LinkedIn and professional profiles.",
  },
];

const partnerLogos = [
  {
    name: "MAW",
    src: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
  },
  { name: "Midas", src: "https://www.midaseclass.com/assets/eacademy/images/logo.png" },
  {
    name: "Sajilo",
    src: "https://media.licdn.com/dms/image/v2/C560BAQH7szTbxkoAWw/company-logo_200_200/company-logo_200_200/0/1648557029371/sajilo_marmat_sewa_logo?e=2147483647&v=beta&t=3Ht0hIkA7aWVS4f5WWWh65mFg5Mjkk4EQ360V1bG6nY",
  },
  {
    name: "PaaSPay",
    src: "https://media.licdn.com/dms/image/v2/D4D3DAQGsI-R0Mpa7MQ/image-scale_127_750/image-scale_127_750/0/1731400245513/paaspaytech_cover?e=2147483647&v=beta&t=gjKwK2NbBnxGip_B8SEmmRe_qSV3lSuTp02rqo4vfpg",
  },
  { name: "Hamro Academy", src: "https://www.hamroacademy.com/logo.png?v=6" },
  {
    name: "VritTech",
    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSqvol4HRBHfwbi_hSF9AZWgA-xpiywKL8hg&s",
  },
  {
    name: "CG Group",
    src: "https://assets-api.kathmandupost.com/thumb.php?src=https://assets-cdn.kathmandupost.com/uploads/source/news/2017/miscellaneous/CG-group-28032017095839.jpg&w=900&height=601",
  },
  {
    name: "USA Trade Marks Expert",
    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQn9vUDZ9kaJ5VQDdQdVzV1CqrslffZOZOtYg&s",
  },
];

const customStyles = `
  @keyframes marquee { 0% { transform: translateX(0%); } 100% { transform: translateX(-50%); } } 
  .animate-marquee { animation: marquee 30s linear infinite; } 
  .animate-marquee:hover { animation-play-state: paused; }
`;

function Home() {
  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = 3;

  const getVisibleCourses = () => {
    const result = [];
    for (let i = 0; i < visibleCount; i++) {
      result.push(upcomingCourses[(startIndex + i) % upcomingCourses.length]);
    }
    return result;
  };

  const handlePrev = () => {
    setStartIndex(
      (prev) => (prev - 1 + upcomingCourses.length) % upcomingCourses.length
    );
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % upcomingCourses.length);
  };

  const visibleCourses = getVisibleCourses();

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans overflow-x-hidden">
      <style>{customStyles}</style>

      <Header />

      {/* HERO SECTION */}
      <main className="bg-gradient-to-b from-[#f5f5f8] via-[#0d65d9] to-[#004a9b]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-start px-4 lg:px-0 pt-16 pb-24">
          {/* LEFT COLUMN */}
          <div className="text-white">
            <p className="text-[40px] md:text-[52px] font-extrabold leading-tight">
              Nepal&apos;s <span className="text-[#FFC646]">#1</span>
            </p>
            <p className="text-[40px] md:text-[52px] font-extrabold text-[#FFC646] mt-1">
              Training Platform
            </p>

            <p className="mt-6 text-[15px] md:text-base text-sky-100">
              For{" "}
              <a href="#" className="underline underline-offset-2">
                fresher jobs
              </a>
              ,{" "}
              <a href="#" className="underline underline-offset-2">
                internships
              </a>{" "}
              and{" "}
              <a href="#" className="underline underline-offset-2">
                courses
              </a>
            </p>

            {/* Candidate sign up */}
            <div className="mt-10">
              <p className="text-sm font-bold">Candidate sign up</p>

              <div className="mt-3 flex flex-col sm:flex-row gap-3">
                {/* Continue with Google */}
                <button className="flex-1 flex items-center justify-center gap-2 bg-white border border-gray-200 text-[13px] md:text-sm text-gray-900 font-medium px-5 py-2.5 rounded-md shadow-sm hover:bg-gray-50">
                  <span className="flex items-center justify-center w-5 h-5 rounded-sm border border-gray-200 bg-white overflow-hidden">
                    <img
                      src="https://freepngimg.com/download/icon/gmail/66440-google-icons-symbol-computer-email-gmail.png"
                      alt="Google"
                      className="w-full h-full object-contain"
                    />
                  </span>
                  <span>Continue with Google</span>
                </button>

                {/* Continue with Email */}
                <button className="flex-1 flex items-center justify-center gap-2 bg-[#0b63d9] border border-[#0b63d9] text-[13px] md:text-sm text-white font-medium px-5 py-2.5 rounded-md shadow-sm hover:bg-[#0952b4]">
                  <span className="flex items-center justify-center w-5 h-5 rounded-sm border border-white/60 overflow-hidden">
                    <img
                      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4vtphMtxRWfK6nO2CIbGfSETyEs79Dr6oPw&s"
                      alt="Email"
                      className="w-full h-full object-contain"
                    />
                  </span>
                  <span>Continue with Email</span>
                </button>
              </div>

              <p className="mt-3 text-[11px] text-sky-100/90 max-w-sm">
                By continuing as a candidate, you agree to our{" "}
                <a href="#" className="underline">
                  T&amp;C
                </a>
                .
              </p>
            </div>

            {/* STATS CARD */}
            <div className="mt-16 bg-gradient-to-r from-[#1158c7] to-[#0a4ca4] bg-opacity-90 border border-white/15 rounded-3xl px-8 py-7 text-white shadow-[0_18px_45px_rgba(0,0,0,0.35)] max-w-3xl">
              <div className="flex items-start gap-4">
                <div className="mt-1 flex items-center justify-center w-10 h-10 rounded-full bg-[#22c55e]">
                  <span className="text-white text-lg">↑</span>
                </div>
                <div>
                  <p className="font-semibold text-lg">Average 40% Salary Hike</p>
                  <p className="text-xs text-white/80 mt-1">
                    After completing our training program
                  </p>
                </div>
              </div>

              <div className="my-4 h-px bg-white/15" />

              <div className="flex items-start gap-4">
                <div className="mt-1 flex items-center justify-center w-10 h-10 rounded-full bg-[#facc15]">
                  <span className="text-white text-lg">%</span>
                </div>
                <div>
                  <p className="font-semibold text-lg">95% Placement Rate</p>
                  <p className="text-xs text-white/80 mt-1">
                    Within 6 months of course completion
                  </p>
                </div>
              </div>

              <div className="my-4 h-px bg-white/15" />

              <div className="flex items-start gap-4">
                <div className="mt-1 flex items-center justify-center w-10 h-10 rounded-full bg-[#fb923c]">
                  <span className="text-white text-lg">🏢</span>
                </div>
                <div>
                  <p className="font-semibold text-lg">500+ Hiring Partners</p>
                  <p className="text-xs text-white/80 mt-1">
                    From startups to Fortune 500 companies
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN - HERO IMAGE */}
          <div className="flex justify-center md:justify-end">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-white max-w-md w-full">
              <img
                className="w-full h-full object-cover"
                src="https://i0.wp.com/gogpac.com/wp-content/uploads/2025/04/30-60-90-Day-Plan-for-New-Hires.jpg?fit=600,403&ssl=1"
                alt="People collaborating on a laptop"
              />
            </div>
          </div>
        </div>
      </main>

      {/* ==== 3‑CARD CAROUSEL ==== */}
      <section className="bg-white py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4 lg:px-0">
          <h2 className="text-2xl md:text-3xl font-extrabold text-center">
            UpGrade Your Skills with Our Upcoming Sessions
          </h2>

          <div className="mt-8 relative">
            <div className="bg-[#f5f6fb] rounded-[32px] px-3 py-6 md:px-6 md:py-8 overflow-hidden">
              <div className="grid gap-6 md:grid-cols-3">
                {visibleCourses.map((course) => (
                  <div key={course.id} className="h-full">
                    <div className="rounded-[24px] md:rounded-[26px] p-5 md:p-6 text-white flex flex-col justify-between h-full shadow-[0_18px_45px_rgba(4,72,150,0.45)] border border-[#003db2] bg-[linear-gradient(180deg,_#ffffff_0%,_#ffffff_1%,_#0c5fd4_35%,_#00349a_100%)]">
                      <div>
                        <div className="inline-flex items-center px-3 py-1 rounded-full border border-white/40 bg-white/10 text-[11px] tracking-wide uppercase">
                          {course.badge}
                        </div>
                        <h3 className="mt-3 text-lg md:text-xl font-semibold leading-snug">
                          {course.title}
                        </h3>
                        <p className="mt-2 text-xs md:text-sm text-sky-100/90 font-medium">
                          {course.levelLabel}
                        </p>

                        <div className="mt-3 flex flex-wrap gap-2">
                          {course.skills.map((skill, idx) => (
                            <span
                              key={`${course.id}-${idx}`}
                              className="px-3 py-1 rounded-full border border-white/40 bg-white/10 text-[11px] md:text-xs"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-5 flex items-end justify-between gap-4">
                        <button className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-white text-sm md:text-base text-[#003b92] font-semibold shadow-sm">
                          Know more <span className="ml-2 text-lg">→</span>
                        </button>
                        <img
                          src={course.image}
                          alt={course.title}
                          className="w-24 h-16 md:w-28 md:h-20 rounded-xl object-cover border border-white/40 hidden sm:block"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={handlePrev}
              className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 z-10 w-10 h-10 rounded-full bg-white shadow-[0_4px_15px_rgba(0,0,0,0.15)] items-center justify-center text-gray-700 hover:bg-gray-50"
            >
              ‹
            </button>
            <button
              onClick={handleNext}
              className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-10 w-10 h-10 rounded-full bg-white shadow-[0_4px_15px_rgba(0,0,0,0.15)] items-center justify-center text-gray-700 hover:bg-gray-50"
            >
              ›
            </button>
          </div>
        </div>
      </section>

      {/* ===== JOB‑READY COURSES SECTION ===== */}
      <section className="bg-white py-12 md:py-16 border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4 lg:px-0">
          <div className="flex justify-center">
            <span className="inline-flex items-center px-4 py-1 rounded-full bg-sky-50 text-[#1e88e5] text-[11px] md:text-xs font-semibold tracking-wide uppercase">
              Professional Training Programs
            </span>
          </div>

          <h2 className="mt-4 text-2xl md:text-3xl font-extrabold text-center">
            Upskill with our <span className="text-[#1e88e5]">Job‑Ready</span>{" "}
            Courses
          </h2>
          <p className="mt-3 text-sm md:text-base text-gray-500 text-center max-w-3xl mx-auto">
            Industry‑recognized training programs designed to get you hired.
            Learn from experts, work on real projects, and land your dream job.
          </p>

          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
            {jobReadyStats.map((item) => (
              <div
                key={item.label}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm px-4 py-4 text-center"
              >
                <div
                  className={`text-xl md:text-2xl font-extrabold ${item.color}`}
                >
                  {item.value}
                </div>
                <div className="mt-1 text-[11px] md:text-xs text-gray-500 uppercase tracking-wide">
                  {item.label}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 grid md:grid-cols-2 gap-4">
            {jobReadyCourses.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-2xl border border-gray-200 shadow-[0_10px_24px_rgba(15,23,42,0.08)] overflow-hidden flex flex-col"
              >
                <div className="px-4 py-3 text-white rounded-t-2xl bg-[linear-gradient(180deg,_#0c5fd4_0%,_#00349a_100%)]">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-sm md:text-base font-semibold leading-snug">
                        {course.title}
                      </h3>
                      <p className="mt-1 text-[10px] md:text-xs text-sky-100">
                        {course.subtitle}
                      </p>
                    </div>
                    <div className="text-[9px] md:text-[11px] text-sky-100 text-right leading-tight">
                      {course.duration}
                      <br />
                      {course.level}
                    </div>
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-[10px] md:text-xs text-sky-50/90">
                    <span>⭐ {course.rating}</span>
                    <span className="w-1 h-1 rounded-full bg-sky-100" />
                    <span>{course.enrolled}</span>
                  </div>
                </div>

                <div className="px-4 py-3 bg-white flex-1 flex flex-col gap-2.5">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div>
                      <div className="text-[11px] text-gray-400 line-through">
                        {course.oldPrice}
                      </div>
                      <div className="text-lg md:text-xl font-extrabold text-gray-900">
                        {course.price}
                      </div>
                    </div>
                  </div>

                  <div className="h-px bg-gray-100" />

                  <div>
                    <p className="text-[10px] md:text-[11px] font-semibold text-gray-700 uppercase tracking-wide">
                      What you&apos;ll learn:
                    </p>
                    <ul className="mt-1 space-y-1 text-[10px] md:text-[11px] text-gray-700">
                      {course.learn.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-[2px] text-[#7c3aed]">✔</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-1 mt-auto flex flex-col sm:flex-row gap-2">
                    <button className="flex-1 inline-flex items-center justify-center rounded-full bg-[#0c5fd4] hover:bg-[#084ab0] text-white text-[11px] md:text-sm font-semibold py-2">
                      Enroll Now
                    </button>
                    <button className="flex-1 inline-flex items-center justify-center rounded-full border border-gray-300 text-[11px] md:text-sm font-semibold text-gray-700 py-2 hover:bg-gray-50">
                      Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEEDBACK SECTION ===== */}
      <section className="bg-white py-14 md:py-16">
        <div className="max-w-4xl mx-auto px-4 lg:px-0">
          <h2 className="text-2xl md:text-3xl font-extrabold text-center text-gray-900">
            Feed Back from our <span className="text-[#00A8FF]">Student</span>
          </h2>

          <div className="mt-8 bg-[#f8f9fc] rounded-[32px] px-8 md:px-12 py-10 shadow-sm border border-gray-50">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="flex flex-col items-center md:items-start min-w-[180px]">
                <div className="w-16 h-16 rounded-full bg-[#00A8FF] text-white flex items-center justify-center text-2xl font-bold mb-4">
                  S
                </div>
                <h3 className="text-base font-bold text-gray-900 text-center md:text-left">
                  Sujata Sharma
                </h3>
                <p className="text-xs text-gray-500 mt-1 text-center md:text-left">
                  Course: Data Analytics Mastery Program
                </p>
              </div>

              <div className="flex-1">
                <p className="text-sm md:text-[15px] text-gray-700 leading-relaxed italic">
                  "I was completely new to data analytics. After completing the
                  training at vrit job, I got placed at Tech Genius IT Solutions
                  company as a Data Analyst with a 6 LPA package. The
                  instructors were amazing and the projects helped me build a
                  strong portfolio. Highly recommended!"
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== OUR HIRING PARTNERS (ANIMATED SLIDER) ===== */}
      <section className="bg-white py-10 md:py-14 border-t border-gray-100 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 lg:px-0 text-center">
          <h3 className="text-2xl md:text-3xl font-extrabold">
            Our <span className="text-[#1e88e5]">Hiring Partners</span>
          </h3>
          <p className="mt-2 text-sm md:text-base text-gray-500">
            We partner with leading companies to provide direct placement
            opportunities.
          </p>
        </div>

        <div className="mt-10 relative w-full overflow-hidden flex bg-white">
          <div className="flex w-max animate-marquee gap-6 px-3">
            {[...partnerLogos, ...partnerLogos, ...partnerLogos, ...partnerLogos].map(
              (logo, index) => (
                <div
                  key={index}
                  className="w-40 h-24 bg-[#f8f9fc] rounded-2xl flex items-center justify-center p-4 shrink-0 hover:shadow-md transition-shadow duration-300 border border-gray-50"
                >
                  <img
                    src={logo.src}
                    alt={logo.name}
                    className="max-h-full max-w-full object-contain mix-blend-multiply opacity-80 hover:opacity-100 transition-opacity"
                  />
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* ===== SUCCESS STATS + SUCCESS STORIES ===== */}
      <section className="bg-white py-12 md:py-16 border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4 lg:px-0">
          <div className="rounded-[1200px] bg-white shadow-[0_10px_40px_rgba(15,23,42,0.08)] px-6 md:px-12 py-4 md:py-5 flex flex-col md:flex-row items-center justify-between gap-4 border border-gray-50">
            {successStats.map((item) => (
              <div
                key={item.label}
                className="flex flex-col items-center md:items-start text-center md:text-left"
              >
                <span
                  className={`text-lg md:text-xl font-extrabold ${item.color}`}
                >
                  {item.value}
                </span>
                <span className="mt-1 text-[11px] md:text-xs text-gray-500">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          <h2 className="mt-14 text-2xl md:text-3xl font-extrabold text-center">
            <span className="text-[#1e88e5]">Success Stories</span> from Our
            Students
          </h2>

          <div className="mt-8 max-w-4xl mx-auto rounded-[32px] bg-white shadow-[0_18px_45px_rgba(15,23,42,0.08)] overflow-hidden grid md:grid-cols-3 border border-gray-100">
            <div className="md:col-span-1 relative min-h-[250px] bg-black">
              <iframe
                src="https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Fvritjobs%2Fvideos%2F935193776113308%2F&show_text=false&width=476&t=0"
                className="w-full h-full absolute inset-0 object-cover"
                style={{ border: "none", overflow: "hidden" }}
                scrolling="no"
                frameBorder="0"
                allowFullScreen={true}
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                title="VritJobs Success Story"
              ></iframe>
            </div>

            <div className="md:col-span-2 bg-gradient-to-b from-white to-[#f7f9fc] px-6 md:px-8 py-6 md:py-7 flex flex-col justify-center">
              <p className="text-sm text-gray-700 leading-relaxed italic mb-4">
                "The training was exceptional! The instructors provided
                real‑world examples and the internship helped me land my dream
                job. I went from zero to employed in just 4 months."
              </p>

              <div className="mt-auto">
                <div className="text-sm text-gray-900 font-bold">
                  Priya Sharma
                </div>
                <div className="text-xs text-gray-500">
                  Data Analyst • Tech Solutions Pvt Ltd
                </div>

                <div className="mt-3 flex gap-8 text-xs text-gray-700">
                  <div>
                    <div className="text-gray-400 uppercase tracking-wide text-[10px] font-semibold">
                      Before
                    </div>
                    <div className="mt-0.5 font-medium">Recent Graduate</div>
                  </div>
                  <div>
                    <div className="text-gray-400 uppercase tracking-wide text-[10px] font-semibold">
                      After
                    </div>
                    <div className="mt-0.5 font-bold text-[#00C853]">
                      6.5 LPA Package
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== REAL INTERNSHIP OPPORTUNITIES + CTA ===== */}
      <section className="bg-white py-12 md:py-16 border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4 lg:px-0">
          <h2 className="text-2xl md:text-3xl font-extrabold text-center">
            Real <span className="text-[#ff8a00]">Internship</span>{" "}
            Opportunities
          </h2>
          <p className="mt-2 text-xs md:text-sm text-gray-500 text-center">
            Gain hands‑on experience with paid internships at leading companies
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {internships.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-3xl border border-gray-100 shadow-[0_12px_30px_rgba(15,23,42,0.06)] px-5 py-5 flex flex-col gap-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="mt-1 w-11 h-11 flex items-center justify-center shrink-0 bg-white rounded-full border border-gray-200 shadow-md p-1">
                    <img
                      src={vritjobsLogoImg}
                      alt="VritJobs Logo"
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${item.badgeColor}`}
                  >
                    {item.badge}
                  </span>
                </div>

                <div>
                  <h3 className="text-sm md:text-base font-bold text-gray-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[11px] text-gray-500">
                    {item.company}
                  </p>
                </div>

                <div className="mt-1 space-y-1.5 text-[11px] text-gray-600 font-medium">
                  <div className="flex items-center gap-1.5">
                    🕒 {item.duration}
                  </div>
                  <div className="flex items-center gap-1.5">
                    💰 {item.stipend}
                  </div>
                  <div className="flex items-center gap-1.5">
                    📍 {item.location}
                  </div>
                </div>

                <button className="mt-4 w-full rounded-full bg-[#ff8a00] hover:bg-[#f97316] text-white text-xs md:text-sm font-semibold py-2.5 transition-colors">
                  Apply Now
                </button>
              </div>
            ))}
          </div>

          <div className="mt-10 max-w-4xl mx-auto rounded-[32px] bg-[linear-gradient(135deg,_#0052d4_0%,_#0066ff_50%,_#002f9b_100%)] px-6 md:px-10 py-8 text-white flex flex-col items-center justify-center text-center gap-4 shadow-xl">
            <h3 className="text-xl md:text-2xl font-extrabold">
              Not sure which course is right for you?
            </h3>
            <p className="text-sm text-sky-100 max-w-xl">
              Talk to our career counselor and get personalized guidance for
              free.
            </p>
            <div className="mt-2 flex flex-col sm:flex-row gap-3 justify-center w-full sm:w-auto">
              <button className="px-6 py-3 rounded-full bg-[#ffb300] text-gray-900 text-sm font-bold hover:bg-[#ffa000] transition-colors">
                Talk to Career Expert
              </button>
              <button className="px-6 py-3 rounded-full bg-white text-sm font-bold text-[#0052d4] hover:bg-sky-50 transition-colors">
                View All Courses
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ===== LATEST BLOG SECTION ===== */}
      <section className="bg-white py-14 border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4 lg:px-0">
          <div className="flex items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-xl md:text-2xl font-extrabold text-gray-900">
                Latest from Our <span className="text-[#1e88e5]">Blog</span>
              </h2>
              <p className="mt-1 text-xs md:text-sm text-gray-500">
                Career guidance, industry trends, and expert insights
              </p>
            </div>
            <button className="hidden md:inline-flex items-center gap-1 text-sm font-bold text-[#1e88e5] hover:text-[#1565c0]">
              View All Articles →
            </button>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {blogPosts.map((post) => (
              <div
                key={post.id}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col"
              >
                <div className="h-40 w-full overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-full bg-[#eef2ff] text-[10px] text-[#1e3a8a] font-bold uppercase tracking-wider">
                      {post.category}
                    </span>
                    <span className="text-[11px] font-medium text-gray-400">
                      {post.date}
                    </span>
                  </div>
                  <h3 className="text-[15px] font-bold text-gray-900 leading-snug">
                    {post.title}
                  </h3>
                  <div className="mt-auto flex items-center justify-between pt-3 border-t border-gray-50">
                    <p className="text-[11px] font-medium text-gray-500">
                      {post.readTime}
                    </p>
                    <button className="text-[11px] font-bold text-[#1e88e5] flex items-center gap-1 hover:underline">
                      Read More →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CERTIFICATES SECTION ===== */}
      <section className="bg-[#f8f9fc] py-16 md:py-20 border-t border-gray-100">
        <div className="max-w-5xl mx-auto px-4 lg:px-0">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-[32px] font-extrabold text-gray-900">
              Industry-Recognized{" "}
              <span className="text-[#3b82f6]">Certificates</span>
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Earn verified certificates that add value to your professional
              profile
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="flex justify-center md:justify-end">
              <div className="relative group">
                <div className="absolute -inset-2 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-xl blur opacity-25 group-hover:opacity-40 transition duration-500"></div>

                <img
                  src={certificateImg}
                  alt="Vrit Jobs Official Certificate"
                  className="relative w-full max-w-[360px] object-contain rounded-lg border border-gray-200 shadow-xl bg-white"
                />
              </div>
            </div>

            <div className="space-y-7">
              {certificateItems.map((item, index) => (
                <div key={index} className="flex items-start">
                  <div>
                    <h4 className="text-[16px] font-bold text-gray-900">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-[13px] text-gray-500 leading-relaxed max-w-sm">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}

              <Link
                to="/certificate"
                className="mt-4 px-6 py-3 rounded-lg bg-[#3b82f6] text-white text-sm font-bold shadow-md hover:bg-blue-600 transition-colors w-max inline-block"
              >
                Verify a Certificate
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ✅ SAME FOOTER (component) */}
      <Footer />
    </div>
  );
}

export default Home;