// components/Features.js
const features = [
  { title: "Fast Delivery", desc: "Hot food delivered on time.", icon: "🚚" },
  { title: "Fresh Ingredients", desc: "Sourced daily from trusted vendors.", icon: "🥗" },
  { title: "Top Chefs", desc: "Meals prepared by experienced chefs.", icon: "👩‍🍳" },
];

export default function Features() {
  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Features</h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-10">
          We focus on taste, health and speed. A combination that keeps customers happy.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div key={i} className="bg-white p-6 rounded-xl shadow-sm text-left">
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
              <p className="text-gray-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
