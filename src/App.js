import React from "react";
import "./index.css";

function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center py-4 px-6">
          <h1 className="text-2xl font-bold text-blue-600">TransLingo</h1>
          <nav className="space-x-6 font-medium">
            <a href="#features" className="hover:text-blue-600">Features</a>
            <a href="#pricing" className="hover:text-blue-600">Pricing</a>
            <a href="#about" className="hover:text-blue-600">About</a>
            <a href="#contact" className="hover:text-blue-600">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="text-center py-20 bg-gradient-to-b from-blue-100 to-white">
        <h2 className="text-4xl font-bold mb-4">Break Language Barriers Instantly</h2>
        <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
          TransLingo provides cutting-edge AI translation tools that make global communication effortless.
        </p>
        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
          Try for Free
        </button>
      </section>

      {/* Features */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-3xl font-bold text-center mb-12">Our Tools</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard title="Real-Time Translation" description="Translate speech or text instantly across more than 100 languages." />
            <FeatureCard title="Seamless Integration" description="Integrate our tools into your websites, apps, or customer support systems." />
            <FeatureCard title="Cultural Accuracy" description="Our AI understands local expressions and context for natural communication." />
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-3xl font-bold text-center mb-12">Pricing Plans</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <PriceCard name="Starter" price="Free" features={["1000 words/month", "Basic AI translation", "Community support"]} />
            <PriceCard name="Pro" price="$29/mo" features={["50k words/month", "Custom glossaries", "Priority support"]} />
            <PriceCard name="Enterprise" price="Contact us" features={["Unlimited words", "Dedicated account manager", "SLA & onboarding"]} />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold mb-6">About TransLingo</h3>
          <p className="text-gray-700 leading-relaxed">
            Founded in 2020, TransLingo’s mission is to make communication between cultures effortless. 
            Our engineers, linguists, and designers collaborate to create reliable, human-like translation tools.
          </p>
        </div>
      </section>

      {/* Contact / Demo Form */}
      <section id="contact" className="py-20 bg-gray-100 text-center">
        <h3 className="text-3xl font-bold mb-6">Request a Demo</h3>
        <p className="text-gray-700 mb-6">Try TransLingo for free or request a personalized demo for your team.</p>
        <form className="max-w-3xl mx-auto grid gap-4 md:grid-cols-2">
          <input type="text" placeholder="Name" className="p-3 rounded-md border w-full"/>
          <input type="email" placeholder="Email" className="p-3 rounded-md border w-full"/>
          <input type="text" placeholder="Company" className="p-3 rounded-md border w-full"/>
          <input type="text" placeholder="Position" className="p-3 rounded-md border w-full"/>
          <textarea placeholder="Message" className="p-3 rounded-md border md:col-span-2" rows="4"></textarea>
          <button className="bg-blue-600 text-white px-6 py-3 rounded-md md:col-span-2 hover:bg-blue-700">
            Submit
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-blue-600 text-white text-center py-6 mt-10">
        <p>© {new Date().getFullYear()} TransLingo. All rights reserved.</p>
      </footer>
    </div>
  );
}

function FeatureCard({ title, description }) {
  return (
    <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition text-center">
      <h4 className="text-xl font-semibold mb-2">{title}</h4>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}

function PriceCard({ name, price, features }) {
  return (
    <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition text-center">
      <h4 className="text-xl font-bold mb-2">{name}</h4>
      <p className="text-2xl font-extrabold mb-4">{price}</p>
      <ul className="text-gray-600 mb-4">
        {features.map((f, i) => (
          <li key={i}>• {f}</li>
        ))}
      </ul>
      <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
        Choose
      </button>
    </div>
  );
}

export default App;