import React from "react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-gray-100">
      <nav className="container-responsive flex h-16 items-center justify-between">
        <a href="#" className="flex items-center gap-2 font-semibold">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L2 7l10 5 10-5-10-5Zm0 20V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span>EZ Labs</span>
        </a>
        <div className="hidden md:flex items-center gap-6 text-sm">
          <a href="#features" className="hover:text-brand-600">Features</a>
          <a href="#about" className="hover:text-brand-600">About</a>
          <a href="#contact" className="btn-primary">Contact</a>
        </div>
      </nav>
    </header>
  );
}
