import type { Question, UserProgress } from '../types';

const DEFAULT_EASE_FACTOR = 2.5;
const MINIMUM_EASE_FACTOR = 1.3;

export const calculateNextReview = (
  performance: number, // 0 to 5
  previousProgress?: UserProgress
): UserProgress => {
  let { easeFactor = DEFAULT_EASE_FACTOR, interval = 0, repetitions = 0 } = previousProgress || {};

  if (performance >= 3) {
    if (repetitions === 0) {
      interval = 1;
    } else if (repetitions === 1) {
      interval = 6;
    } else {
      interval = Math.round(interval * easeFactor);
    }
    repetitions++;
  } else {
    repetitions = 0;
    interval = 1;
  }

  easeFactor = easeFactor + (0.1 - (5 - performance) * (0.08 + (5 - performance) * 0.02));
  if (easeFactor < MINIMUM_EASE_FACTOR) easeFactor = MINIMUM_EASE_FACTOR;

  const nextReview = Date.now() + interval * 24 * 60 * 60 * 1000;

  return {
    questionId: previousProgress?.questionId || '',
    easeFactor,
    interval,
    repetitions,
    nextReview
  };
};

export const scoreToPerformance = (score: number): number => {
  if (score >= 90) return 5;
  if (score >= 70) return 4;
  if (score >= 50) return 3;
  if (score >= 30) return 2;
  if (score >= 10) return 1;
  return 0;
};

/**
 * Sorts questions by SRS priority (due first) and randomizes within groups.
 * Optimized with Schwartzian transform to avoid repeated lookups and unstable sort.
 */
export const sortQuestionsBySRS = (
  questions: Question[],
  userProgress: Record<string, UserProgress>,
  now: number = Date.now()
): Question[] => {
  return questions
    .map(q => {
      const progress = userProgress[q.id];
      const isDue = progress ? progress.nextReview < now : true;
      return { q, isDue, rand: Math.random() };
    })
    .sort((a, b) => {
      if (a.isDue && !b.isDue) return -1;
      if (!a.isDue && b.isDue) return 1;
      return a.rand - b.rand;
    })
    .map(item => item.q);
};
