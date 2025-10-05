// pages/index.js
import Head from "next/head";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import About from "../components/About";
import Menu from "../components/Menu";
import Testimonials from "../components/Testimonials";
import CTA from "../components/CTA";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Head>
        <title>Foodera — Delicious Food Delivery</title>
        <meta name="description" content="Foodera - Delicious food delivered to your door." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <Navbar />

      <main className="pt-24">
        <Hero />
        <Features />
        <About />
        <Menu />
        <Testimonials />
        <CTA />
      </main>

      <Footer />
    </>
  );
}
