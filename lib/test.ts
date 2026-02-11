import questions from '@/data/questions.json';
import resultDefinitions from '@/data/results.json';

export type CategoryKey = 'anxiety' | 'overthinking' | 'validation' | 'burnout';

export type Scores = Record<CategoryKey, number>;

export function calculateScores(answers: Record<number, number>): Scores {
  const base: Scores = { anxiety: 0, overthinking: 0, validation: 0, burnout: 0 };

  for (const q of questions) {
    const answer = answers[q.id] || 0;
    for (const [category, weight] of Object.entries(q.weights)) {
      base[category as CategoryKey] += answer * Number(weight);
    }
  }
  return base;
}

export function rankTypes(scores: Scores) {
  return Object.entries(scores)
    .sort((a, b) => b[1] - a[1])
    .map(([key]) => resultDefinitions.find((r) => r.key === key)!)
    .filter(Boolean);
}
