import React from "react";

export default function EditorPane({
  content,
  setContent,
  editorRef,
  handleKeyDown,
  isMobile,
  showPreview,
}) {
  const hidden = isMobile && showPreview ? "hidden" : "";
  return (
    <div className={`editor-pane ${hidden}`}>
      <textarea
        id="editor"
        ref={editorRef}
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder={`Start writing your markdown here...\n\nTry these examples:\n# Heading 1\n## Heading 2\n**Bold text** and *italic text*\n- List item\n> Blockquote\n\`inline code\`\n[Link](url)`}
        onKeyDown={handleKeyDown}
      />
    </div>
  );
}
