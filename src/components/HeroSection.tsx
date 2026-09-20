import React from 'react';
import {
  Sparkles,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  HelpCircle,
  FileText,
  Lightbulb,
  Zap,
} from 'lucide-react';

interface HeroSectionProps {
  onStartLearning: () => void;
  onExploreFeatures: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onStartLearning,
  onExploreFeatures,
}) => {
  return (
    <section id="home" className="relative pt-12 pb-20 overflow-hidden">
      {/* Background Accent Gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-blue-400/15 via-indigo-500/15 to-purple-500/15 blur-3xl -z-10 pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-800/60 mb-6 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
            <span>Empowering Smart Students Worldwide</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.15] mb-6">
            Turn Your Study Material{' '}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Into Simple Notes
            </span>
          </h1>

          {/* Description */}
          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 font-normal leading-relaxed mb-8 max-w-2xl mx-auto">
            Paste textbook chapters, lecture slides, or complex research. StudyAI instantly
            synthesizes high-yield summaries, key takeaways, plain-English explanations,
            and active recall quizzes.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
            <button
              id="hero-start-learning-btn"
              onClick={onStartLearning}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-indigo-600 hover:bg-indigo-700 active:scale-95 shadow-md shadow-indigo-600/25 transition-all text-base"
            >
              <Sparkles className="w-5 h-5" />
              <span>Start Learning</span>
              <ArrowRight className="w-4 h-4 ml-0.5" />
            </button>

            <button
              id="hero-explore-features-btn"
              onClick={onExploreFeatures}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-all text-base"
            >
              <BookOpen className="w-4 h-4 text-indigo-500" />
              <span>Explore Features</span>
            </button>
          </div>

          {/* Highlights Row */}
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>Zero Jargon Explanations</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-indigo-500" />
              <span>Interactive Quizzes</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-purple-500" />
              <span>Instant Revision Cards</span>
            </div>
          </div>
        </div>

        {/* Visual Preview / Mockup of AI Note-Generation Interface */}
        <div className="mt-14 max-w-5xl mx-auto">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 shadow-2xl shadow-indigo-500/10 backdrop-blur-sm overflow-hidden p-2 sm:p-4">
            {/* Window Header Mockup */}
            <div className="flex items-center justify-between px-3 py-2 border-b border-slate-100 dark:border-slate-800/80 mb-3">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-400 inline-block" />
                <span className="w-3 h-3 rounded-full bg-amber-400 inline-block" />
                <span className="w-3 h-3 rounded-full bg-emerald-400 inline-block" />
                <span className="text-xs font-mono text-slate-400 ml-2">studyai.workspace / biology-ch4.notes</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-indigo-600 dark:text-indigo-400 font-medium bg-indigo-50 dark:bg-indigo-950/60 px-2.5 py-1 rounded-md">
                <Zap className="w-3 h-3" />
                <span>AI Synthesis Ready</span>
              </div>
            </div>

            {/* Split Mockup Content */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              {/* Left Column: Input Mockup */}
              <div className="lg:col-span-5 p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800/60 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                    <span className="flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5 text-indigo-500" />
                      Uploaded Study Material
                    </span>
                    <span className="text-emerald-600 dark:text-emerald-400">324 words</span>
                  </div>
                  <div className="text-xs text-slate-700 dark:text-slate-300 font-mono bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-200/60 dark:border-slate-800 space-y-1.5 leading-relaxed">
                    <p className="font-semibold text-indigo-600 dark:text-indigo-400"># Cellular Respiration & ATP</p>
                    <p>Mitochondria generate ATP via oxidative phosphorylation using pyruvate...</p>
                    <p className="text-slate-400 dark:text-slate-500 line-clamp-2">
                      The Krebs Cycle yields NADH and FADH2 which pass high-energy electrons down the electron transport chain...
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-xs text-slate-500 dark:text-slate-400">Processing Time: 0.8s</span>
                  <div className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 dark:text-indigo-400">
                    <Sparkles className="w-3 h-3" />
                    <span>Analyzed with Gemini</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Generated Output Mockup */}
              <div className="lg:col-span-7 p-4 rounded-xl bg-gradient-to-b from-indigo-50/60 to-white dark:from-indigo-950/30 dark:to-slate-900 border border-indigo-100 dark:border-indigo-900/40">
                {/* Tabs Preview */}
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-indigo-600 text-white flex items-center gap-1 shadow-sm">
                    <FileText className="w-3 h-3" /> Summary
                  </span>
                  <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-500" /> Key Points
                  </span>
                  <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 flex items-center gap-1">
                    <Lightbulb className="w-3 h-3 text-amber-500" /> Plain Analogy
                  </span>
                  <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 flex items-center gap-1">
                    <HelpCircle className="w-3 h-3 text-purple-500" /> Quiz
                  </span>
                </div>

                {/* Content Box Preview */}
                <div className="bg-white dark:bg-slate-900 rounded-lg p-3.5 border border-slate-200/80 dark:border-slate-800 space-y-2.5 shadow-sm">
                  <div className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-600 mt-1.5 shrink-0" />
                    <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-medium">
                      Mitochondria are the cell's energetic powerplants, converting glucose derivatives into ATP rechargeable batteries.
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-600 mt-1.5 shrink-0" />
                    <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200">
                      <strong>Key Analogy:</strong> Think of NADH like a gift card loaded with energy, ready to be redeemed at the Electron Transport counter.
                    </p>
                  </div>
                  <div className="p-2.5 rounded-md bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/40 flex items-center justify-between">
                    <span className="text-xs font-medium text-indigo-900 dark:text-indigo-200">
                      Practice Quiz: "Which molecule functions as the terminal electron acceptor?"
                    </span>
                    <span className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 bg-white dark:bg-slate-800 px-2 py-0.5 rounded shadow-xs">
                      Answer: Oxygen (O₂)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
