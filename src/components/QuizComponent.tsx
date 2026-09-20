import React, { useState } from 'react';
import { HelpCircle, CheckCircle2, XCircle, RotateCcw, Award, Lightbulb } from 'lucide-react';
import { PracticeQuestion } from '../types';

interface QuizComponentProps {
  questions: PracticeQuestion[];
  onQuizCompleted?: (score: number, total: number) => void;
}

export const QuizComponent: React.FC<QuizComponentProps> = ({
  questions,
  onQuizCompleted,
}) => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  if (!questions || questions.length === 0) {
    return (
      <div className="text-center py-8 text-sm text-slate-500 dark:text-slate-400">
        No practice questions generated yet.
      </div>
    );
  }

  const handleSelect = (qIdx: number, optIdx: number) => {
    if (submitted) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [qIdx]: optIdx,
    }));
  };

  const handleSubmit = () => {
    setSubmitted(true);
    let correctCount = 0;
    questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctAnswerIndex) {
        correctCount++;
      }
    });
    if (onQuizCompleted) {
      onQuizCompleted(correctCount, questions.length);
    }
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setSubmitted(false);
  };

  const calculateScore = () => {
    let correct = 0;
    questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctAnswerIndex) correct++;
    });
    return correct;
  };

  const score = calculateScore();
  const allAnswered = Object.keys(selectedAnswers).length === questions.length;

  return (
    <div className="space-y-6">
      {/* Quiz Progress / Score Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <span className="text-sm font-bold text-slate-900 dark:text-white">
            Active Recall Quiz ({questions.length} Questions)
          </span>
        </div>

        {submitted ? (
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-indigo-600" />
              Score: {score} / {questions.length} ({Math.round((score / questions.length) * 100)}%)
            </span>
            <button
              onClick={handleReset}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retry</span>
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>
              {Object.keys(selectedAnswers).length} of {questions.length} answered
            </span>
          </div>
        )}
      </div>

      {/* Questions List */}
      <div className="space-y-5">
        {questions.map((q, qIdx) => {
          const isAnswered = selectedAnswers[qIdx] !== undefined;
          const selectedOpt = selectedAnswers[qIdx];
          const isCorrect = selectedOpt === q.correctAnswerIndex;

          return (
            <div
              key={q.id || qIdx}
              className={`p-5 rounded-xl border transition-all ${
                submitted
                  ? isCorrect
                    ? 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/60'
                    : 'bg-rose-50/40 dark:bg-rose-950/20 border-rose-200 dark:border-rose-800/60'
                  : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 shadow-xs'
              }`}
            >
              <div className="flex items-start justify-between gap-3 mb-3.5">
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white leading-relaxed">
                  <span className="text-indigo-600 dark:text-indigo-400 font-bold mr-1.5">
                    {qIdx + 1}.
                  </span>
                  {q.question}
                </h4>

                {submitted && (
                  <span className="shrink-0">
                    {isCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    ) : (
                      <XCircle className="w-5 h-5 text-rose-500" />
                    )}
                  </span>
                )}
              </div>

              {/* Options */}
              <div className="space-y-2">
                {q.options.map((option, optIdx) => {
                  const isThisSelected = selectedOpt === optIdx;
                  const isThisCorrect = q.correctAnswerIndex === optIdx;

                  let optClasses =
                    'w-full text-left p-3 rounded-lg text-xs sm:text-sm font-medium transition-all duration-150 border flex items-start gap-2.5 ';

                  if (!submitted) {
                    if (isThisSelected) {
                      optClasses +=
                        'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-500 text-indigo-900 dark:text-indigo-200 shadow-xs';
                    } else {
                      optClasses +=
                        'bg-white dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700';
                    }
                  } else {
                    // Submitted view
                    if (isThisCorrect) {
                      optClasses +=
                        'bg-emerald-100/70 dark:bg-emerald-950/60 border-emerald-500 text-emerald-950 dark:text-emerald-200 font-semibold';
                    } else if (isThisSelected && !isThisCorrect) {
                      optClasses +=
                        'bg-rose-100/70 dark:bg-rose-950/60 border-rose-500 text-rose-950 dark:text-rose-200 line-through';
                    } else {
                      optClasses +=
                        'bg-slate-50 dark:bg-slate-900/40 border-slate-200/60 dark:border-slate-800/60 text-slate-400 dark:text-slate-500 opacity-70';
                    }
                  }

                  const optLetter = String.fromCharCode(65 + optIdx);

                  return (
                    <button
                      key={optIdx}
                      disabled={submitted}
                      onClick={() => handleSelect(qIdx, optIdx)}
                      className={optClasses}
                    >
                      <span className="w-5 h-5 rounded-md bg-slate-200/80 dark:bg-slate-800 flex items-center justify-center text-xs font-mono font-bold shrink-0 mt-0.5">
                        {optLetter}
                      </span>
                      <span className="flex-1 text-left">{option}</span>
                    </button>
                  );
                })}
              </div>

              {/* Pedagogical Explanation */}
              {submitted && q.explanation && (
                <div className="mt-3.5 p-3 rounded-lg bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/50 flex items-start gap-2.5">
                  <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <div className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    <strong className="text-indigo-900 dark:text-indigo-200">Explanation: </strong>
                    {q.explanation}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Submit Action */}
      {!submitted && (
        <div className="flex justify-end pt-2">
          <button
            onClick={handleSubmit}
            disabled={!allAnswered}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all shadow-sm ${
              allAnswered
                ? 'bg-indigo-600 hover:bg-indigo-700 active:scale-95 shadow-indigo-500/20 cursor-pointer'
                : 'bg-slate-300 dark:bg-slate-700 cursor-not-allowed opacity-70'
            }`}
          >
            Submit Answers & Review
          </button>
        </div>
      )}
    </div>
  );
};
