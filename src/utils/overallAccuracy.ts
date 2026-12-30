// Compute the percentage of all questions answered correctly across quizzes of different lengths. Return zero when no questions were attempted.
type Quiz = { correctAnswers: number; totalQuestions: number };

export function overallAccuracy(quizzes: Quiz[]): number {
  if (!quizzes.length) return 0;
  const rates = quizzes.map(q => q.correctAnswers / q.totalQuestions);
  return 100 * rates.reduce((sum, rate) => sum + rate, 0) / rates.length;
}
