import React from "react";
import { Moon, Keyboard, BoldIcon, ItalicIcon } from "./icons";

export default function MobileToolbar({
  showPreview,
  setShowPreview,
  wrapSelection,
  toggleTheme,
  setShowModal,
}) {
  return (
    <div className="mobile-toolbar" role="toolbar" aria-label="Mobile toolbar">
      <button
        className={`mobile-btn ${!showPreview ? "active" : ""}`}
        onClick={() => setShowPreview(false)}
        aria-label="Editor view"
      >
        Editor
      </button>
      <button
        className={`mobile-btn ${showPreview ? "active" : ""}`}
        onClick={() => setShowPreview(true)}
        aria-label="Preview view"
      >
        Preview
      </button>
      <button
        className="mobile-btn"
        onClick={() => wrapSelection("**", "**")}
        aria-label="Bold"
      >
        <BoldIcon />
      </button>
      <button
        className="mobile-btn"
        onClick={() => wrapSelection("*", "*")}
        aria-label="Italic"
      >
        <ItalicIcon />
      </button>
      <button
        className="mobile-btn"
        onClick={toggleTheme}
        aria-label="Toggle theme"
      >
        <Moon />
      </button>
      <button
        className="mobile-btn"
        onClick={() => setShowModal(true)}
        aria-label="Shortcuts"
      >
        <Keyboard />
      </button>
    </div>
  );
}
