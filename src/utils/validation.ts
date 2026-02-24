import type { Question, Category, Difficulty, UserProgress, InterviewSession, InterviewQuestion } from '../types.ts';
import { CATEGORIES, DIFFICULTIES } from '../constants.ts';

export const isDifficulty = (val: any): val is Difficulty => {
  return DIFFICULTIES.includes(val);
};

export const isCategory = (val: any): val is Category => {
  return CATEGORIES.includes(val);
};

export const isQuestion = (val: any): val is Question => {
  if (!val || typeof val !== 'object') return false;
  return (
    typeof val.id === 'string' &&
    isCategory(val.category) &&
    isDifficulty(val.difficulty) &&
    typeof val.question === 'string' &&
    typeof val.answer === 'string' &&
    Array.isArray(val.keywords) &&
    val.keywords.every((k: any) => typeof k === 'string') &&
    (val.nec_reference === undefined || typeof val.nec_reference === 'string') &&
    (val.explanation === undefined || typeof val.explanation === 'string')
  );
};

export const isValidQuestionArray = (val: any): val is Question[] => {
  return Array.isArray(val) && val.every(isQuestion);
};

export const isValidUserProgress = (val: any): val is Record<string, UserProgress> => {
  if (!val || typeof val !== 'object') return false;
  return Object.values(val).every((p: any) =>
    typeof p.questionId === 'string' &&
    typeof p.easeFactor === 'number' &&
    typeof p.interval === 'number' &&
    typeof p.repetitions === 'number' &&
    typeof p.nextReview === 'number'
  );
};

const isInterviewQuestion = (val: any): val is InterviewQuestion => {
  return isQuestion(val) &&
    typeof val.points === 'number' &&
    (val.userAnswer === undefined || typeof val.userAnswer === 'string') &&
    (val.transcription === undefined || typeof val.transcription === 'string') &&
    (val.isCorrect === undefined || typeof val.isCorrect === 'boolean');
};

export const isValidInterviewSessions = (val: any): val is InterviewSession[] => {
  if (!Array.isArray(val)) return false;
  return val.every((s: any) =>
    typeof s.id === 'string' &&
    typeof s.date === 'number' &&
    typeof s.startTime === 'number' &&
    (s.endTime === undefined || typeof s.endTime === 'number') &&
    typeof s.score === 'number' &&
    Array.isArray(s.questions) &&
    s.questions.every(isInterviewQuestion)
  );
};
