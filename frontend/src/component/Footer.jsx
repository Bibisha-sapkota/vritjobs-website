import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#044393] text-white w-full">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-6 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <h2 className="text-3xl font-extrabold tracking-tight">vrittjob</h2>
            <p className="mt-5 text-sky-100/80 text-sm leading-relaxed max-w-[260px]">
              Nepal&apos;s platform for training, internships and jobs
            </p>
          </div>

          {/* Training */}
          <div className="md:col-span-1">
            <h3 className="text-[#ffb300] font-bold text-base mb-5 tracking-wide">
              Training
            </h3>
            <ul className="space-y-3 text-sky-100/85 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">All Courses</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Data Analytics</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Power BI</a></li>
              <li><a href="#" className="hover:text-white transition-colors">SQL Training</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Python for Data</a></li>
              <li>
                <Link to="/certificate" className="hover:text-white transition-colors">
                  Verify Certificate
                </Link>
              </li>
            </ul>
          </div>

          {/* Opportunities */}
          <div className="md:col-span-1">
            <h3 className="text-[#ffb300] font-bold text-base mb-5 tracking-wide">
              Opportunities
            </h3>
            <ul className="space-y-3 text-sky-100/85 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Internships</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Jobs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Fresher Jobs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Onsite Internships</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Work From Home</a></li>
            </ul>
          </div>

          {/* About */}
          <div className="md:col-span-1">
            <h3 className="text-[#ffb300] font-bold text-base mb-5 tracking-wide">
              About
            </h3>
            <ul className="space-y-3 text-sky-100/85 text-sm">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
              <li><a href="#" className="hover:text-white transition-colors">Career</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms &amp; Conditions</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Social */}
          <div className="md:col-span-1 flex md:justify-end md:items-center">
            <div className="flex items-center gap-3">
              <a
                href="https://www.facebook.com/vritjobs/"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 8H6v4h3v12h5V12h3.6l.4-4H14V6.6c0-1 .2-1.6 1.4-1.6H18V0h-3.4C11 0 9 2.2 9 6.2V8z" />
                </svg>
              </a>

              <a
                href="https://np.linkedin.com/company/vritjobs"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center"
                aria-label="LinkedIn"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S.02 4.88.02 3.5C.02 2.12 1.13 1 2.5 1s2.48 1.12 2.48 2.5zM0 8h5v16H0V8zm7.98 0H13v2.2h.1C13.8 8.9 15.4 7.6 17.7 7.6 22.3 7.6 23 10.6 23 14.5V24h-5v-8.4c0-2 0-4.6-2.8-4.6-2.8 0-3.2 2.2-3.2 4.4V24h-5V8z" />
                </svg>
              </a>

              <a
                href="https://www.instagram.com/vritjobs/"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <path d="M17.5 6.5h.01" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sky-100/70 text-sm">
          <div>© 2026 vrittjob All rights reserved.</div>
          <div className="flex items-center gap-8">
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}