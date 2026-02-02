import React from "react";

export default function MobileFooter() {
  const year = new Date().getFullYear();
  return (
    <footer
      className="mobile-footer show-mobile-only"
      role="contentinfo"
      aria-hidden={false}
    >
      <div className="mobile-footer-inner">© {year} Mitab Sany</div>
    </footer>
  );
}
