"use client";
import React, { useState } from "react";

/*
 * VirtualKeyboard — Math & ABC keyboard.
 *
 * Math keys send either:
 *   { template: "integral" }  — for structured blocks with editable slots
 *   { text: "\\alpha " }      — for plain LaTeX text insertion
 *
 * ABC keys send plain text strings.
 * Special keys: "BACKSPACE", "NEXT_SLOT", " " (space)
 */

const MATH_CATEGORIES = {
  "Calculus": [
    { label: "∫",    action: { template: "integral" },         desc: "\\int — Integral with bounds" },
    { label: "∬",    action: { template: "double_integral" },  desc: "\\iint — Double integral" },
    { label: "∮",    action: { template: "contour_integral" }, desc: "\\oint — Contour integral" },
    { label: "∂",    action: { text: "\\partial " },           desc: "\\partial" },
    { label: "∇",    action: { text: "\\nabla " },             desc: "\\nabla — Gradient" },
    { label: "lim",  action: { template: "limit" },            desc: "\\lim — Limit" },
    { label: "d/dx", action: { template: "derivative" },       desc: "\\frac{d}{dx} — Derivative" },
    { label: "∞",    action: { text: "\\infty " },             desc: "\\infty — Infinity" },
  ],
  "Sums": [
    { label: "∑",  action: { template: "sum" },         desc: "\\sum — Summation with bounds" },
    { label: "∏",  action: { template: "product" },     desc: "\\prod — Product with bounds" },
    { label: "⋃",  action: { text: "\\bigcup " },       desc: "\\bigcup — Union" },
    { label: "⋂",  action: { text: "\\bigcap " },       desc: "\\bigcap — Intersection" },
  ],
  "Structure": [
    { label: "a/b",   action: { template: "fraction" },           desc: "\\frac{a}{b} — Fraction" },
    { label: "√",     action: { template: "sqrt" },               desc: "\\sqrt{} — Square root" },
    { label: "ⁿ√",    action: { template: "nthroot" },            desc: "\\sqrt[n]{} — nth root" },
    { label: "xⁿ",    action: { text: "^{}" },                    desc: "^{} — Superscript" },
    { label: "xₙ",    action: { text: "_{}" },                    desc: "_{} — Subscript" },
    { label: "( )",   action: { text: "\\left( \\right)" },       desc: "Parentheses" },
    { label: "[ ]",   action: { text: "\\left[ \\right]" },       desc: "Brackets" },
    { label: "{ }",   action: { text: "\\left\\{ \\right\\}" },   desc: "Braces" },
  ],
  "Trig": [
    { label: "sin",  action: { text: "\\sin " },  desc: "\\sin" },
    { label: "cos",  action: { text: "\\cos " },  desc: "\\cos" },
    { label: "tan",  action: { text: "\\tan " },  desc: "\\tan" },
    { label: "sec",  action: { text: "\\sec " },  desc: "\\sec" },
    { label: "csc",  action: { text: "\\csc " },  desc: "\\csc" },
    { label: "cot",  action: { text: "\\cot " },  desc: "\\cot" },
    { label: "log",  action: { text: "\\log " },  desc: "\\log" },
    { label: "ln",   action: { text: "\\ln " },   desc: "\\ln" },
    { label: "exp",  action: { text: "\\exp " },  desc: "\\exp" },
  ],
  "Greek": [
    { label: "α", action: { text: "\\alpha " },   desc: "\\alpha" },
    { label: "β", action: { text: "\\beta " },    desc: "\\beta" },
    { label: "γ", action: { text: "\\gamma " },   desc: "\\gamma" },
    { label: "δ", action: { text: "\\delta " },   desc: "\\delta" },
    { label: "ε", action: { text: "\\epsilon " }, desc: "\\epsilon" },
    { label: "θ", action: { text: "\\theta " },   desc: "\\theta" },
    { label: "λ", action: { text: "\\lambda " },  desc: "\\lambda" },
    { label: "μ", action: { text: "\\mu " },      desc: "\\mu" },
    { label: "π", action: { text: "\\pi " },      desc: "\\pi" },
    { label: "σ", action: { text: "\\sigma " },   desc: "\\sigma" },
    { label: "φ", action: { text: "\\phi " },     desc: "\\phi" },
    { label: "ω", action: { text: "\\omega " },   desc: "\\omega" },
    { label: "Δ", action: { text: "\\Delta " },   desc: "\\Delta" },
    { label: "Σ", action: { text: "\\Sigma " },   desc: "\\Sigma" },
    { label: "Ω", action: { text: "\\Omega " },   desc: "\\Omega" },
  ],
  "Operators": [
    { label: "+",  action: { text: "+" },              desc: "+" },
    { label: "−",  action: { text: "-" },              desc: "-" },
    { label: "×",  action: { text: "\\times " },       desc: "\\times" },
    { label: "÷",  action: { text: "\\div " },         desc: "\\div" },
    { label: "±",  action: { text: "\\pm " },          desc: "\\pm" },
    { label: "=",  action: { text: "=" },              desc: "=" },
    { label: "≠",  action: { text: "\\neq " },         desc: "\\neq" },
    { label: "≤",  action: { text: "\\leq " },         desc: "\\leq" },
    { label: "≥",  action: { text: "\\geq " },         desc: "\\geq" },
    { label: "≈",  action: { text: "\\approx " },      desc: "\\approx" },
    { label: "∈",  action: { text: "\\in " },          desc: "\\in" },
    { label: "→",  action: { text: "\\to " },          desc: "\\to" },
    { label: "⇒",  action: { text: "\\Rightarrow " },  desc: "\\Rightarrow" },
    { label: "∀",  action: { text: "\\forall " },      desc: "\\forall" },
    { label: "∃",  action: { text: "\\exists " },      desc: "\\exists" },
    { label: "∴",  action: { text: "\\therefore " },   desc: "\\therefore" },
  ],
};

