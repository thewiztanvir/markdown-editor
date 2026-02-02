import React from "react";

export default function ShortcutsModal({ show, onClose }) {
  if (!show) return null;
  return (
    <div className="modal-overlay active" onClick={onClose}>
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
  );
}
