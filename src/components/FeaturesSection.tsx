import React from 'react';
import {
  FileText,
  Sparkles,
  Brain,
  Target,
  HelpCircle,
  UploadCloud,
  Check,
  ArrowRight,
} from 'lucide-react';

interface FeaturesSectionProps {
  onSelectFeature?: (featureId: string) => void;
}

export const FeaturesSection: React.FC<FeaturesSectionProps> = ({ onSelectFeature }) => {
  const features = [
    {
      id: 'smart-notes',
      icon: FileText,
      emoji: '📝',
      title: 'Smart Notes',
      color: 'from-blue-500 to-indigo-500',
      badge: 'Concise & Structured',
      description:
        'Transform overwhelming textbook chapters into scannable, bite-sized study notes. Eliminates unnecessary fluff while preserving core meaning.',
      benefits: ['Instant reading summaries', 'Highlight key arguments', 'Structured markdown ready'],
    },
    {
      id: 'important-points',
      icon: Sparkles,
      emoji: '✨',
      title: 'Important Points',
      color: 'from-indigo-500 to-purple-500',
      badge: 'High Yield',
      description:
        'Isolates critical definitions, formulas, and historical facts. Never lose track of the crucial concepts most likely to appear on your exams.',
      benefits: ['Priority-ranked bullet points', 'Exam-focused takeaways', 'Clear visual hierarchy'],
    },
    {
      id: 'simple-explanations',
      icon: Brain,
      emoji: '🧠',
      title: 'Simple Explanations',
      color: 'from-purple-500 to-pink-500',
      badge: 'Feynman Technique',
      description:
        'Complex scientific and technical ideas demystified using plain English, real-life analogies, and mental models anyone can master.',
      benefits: ['Jargon-free translations', 'Everyday metaphors & analogies', 'Intuitive comprehension'],
    },
    {
      id: 'quick-revision',
      icon: Target,
      emoji: '🎯',
      title: 'Quick Revision',
      color: 'from-blue-600 to-cyan-600',
      badge: 'Pre-Exam Cram',
      description:
        'Super-condensed cheat sheets created specifically for the night before the exam. Perfect for rapid active recall in five minutes or less.',
      benefits: ['Pocket revision cards', 'Speed-reading format', 'One-click copy or print'],
    },
    {
      id: 'ai-practice-questions',
      icon: HelpCircle,
      emoji: '❓',
      title: 'AI Practice Questions',
      color: 'from-amber-500 to-orange-500',
      badge: 'Active Recall',
      description:
        'Self-test with automatically generated multiple-choice quizzes that test depth of knowledge. Includes step-by-step reasoning for correct answers.',
      benefits: ['Interactive quiz mode', 'Immediate explanation breakdown', 'Track quiz mastery score'],
    },
    {
      id: 'study-material-upload',
      icon: UploadCloud,
      emoji: '📚',
      title: 'Study Material Upload',
      color: 'from-emerald-500 to-teal-500',
      badge: 'Multi-Format',
      description:
        'Easily paste notes or upload TXT, Markdown, and syllabus documents with intuitive drag-and-drop. Built to handle essays, lecture slides, and notes.',
      benefits: ['Drag & drop support', 'Supports large text blocks', 'Instant local file reading'],
    },
  ];

  return (
    <section id="features" className="py-20 bg-slate-50/60 dark:bg-slate-950/40 border-y border-slate-200/60 dark:border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-3 py-1 rounded-full border border-indigo-200 dark:border-indigo-800/50">
            Engineered For Academic Success
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-3 mb-4">
            Everything You Need To Ace Your Courses
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Study smarter, not harder. Our multi-dimensional study tools break down dense academic content into high-yield memory retention formats.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.id}
                id={`feature-card-${feature.id}`}
                className="group relative bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-7 border border-slate-200/80 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700/60 shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar: Icon + Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-xl group-hover:scale-110 transition-transform duration-200">
                      <span>{feature.emoji}</span>
                    </div>
                    <span className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-2.5 py-1 rounded-full border border-indigo-100 dark:border-indigo-900/40">
                      {feature.badge}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
                    {feature.description}
                  </p>
                </div>

                {/* Benefits List */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 space-y-2">
                  {feature.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
