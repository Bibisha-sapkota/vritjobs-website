import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./component/Home";
import Certificate from "./pages/Certificate";
import Verification from "./pages/Verification";
import ContactUs from "./pages/Contact/ContactUs";

// ✅ IMPORTANT: file must be AboutUs.jsx (no space)
import AboutUs from "./pages/About/AboutUs.jsx";

// Import the new Courses page
// Make sure you save the previous code as Courses.jsx inside the 'pages' folder
import Courses from "./pages/Courses"; 

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/certificate" element={<Certificate />} />
      <Route path="/verification" element={<Verification />} />
      <Route path="/contact" element={<ContactUs />} />
      <Route path="/about" element={<AboutUs />} />
      
      {/* ✅ New Route for Courses */}
      <Route path="/courses" element={<Courses />} />
    </Routes>
  );
}