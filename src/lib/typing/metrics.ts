export type TypingMetrics = {
  rawWpm: number;
  netWpm: number;
  accuracy: number;
  mistakes: number;
  correctCharacters: number;
  typedCharacters: number;
};

export function calculateMetrics(
  typed: string,
  target: string,
  elapsedSeconds: number,
): TypingMetrics {
  const elapsedMinutes = Math.max(elapsedSeconds / 60, 1 / 60);
  const typedCharacters = typed.length;
  const compareLength = Math.min(typedCharacters, target.length);

  let mistakes = 0;
  for (let index = 0; index < compareLength; index += 1) {
    if (typed[index] !== target[index]) mistakes += 1;
  }

  const correctCharacters = compareLength - mistakes;
  const rawWpm = typedCharacters / 5 / elapsedMinutes;
  const netWpm = Math.max(correctCharacters / 5 / elapsedMinutes, 0);
  const accuracy = typedCharacters === 0 ? 100 : (correctCharacters / typedCharacters) * 100;

  return {
    rawWpm,
    netWpm,
    accuracy,
    mistakes,
    correctCharacters,
    typedCharacters,
  };
}
