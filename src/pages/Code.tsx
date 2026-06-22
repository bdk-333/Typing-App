import { CodeLayout } from "../components/CodeLayout";

const SAMPLE_SNIPPET = `function greet(name) {
  const message = \`Hello, \${name}!\`;
  console.log(message);
  return message;
}

greet("typist");`;

export function CodePage() {
  return (
    <CodeLayout>
      <div class="code-practice">
        <div class="code-editor-chrome">
          <div class="line-numbers" aria-hidden="true">
            {SAMPLE_SNIPPET.split("\n").map((_, index) => (
              <span>{index + 1}</span>
            ))}
          </div>
          <pre class="code-preview">
            <code>{SAMPLE_SNIPPET}</code>
          </pre>
        </div>
        <div class="code-overlay">
          <h2>Code typing mode</h2>
          <p>
            This page uses a VS Code-inspired layout. CodeMirror 6 integration with ghost text, sequential
            validation, and language presets is planned next.
          </p>
          <ul class="code-features">
            <li>Syntax-highlighted snippets</li>
            <li>Sequential typing — no arbitrary cursor jumps</li>
            <li>Python, C/C++, Java, and JavaScript presets</li>
            <li>Scores separated by language and difficulty</li>
          </ul>
        </div>
      </div>
    </CodeLayout>
  );
}
