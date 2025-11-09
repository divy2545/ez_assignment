import React from "react";

export default function Features() {
  const items = [
    { title: "Responsive by Design", desc: "Mobile, tablet, and desktop layouts using Tailwind utility classes." },
    { title: "Clean Components", desc: "Modular React components with clear structure." },
    { title: "API-Connected Form", desc: "Contact form posts to the provided endpoint with validation." },
  ];

  return (
    <section id="features" className="bg-white py-14 sm:py-16">
      <div className="container-responsive">
        <h2 className="text-2xl sm:text-3xl font-bold mb-8">Features</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((f, i) => (
            <div key={i} className="card p-6">
              <h3 className="font-semibold text-lg mb-1">{f.title}</h3>
              <p className="text-gray-600 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
