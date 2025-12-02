import React from 'react';

export default function About() {
  const unsplashUrl = 'https://source.unsplash.com/800x600/?team,office,technology';

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 text-center">
      {/* About Section */}
      <section className="space-y-8 mb-16">
        <p className="text-gray-700 dark:text-gray-300 text-lg">
          At Brandrise, we’re a passionate team dedicated to helping businesses grow through smart,
          innovative digital solutions. We specialize in professional web design and AI automation
          tailored for startups and small businesses looking to stand out and scale online. Our
          mission is simple: deliver powerful digital experiences that drive real results.
        </p>
      </section>

      {/* Image Section */}
      <section className="mb-16">
        <div className="overflow-hidden rounded-xl shadow-lg mx-auto max-w-3xl">
          <img
            src={unsplashUrl}
            alt="Team working together"
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>
      </section>

      {/* What We Do Best */}
      <section className="space-y-12">
        <h2 className="text-4xl font-bold dark:text-white">
          What We Do Best
        </h2>
        <p className="text-gray-700 dark:text-gray-300 text-lg">
          Our expertise spans multiple sectors, offering custom strategies that meet your specific
          goals — with no hidden costs.
        </p>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-3">
            <h3 className="text-2xl font-semibold dark:text-white">
              Website Design & Development
            </h3>
            <p className="text-gray-700 dark:text-gray-300">
              We build responsive, high-performance websites using tools like Framer, designed to
              engage users, load fast, and convert across all devices.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-2xl font-semibold dark:text-white">
              AI Chatbots & Automation
            </h3>
            <p className="text-gray-700 dark:text-gray-300">
              Boost customer engagement and save time with intelligent, AI-powered chatbots that
              handle queries, collect leads, and streamline customer support 24/7.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-2xl font-semibold dark:text-white">
              Branding & Visual Identity
            </h3>
            <p className="text-gray-700 dark:text-gray-300">
              We craft memorable brands through consistent design and storytelling — from logos to
              full brand kits that speak to your audience.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-2xl font-semibold dark:text-white">
              User Research & Testing
            </h3>
            <p className="text-gray-700 dark:text-gray-300">
              Through data-driven insights and testing, we refine designs to meet real user needs
              and ensure every product performs.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
