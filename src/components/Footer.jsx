import React from "react";

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-white">
      <div className="container-responsive py-8 text-sm text-gray-600 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p>© {new Date().getFullYear()} EZ Labs. All rights reserved.</p>
        <div className="flex gap-4">
          <a href="#features" className="hover:text-brand-600">Features</a>
          <a href="#about" className="hover:text-brand-600">About</a>
          <a href="#contact" className="hover:text-brand-600">Contact</a>
        </div>
      </div>
    </footer>
  );
}
