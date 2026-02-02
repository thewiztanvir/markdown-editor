import React from "react";

export default function PreviewPane({ previewHTML, isMobile, showPreview }) {
  // Respect the `showPreview` state on all screen sizes so the header eye
  // button can toggle the preview on/off on desktop as well as mobile.
  const hidden = !showPreview ? "hidden" : "";
  return (
    <div className={`preview-pane ${hidden}`} aria-hidden={!showPreview}>
      <div
        id="preview"
        className="preview-content"
        dangerouslySetInnerHTML={{ __html: previewHTML }}
      />
    </div>
  );
}
