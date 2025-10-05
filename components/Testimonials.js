// components/Testimonials.js
"use client";
import { useState } from "react";

const reviews = [
  { text: "Amazing food and quick delivery!", author: "Ravi Sharma", role: "Regular Customer" },
  { text: "Loved the flavors — highly recommended.", author: "Sana Khan", role: "Foodie" },
  { text: "Great packaging and on-time delivery.", author: "Amit Patel", role: "Customer" },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const prev = () => setIndex((i) => (i - 1 + reviews.length) % reviews.length);
  const next = () => setIndex((i) => (i + 1) % reviews.length);

  return (
    <section id="testimonials" className="py-20">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">What Customers Say</h2>

        <div className="bg-white p-8 rounded-2xl shadow-md">
          <p className="italic text-gray-800">&quot;{reviews[index].text}&quot;</p>
          <div className="mt-6 flex items-center justify-between">
            <div>
              <div className="font-semibold text-gray-900">{reviews[index].author}</div>
              <div className="text-sm text-gray-500">{reviews[index].role}</div>
            </div>

            <div className="flex gap-2">
              <button onClick={prev} className="px-3 py-2 rounded-md border cursor-pointer">Prev</button>
              <button onClick={next} className="px-3 py-2 rounded-md border  cursor-pointer">Next</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
