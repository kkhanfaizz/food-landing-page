// components/CTA.js
export default function CTA() {
  return (
    <section id="contact" className="py-20 bg-orange-600 text-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h3 className="text-3xl md:text-4xl font-bold mb-4">Ready to order your favorite meal?</h3>
        <p className="mb-6 text-orange-100">Fast delivery • Great taste • Secure payment</p>
        <a href="#menu" className="inline-block bg-white text-orange-600 px-6 py-3 rounded-full font-semibold">
          Order Now
        </a>
      </div>
    </section>
  );
}
