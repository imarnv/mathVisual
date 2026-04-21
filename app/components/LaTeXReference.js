"use client";
import React from "react";

const LATEX_REFERENCE = [
  { category: "Integrals", items: [
    { cmd: "\\int", desc: "Integral", example: "\\int f(x)\\,dx" },
    { cmd: "\\int_{a}^{b}", desc: "Definite integral with bounds", example: "\\int_{0}^{1} x^2\\,dx" },
    { cmd: "\\iint", desc: "Double integral", example: "\\iint f(x,y)\\,dA" },
    { cmd: "\\oint", desc: "Contour integral", example: "\\oint \\vec{F}\\cdot d\\vec{r}" },
  ]},
  { category: "Limits & Sums", items: [
    { cmd: "\\lim_{x \\to a}", desc: "Limit as x approaches a", example: "\\lim_{x \\to 0} \\frac{\\sin x}{x}" },
    { cmd: "\\sum_{i=1}^{n}", desc: "Summation with bounds", example: "\\sum_{i=1}^{n} i^2" },
    { cmd: "\\prod_{i=1}^{n}", desc: "Product with bounds", example: "\\prod_{i=1}^{n} a_i" },
  ]},
  { category: "Fractions & Roots", items: [
    { cmd: "\\frac{a}{b}", desc: "Fraction", example: "\\frac{x+1}{x-1}" },
    { cmd: "\\sqrt{x}", desc: "Square root", example: "\\sqrt{x^2 + y^2}" },
    { cmd: "\\sqrt[n]{x}", desc: "nth root", example: "\\sqrt[3]{8} = 2" },
  ]},
  { category: "Subscript & Superscript", items: [
    { cmd: "x_{n}", desc: "Subscript (lower bound)", example: "a_{n} = a_{n-1} + d" },
    { cmd: "x^{n}", desc: "Superscript (upper bound / power)", example: "e^{i\\pi} + 1 = 0" },
    { cmd: "x_{i}^{2}", desc: "Both sub and superscript", example: "\\sum_{i=1}^{n} x_{i}^{2}" },
  ]},
  { category: "Derivatives", items: [
    { cmd: "\\frac{d}{dx}", desc: "Derivative", example: "\\frac{d}{dx}[x^n] = nx^{n-1}" },
    { cmd: "\\frac{\\partial}{\\partial x}", desc: "Partial derivative", example: "\\frac{\\partial f}{\\partial x}" },
    { cmd: "\\nabla", desc: "Gradient / Del operator", example: "\\nabla f = \\langle f_x, f_y \\rangle" },
  ]},
];

export default function LaTeXReference() {
  return (
    <div className="latex-reference">
      <div className="latex-reference-header">
        <h3>📖 LaTeX Reference Guide</h3>
        <p>Symbols and commands used in this keyboard — hover over any key for its LaTeX code</p>
      </div>
      <div className="latex-reference-grid">
        {LATEX_REFERENCE.map((section) => (
          <div key={section.category} className="latex-ref-card">
            <h4>{section.category}</h4>
            <div className="latex-ref-items">
              {section.items.map((item) => (
                <div key={item.cmd} className="latex-ref-item">
                  <code className="latex-ref-cmd">{item.cmd}</code>
                  <span className="latex-ref-desc">{item.desc}</span>
                  <code className="latex-ref-example">{item.example}</code>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
