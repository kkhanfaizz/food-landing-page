// components/Hero.js
import Image from "next/image";

export default function Hero() {
  return (
    <section id="hero" className="pt-28 bg-gradient-to-br from-orange-500 to-orange-600 text-white">
      <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
        {/* Left content */}
        <div className="space-y-6">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Delicious food, fast delivery — right to your door.
          </h1>
          <p className="text-lg md:text-xl text-orange-100 max-w-xl">
            Handcrafted meals made from fresh ingredients. Order now and enjoy a tasty experience at home.
          </p>

          <div className="flex gap-4 flex-wrap">
            <a href="#menu" className="inline-block bg-white text-orange-600 px-6 py-3 rounded-full font-semibold shadow">
              Order Now
            </a>
            <a href="#about" className="inline-block border border-white/30 px-6 py-3 rounded-full text-white">
              Learn More
            </a>
          </div>

          {/* Small feature badges */}
          <div className="flex gap-4 mt-6">
            <div className="bg-white/10 px-4 py-2 rounded-lg">
              <div className="text-sm">Free Delivery</div>
            </div>
            <div className="bg-white/10 px-4 py-2 rounded-lg">
              <div className="text-sm">30 min delivery</div>
            </div>
            <div className="bg-white/10 px-4 py-2 rounded-lg">
              <div className="text-sm">Top Chefs</div>
            </div>
          </div>
        </div>

        {/* Right image */}
        <div className="flex justify-center md:justify-end">
          <div className="relative">
            <Image
                src="/images/hero-food.jpg" // public folder ke andar image rakho
                alt="Food"
                width={500}
                height={500}
                className="rounded-lg shadow-lg"
            />
            <div className="absolute -bottom-4 -left-4 bg-white rounded-xl px-4 py-2 shadow-lg">
              <div className="text-sm text-gray-700 font-semibold">Starter Pack</div>
              <div className="text-xs text-gray-500">3 meals • Free delivery</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