const ENGLISH_KEYS = [
  ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"],
  ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
  ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
  ["Shift", "z", "x", "c", "v", "b", "n", "m", "⌫"],
  ["Space"],
];

const CATEGORY_NAMES = Object.keys(MATH_CATEGORIES);

export default function VirtualKeyboard({ onAction, activeInfo }) {
  const [mode, setMode] = useState("math");
  const [shifted, setShifted] = useState(false);
  const [activeCategory, setActiveCategory] = useState(CATEGORY_NAMES[0]);
  const [tooltip, setTooltip] = useState(null);

  const handleMathKey = (item) => {
    if (item.action.template) {
      onAction({ template: item.action.template });
    } else if (item.action.text) {
      onAction(item.action.text);
    }
  };

  const handleAbcKey = (key) => {
    if (key === "Shift") {
      setShifted((p) => !p);
    } else if (key === "⌫") {
      onAction("BACKSPACE");
    } else if (key === "Space") {
      onAction(" ");
    } else {
      const output = shifted ? key.toUpperCase() : key;
      onAction(output);
      if (shifted) setShifted(false);
    }
  };

  const getAbcKeyClass = (key) => {
    const classes = ["key", "key-lg"];
    if (["Shift", "⌫"].includes(key)) classes.push("key-special");
    if (key === "⌫") classes.push("key-back");
    if (key === "Space") classes.push("key-space");
    if (key === "Shift" && shifted) classes.push("key-active");
    return classes.join(" ");
  };

  return (
    <div className="keyboard-container keyboard-lg">
      {/* Active slot indicator */}
      {activeInfo && (
        <div className="active-slot-info">
          <span>Editing: <strong className="info-symbol">{activeInfo.symbol}</strong> → <em>{activeInfo.slotName}</em></span>
          <button className="next-slot-btn" onClick={() => onAction("NEXT_SLOT")}>
            Next slot →
          </button>
          <button className="deactivate-btn" onClick={() => onAction("DEACTIVATE")}>
            Done ✓
          </button>
        </div>
      )}

      {/* Mode Tabs + Category Navigation */}
      <div className="keyboard-header">
        <div className="keyboard-header-top">
          <div className="keyboard-tabs">
            <button
              className={`keyboard-tab ${mode === "math" ? "keyboard-tab-active" : ""}`}
              onClick={() => setMode("math")}
            >
              <span className="tab-icon">➗</span> Math
            </button>
            <button
              className={`keyboard-tab ${mode === "abc" ? "keyboard-tab-active" : ""}`}
              onClick={() => setMode("abc")}
            >
              <span className="tab-icon">🔤</span> ABC
            </button>
          </div>
        </div>

        {mode === "math" && (
          <div className="keyboard-categories">
            {CATEGORY_NAMES.map((cat) => (
              <button
                key={cat}
                className={`category-btn ${activeCategory === cat ? "category-btn-active" : ""}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Tooltip */}
      {tooltip && (
        <div className="key-tooltip-bar">
          <code>{tooltip}</code>
        </div>
      )}

      {/* Math Mode */}
      {mode === "math" && (
        <>
          <div className="keyboard-math-grid">
            {MATH_CATEGORIES[activeCategory].map((item, idx) => (
              <button
                key={idx}
                className={`key key-lg ${item.action.template ? "key-template" : "key-math"}`}
                onClick={() => handleMathKey(item)}
                onMouseEnter={() => setTooltip(item.desc)}
                onMouseLeave={() => setTooltip(null)}
                title={item.desc}
              >
                {item.label}
              </button>
            ))}
            <button
              className="key key-lg key-special key-back"
              onClick={() => onAction("BACKSPACE")}
              title="Backspace"
            >
              ⌫
            </button>
            <button
              className="key key-lg key-space"
              onClick={() => onAction(" ")}
              title="Space"
            >
              Space
            </button>
          </div>

          {/* Quick-insert bar */}
          <div className="quick-insert-bar">
            <span className="quick-label">Templates:</span>
            <button
              className="quick-btn"
              onClick={() => onAction({ quickInsert: "definite_integral" })}
              title="∫₀¹ f(x)dx — Definite integral"
            >
              ∫ₐᵇ f(x)dx
            </button>
            <button
              className="quick-btn"
              onClick={() => onAction({ quickInsert: "sum_n" })}
              title="∑ᵢ₌₁ⁿ aᵢ — Sum from 1 to n"
            >
              ∑ᵢ₌₁ⁿ aᵢ
            </button>
            <button
              className="quick-btn"
              onClick={() => onAction({ quickInsert: "limit_inf" })}
              title="lim x→∞ — Limit at infinity"
            >
              lim x→∞
            </button>
            <button
              className="quick-btn"
              onClick={() => onAction({ quickInsert: "derivative" })}
              title="d/dx f(x) — Derivative"
            >
              d/dx f(x)
            </button>
          </div>
        </>
      )}

      {/* ABC Mode */}
      {mode === "abc" && (
        <div className="keyboard-rows">
          {ENGLISH_KEYS.map((row, rowIndex) => (
            <div key={rowIndex} className="keyboard-row">
              {row.map((key) => (
                <button
                  key={key}
                  className={getAbcKeyClass(key)}
                  onClick={() => handleAbcKey(key)}
                >
                  {key === "Shift" ? (shifted ? "⬆" : "⇧") : key === "Space" ? "Space" : shifted ? key.toUpperCase() : key}
                </button>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
