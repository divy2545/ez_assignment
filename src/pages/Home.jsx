import React from "react";
import Hero from '../components/Hero.jsx'
import Features from '../components/Features.jsx'
import ContactForm from '../components/ContactForm.jsx'

export default function Home() {
  return (
    <>
      <Hero />
      <section id="about" className="bg-gray-50 py-14 sm:py-16">
        <div className="container-responsive grid lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-3">
            <h2 className="text-2xl sm:text-3xl font-bold">About</h2>
            <p className="text-gray-600">
              This project re-creates a home page layout and integrates a working contact form
              per the assignment brief. It demonstrates responsive UI, semantic markup,
              accessible form fields, and API integration.
            </p>
          </div>
          <div className="card p-6">
            <ul className="list-disc pl-6 text-gray-700 space-y-1">
              <li>Mobile-first responsive design</li>
              <li>Clean components and utility classes</li>
              <li>Front-end validation and UX states</li>
              <li>Successful POST shows “Form Submitted”</li>
            </ul>
          </div>
        </div>
      </section>
      <Features />
      <section id="contact" className="py-14 sm:py-16">
        <div className="container-responsive">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6">Contact Us</h2>
          <ContactForm />
        </div>
      </section>
    </>
  )
}