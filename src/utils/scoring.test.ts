import { test, describe, it } from 'node:test';
import assert from 'node:assert';
import { calculateScore, evaluateAnswer } from './scoring.ts';
import type { Question } from '../types.ts';

describe('calculateScore', () => {
  it('should return 100 for exact keyword matches', () => {
    const transcription = 'voltage equals current times resistance';
    const keywords = ['Voltage', 'Current', 'Resistance'];
    const score = calculateScore(transcription, keywords);
    assert.strictEqual(score, 100);
  });

  it('should be case insensitive', () => {
    const transcription = 'VOLTAGE equals Current times RESISTANCE';
    const keywords = ['voltage', 'current', 'resistance'];
    const score = calculateScore(transcription, keywords);
    assert.strictEqual(score, 100);
  });

  it('should return 0 for no matches', () => {
    const transcription = 'hello world';
    const keywords = ['Voltage', 'Current'];
    const score = calculateScore(transcription, keywords);
    assert.strictEqual(score, 0);
  });

  it('should handle partial matches', () => {
    const transcription = 'voltage equals something else';
    const keywords = ['Voltage', 'Current'];
    const score = calculateScore(transcription, keywords);
    // 1 match out of 2 = 50%
    assert.strictEqual(score, 50);
  });

  it('should handle empty transcription', () => {
    const transcription = '';
    const keywords = ['Voltage'];
    const score = calculateScore(transcription, keywords);
    assert.strictEqual(score, 0);
  });

  it('should handle mixed case in keywords', () => {
    const transcription = 'some text with KeywordOne';
    const keywords = ['KeywordOne', 'keywordTwo'];
    const score = calculateScore(transcription, keywords);
    // 1 match out of 2 = 50%
    assert.strictEqual(score, 50);
  });

  it('should count each keyword match independently', () => {
    const transcription = 'apple';
    const keywords = ['apple', 'apple'];
    const score = calculateScore(transcription, keywords);
    assert.strictEqual(score, 100);
  });

  it('should match keywords as substrings', () => {
    const transcription = 'The generator is running';
    const keywords = ['gen', 'run'];
    const score = calculateScore(transcription, keywords);
    assert.strictEqual(score, 100);
  });

  it('should handle partial keyword matches within larger words', () => {
    const transcription = 'concatenation';
    const keywords = ['cat', 'nation'];
    const score = calculateScore(transcription, keywords);
    assert.strictEqual(score, 100);
  });

  it('should not match if substring is not present', () => {
    const transcription = 'The generator is running';
    const keywords = ['xyz', 'abc'];
    const score = calculateScore(transcription, keywords);
    assert.strictEqual(score, 0);
  });
});

describe('evaluateAnswer', () => {
  const mockQuestion: Question = {
    id: '1',
    category: 'theory',
    difficulty: 'apprentice',
    question: 'What is Ohm\'s Law?',
    answer: 'V = I * R',
    keywords: ['Voltage', 'Current', 'Resistance', 'Ohm', 'Law', 'Equation', 'Formula', 'Relationship', 'Directly', 'Inversely'] // 10 keywords for easy math
  };

  it('should return isCorrect: true when score is 100', () => {
    const transcription = 'Voltage Current Resistance Ohm Law Equation Formula Relationship Directly Inversely';
    const result = evaluateAnswer(transcription, mockQuestion);
    assert.strictEqual(result.score, 100);
    assert.strictEqual(result.isCorrect, true);
  });

  it('should return isCorrect: true when score is exactly 70', () => {
    // 7 out of 10 keywords
    const transcription = 'Voltage Current Resistance Ohm Law Equation Formula';
    const result = evaluateAnswer(transcription, mockQuestion);
    assert.strictEqual(result.score, 70);
    assert.strictEqual(result.isCorrect, true);
  });

  it('should return isCorrect: false when score is 60', () => {
    // 6 out of 10 keywords
    const transcription = 'Voltage Current Resistance Ohm Law Equation';
    const result = evaluateAnswer(transcription, mockQuestion);
    assert.strictEqual(result.score, 60);
    assert.strictEqual(result.isCorrect, false);
  });

  it('should return isCorrect: false when score is below 70 due to rounding', () => {
    const questionWith3Keywords: Question = {
      ...mockQuestion,
      keywords: ['one', 'two', 'three']
    };
    // 2 out of 3 = 67%
    const transcription = 'one two';
    const result = evaluateAnswer(transcription, questionWith3Keywords);
    assert.strictEqual(result.score, 67);
    assert.strictEqual(result.isCorrect, false);
  });

  it('should return isCorrect: true when score is above 70', () => {
    const questionWith4Keywords: Question = {
      ...mockQuestion,
      keywords: ['one', 'two', 'three', 'four']
    };
    // 3 out of 4 = 75%
    const transcription = 'one two three';
    const result = evaluateAnswer(transcription, questionWith4Keywords);
    assert.strictEqual(result.score, 75);
    assert.strictEqual(result.isCorrect, true);
  });
});
