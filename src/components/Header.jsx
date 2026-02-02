import React from "react";
import MobileMenu from "./MobileMenu";
import { Moon, Menu, Eye, Download } from "./icons";

export default function Header({
  toggleTheme,
  setShowModal,
  downloadMarkdown,
  clearEditor,
  setMobileMenuOpen,
  mobileMenuOpen,
  setShowPreview,
  showPreview,
  isMobile,
}) {
  return (
    <header>
      <div className="logo">
        Mark<span>down</span>
      </div>
      <div className="header-actions">
        <button
          className="btn btn-icon"
          onClick={toggleTheme}
          title="Toggle Dark Mode"
          aria-label="Toggle theme"
        >
          <Moon />
        </button>

        <div className="right-actions">
          <button
            className="btn hide-mobile"
            onClick={() => setShowModal(true)}
            aria-label="Show shortcuts"
          >
            Shortcuts
          </button>
          <button
            className="btn hide-mobile"
            onClick={downloadMarkdown}
            aria-label="Download markdown"
          >
            <Download /> <span className="hide-mobile">Download</span>
          </button>
          <button
            className="btn btn-primary hide-mobile"
            onClick={clearEditor}
            aria-label="Clear editor"
          >
            Clear
          </button>

          <button
            className="btn btn-icon show-mobile-only"
            onClick={(e) => {
              e.stopPropagation();
              setMobileMenuOpen((prev) => !prev);
            }}
            title="Menu"
            aria-label="Open menu"
          >
            <Menu />
          </button>

          <button
            className="btn btn-icon"
            onClick={() => setShowPreview((prev) => !prev)}
            title="Toggle Preview"
            aria-label="Toggle preview"
          >
            <Eye />
          </button>
        </div>
      </div>

      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onShortcuts={() => {
          setShowModal(true);
          setMobileMenuOpen(false);
        }}
        onDownload={() => {
          downloadMarkdown();
          setMobileMenuOpen(false);
        }}
        onClear={() => {
          clearEditor();
          setMobileMenuOpen(false);
        }}
        onToggleTheme={() => {
          toggleTheme();
          setMobileMenuOpen(false);
        }}
      />
    </header>
  );
}
