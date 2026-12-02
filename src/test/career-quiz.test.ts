import { describe, expect, it } from 'vitest';
import { quizQuestions, scoreQuiz } from '@/lib/career-quiz';

describe('Career Overview quiz scoring', () => {
  it('counts one point per correct answer', () => {
    const allRight = Object.fromEntries(quizQuestions.map((q, i) => [i, q.correct]));
    expect(scoreQuiz(allRight)).toBe(3);
  });
  it('gives no points for wrong or missing answers', () => {
    const q0 = quizQuestions[0]!;
    expect(scoreQuiz({ 0: (q0.correct + 1) % q0.options.length })).toBe(0);
  });
});
