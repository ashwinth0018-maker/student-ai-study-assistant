import React from 'react';
import {
  GraduationCap,
  Sparkles,
  BookOpen,
  CheckCircle2,
  Users,
  BrainCircuit,
  Zap,
} from 'lucide-react';

export const AboutSection: React.FC = () => {
  const principles = [
    {
      title: 'Active Recall Over Passive Skimming',
      description:
        'Reading textbooks repeatedly is one of the least effective study habits. Our practice quizzes challenge your brain to retrieve knowledge, cementing long-term memory.',
      icon: BrainCircuit,
    },
    {
      title: 'The Feynman Explanation Technique',
      description:
        'If you cannot explain a concept to a sixth-grader, you do not truly understand it yet. StudyAI translates dense scientific and academic jargon into plain English and intuitive analogies.',
      icon: Sparkles,
    },
    {
      title: 'High-Yield Memory Hooks',
      description:
        'Exam questions focus on core principles and definitions. We strip away redundant filler text so you can spend your valuable study hours on high-yield revision.',
      icon: Zap,
    },
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-900 border-t border-slate-200/60 dark:border-slate-800/60 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-3 py-1 rounded-full border border-indigo-200 dark:border-indigo-800/50">
            About StudyAI
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-3 mb-4">
            Built by Students, Designed for True Comprehension
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            Traditional study methods leave students overwhelmed by dense, jargon-heavy textbooks.
            StudyAI leverages state-of-the-art cognitive learning science and artificial intelligence
            to make any subject intuitive, scannable, and testable in minutes.
          </p>
        </div>

        {/* Principles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {principles.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-50/70 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-800 hover:border-indigo-200 dark:hover:border-indigo-900 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/70 dark:border-indigo-800/60 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  {p.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {p.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Academic Trust Banner */}
        <div className="rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-8 sm:p-10 text-white shadow-xl shadow-indigo-500/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Ready to transform the way you study?
              </h3>
              <p className="text-indigo-100 text-sm sm:text-base max-w-xl">
                Join thousands of students mastering STEM, humanities, medicine, and law with clarity.
              </p>
            </div>
            <a
              href="#workspace"
              className="px-6 py-3.5 rounded-xl font-bold text-indigo-700 bg-white hover:bg-indigo-50 active:scale-95 transition-all shadow-md text-sm shrink-0"
            >
              Open AI Workspace
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
