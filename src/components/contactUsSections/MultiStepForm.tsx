'use client';

import { useState } from 'react';
import { Check, ChevronRight, ChevronLeft, Layout, Smartphone, ShoppingCart, MessageSquare } from 'lucide-react';
import { clsx } from 'clsx';

type FormData = {
  projectType: string;
  name: string;
  email: string;
  company: string;
  timeline: string;
  budget: number;
  description: string;
  features: string[];
};

export default function MultiStepForm() {
  const [step, setStep] = useState(1);
  const totalSteps = 3;
  const [formData, setFormData] = useState<FormData>({
    projectType: '',
    name: '',
    email: '',
    company: '',
    timeline: '',
    budget: 10000,
    description: '',
    features: [],
  });

  const handleNext = () => setStep((prev) => Math.min(prev + 1, totalSteps));
  const handlePrev = () => setStep((prev) => Math.max(prev - 1, 1));

  const updateField = (field: keyof FormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const toggleFeature = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      features: prev.features.includes(value)
        ? prev.features.filter((f) => f !== value)
        : [...prev.features, value],
    }));
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
      {/* Progress Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-900">Project Inquiry</h2>
          <span className="text-sm text-gray-500">
            Step <span className="text-coral-600 font-bold">{step}</span> of {totalSteps}
          </span>
        </div>
        <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-coral-500 to-coral-600 transition-all duration-500 ease-out"
            style={{ width: `${(step / totalSteps) * 100}%` }}
          />
        </div>
      </div>

      <form onSubmit={(e) => e.preventDefault()}>
        
        {/* STEP 1: Project Type */}
        {step === 1 && (
          <div className="space-y-6 animate-fade-in">
            <h3 className="text-xl font-semibold text-gray-900">What type of project?</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { id: 'web-app', label: 'Web Application', icon: Layout, price: '$5k+' },
                { id: 'mobile-app', label: 'Mobile App', icon: Smartphone, price: '$8k+' },
                { id: 'ecommerce', label: 'E-Commerce', icon: ShoppingCart, price: '$10k+' },
                { id: 'consulting', label: 'Consultation', icon: MessageSquare, price: '$150/hr' },
              ].map((item) => (
                <div
                  key={item.id}
                  onClick={() => updateField('projectType', item.id)}
                  className={clsx(
                    "border-2 rounded-xl p-6 cursor-pointer transition-all duration-200 hover:shadow-md",
                    formData.projectType === item.id 
                      ? "border-coral-500 bg-coral-50" 
                      : "border-gray-100 hover:border-coral-200"
                  )}
                >
                  <div className="flex items-center mb-3">
                    <item.icon className={clsx("w-6 h-6 mr-3", formData.projectType === item.id ? "text-coral-600" : "text-gray-400")} />
                    <h4 className="font-semibold text-gray-900">{item.label}</h4>
                  </div>
                  <p className="text-sm text-coral-600 font-medium">{item.price}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2: Details */}
        {step === 2 && (
          <div className="space-y-6 animate-fade-in">
            <h3 className="text-xl font-semibold text-gray-900">Project Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input 
                type="text" 
                placeholder="Your Name *"
                value={formData.name}
                onChange={(e) => updateField('name', e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-coral-500 focus:ring-2 focus:ring-coral-200 outline-none transition-all"
              />
              <input 
                type="email" 
                placeholder="Email Address *"
                value={formData.email}
                onChange={(e) => updateField('email', e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-coral-500 focus:ring-2 focus:ring-coral-200 outline-none transition-all"
              />
            </div>
            
            <div className="space-y-4">
              <label className="block text-sm font-medium text-gray-700">
                Budget Range: <span className="text-coral-600 font-bold">${formData.budget.toLocaleString()}</span>
              </label>
              <input 
                type="range" 
                min="1000" 
                max="50000" 
                step="1000"
                value={formData.budget}
                onChange={(e) => updateField('budget', Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-coral-500"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>$1k</span>
                <span>$50k+</span>
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: Description */}
        {step === 3 && (
          <div className="space-y-6 animate-fade-in">
            <h3 className="text-xl font-semibold text-gray-900">Project Scope</h3>
            <textarea 
              rows={5}
              placeholder="Tell me about your project, goals, and timeline..."
              value={formData.description}
              onChange={(e) => updateField('description', e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-coral-500 focus:ring-2 focus:ring-coral-200 outline-none transition-all resize-none"
            ></textarea>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Features Needed</label>
              <div className="grid grid-cols-2 gap-3">
                {['Authentication', 'Payments', 'CMS', 'SEO', 'Mobile Responsive', 'API Integration'].map((feat) => (
                  <label key={feat} className="flex items-center space-x-2 cursor-pointer group">
                    <div 
                      onClick={() => toggleFeature(feat)}
                      className={clsx(
                        "w-5 h-5 rounded border flex items-center justify-center transition-colors",
                        formData.features.includes(feat) ? "bg-coral-500 border-coral-500" : "border-gray-300 group-hover:border-coral-300"
                      )}
                    >
                      {formData.features.includes(feat) && <Check className="w-3 h-3 text-white" />}
                    </div>
                    <span className="text-sm text-gray-600 select-none">{feat}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8 pt-6 border-t border-gray-100">
          <button
            onClick={handlePrev}
            disabled={step === 1}
            className={clsx(
              "flex items-center px-6 py-2.5 rounded-lg font-medium transition-colors",
              step === 1 ? "text-gray-300 cursor-not-allowed" : "text-gray-600 hover:bg-gray-100"
            )}
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back
          </button>

          {step < totalSteps ? (
            <button
              onClick={handleNext}
              disabled={step === 1 && !formData.projectType}
              className="flex items-center px-8 py-3 rounded-lg bg-coral-500 text-white font-semibold hover:bg-coral-600 transition-all shadow-lg shadow-coral-500/30 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
            >
              Next Step
              <ChevronRight className="w-4 h-4 ml-2" />
            </button>
          ) : (
            <button
              onClick={() => alert(JSON.stringify(formData, null, 2))}
              className="flex items-center px-8 py-3 rounded-lg bg-gray-900 text-white font-semibold hover:bg-black transition-all shadow-lg"
            >
              Submit Project
            </button>
          )}
        </div>
      </form>
    </div>
  );
}