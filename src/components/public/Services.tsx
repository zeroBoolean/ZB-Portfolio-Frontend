"use client";

import { Service } from "@/app/types/index.js";


interface ServicesProps {
  services: Service[];
}

export const Services = ({ services }: ServicesProps) => {
  return (
    <section id="services" className="py-20 bg-gray-50 dark:bg-dark-bg">
      <div className="container-custom">
        <div className="text-center mb-12">
          <div className="inline-block bg-primary/10 dark:bg-primary/20 text-primary dark:text-primary-400 font-semibold px-4 py-1 rounded-full mb-4 text-sm">
            Our Services
          </div>
          <h2 className="section-title">What We Offer</h2>
          <p className="section-subtitle">
            Comprehensive solutions tailored to your business needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="card p-8 hover:scale-105 transition-transform group"
            >
              {/* Icon */}
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2">
                {service.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-primary dark:text-primary-400 mr-2">
                      ✓
                    </span>
                    <span className="text-gray-700 dark:text-gray-300">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
