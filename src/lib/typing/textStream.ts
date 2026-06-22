import { generateWords } from "./words";

const WORD_CHUNK = 50;
const WORD_BUFFER = 80;

export function initialTimedText(): string {
  return generateWords(WORD_CHUNK);
}

export function extendTextIfNeeded(currentText: string, typedLength: number): string {
  if (typedLength < currentText.length && typedLength < currentText.length - WORD_BUFFER) {
    return currentText;
  }
  const extra = generateWords(WORD_CHUNK);
  const spacer = currentText.endsWith(" ") ? "" : " ";
  return `${currentText}${spacer}${extra}`;
}
