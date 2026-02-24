import { describe, it } from 'node:test';
import assert from 'node:assert';
import { calculateCategoryStats, getRecentSessions } from './analytics.ts';

const MOCK_CATEGORIES = ['NEC code', 'theory', 'safety'] as any;

describe('getRecentSessions', () => {
  it('should return the most recent sessions up to the limit', () => {
    const sessions = [
      { id: '1', date: 100 },
      { id: '2', date: 300 },
      { id: '3', date: 200 },
      { id: '4', date: 500 },
      { id: '5', date: 400 },
    ] as any;

    const recent = getRecentSessions(sessions, 3);
    assert.strictEqual(recent.length, 3);
    assert.strictEqual(recent[0].id, '4');
    assert.strictEqual(recent[1].id, '5');
    assert.strictEqual(recent[2].id, '2');
  });

  it('should return all sessions if count is less than limit', () => {
    const sessions = [
      { id: '1', date: 100 },
      { id: '2', date: 300 },
    ] as any;

    const recent = getRecentSessions(sessions, 5);
    assert.strictEqual(recent.length, 2);
    assert.strictEqual(recent[0].id, '2');
    assert.strictEqual(recent[1].id, '1');
  });

  it('should handle empty sessions array', () => {
    const recent = getRecentSessions([], 5);
    assert.strictEqual(recent.length, 0);
  });
});

describe('calculateCategoryStats', () => {
  it('should calculate stats correctly for a single session', () => {
    const sessions = [
      {
        id: '1',
        date: 1234567890,
        startTime: 1234567800,
        endTime: 1234567900,
        score: 80,
        questions: [
          {
            id: 'q1',
            category: 'NEC code',
            points: 100,
            question: 'q', answer: 'a', keywords: [], difficulty: 'apprentice'
          },
          {
            id: 'q2',
            category: 'NEC code',
            points: 50,
            question: 'q', answer: 'a', keywords: [], difficulty: 'apprentice'
          },
          {
            id: 'q3',
            category: 'theory',
            points: 0,
            question: 'q', answer: 'a', keywords: [], difficulty: 'apprentice'
          }
        ]
      }
    ] as any;

    const stats = calculateCategoryStats(sessions, MOCK_CATEGORIES);

    const necStats = stats.find(s => s.category === 'NEC code');
    assert.strictEqual(necStats?.count, 2);
    assert.strictEqual(necStats?.average, 75);

    const theoryStats = stats.find(s => s.category === 'theory');
    assert.strictEqual(theoryStats?.count, 1);
    assert.strictEqual(theoryStats?.average, 0);

    const otherStats = stats.find(s => s.category === 'safety');
    assert.strictEqual(otherStats?.count, 0);
    assert.strictEqual(otherStats?.average, 0);
  });

  it('should handle empty sessions', () => {
    const sessions: any[] = [];
    const stats = calculateCategoryStats(sessions, MOCK_CATEGORIES);

    const necStats = stats.find(s => s.category === 'NEC code');
    assert.strictEqual(necStats?.count, 0);
    assert.strictEqual(necStats?.average, 0);
  });
});
