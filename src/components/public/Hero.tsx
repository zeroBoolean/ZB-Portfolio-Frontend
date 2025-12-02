"use client";

import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";

export default function Hero() {
  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToProjects = () => {
    const element = document.querySelector("#projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-[--color-primary-50] via-white to-[--color-primary-100] dark:from-[--color-dark-bg] dark:via-[--color-dark-card] dark:to-[--color-dark-bg] pt-16"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[--color-primary-200] dark:bg-[--color-primary-900] rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-xl opacity-30 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-200 dark:bg-purple-900 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-200 dark:bg-pink-900 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[--color-primary-100] dark:bg-[--color-primary-900]/30 rounded-full mb-6 animate-fade-in">
            <span className="w-2 h-2 bg-[--color-primary-500] rounded-full animate-pulse"></span>
            <span className="text-sm font-medium text-[--color-primary-700] dark:text-[--color-primary-300]">
              Available for freelance work
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in-up">
            <span className="text-gray-900 dark:text-gray-100">
              Full Stack Developer
            </span>
            <br />
            <span className="text-[--color-primary-500] bg-gradient-to-r from-[--color-primary-500] to-[--color-primary-700] bg-clip-text">
              Building Digital Experiences
            </span>
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl animate-fade-in-up animation-delay-200">
            I create modern, scalable web applications with beautiful user
            interfaces. Specializing in React, Next.js, Node.js, and cloud
            technologies.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-fade-in-up animation-delay-400">
            <button
              onClick={scrollToProjects}
              className="btn-primary flex items-center gap-2"
            >
              View My Work
              <ArrowRight size={20} />
            </button>
            <button onClick={scrollToContact} className="btn-secondary">
              Get In Touch
            </button>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-6 animate-fade-in-up animation-delay-600">
            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white dark:bg-[--color-dark-card] rounded-full shadow-lg hover:shadow-xl transition-all duration-300 text-gray-700 dark:text-gray-300 hover:text-[--color-primary-500] dark:hover:text-[--color-primary-400] hover:-translate-y-1"
              aria-label="GitHub"
            >
              <Github size={24} />
            </a>
            <a
              href="https://linkedin.com/in/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white dark:bg-[--color-dark-card] rounded-full shadow-lg hover:shadow-xl transition-all duration-300 text-gray-700 dark:text-gray-300 hover:text-[--color-primary-500] dark:hover:text-[--color-primary-400] hover:-translate-y-1"
              aria-label="LinkedIn"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="mailto:your@email.com"
              className="p-3 bg-white dark:bg-[--color-dark-card] rounded-full shadow-lg hover:shadow-xl transition-all duration-300 text-gray-700 dark:text-gray-300 hover:text-[--color-primary-500] dark:hover:text-[--color-primary-400] hover:-translate-y-1"
              aria-label="Email"
            >
              <Mail size={24} />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-gray-400 dark:border-gray-600 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-gray-400 dark:bg-gray-600 rounded-full animate-scroll"></div>
        </div>
      </div>
    </section>
  );
}
