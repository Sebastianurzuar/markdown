import { useState } from "react";
import { marked } from "marked";

const defaultMarkdown = `
# H1 Heading

## H2 Subheading

[FreeCodeCamp](https://www.freecodecamp.org)

Inline code: \`<div></div>\`

\`\`\`
Code block
console.log("Hello world");
\`\`\`

- List item 1
- List item 2

> Blockquote

**Bold text**

![Image](https://via.placeholder.com/150)
`;

export default function App() {
  const [text, setText] = useState(defaultMarkdown);

  marked.setOptions({
    breaks: true,
  });
  return (
    <div className="container">
      <textarea
        id="editor"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <div
        id="preview"
        dangerouslySetInnerHTML={{
          __html: marked.parse(text),
        }}
      />
    </div>
  );
}
