import React, { useEffect, useRef, useState } from "react";
import { marked } from "marked";

import Header from "./components/Header";
import Toolbar from "./components/Toolbar";
import EditorPane from "./components/EditorPane";
import PreviewPane from "./components/PreviewPane";
import StatusBar from "./components/StatusBar";
import ShortcutsModal from "./components/ShortcutsModal";
import MobileToolbar from "./components/MobileToolbar";
import MobileFooter from "./components/MobileFooter";

export default function App() {
  const [content, setContent] = useState("");
  const [previewHTML, setPreviewHTML] = useState("");
  const [theme, setTheme] = useState("light");
  const [lastSaved, setLastSaved] = useState("Not saved");
  const [showModal, setShowModal] = useState(false);
  const [showPreview, setShowPreview] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const editorRef = useRef(null);
  const saveTimeout = useRef(null);

  // Initialize marked
  marked.setOptions({
    breaks: true,
    gfm: true,
    headerIds: true,
    mangle: false,
  });

  useEffect(() => {
    // Load content and theme from localStorage
    const saved = localStorage.getItem("markdownContent");
    const savedTheme = localStorage.getItem("theme");
    if (saved) setContent(saved);
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.setAttribute("data-theme", savedTheme);
    }
  }, []);

  useEffect(() => {
    setPreviewHTML(marked.parse(content));
    updateStats();

    // Debounced auto-save
    clearTimeout(saveTimeout.current);
    saveTimeout.current = setTimeout(() => {
      saveToStorage();
    }, 1000);

    return () => clearTimeout(saveTimeout.current);
  }, [content]);

  // Stats state (derived via refs for simplicity)
  const [stats, setStats] = useState({ words: 0, chars: 0, lines: 0 });
  function updateStats() {
    const text = content;
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const chars = text.length;
    const lines = text.split("\n").length;
    setStats({ words, chars, lines });
  }

  function saveToStorage() {
    localStorage.setItem("markdownContent", content);
    const now = new Date();
    const timeStr = now.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
    setLastSaved(`Saved at ${timeStr}`);
  }

  function insertMarkdown(syntax) {
    const el = editorRef.current;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const text = el.value;

    const newValue = text.substring(0, start) + syntax + text.substring(end);
    setContent(newValue);

    // set cursor position after state update (use setTimeout)
    setTimeout(() => {
      el.selectionStart = el.selectionEnd = start + syntax.length;
      el.focus();
    }, 0);
  }

  function wrapSelection(before, after) {
    const el = editorRef.current;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const text = el.value;
    const selected = text.substring(start, end);

    if (selected) {
      const replacement = before + selected + after;
      const newValue =
        text.substring(0, start) + replacement + text.substring(end);
      setContent(newValue);
      setTimeout(() => {
        el.selectionStart = start + before.length;
        el.selectionEnd = end + before.length;
        el.focus();
      }, 0);
    } else {
      insertMarkdown(before + after);
      setTimeout(() => {
        el.selectionStart = el.selectionEnd = start + before.length;
      }, 0);
    }
  }

  function toggleTheme() {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
  }

  function downloadMarkdown() {
    const blob = new Blob([content], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const date = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `markdown-${date}.md`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function clearEditor() {
    if (
      content.trim() === "" ||
      window.confirm("Are you sure you want to clear all content?")
    ) {
      setContent("");
      saveToStorage();
    }
  }

  // Keyboard handlers
  function handleKeyDown(e) {
    // Ctrl/Cmd + B
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "b") {
      e.preventDefault();
      wrapSelection("**", "**");
    }
    // Ctrl/Cmd + I
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "i") {
      e.preventDefault();
      wrapSelection("*", "*");
    }
    // Ctrl/Cmd + S
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
      e.preventDefault();
      saveToStorage();
    }
    // Ctrl/Cmd + D
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "d") {
      e.preventDefault();
      downloadMarkdown();
    }
    // Ctrl/Cmd + Shift + T
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "t") {
      e.preventDefault();
      toggleTheme();
    }
    // Ctrl/Cmd + / => show shortcuts
    if ((e.ctrlKey || e.metaKey) && e.key === "/") {
      e.preventDefault();
      setShowModal(true);
    }
    // Ctrl/Cmd + Shift + K => clear
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "k") {
      e.preventDefault();
      clearEditor();
    }
    // Tab => insert 2 spaces
    if (e.key === "Tab") {
      e.preventDefault();
      insertMarkdown("  ");
    }
  }

  // Close modal on Escape
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") setShowModal(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // Responsive: detect mobile and set initial preview state
  useEffect(() => {
    function handleResize() {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      setShowPreview(!mobile);
      if (!mobile) setMobileMenuOpen(false);
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Close mobile menu when clicking outside
  useEffect(() => {
    function onDocClick() {
      setMobileMenuOpen(false);
    }
    if (mobileMenuOpen) document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, [mobileMenuOpen]);

  return (
    <div className="container">
      <Header
        toggleTheme={toggleTheme}
        setShowModal={setShowModal}
        downloadMarkdown={downloadMarkdown}
        clearEditor={clearEditor}
        setMobileMenuOpen={setMobileMenuOpen}
        mobileMenuOpen={mobileMenuOpen}
        setShowPreview={setShowPreview}
        showPreview={showPreview}
        isMobile={isMobile}
      />

      <Toolbar insertMarkdown={insertMarkdown} wrapSelection={wrapSelection} />

      <div className="editor-container">
        <EditorPane
          content={content}
          setContent={setContent}
          editorRef={editorRef}
          handleKeyDown={handleKeyDown}
          isMobile={isMobile}
          showPreview={showPreview}
        />

        <PreviewPane
          previewHTML={previewHTML}
          isMobile={isMobile}
          showPreview={showPreview}
        />
      </div>

      {isMobile && (
        <MobileToolbar
          showPreview={showPreview}
          setShowPreview={setShowPreview}
          wrapSelection={wrapSelection}
          toggleTheme={toggleTheme}
          setShowModal={setShowModal}
        />
      )}

      <StatusBar stats={stats} lastSaved={lastSaved} />

      <ShortcutsModal show={showModal} onClose={() => setShowModal(false)} />

      {showModal && (
        <div
          className="modal-overlay active"
          onClick={() => setShowModal(false)}
        >
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Keyboard Shortcuts</h2>
            <div className="shortcuts-grid">
              <div className="shortcut-item">
                <span className="shortcut-desc">Bold</span>
                <div className="shortcut-keys">
                  <span className="key">Ctrl</span>
                  <span className="key">B</span>
                </div>
              </div>
              <div className="shortcut-item">
                <span className="shortcut-desc">Italic</span>
                <div className="shortcut-keys">
                  <span className="key">Ctrl</span>
                  <span className="key">I</span>
                </div>
              </div>
              <div className="shortcut-item">
                <span className="shortcut-desc">Save</span>
                <div className="shortcut-keys">
                  <span className="key">Ctrl</span>
                  <span className="key">S</span>
                </div>
              </div>
              <div className="shortcut-item">
                <span className="shortcut-desc">Download</span>
                <div className="shortcut-keys">
                  <span className="key">Ctrl</span>
                  <span className="key">D</span>
                </div>
              </div>
              <div className="shortcut-item">
                <span className="shortcut-desc">Toggle Dark Mode</span>
                <div className="shortcut-keys">
                  <span className="key">Ctrl</span>
                  <span className="key">Shift</span>
                  <span className="key">T</span>
                </div>
              </div>
              <div className="shortcut-item">
                <span className="shortcut-desc">Show Shortcuts</span>
                <div className="shortcut-keys">
                  <span className="key">Ctrl</span>
                  <span className="key">/</span>
                </div>
              </div>
              <div className="shortcut-item">
                <span className="shortcut-desc">Clear Editor</span>
                <div className="shortcut-keys">
                  <span className="key">Ctrl</span>
                  <span className="key">Shift</span>
                  <span className="key">K</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Mobile-only centered footer component */}
      <MobileFooter />
    </div>
  );
}
