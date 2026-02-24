import type { InterviewSession, CategoryStat, Category } from '../types';

export const calculateCategoryStats = (sessions: InterviewSession[], categories: Category[]): CategoryStat[] => {
  const statsMap = new Map<Category, { totalPoints: number; count: number }>();

  // Initialize map with all categories to ensure they are all present in the result
  categories.forEach(cat => {
    statsMap.set(cat, { totalPoints: 0, count: 0 });
  });

  // Single pass through all sessions and questions
  sessions.forEach(session => {
    session.questions.forEach(q => {
      const stat = statsMap.get(q.category);
      if (stat) {
        stat.totalPoints += q.points;
        stat.count++;
      }
    });
  });

  return categories.map(cat => {
    const stat = statsMap.get(cat)!;
    const average = stat.count > 0 ? Math.round(stat.totalPoints / stat.count) : 0;
    return { category: cat, average, count: stat.count };
  });
};

export const getWeakAreas = (stats: CategoryStat[]): CategoryStat[] => {
  return stats.filter(stat => stat.count > 0 && stat.average < 70);
};

export const getRecentSessions = (sessions: InterviewSession[], limit: number = 10): InterviewSession[] => {
  return [...sessions].sort((a, b) => b.date - a.date).slice(0, limit);
};
