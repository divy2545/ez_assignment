import React from "react";

export default function Hero() {
  return (
    <section className="container-responsive py-16 sm:py-20 lg:py-28">
      <div className="grid lg:grid-cols-2 gap-10 items-center">
        <div className="space-y-6">
          <span className="inline-flex items-center rounded-full bg-brand-50 text-brand-700 px-3 py-1 text-xs font-semibold ring-1 ring-brand-100">
            Front-End Intern Assignment
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">
            Recreate the <span className="text-brand-600">Home Page</span> & build a responsive experience.
          </h1>
          <p className="text-gray-600 text-base sm:text-lg">
            Built with React + Tailwind. Includes a working contact form integrated with the provided API.
          </p>
          <div className="flex gap-3">
            <a href="#contact" className="btn-primary">Get in touch</a>
            <a href="#features" className="btn-ghost">Learn more</a>
          </div>
        </div>
        <div className="card p-6">
          <img src="/assets/hero-illustration.svg" alt="Illustration" className="w-full h-auto" />
        </div>
      </div>
    </section>
  );
}
