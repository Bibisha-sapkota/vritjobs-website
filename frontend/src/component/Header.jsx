import React from "react";
import { Link, NavLink } from "react-router-dom";

const navLinks = [
  { label: "Training", href: "#" },
  { label: "Jobs", href: "#" },
  { label: "Courses", href: "#" },
  { label: "Blog", href: "#" },
  { label: "Certificate Verification", to: "/certificate" },
  { label: "Event Highlights", href: "#" },
  { label: "About Us", to: "/about" },      // ✅ fixed
  { label: "Contact Us", to: "/contact" },  // ✅ fixed
];

export default function Header() {
  const base = "whitespace-nowrap rounded-lg px-2 py-1 transition";
  const active = "text-sky-700 font-semibold";
  const idle = "text-gray-700 hover:text-sky-600";

  return (
    <header className="border-b bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 lg:px-0">
        <Link
          to="/"
          className="text-sky-700 font-semibold text-xl tracking-tight"
        >
          vrittjob
        </Link>

        <nav className="hidden lg:flex items-center gap-6 text-sm">
          {navLinks.map((item) =>
            item.to ? (
              <NavLink
                key={item.label}
                to={item.to}
                className={({ isActive }) =>
                  `${base} ${isActive ? active : idle}`
                }
              >
                {item.label}
              </NavLink>
            ) : (
              <a key={item.label} href={item.href} className={`${base} ${idle}`}>
                {item.label}
              </a>
            )
          )}
        </nav>

        <div className="flex items-center gap-4 text-sm">
          <button className="text-sky-700 hover:text-sky-800">Login</button>
          <button className="px-4 py-1.5 rounded-full bg-sky-600 text-white hover:bg-sky-700">
            Register
          </button>
        </div>
      </div>
    </header>
  );
}