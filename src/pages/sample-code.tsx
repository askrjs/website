// Highlight the common tokens in short examples while preserving the exact
// source text for selection, clipboard copies, and server rendering.
const tokens =
  /('(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|\/\/[^\n]*|\b(?:import|from|export|function|const|let|return|await|async|if|else|type|interface|new)\b|\b[A-Za-z_$][\w$]*(?=\()|(?<=<\/?)[A-Z][\w$]*)/gu;

export function SampleCode({ code }: { code: string }) {
  return (
    <code>
      {code.split(tokens).map((part, index) => {
        if (index % 2 === 0) return part;
        if (part.startsWith('//'))
          return <span class="sample-comment">{part}</span>;
        if (part.startsWith("'") || part.startsWith('"'))
          return <span class="sample-string">{part}</span>;
        if (
          /^(?:import|from|export|function|const|let|return|await|async|if|else|type|interface|new)$/u.test(
            part
          )
        )
          return <span class="sample-keyword">{part}</span>;
        return <span class="sample-name">{part}</span>;
      })}
    </code>
  );
}
