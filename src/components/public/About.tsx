"use client";

import { Client } from "@/app/types/index";
import Image from "next/image";

interface AboutProps {
  clients: Client[];
}

export const About = ({ clients }: AboutProps) => {
  return (
    <section id="about" className="py-20">
      <div className="container-custom">
        <div className="text-center mb-12">
          <div className="inline-block bg-primary/10 dark:bg-primary/20 text-primary dark:text-primary-400 font-semibold px-4 py-1 rounded-full mb-4 text-sm">
            About Us
          </div>
          <h2 className="section-title">Who We Are</h2>
          <p className="section-subtitle max-w-3xl mx-auto">
            A passionate team with years of experience creating digital
            solutions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Image */}
          <div className="relative h-[400px] rounded-lg overflow-hidden shadow-xl">
            <Image
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800"
              alt="Team working"
              fill
              className="object-cover"
            />
          </div>

          {/* Content */}
          <div>
            <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
              Our Story
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Founded in 2020, ZBPortfolio has grown from a small startup to a
              leading digital agency, serving clients worldwide with innovative
              solutions.
            </p>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Our team combines technical expertise with creative vision to
              deliver projects that not only meet but exceed expectations.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-gray-50 dark:bg-dark-card rounded-lg">
                <div className="text-3xl font-bold text-primary dark:text-primary-400">
                  50+
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Projects
                </div>
              </div>
              <div className="text-center p-4 bg-gray-50 dark:bg-dark-card rounded-lg">
                <div className="text-3xl font-bold text-primary dark:text-primary-400">
                  30+
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Clients
                </div>
              </div>
              <div className="text-center p-4 bg-gray-50 dark:bg-dark-card rounded-lg">
                <div className="text-3xl font-bold text-primary dark:text-primary-400">
                  5+
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Years
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Client Logos */}
        {clients.length > 0 && (
          <div>
            <h3 className="text-2xl font-bold text-center mb-8 text-gray-900 dark:text-white">
              Trusted By
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center">
              {clients.map((client) => (
                <div
                  key={client.id}
                  className="grayscale hover:grayscale-0 dark:opacity-70 dark:hover:opacity-100 transition-all"
                >
                  <Image
                    src={client.logo}
                    alt={client.name}
                    width={120}
                    height={60}
                    className="object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
