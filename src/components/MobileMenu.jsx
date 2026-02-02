import React from "react";
import { Download, Trash, Keyboard, Moon } from "./icons";

export default function MobileMenu({
  isOpen,
  onClose,
  onShortcuts,
  onDownload,
  onClear,
  onToggleTheme,
}) {
  if (!isOpen) return null;
  return (
    <div className="mobile-menu" onClick={(e) => e.stopPropagation()}>
      <button className="mobile-menu-btn" onClick={onShortcuts}>
        <Keyboard /> <span>Shortcuts</span>
      </button>
      <button className="mobile-menu-btn" onClick={onDownload}>
        <Download /> <span>Download</span>
      </button>
      <button className="mobile-menu-btn" onClick={onClear}>
        <Trash /> <span>Clear</span>
      </button>
      <button className="mobile-menu-btn" onClick={onToggleTheme}>
        <Moon /> <span>Toggle Theme</span>
      </button>
    </div>
  );
}
