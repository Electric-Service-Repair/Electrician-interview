import { describe, it } from 'node:test';
import assert from 'node:assert';
import { isDifficulty, isCategory, isQuestion, isValidQuestionArray, isValidUserProgress, isValidInterviewSessions } from './validation.ts';

describe('validation', () => {
  it('isDifficulty should validate correctly', () => {
    assert.strictEqual(isDifficulty('apprentice'), true);
    assert.strictEqual(isDifficulty('journeyman'), true);
    assert.strictEqual(isDifficulty('master'), true);
    assert.strictEqual(isDifficulty('invalid'), false);
    assert.strictEqual(isDifficulty(123), false);
  });

  it('isCategory should validate correctly', () => {
    assert.strictEqual(isCategory('NEC code'), true);
    assert.strictEqual(isCategory('theory'), true);
    assert.strictEqual(isCategory('invalid'), false);
  });

  it('isQuestion should validate correctly', () => {
    const validQuestion = {
      id: 'q1',
      category: 'NEC code',
      difficulty: 'apprentice',
      question: 'What is...?',
      answer: 'It is...',
      keywords: ['test']
    };
    assert.strictEqual(isQuestion(validQuestion), true);
    assert.strictEqual(isQuestion({ ...validQuestion, category: 'invalid' }), false);
    assert.strictEqual(isQuestion({ ...validQuestion, id: 123 }), false);
  });

  it('isValidQuestionArray should validate correctly', () => {
    const validQuestions = [
      {
        id: 'q1',
        category: 'NEC code',
        difficulty: 'apprentice',
        question: 'What is...?',
        answer: 'It is...',
        keywords: ['test']
      }
    ];
    assert.strictEqual(isValidQuestionArray(validQuestions), true);
    assert.strictEqual(isValidQuestionArray([{}]), false);
    assert.strictEqual(isValidQuestionArray('not an array'), false);
  });

  it('isValidUserProgress should validate correctly', () => {
    const validProgress = {
      'q1': {
        questionId: 'q1',
        easeFactor: 2.5,
        interval: 1,
        repetitions: 0,
        nextReview: Date.now()
      }
    };
    assert.strictEqual(isValidUserProgress(validProgress), true);
    assert.strictEqual(isValidUserProgress({ 'q1': { questionId: 123 } }), false);
  });

  it('isValidInterviewSessions should validate correctly', () => {
    const validSession = {
      id: 's1',
      date: Date.now(),
      startTime: Date.now(),
      score: 100,
      questions: [
        {
          id: 'q1',
          category: 'NEC code',
          difficulty: 'apprentice',
          question: 'What is...?',
          answer: 'It is...',
          keywords: ['test'],
          points: 100
        }
      ]
    };
    assert.strictEqual(isValidInterviewSessions([validSession]), true);
    assert.strictEqual(isValidInterviewSessions([ { ...validSession, score: '100' } ]), false);
  });
});
