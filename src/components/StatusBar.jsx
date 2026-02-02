import React, { useEffect, useRef, useState } from "react";
import { Brand, Linkedin, Mail, External, Info } from "./icons";

export default function StatusBar({ stats, lastSaved }) {
  const year = new Date().getFullYear();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function onDocClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    if (open) document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, [open]);

  return (
    <div className="status-bar" role="contentinfo">
      <div className="status-item">
        <span id="wordCount">
          {stats.words} word{stats.words !== 1 ? "s" : ""}
        </span>
        <span id="charCount">
          {stats.chars} character{stats.chars !== 1 ? "s" : ""}
        </span>
        <span id="lineCount">
          {stats.lines} line{stats.lines !== 1 ? "s" : ""}
        </span>
      </div>

      <div className="status-item">
        <span id="lastSaved">{lastSaved}</span>
      </div>

      <div className="status-contact" ref={ref}>
        <div className="copy-wrap">
          <Brand />
          <span className="copyright">© {year} Mitab Sany</span>
        </div>

        {/* Mobile-only footer will display copyright; button removed */}

        <button
          className="contact-icon"
          aria-label="Contact"
          aria-haspopup="true"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          <Info />
        </button>

        {open && (
          <div
            className="contact-popover"
            role="dialog"
            aria-label="Contact links"
          >
            <div className="contact-links">
              <a
                href="https://linkedin.com/in/mitabsany"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin />
              </a>
              <a href="mailto:mitabsany@gmail.com" aria-label="Email">
                <Mail />
              </a>
              <a
                href="https://mitabsany.netlify.app"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Portfolio"
              >
                <External />
              </a>
            </div>

            {/* Mobile-only copyright shown as second line inside popover */}
            <div className="contact-copyright show-mobile-only">
              © {year} Mitab Sany
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
