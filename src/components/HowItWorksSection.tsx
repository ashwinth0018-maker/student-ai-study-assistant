import React from 'react';
import { UploadCloud, Cpu, Award, ArrowRight, Sparkles } from 'lucide-react';

interface HowItWorksSectionProps {
  onStartNow: () => void;
}

export const HowItWorksSection: React.FC<HowItWorksSectionProps> = ({ onStartNow }) => {
  const steps = [
    {
      number: '01',
      title: 'Upload or enter your study material',
      description:
        'Copy-paste lecture notes, textbook passages, or upload your reading documents. Select one of our curated sample subjects if you want to test right away.',
      icon: UploadCloud,
      color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-900',
    },
    {
      number: '02',
      title: 'AI analyzes and simplifies it',
      description:
        'Our academic engine processes concepts using pedagogical frameworks, extracting core theses, defining difficult vocabulary, and eliminating fluff.',
      icon: Cpu,
      color: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-200 dark:border-indigo-900',
    },
    {
      number: '03',
      title: 'Get easy-to-understand notes & revision',
      description:
        'Receive immediate summaries, key bullet points, analogies, key terms, quick revision cards, and active recall practice quizzes ready to test yourself.',
      icon: Award,
      color: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-900',
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-3 py-1 rounded-full border border-indigo-200 dark:border-indigo-800/50">
            Effortless Workflow
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-3 mb-4">
            How It Works
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
            From dense material to complete exam readiness in three straightforward steps.
          </p>
        </div>

        {/* 3 Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                id={`how-it-works-step-${index + 1}`}
                className="relative bg-slate-50/70 dark:bg-slate-800/50 rounded-2xl p-7 border border-slate-200/70 dark:border-slate-800 flex flex-col justify-between hover:shadow-lg transition-all duration-200"
              >
                {/* Step Header */}
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${step.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-2xl font-black font-mono tracking-tight text-slate-300 dark:text-slate-700">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Subtext Footer */}
                <div className="mt-6 pt-4 border-t border-slate-200/60 dark:border-slate-800/80 flex items-center text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  <span>Step {index + 1} of 3</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <button
            onClick={onStartNow}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 active:scale-95 shadow-sm shadow-indigo-600/20 transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>Try It With Your Study Material</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
