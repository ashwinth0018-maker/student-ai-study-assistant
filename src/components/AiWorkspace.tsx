import React, { useState, useRef } from 'react';
import {
  FileText,
  UploadCloud,
  Sparkles,
  Copy,
  Check,
  Download,
  Printer,
  RefreshCw,
  Lightbulb,
  Target,
  HelpCircle,
  BookOpen,
  ArrowRight,
  AlertCircle,
  FileCode,
  Tag,
  Zap,
} from 'lucide-react';
import { GeneratedStudyNotes, SampleStudyMaterial } from '../types';
import { QuizComponent } from './QuizComponent';

interface AiWorkspaceProps {
  content: string;
  setContent: (val: string) => void;
  topic: string;
  setTopic: (val: string) => void;
  notes: GeneratedStudyNotes | null;
  loading: boolean;
  onGenerateNotes: () => void;
  sampleMaterials: SampleStudyMaterial[];
  onLoadSample: (sample: SampleStudyMaterial) => void;
  onQuizCompleted?: (score: number, total: number) => void;
}

export const AiWorkspace: React.FC<AiWorkspaceProps> = ({
  content,
  setContent,
  topic,
  setTopic,
  notes,
  loading,
  onGenerateNotes,
  sampleMaterials,
  onLoadSample,
  onQuizCompleted,
}) => {
  const [activeTab, setActiveTab] = useState<
    'summary' | 'important' | 'explanation' | 'terms' | 'revision' | 'questions'
  >('summary');
  const [copied, setCopied] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Word count & Char count
  const charCount = content.length;
  const wordCount = content.trim().length === 0 ? 0 : content.trim().split(/\s+/).length;

  // File Upload Handling
  const handleFileUpload = (file: File) => {
    if (!file) return;

    // Use file name without extension as topic if blank
    if (!topic) {
      const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ');
      setTopic(cleanName.charAt(0).toUpperCase() + cleanName.slice(1));
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result;
      if (typeof text === 'string') {
        setContent(text);
      }
    };
    reader.readAsText(file);
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(true);
  };

  const onDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  // Copy Full Notes to Clipboard
  const handleCopyAll = () => {
    if (!notes) return;
    const compiled = `# ${topic || 'Study Notes'}

## Summary
${notes.summary}

## Key Important Points
${notes.importantPoints.map((p) => `- ${p}`).join('\n')}

## Simple Explanation
${notes.simpleExplanation}

## Key Terms
${notes.keyTerms.map((t) => `- **${t.term}**: ${t.definition}`).join('\n')}

## Quick Revision Sheet
${notes.quickRevision.map((r) => `- ${r}`).join('\n')}
`;

    navigator.clipboard.writeText(compiled);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Download Markdown file
  const handleDownloadMarkdown = () => {
    if (!notes) return;
    const compiled = `# ${topic || 'Study Notes'}

## Summary
${notes.summary}

## Key Important Points
${notes.importantPoints.map((p) => `- ${p}`).join('\n')}

## Simple Explanation
${notes.simpleExplanation}

## Key Terms
${notes.keyTerms.map((t) => `- **${t.term}**: ${t.definition}`).join('\n')}

## Quick Revision Sheet
${notes.quickRevision.map((r) => `- ${r}`).join('\n')}
`;

    const blob = new Blob([compiled], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(topic || 'study-notes').toLowerCase().replace(/\s+/g, '-')}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="workspace" className="py-16 bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Workspace Title */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-3 py-1 rounded-full mb-2 border border-indigo-200/60 dark:border-indigo-800/50">
              <Zap className="w-3.5 h-3.5 text-indigo-500" />
              <span>Interactive AI Studio</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              AI Study Assistant Workspace
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Enter or upload your materials to instantly generate notes, explanations, and quizzes.
            </p>
          </div>

          {/* Sample Topic Chips */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 mr-1">
              Try a sample:
            </span>
            {sampleMaterials.map((sample) => (
              <button
                key={sample.id}
                onClick={() => onLoadSample(sample)}
                className="px-2.5 py-1 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 hover:text-indigo-600 dark:hover:bg-indigo-950/60 dark:hover:text-indigo-400 border border-slate-200/80 dark:border-slate-700 transition-colors"
              >
                {sample.subject}
              </button>
            ))}
          </div>
        </div>

        {/* Workspace Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Input Area */}
          <div className="lg:col-span-5 bg-slate-50/70 dark:bg-slate-950/40 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 flex flex-col gap-4 shadow-sm">
            {/* Topic Input Field */}
            <div>
              <label
                htmlFor="study-topic-input"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5"
              >
                Topic or Subject Title (Optional)
              </label>
              <input
                id="study-topic-input"
                type="text"
                placeholder="e.g. Photosynthesis, Newton's Laws, History Ch. 4"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition-all"
              />
            </div>

            {/* Study Content Textarea & Drag Drop Zone */}
            <div
              onDragOver={onDragOver}
              onDragLeave={onDragLeave}
              onDrop={onDrop}
              className={`relative rounded-xl border transition-all ${
                dragActive
                  ? 'border-indigo-500 bg-indigo-50/30 dark:bg-indigo-950/30 ring-2 ring-indigo-500/20'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
              }`}
            >
              <label
                htmlFor="study-content-textarea"
                className="sr-only"
              >
                Enter or paste study content
              </label>
              <textarea
                id="study-content-textarea"
                rows={12}
                placeholder="Paste your lecture notes, textbook excerpt, study guide, or essay here (or drag and drop a text file)..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full p-4 rounded-xl text-sm bg-transparent text-slate-900 dark:text-white placeholder:text-slate-400 resize-y focus:outline-none leading-relaxed font-sans"
              />

              {/* Character & Word Count Badge */}
              <div className="px-3.5 py-2 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-3">
                  <span>{wordCount} words</span>
                  <span>•</span>
                  <span>{charCount} characters</span>
                </div>

                {content && (
                  <button
                    onClick={() => setContent('')}
                    className="text-xs text-slate-400 hover:text-rose-500 transition-colors"
                  >
                    Clear text
                  </button>
                )}
              </div>
            </div>

            {/* Upload File Button & Hidden Input */}
            <input
              type="file"
              ref={fileInputRef}
              accept=".txt,.md,.text"
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) {
                  handleFileUpload(e.target.files[0]);
                }
              }}
              className="hidden"
            />

            <div className="flex items-center gap-3">
              <button
                id="upload-material-btn"
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 transition-all shadow-xs"
              >
                <UploadCloud className="w-4 h-4 text-indigo-500" />
                <span>Upload Document</span>
              </button>

              <button
                id="generate-notes-btn"
                type="button"
                disabled={loading || content.trim().length === 0}
                onClick={onGenerateNotes}
                className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-all shadow-md ${
                  loading || content.trim().length === 0
                    ? 'bg-indigo-400 cursor-not-allowed opacity-75'
                    : 'bg-indigo-600 hover:bg-indigo-700 active:scale-95 shadow-indigo-600/25 cursor-pointer'
                }`}
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Analyzing...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Generate Notes</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Output Area */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 shadow-sm min-h-[520px] flex flex-col justify-between">
            {loading ? (
              /* Loading State Animation */
              <div className="flex-1 flex flex-col items-center justify-center py-16 px-4 text-center">
                <div className="relative mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 flex items-center justify-center text-indigo-600 dark:text-indigo-400 animate-pulse">
                    <Sparkles className="w-8 h-8" />
                  </div>
                  <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 opacity-30 blur-sm -z-10 animate-spin" />
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  AI is Analyzing Your Study Material
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mb-6 leading-relaxed">
                  Extracting key concepts, breaking down difficult jargon, and crafting revision
                  questions...
                </p>

                {/* Progress Pulse bar */}
                <div className="w-64 h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-full animate-pulse w-3/4" />
                </div>
              </div>
            ) : notes ? (
              /* Generated Output Display */
              <div className="flex-1 flex flex-col">
                {/* Output Header with Tab Switcher */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800 mb-5">
                  {/* Category Tabs */}
                  <div className="flex flex-wrap gap-1.5 p-1 bg-slate-100 dark:bg-slate-800/70 rounded-xl">
                    <button
                      id="tab-summary"
                      onClick={() => setActiveTab('summary')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                        activeTab === 'summary'
                          ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                          : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Summary</span>
                    </button>

                    <button
                      id="tab-important"
                      onClick={() => setActiveTab('important')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                        activeTab === 'important'
                          ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                          : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Points</span>
                    </button>

                    <button
                      id="tab-explanation"
                      onClick={() => setActiveTab('explanation')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                        activeTab === 'explanation'
                          ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                          : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      <Lightbulb className="w-3.5 h-3.5" />
                      <span>Explanation</span>
                    </button>

                    <button
                      id="tab-terms"
                      onClick={() => setActiveTab('terms')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                        activeTab === 'terms'
                          ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                          : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      <Tag className="w-3.5 h-3.5" />
                      <span>Key Terms</span>
                    </button>

                    <button
                      id="tab-revision"
                      onClick={() => setActiveTab('revision')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                        activeTab === 'revision'
                          ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                          : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      <Target className="w-3.5 h-3.5" />
                      <span>Revision</span>
                    </button>

                    <button
                      id="tab-questions"
                      onClick={() => setActiveTab('questions')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                        activeTab === 'questions'
                          ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                          : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                      <span>Quiz</span>
                    </button>
                  </div>

                  {/* Actions: Copy, Markdown, Print */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleCopyAll}
                      title="Copy all notes"
                      className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center gap-1 text-xs font-medium"
                    >
                      {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                      <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy'}</span>
                    </button>

                    <button
                      onClick={handleDownloadMarkdown}
                      title="Download Markdown"
                      className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center gap-1 text-xs font-medium"
                    >
                      <Download className="w-4 h-4" />
                      <span className="hidden sm:inline">Export</span>
                    </button>

                    <button
                      onClick={handlePrint}
                      title="Print Study Notes"
                      className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                      <Printer className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Tab Content Panes */}
                <div className="flex-1">
                  {/* Tab 1: Summary */}
                  {activeTab === 'summary' && (
                    <div className="space-y-4 animate-in fade-in duration-200">
                      <div className="p-4 rounded-xl bg-indigo-50/50 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/40">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 mb-2 flex items-center gap-1.5">
                          <FileText className="w-4 h-4" /> Short and Easy Summary
                        </h4>
                        <p className="text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed font-normal">
                          {notes.summary}
                        </p>
                      </div>

                      <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
                        <span>💡 Tip: Read this summary twice before moving into detailed terms.</span>
                      </div>
                    </div>
                  )}

                  {/* Tab 2: Important Points */}
                  {activeTab === 'important' && (
                    <div className="space-y-3 animate-in fade-in duration-200">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                        Critical Takeaways ({notes.importantPoints.length} Points)
                      </h4>
                      <div className="space-y-2.5">
                        {notes.importantPoints.map((point, idx) => (
                          <div
                            key={idx}
                            className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 flex items-start gap-3"
                          >
                            <span className="w-5 h-5 rounded-full bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                              {idx + 1}
                            </span>
                            <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                              {point}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Tab 3: Simple Explanation */}
                  {activeTab === 'explanation' && (
                    <div className="space-y-4 animate-in fade-in duration-200">
                      <div className="p-5 rounded-xl bg-gradient-to-br from-purple-50/50 to-indigo-50/50 dark:from-purple-950/30 dark:to-indigo-950/30 border border-purple-100 dark:border-purple-900/40">
                        <div className="flex items-center gap-2 text-purple-700 dark:text-purple-300 font-bold text-xs uppercase tracking-wider mb-2.5">
                          <Lightbulb className="w-4 h-4 text-amber-500" />
                          <span>Feynman Technique (Plain English & Metaphors)</span>
                        </div>
                        <p className="text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed">
                          {notes.simpleExplanation}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Tab 4: Key Terms */}
                  {activeTab === 'terms' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 animate-in fade-in duration-200">
                      {notes.keyTerms.map((termObj, idx) => (
                        <div
                          key={idx}
                          className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between"
                        >
                          <div>
                            <span className="inline-block px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 mb-2 border border-indigo-200/60 dark:border-indigo-800/40">
                              {termObj.term}
                            </span>
                            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                              {termObj.definition}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Tab 5: Quick Revision */}
                  {activeTab === 'revision' && (
                    <div className="space-y-3 animate-in fade-in duration-200">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          Pre-Exam High-Yield Cheat Sheet
                        </span>
                        <span className="text-[11px] text-indigo-600 dark:text-indigo-400 font-semibold">
                          Speed-recall ready
                        </span>
                      </div>
                      <div className="space-y-2">
                        {notes.quickRevision.map((item, idx) => (
                          <div
                            key={idx}
                            className="p-3 rounded-lg bg-indigo-50/40 dark:bg-slate-800/70 border border-indigo-100/80 dark:border-slate-800 flex items-start gap-2.5"
                          >
                            <Target className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                            <span className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-medium">
                              {item}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Tab 6: Practice Questions (Interactive Quiz) */}
                  {activeTab === 'questions' && (
                    <div className="animate-in fade-in duration-200">
                      <QuizComponent
                        questions={notes.practiceQuestions}
                        onQuizCompleted={onQuizCompleted}
                      />
                    </div>
                  )}
                </div>
              </div>
            ) : (
              /* Empty State */
              <div className="flex-1 flex flex-col items-center justify-center py-16 px-4 text-center border border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
                <div className="w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/70 dark:border-indigo-800/60 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-4">
                  <BookOpen className="w-7 h-7" />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
                  Ready to Generate Your Study Material
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-sm mb-5">
                  Paste your text on the left or choose one of the sample study materials above, then
                  click "Generate Notes".
                </p>
                <div className="flex items-center gap-2 text-xs text-indigo-600 dark:text-indigo-400 font-medium">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Converts in seconds with zero fluff</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
