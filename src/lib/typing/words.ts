const WORDS = [
  "time", "year", "people", "way", "day", "man", "thing", "woman", "life", "child",
  "world", "school", "state", "family", "student", "group", "country", "problem",
  "hand", "part", "place", "case", "week", "company", "system", "program", "question",
  "work", "government", "number", "night", "point", "home", "water", "room", "mother",
  "area", "money", "story", "fact", "month", "lot", "right", "study", "book", "eye",
  "job", "word", "business", "issue", "side", "kind", "head", "house", "service",
  "friend", "father", "power", "hour", "game", "line", "end", "member", "law", "car",
  "city", "community", "name", "president", "team", "minute", "idea", "kid", "body",
  "information", "back", "parent", "face", "others", "level", "office", "door", "health",
  "person", "art", "war", "history", "party", "result", "change", "morning", "reason",
  "research", "girl", "guy", "moment", "air", "teacher", "force", "education", "foot",
  "boy", "age", "policy", "process", "music", "market", "sense", "nation", "plan",
  "college", "interest", "death", "experience", "effect", "use", "class", "control",
  "care", "field", "development", "role", "effort", "rate", "heart", "drug", "show",
  "leader", "light", "voice", "wife", "police", "mind", "price", "report", "decision",
  "son", "view", "relationship", "teacher", "practice", "type", "value", "paper",
  "model", "figure", "data", "focus", "skill", "design", "build", "create", "learn",
  "write", "read", "think", "move", "start", "keep", "help", "turn", "play", "run",
  "open", "close", "feel", "talk", "ask", "work", "seem", "try", "call", "need",
  "become", "leave", "put", "mean", "set", "follow", "stop", "grow", "hold", "bring",
  "happen", "write", "provide", "sit", "stand", "lose", "pay", "meet", "include",
  "continue", "set", "learn", "change", "lead", "understand", "watch", "follow",
  "stop", "create", "speak", "read", "allow", "add", "spend", "grow", "open", "walk",
  "win", "offer", "remember", "love", "consider", "appear", "buy", "wait", "serve",
  "die", "send", "expect", "build", "stay", "fall", "cut", "reach", "kill", "remain",
  "typing", "speed", "accuracy", "keyboard", "finger", "rhythm", "flow", "focus",
  "deliberate", "practice", "baseline", "progress", "muscle", "memory", "pattern",
];

export const QUOTES = [
  "The only way to do great work is to love what you do.",
  "Simplicity is the ultimate sophistication.",
  "Focus on being productive instead of busy.",
  "Typing speed grows when practice becomes deliberate.",
  "Stay loose, look ahead, and let the next word arrive before your fingers ask for it.",
];

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy;
}

export function generateWords(count: number): string {
  const pool = shuffle(WORDS);
  const selected: string[] = [];
  for (let index = 0; index < count; index += 1) {
    selected.push(pool[index % pool.length]);
  }
  return selected.join(" ");
}

export function randomQuote(): string {
  return QUOTES[Math.floor(Math.random() * QUOTES.length)];
}

export function orientationText(): string {
  return generateWords(80);
}

export type TestFormat = "time" | "words" | "quote";

export type TestConfig = {
  format: TestFormat;
  timeSeconds: number;
  wordCount: number;
};

export function buildTargetText(config: TestConfig): string {
  if (config.format === "quote") return randomQuote();
  if (config.format === "words") return generateWords(config.wordCount);
  return generateWords(200);
}
