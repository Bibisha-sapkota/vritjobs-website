import React from 'react';

const Courses = () => {
  return (
    <div className="w-full bg-white text-slate-800 font-sans">
      
      {/* ================= NAVBAR ================= */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex justify-between items-center">
        {/* Logo */}
        <div className="text-3xl font-bold text-[#00aeff]">
          vritjob
        </div>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center space-x-8 text-gray-600 font-medium">
          <li className="hover:text-[#00aeff] cursor-pointer">Training</li>
          <li className="hover:text-[#00aeff] cursor-pointer">Jobs</li>
          {/* Active Link */}
          <li className="text-[#00aeff] cursor-pointer">Courses</li>
          <li className="hover:text-[#00aeff] cursor-pointer">Blog</li>
          <li className="hover:text-[#00aeff] cursor-pointer">certificate verification</li>
          <li className="hover:text-[#00aeff] cursor-pointer">Event Highlights</li>
          <li className="hover:text-[#00aeff] cursor-pointer">About US</li>
          <li className="hover:text-[#00aeff] cursor-pointer">contact us</li>
        </ul>

        {/* Mobile Menu Icon (Placeholder) */}
        <div className="md:hidden text-2xl cursor-pointer">
          ☰
        </div>
      </nav>

      {/* ================= HERO SECTION ================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="bg-[#083c78] rounded-2xl p-8 md:p-16 flex flex-col md:flex-row items-center justify-between relative overflow-hidden">
          
          {/* Left Content */}
          <div className="flex-1 text-white z-10 md:pr-10">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-[#ffc107] text-black text-xs font-extrabold px-4 py-2 rounded-full mb-6 uppercase tracking-wide">
              {/* Graduation Cap Icon SVG */}
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                <path d="M8.211 2.047a.5.5 0 0 0-.422 0l-7.5 3.5a.5.5 0 0 0 .025.917l7.5 3a.5.5 0 0 0 .372 0L14 7.14V13a1 1 0 0 0-1-1v2h3v-2a1 1 0 0 0-1-1V6.739l.686-.275a.5.5 0 0 0 .025-.917l-7.5-3.5ZM8 8.46 1.758 5.965 8 3.052l6.242 2.913L8 8.46Z"/>
              </svg>
              100% Job-Ready Training
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4">
              Our Trending Master classes
            </h1>
            
            <p className="text-gray-200 text-lg mb-8 leading-relaxed">
              Industry-recognized training programs with live classes, real projects, and guaranteed placement support
            </p>

            <h3 className="text-2xl font-bold mb-8">
              Fastest way to build your CV
            </h3>

            <button className="bg-[#ffc107] hover:bg-yellow-500 transition-colors text-[#083c78] font-bold py-3 px-6 rounded-lg flex items-center gap-2">
              Explore All Courses
              {/* Up-Right Arrow Icon SVG */}
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                 <path fillRule="evenodd" d="M14 2.5a.5.5 0 0 0-.5-.5h-6a.5.5 0 0 0 0 1h4.793L2.146 13.146a.5.5 0 0 0 .708.708L13 3.707V8.5a.5.5 0 0 0 1 0v-6z"/>
              </svg>
            </button>
          </div>

          {/* Right Image */}
          <div className="flex-1 w-full mt-10 md:mt-0 relative">
             <img 
               src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
               alt="Student working on laptop" 
               className="w-full h-auto rounded-xl shadow-2xl object-cover"
             />
          </div>

        </div>
      </div>

      {/* ================= FILTER & SEARCH SECTION ================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Headings */}
        <div className="mb-8">
          <p className="text-3xl text-gray-800 mb-2">All courses</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#083c78]">
            Explore our Courses
          </h2>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-16">
          
          {/* Buttons Group */}
          <div className="flex">
            <button className="bg-[#083c78] text-white px-8 py-3 font-bold rounded-l-md hover:bg-blue-900 transition">
              Filter
            </button>
            <button className="bg-slate-500 text-white px-8 py-3 font-bold rounded-r-md hover:bg-slate-600 transition border-l border-slate-400">
              Reset
            </button>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-1/2">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400">
              {/* Search Icon SVG */}
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              className="w-full p-3 pl-10 text-gray-900 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Search"
            />
          </div>
        </div>

        {/* Career Path Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-3">
            Choose Your <span className="text-[#00aeff]">Career Path</span>
          </h2>
          <p className="text-gray-600 text-lg">
            Comprehensive training programs designed to make you job-ready in months, not years
          </p>
        </div>

        {/* Course Cards Grid would go here... */}

      </div>
    </div>
  );
};

export default Courses;