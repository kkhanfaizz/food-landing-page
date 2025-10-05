// components/About.js
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-20">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <Image
            src="/images/about-food.jpg"
            alt="About Food"
            width={500}
            height={500}
            className="rounded-lg shadow-lg"
          />
        </div>

        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why food landing page?</h2>
          <p className="text-gray-700 mb-6">
            We bring restaurant-quality meals to your home. Our mission is to make delicious, nutritious food accessible and convenient.
          </p>

          <ul className="space-y-3 text-gray-700">
            <li>• Carefully curated menu</li>
            <li>• Contactless delivery</li>
            <li>• Locally sourced ingredients</li>
          </ul>

          <div className="mt-6">
            <a href="#menu" className="bg-orange-500 text-white px-5 py-3 rounded-full shadow">See Menu</a>
          </div>
        </div>
      </div>
    </section>
  );
}
