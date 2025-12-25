"use client";

import { useMemo, useState, useCallback } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Clock,
  Zap,
} from "lucide-react";

// --- Types & Constants ---

type FormData = {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: "Shopify" | "WordPress" | "MERN" | "Marketing" | "Not sure";
  budget: "Under $500" | "$500–$1k" | "$1k–$3k" | "$3k–$7k" | "$7k+";
  timeline: "ASAP" | "2–4 weeks" | "1–2 months" | "Flexible";
  goals: string;
  links: string;
};

type Step = 1 | 2 | 3;

const INITIAL_DATA: FormData = {
  name: "",
  email: "",
  phone: "",
  company: "",
  service: "Shopify",
  budget: "$1k–$3k",
  timeline: "2–4 weeks",
  goals: "",
  links: "",
};

// --- UI Atoms ---

const GradientText = ({ children }: { children: React.ReactNode }) => (
  <span className="bg-gradient-to-r from-fuchsia-600 via-violet-600 to-sky-600 bg-clip-text text-transparent font-bold">
    {children}
  </span>
);

const Badge = ({ icon: Icon, children }: { icon?: any; children: React.ReactNode }) => (
  <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/60 px-3 py-1 text-xs font-medium text-slate-600 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-white/5 dark:text-white/80">
    {Icon && <Icon className="h-3 w-3" />}
    {children}
  </span>
);

const Label = ({ children, hint }: { children: string; hint?: string }) => (
  <div className="mb-2 flex items-center justify-between">
    <label className="text-sm font-medium text-slate-900 dark:text-white">
      {children}
    </label>
    {hint && <span className="text-xs text-slate-400 dark:text-white/50">{hint}</span>}
  </div>
);

const InputField = ({
  value,
  onChange,
  placeholder,
  type = "text",
  error,
}: {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  type?: string;
  error?: string;
}) => (
  <div className="group">
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={`w-full rounded-2xl border bg-white px-4 py-3.5 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:ring-4 dark:bg-[#0B0F17]/60 dark:text-white dark:placeholder:text-white/30 ${
        error
          ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/10"
          : "border-slate-200 focus:border-violet-500/50 focus:ring-violet-500/10 dark:border-white/10 dark:focus:border-violet-400/50"
      }`}
    />
    {error && <p className="mt-1.5 text-xs font-medium text-rose-500">{error}</p>}
  </div>
);

const TextAreaField = ({
  value,
  onChange,
  placeholder,
  error,
}: {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  error?: string;
}) => (
  <div>
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={`min-h-[140px] w-full resize-none rounded-2xl border bg-white px-4 py-3.5 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:ring-4 dark:bg-[#0B0F17]/60 dark:text-white dark:placeholder:text-white/30 ${
        error
          ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/10"
          : "border-slate-200 focus:border-violet-500/50 focus:ring-violet-500/10 dark:border-white/10 dark:focus:border-violet-400/50"
      }`}
    />
    {error && <p className="mt-1.5 text-xs font-medium text-rose-500">{error}</p>}
  </div>
);

const SelectionGrid = <T extends string>({
  value,
  options,
  onChange,
}: {
  value: T;
  options: T[];
  onChange: (val: T) => void;
}) => (
  <div className="flex flex-wrap gap-2">
    {options.map((opt) => {
      const isSelected = value === opt;
      return (
        <button
          key={opt}
          type="button"
          onClick={() => onChange(opt)}
          className={`relative rounded-xl border px-5 py-2.5 text-sm font-medium transition-all duration-200 active:scale-95 ${
            isSelected
              ? "border-violet-600 bg-violet-600 text-white shadow-md shadow-violet-600/20 dark:border-violet-500 dark:bg-violet-500"
              : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50 dark:border-white/10 dark:bg-white/5 dark:text-white/70 dark:hover:bg-white/10"
          }`}
        >
          {opt}
        </button>
      );
    })}
  </div>
);

// --- Sub-Components ---

