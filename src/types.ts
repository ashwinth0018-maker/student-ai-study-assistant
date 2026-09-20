export interface PracticeQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface KeyTerm {
  term: string;
  definition: string;
}

export interface GeneratedStudyNotes {
  summary: string;
  importantPoints: string[];
  simpleExplanation: string;
  keyTerms: KeyTerm[];
  quickRevision: string[];
  practiceQuestions: PracticeQuestion[];
}

export interface StudyItem {
  id: string;
  title: string;
  topic?: string;
  rawContent: string;
  timestamp: number;
  wordCount: number;
  notes: GeneratedStudyNotes;
}

export interface UserStats {
  streakDays: number;
  notesGenerated: number;
  quizzesCompleted: number;
  quizAccuracy: number;
  totalStudyMinutes: number;
}

export interface SampleStudyMaterial {
  id: string;
  title: string;
  subject: string;
  content: string;
}
