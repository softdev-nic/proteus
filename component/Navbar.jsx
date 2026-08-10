 "use client";

import React, { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="relative flex h-16 w-full items-center bg-[#292929] px-5 text-white">
      
      {/* Hamburger */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="flex h-10 w-10 items-center justify-center rounded-md hover:bg-white/10"
        aria-label="Open menu"
      >
        <div className="flex flex-col gap-1.5">
          <span className="block h-0.5 w-6 bg-white"></span>
          <span className="block h-0.5 w-6 bg-white"></span>
          <span className="block h-0.5 w-6 bg-white"></span>
        </div>
      </button>

      {/* Centered Logo / Title */}
      <div className="absolute left-1/2 -translate-x-1/2 text-lg font-medium">
        Proteus
      </div>

      {/* Optional right side */}
      <div className="ml-auto">
        {/* profile / notification etc. */}
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="absolute left-0 top-16 z-50 w-64 bg-[#292929] p-5 shadow-xl">
          <div className="flex flex-col gap-5">
            <a href="/tasks" className="text-white hover:text-gray-300">
              Tasks
            </a>

            <a href="/projects" className="text-white hover:text-gray-300">
              Projects
            </a>

            <a href="/profile" className="text-white hover:text-gray-300">
              Profile
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;