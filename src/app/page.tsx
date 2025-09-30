"use client";

import { useState } from "react";

export default function CodeEditor() {
  const [code, setCode] = useState("<h1>Hello, Ali Ahmad!</h1>");

  return (
    <main className="editor-container">
      <h1 className="title">⚡ Ali Ahmad's Live Code Editor</h1>
      <div className="editor-grid">
        {/* Left: Code input */}
        <textarea
          className="editor"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />

        {/* Right: Live preview */}
        <iframe
          className="preview"
          srcDoc={code}
          title="Live Preview"
          sandbox="allow-scripts allow-same-origin"
        />
      </div>
    </main>
  );
}