const StepSidebar = ({ step }: { step: Step }) => {
  const steps = [
    { num: 1, label: "Your Details" },
    { num: 2, label: "Project Scope" },
    { num: 3, label: "The Brief" },
  ];

  return (
    <div className="space-y-8 lg:sticky lg:top-12">
      <div className="rounded-3xl border border-slate-200 bg-white/50 p-6 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
        <div className="space-y-6">
          {steps.map((s, idx) => {
            const isDone = step > s.num;
            const isActive = step === s.num;
            return (
              <div key={s.num} className="flex items-center gap-4 relative">
                 {/* Vertical Line Connector */}
                {idx !== steps.length - 1 && (
                  <div className={`absolute left-[15px] top-8 h-8 w-0.5 ${isDone ? 'bg-violet-600 dark:bg-violet-500' : 'bg-slate-200 dark:bg-white/10'}`} />
                )}
                
                <div
                  className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-all duration-500 ${
                    isDone
                      ? "bg-violet-600 text-white shadow-lg shadow-violet-600/20"
                      : isActive
                      ? "ring-2 ring-violet-600 ring-offset-2 bg-white text-violet-600 dark:bg-[#0B0F17] dark:ring-offset-[#0B0F17]"
                      : "bg-slate-100 text-slate-400 dark:bg-white/10 dark:text-white/40"
                  }`}
                >
                  {isDone ? <CheckCircle2 className="h-4 w-4" /> : s.num}
                </div>
                <span
                  className={`text-sm font-medium transition-colors duration-300 ${
                    isActive || isDone
                      ? "text-slate-900 dark:text-white"
                      : "text-slate-400 dark:text-white/40"
                  }`}
                >
                  {s.label}
                </span>
              </div>
            );
          })}
        </div>

        <div className="mt-8 rounded-2xl bg-gradient-to-br from-violet-50 to-fuchsia-50 p-4 border border-violet-100/50 dark:from-violet-900/20 dark:to-fuchsia-900/20 dark:border-white/5">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="h-4 w-4 text-violet-600 dark:text-violet-400" />
            <span className="text-xs font-bold uppercase tracking-wider text-violet-700 dark:text-violet-300">
              Pro Tip
            </span>
          </div>
          <p className="text-xs leading-relaxed text-slate-600 dark:text-white/70">
            Great briefs include specific examples of websites you like and a clear goal (e.g., "Increase leads by 20%").
          </p>
        </div>
      </div>
    </div>
  );
};

// --- Main Page Component ---

export default function ContactPage() {
  const [step, setStep] = useState<Step>(1);
  const [data, setData] = useState<FormData>(INITIAL_DATA);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const validate = (currentStep: Step) => {
    const newErrors: Record<string, string> = {};
    if (currentStep === 1) {
      if (!data.name.trim()) newErrors.name = "We need your name";
      if (!data.email.trim() || !/^\S+@\S+\.\S+$/.test(data.email))
        newErrors.email = "Valid email required";
    }
    if (currentStep === 3) {
      if (!data.goals.trim()) newErrors.goals = "Please tell us about the project";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validate(step)) setStep((prev) => Math.min(prev + 1, 3) as Step);
  };

  const handleSubmit = async () => {
    if (!validate(3)) return;
    setStatus("submitting");
    // Simulate API
    await new Promise((r) => setTimeout(r, 1500));
    setStatus("success");
  };

  // --- Success View ---
  if (status === "success") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 p-4 dark:bg-[#070A12]">
        <div className="w-full max-w-lg text-center animate-in zoom-in-95 duration-500">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400">
            <CheckCircle2 className="h-10 w-10" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Request Received!</h1>
          <p className="mt-4 text-slate-600 dark:text-white/70">
            Thanks, <b>{data.name.split(" ")[0]}</b>. We've sent a confirmation to <b>{data.email}</b>. We usually reply with a quote range within 24 hours.
          </p>
          <div className="mt-8 flex justify-center gap-4">
             <Link href="/" className="rounded-xl bg-slate-900 px-6 py-3 text-sm font-medium text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900">
                Back to Home
             </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FAFAFA] text-slate-900 selection:bg-violet-100 dark:bg-[#070A12] dark:text-white dark:selection:bg-violet-900/30">
      
      {/* --- Hero Section --- */}
      <section className="relative overflow-hidden border-b border-slate-200/60 bg-white pb-16 pt-24 dark:border-white/5 dark:bg-[#0B0F17]">
        {/* Ambient Backgrounds */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-[20%] left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-fuchsia-500/5 blur-[100px] dark:bg-fuchsia-500/10" />
          <div className="absolute top-0 right-0 h-[300px] w-[300px] bg-violet-500/5 blur-[80px] dark:bg-violet-500/10" />
        </div>

        <div className="relative mx-auto max-w-5xl px-6">
          <Link
            href="/"
            className="group mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-slate-900 dark:text-white/50 dark:hover:text-white"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Back to home
          </Link>

          <div className="max-w-3xl">
            <div className="mb-6 flex flex-wrap gap-3">
              <Badge icon={Clock}>Replies in 24h</Badge>
              <Badge icon={ShieldCheck}>NDA Available</Badge>
              <Badge icon={Zap}>Fast turnaround</Badge>
            </div>
            
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
              Let’s build your next <br className="hidden sm:block" />
              <GradientText>big idea</GradientText>.
            </h1>
            
            <p className="mt-6 max-w-xl text-lg text-slate-600 dark:text-white/70">
              Tell us a bit about your project. We'll review your requirements and get back to you with a transparent quote and timeline.
            </p>
          </div>
        </div>
      </section>

      {/* --- Main Content Split --- */}
      <section className="mx-auto max-w-5xl px-6 py-12 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          
          {/* Left Sidebar */}
          <aside className="hidden lg:col-span-4 lg:block">
            <StepSidebar step={step} />
          </aside>

          {/* Right Form Area */}
          <div className="lg:col-span-8">
            <div className="rounded-[2.5rem] border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/50 dark:border-white/10 dark:bg-[#111624] dark:shadow-none sm:p-12">
              
              {/* Form Header */}
              <div className="mb-10">
                 <div className="text-sm font-medium uppercase tracking-wider text-slate-400 dark:text-white/40">
                    Step {step} of 3
                 </div>
                 <h2 className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">
                    {step === 1 && "The Basics"}
                    {step === 2 && "Project Scope"}
                    {step === 3 && "The Details"}
                 </h2>
              </div>

              {/* Form Body - Animated Transitions */}
              <div className="min-h-[300px]">
                {step === 1 && (
                  <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
                    <InputField
                      value={data.name}
                      onChange={(v) => setData({ ...data, name: v })}
                      placeholder="Your Name"
                      error={errors.name}
                    />
                    <InputField
                      value={data.email}
                      onChange={(v) => setData({ ...data, email: v })}
                      placeholder="work@company.com"
                      type="email"
                      error={errors.email}
                    />
                    <div className="grid gap-6 sm:grid-cols-2">
                      <InputField
                        value={data.phone}
                        onChange={(v) => setData({ ...data, phone: v })}
                        placeholder="+1 (555) 000-0000"
                        type="tel"
                      />
                      <InputField
                        value={data.company}
                        onChange={(v) => setData({ ...data, company: v })}
                        placeholder="Company Website"
                      />
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-500">
                    <div>
                      <Label hint="Select the closest match">What do you need?</Label>
                      <SelectionGrid
                        value={data.service}
                        options={["Shopify", "WordPress", "MERN", "Marketing", "Not sure"]}
                        onChange={(v) => setData({ ...data, service: v })}
                      />
                    </div>
                    <div>
                      <Label>Budget Estimate</Label>
                      <SelectionGrid
                        value={data.budget}
                        options={["Under $500", "$500–$1k", "$1k–$3k", "$3k–$7k", "$7k+"]}
                        onChange={(v) => setData({ ...data, budget: v })}
                      />
                    </div>
                    <div>
                      <Label>Ideal Timeline</Label>
                      <SelectionGrid
                        value={data.timeline}
                        options={["ASAP", "2–4 weeks", "1–2 months", "Flexible"]}
                        onChange={(v) => setData({ ...data, timeline: v })}
                      />
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
                    <div>
                      <Label hint="Goals, pain points, or specific features">
                        What are you trying to achieve?
                      </Label>
                      <TextAreaField
                        value={data.goals}
                        onChange={(v) => setData({ ...data, goals: v })}
                        placeholder="We want to redesign our homepage to increase conversions..."
                        error={errors.goals}
                      />
                    </div>
                    <div>
                      <Label hint="Inspiration, competitors, or Figma links">
                         Helpful Links (Optional)
                      </Label>
                      <TextAreaField
                        value={data.links}
                        onChange={(v) => setData({ ...data, links: v })}
                        placeholder="https://example.com, https://dribbble.com/..."
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Form Footer */}
              <div className="mt-12 flex items-center justify-between border-t border-slate-100 pt-8 dark:border-white/5">
                 <button
                    onClick={() => setStep((p) => Math.max(1, p - 1) as Step)}
                    disabled={step === 1}
                    className="text-sm font-medium text-slate-500 transition-colors hover:text-slate-900 disabled:opacity-30 dark:text-white/40 dark:hover:text-white"
                 >
                    Back
                 </button>

                 {step < 3 ? (
                    <button
                       onClick={handleNext}
                       className="group inline-flex items-center justify-center rounded-xl bg-slate-900 px-8 py-3 text-sm font-medium text-white shadow-lg shadow-slate-900/20 transition-all hover:bg-slate-800 hover:shadow-slate-900/40 dark:bg-white dark:text-slate-900 dark:shadow-white/5 dark:hover:bg-white/90"
                    >
                       Continue
                       <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </button>
                 ) : (
                    <button
                       onClick={handleSubmit}
                       disabled={status === 'submitting'}
                       className="inline-flex min-w-[140px] items-center justify-center rounded-xl bg-slate-900 px-8 py-3 text-sm font-medium text-white shadow-lg shadow-slate-900/20 transition-all hover:bg-slate-800 hover:shadow-slate-900/40 disabled:opacity-70 dark:bg-white dark:text-slate-900 dark:shadow-white/5 dark:hover:bg-white/90"
                    >
                       {status === 'submitting' ? (
                          <span className="animate-pulse">Sending...</span>
                       ) : (
                          "Send Request"
                       )}
                    </button>
                 )}
              </div>

            </div>
          </div>
        </div>
      </section>
    </main>
  );
}