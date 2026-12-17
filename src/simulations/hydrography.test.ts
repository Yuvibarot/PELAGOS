import { depthBelowDatum } from './hydrography';
import { getLessonsForDepartment } from '../content/registry';
import { evaluateQuestion, questionBank } from '../data/assessmentCatalog';

describe('Hydrography calculations', () => {
  it('subtracts positive water heights and adds negative heights', () => {
    expect(depthBelowDatum(24.6, 0.8)).toBeCloseTo(23.8);
    expect(depthBelowDatum(24.6, -0.8)).toBeCloseTo(25.4);
    expect(depthBelowDatum(12, 0)).toBe(12);
    expect(depthBelowDatum(0.5, 1)).toBe(-0.5);
  });

  it('recomputes each D03 numeric answer from the stated inputs', () => {
    const expected = [
      1500 * 2.4 / 2, 24.6 - 0.8, 5 * 20 / 60 * 1.852, Math.ceil(800 / (100 * 0.8)) + 1,
      1500 * 0.8 / 2, 100 * 240 / 300, Math.hypot(0.3, 0.2, 0.25, 0.15), 5 * 0.2,
      (12 + 14 + 13) / 3, 3 * 18, Math.hypot(0.2, -0.1, 0.3) / Math.sqrt(3),
    ];
    const lessons = getLessonsForDepartment('D03');
    expect(lessons).toHaveLength(expected.length);
    lessons.forEach((lesson, index) => {
      const question = questionBank.find((item) => item.lessonId === lesson.id && item.type === 'numeric')!;
      expect(Number(question.answer)).toBeCloseTo(expected[index], 2);
      expect(evaluateQuestion(question, expected[index].toFixed(2))).toBe(true);
      expect(evaluateQuestion(question, '')).toBe(false);
    });
  });

  it('keeps subjective responses separate from automatic marks', () => {
    const scenario = questionBank.find((q) => q.type === 'scenario')!;
    expect(evaluateQuestion(scenario, 'My interpretation')).toBeNull();
  });
});
