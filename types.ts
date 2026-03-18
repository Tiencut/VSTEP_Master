
export enum SkillType {
  LISTENING = 'LISTENING',
  READING = 'READING',
  WRITING = 'WRITING',
  VOCABULARY = 'VOCABULARY'
}

export interface UserStats {
  listening: number;
  reading: number;
  writing: number;
  vocabulary: number;
  totalCompletion: number;
}

export interface VocabularyWord {
  id: string;
  word: string;
  ipa: string;
  meaning: string;
  example: string;
  topic: string;
  status: 'new' | 'learning' | 'mastered' | 'forgotten';
  audioUrl?: string;
}

export interface Question {
  id: string;
  type: 'MCQ' | 'MCQ_IMAGE' | 'TRUE_FALSE' | 'GAP_FILL';
  question: string;
  options?: string[];
  correctAnswer: string;
  passage?: string;
  audioUrl?: string;
}

export interface Exam {
  id: string;
  title: string;
  description: string;
  duration: number; // minutes
  questions: Question[];
}

export interface WritingTask {
  id: string;
  title: string;
  prompt: string;
  type: 'TASK_1' | 'TASK_2';
  minWords: number;
}

export interface Feedback {
  score: number;
  grammar: string;
  vocabulary: string;
  structure: string;
  suggestions: string[];
}
