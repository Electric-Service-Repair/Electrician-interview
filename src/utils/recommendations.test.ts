import { describe, it } from 'node:test';
import assert from 'node:assert';
import { getRecommendation } from './recommendations.ts';
import type { Category } from '../types.ts';

describe('getRecommendation', () => {
  it('should return specific recommendation for NEC code', () => {
    const result = getRecommendation('NEC code');
    assert.strictEqual(result, 'Review NFPA 70 Articles related to your missed questions. Focus on grounding and bonding.');
  });

  it('should return specific recommendation for theory', () => {
    const result = getRecommendation('theory');
    assert.strictEqual(result, 'Brush up on Ohms Law and complex circuit calculations.');
  });

  it('should return specific recommendation for safety', () => {
    const result = getRecommendation('safety');
    assert.strictEqual(result, 'Re-read OSHA standards and NFPA 70E requirements.');
  });

  it('should return specific recommendation for troubleshooting', () => {
    const result = getRecommendation('troubleshooting');
    assert.strictEqual(result, 'Practice diagnostic flowcharts and testing equipment usage.');
  });

  it('should return default recommendation for practical', () => {
    const category: Category = 'practical';
    const result = getRecommendation(category);
    assert.strictEqual(result, `Keep practicing ${category} questions to improve your score.`);
  });

  it('should return default recommendation for management', () => {
    const category: Category = 'management';
    const result = getRecommendation(category);
    assert.strictEqual(result, `Keep practicing ${category} questions to improve your score.`);
  });

  it('should return default recommendation for behavioral', () => {
    const category: Category = 'behavioral';
    const result = getRecommendation(category);
    assert.strictEqual(result, `Keep practicing ${category} questions to improve your score.`);
  });

  it('should return default recommendation for scenario', () => {
    const category: Category = 'scenario';
    const result = getRecommendation(category);
    assert.strictEqual(result, `Keep practicing ${category} questions to improve your score.`);
  });
});
