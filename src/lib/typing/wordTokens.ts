export type WordToken = {
  text: string;
  startIndex: number;
  spaceAfter: boolean;
};

export function tokenizeWords(text: string): WordToken[] {
  const tokens: WordToken[] = [];
  const pattern = /\S+/g;
  let match = pattern.exec(text);

  while (match) {
    tokens.push({
      text: match[0],
      startIndex: match.index,
      spaceAfter: true,
    });
    match = pattern.exec(text);
  }

  if (tokens.length > 0) tokens[tokens.length - 1].spaceAfter = false;
  return tokens;
}

export function characterAtIndex(text: string, index: number): string | undefined {
  return text[index];
}
