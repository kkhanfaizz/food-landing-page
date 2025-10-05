// components/Menu.js

import Image from "next/image";

const items = [
  { name: "Margherita Pizza", price: "₹299", desc: "Classic pizza with fresh mozzarella.", img: "/images/plate-1.jpg" },
  { name: "Cheesy Burger", price: "₹199", desc: "Juicy beef patty with cheddar.", img: "/images/plate-2.jpg" },
  { name: "Pasta Alfredo", price: "₹249", desc: "Creamy white sauce pasta.", img: "/images/plate-3.jpg" },
];

export default function Menu() {
  return (
    <section id="menu" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-8">Our Menu</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {items.map((it, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow p-6 flex flex-col items-center">
              <Image
                src={it.img}
                alt={it.name}
                width={200}
                height={200}
                className="w-32 h-32 object-cover rounded-lg mb-4"
              />
              <h3 className="text-xl font-semibold">{it.name}</h3>
              <p className="text-gray-600 mb-4">{it.desc}</p>
              <div className="mt-auto flex items-center gap-4">
                <div className="text-lg font-bold">{it.price}</div>
                <button className="bg-orange-500 text-white px-4 py-2 rounded-full">Order</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
