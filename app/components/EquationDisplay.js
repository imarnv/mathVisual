"use client";
import React, { useRef, useEffect } from "react";

/*
 * EquationDisplay — Renders a KaTeX preview of the generated LaTeX string.
 * Shows the raw LaTeX code below the rendered output.
 */
export default function EquationDisplay({ latex }) {
  const displayRef = useRef(null);

  useEffect(() => {
    if (!displayRef.current) return;

    if (!latex || latex.trim() === "") {
      displayRef.current.innerHTML = "";
      return;
    }

    import("katex").then((katex) => {
      try {
        katex.default.render(latex, displayRef.current, {
          throwOnError: false,
          displayMode: true,
          trust: true,
          strict: false,
        });
      } catch {
        displayRef.current.textContent = latex;
      }
    }).catch(() => {
      if (displayRef.current) {
        displayRef.current.textContent = latex;
      }
    });
  }, [latex]);

  if (!latex || latex.trim() === "") return null;

  return (
    <div className="equation-preview">
      <div className="equation-preview-header">
        <span className="preview-label">⟡ Live Preview</span>
      </div>
      <div ref={displayRef} className="equation-katex" />
      <div className="equation-raw">
        <span className="equation-raw-label">LaTeX:</span>
        <code className="equation-raw-code">{latex}</code>
      </div>
    </div>
  );
}
