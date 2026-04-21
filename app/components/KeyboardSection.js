"use client";
import React, { useState, useCallback, useEffect, useMemo } from "react";
import InteractiveEquation, { BLOCK_TEMPLATES } from "./InteractiveEquation";
import EquationDisplay from "./EquationDisplay";
import VirtualKeyboard from "./VirtualKeyboard";

/*
 * Block-to-LaTeX conversion
 */
function blockToLatex(block) {
  if (block.type === "text") return block.value;

  const s = block.slots;
  const sq = "\\square"; // placeholder for empty slots

  switch (block.type) {
    case "integral":
      return `\\int_{${s.lower || sq}}^{${s.upper || sq}}`;
    case "double_integral":
      return `\\iint_{${s.lower || sq}}^{${s.upper || sq}}`;
    case "contour_integral":
      return `\\oint_{${s.lower || sq}}`;
    case "sum":
      return `\\sum_{${s.lower || sq}}^{${s.upper || sq}}`;
    case "product":
      return `\\prod_{${s.lower || sq}}^{${s.upper || sq}}`;
    case "limit":
      return `\\lim_{${s.approach || sq}}`;
    case "fraction":
      return `\\frac{${s.num || sq}}{${s.den || sq}}`;
    case "sqrt":
      return `\\sqrt{${s.content || sq}}`;
    case "nthroot":
      return `\\sqrt[${s.n || sq}]{${s.content || sq}}`;
    case "derivative":
      return `\\frac{d}{d${s.var || "x"}}`;
    default:
      return "";
  }
}

function generateLatex(blocks) {
  return blocks.map(blockToLatex).join(" ");
}

let nextId = 1;

export default function KeyboardSection({ isStarted }) {
  const [showHero, setShowHero] = useState(true);
  const [heroFading, setHeroFading] = useState(false);
  const [showKeyboard, setShowKeyboard] = useState(false);

  // Block-based equation state
  const [blocks, setBlocks] = useState([]);
  const [activeSlot, setActiveSlot] = useState(null);
  // activeSlot: { blockIndex: number, slotName: string } | null

  // Transition from hero to keyboard
  useEffect(() => {
    if (isStarted && showHero) {
      setHeroFading(true);
      const timer = setTimeout(() => {
        setShowHero(false);
        setShowKeyboard(true);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isStarted, showHero]);

  // Generate LaTeX from blocks
  const latex = useMemo(() => generateLatex(blocks), [blocks]);

  // Get template slot names for a block type
  const getSlotNames = useCallback((blockType) => {
    const template = BLOCK_TEMPLATES[blockType];
    return template ? template.slotNames : [];
  }, []);

  // Navigate to next slot in current block
  const navigateNextSlot = useCallback(() => {
    if (!activeSlot) return;
    setBlocks((currentBlocks) => {
      const block = currentBlocks[activeSlot.blockIndex];
      if (!block || block.type === "text") {
        setActiveSlot(null);
        return currentBlocks;
      }
      const slotNames = getSlotNames(block.type);
      const currentIdx = slotNames.indexOf(activeSlot.slotName);
      if (currentIdx < slotNames.length - 1) {
        setActiveSlot({ blockIndex: activeSlot.blockIndex, slotName: slotNames[currentIdx + 1] });
      } else {
        setActiveSlot(null);
      }
      return currentBlocks;
    });
  }, [activeSlot, getSlotNames]);

  // Create a new structured block
  const createBlock = useCallback((templateName, prefill = {}) => {
    const template = BLOCK_TEMPLATES[templateName];
    if (!template) return;

    const newBlock = {
      id: nextId++,
      type: templateName,
      slots: {},
    };
    template.slotNames.forEach((name) => {
      newBlock.slots[name] = prefill[name] || "";
    });

    setBlocks((prev) => {
      const newBlocks = [...prev, newBlock];
      // Auto-activate first empty slot
      const firstEmpty = template.slotNames.find((n) => !newBlock.slots[n]);
      if (firstEmpty) {
        setActiveSlot({ blockIndex: newBlocks.length - 1, slotName: firstEmpty });
      }
      return newBlocks;
    });
  }, []);

  // Handle all input from keyboard
  const handleAction = useCallback((input) => {
    // BACKSPACE
    if (input === "BACKSPACE") {
      if (activeSlot) {
        setBlocks((prev) => {
          const updated = [...prev];
          const block = { ...updated[activeSlot.blockIndex] };
          const slots = { ...block.slots };
          const current = slots[activeSlot.slotName] || "";
          // Smart delete: remove full LaTeX command if at end
          const match = current.match(/\\[a-zA-Z]+\s?$/);
          if (match) {
            slots[activeSlot.slotName] = current.slice(0, current.length - match[0].length);
          } else {
            slots[activeSlot.slotName] = current.slice(0, -1);
          }
          block.slots = slots;
          updated[activeSlot.blockIndex] = block;
          return updated;
        });
      } else {
        setBlocks((prev) => {
          if (prev.length === 0) return prev;
          const last = prev[prev.length - 1];
          if (last.type === "text") {
            if (last.value.length > 1) {
              const match = last.value.match(/\\[a-zA-Z]+\s?$/);
              if (match) {
                const newVal = last.value.slice(0, last.value.length - match[0].length);
                if (newVal === "") return prev.slice(0, -1);
                return [...prev.slice(0, -1), { ...last, value: newVal }];
              }
              return [...prev.slice(0, -1), { ...last, value: last.value.slice(0, -1) }];
            }
          }
          return prev.slice(0, -1);
        });
      }
      return;
    }

    // NEXT_SLOT
    if (input === "NEXT_SLOT") {
      navigateNextSlot();
      return;
    }

    // DEACTIVATE
    if (input === "DEACTIVATE") {
      setActiveSlot(null);
      return;
    }

    // Template command — create structured block
    if (typeof input === "object" && input.template) {
      createBlock(input.template, input.prefill || {});
      return;
    }

    // Quick-insert templates
    if (typeof input === "object" && input.quickInsert) {
      switch (input.quickInsert) {
        case "definite_integral":
          createBlock("integral", { lower: "a", upper: "b" });
          // Add body text after the block is created
          setTimeout(() => {
            setBlocks((prev) => [...prev, { id: nextId++, type: "text", value: "f(x)\\,dx" }]);
            setActiveSlot(null);
          }, 0);
          break;
        case "sum_n":
          createBlock("sum", { lower: "i=1", upper: "n" });
          setTimeout(() => {
            setBlocks((prev) => [...prev, { id: nextId++, type: "text", value: "a_i" }]);
            setActiveSlot(null);
          }, 0);
          break;
        case "limit_inf":
          createBlock("limit", { approach: "x \\to \\infty" });
          break;
        case "derivative":
          createBlock("derivative", { var: "x" });
          setTimeout(() => {
            setBlocks((prev) => [...prev, { id: nextId++, type: "text", value: "f(x)" }]);
            setActiveSlot(null);
          }, 0);
          break;
        default:
          break;
      }
      return;
    }

    // Regular text input
    const text = typeof input === "string" ? input : String(input);

    if (activeSlot) {
      // Append to active slot
      setBlocks((prev) => {
        const updated = [...prev];
        if (activeSlot.blockIndex >= updated.length) return prev;
        const block = { ...updated[activeSlot.blockIndex] };
        const slots = { ...block.slots };
        slots[activeSlot.slotName] = (slots[activeSlot.slotName] || "") + text;
        block.slots = slots;
        updated[activeSlot.blockIndex] = block;
        return updated;
      });
    } else {
      // Append to end (extend last text block or create new one)
      setBlocks((prev) => {
        if (prev.length > 0 && prev[prev.length - 1].type === "text") {
          const updated = [...prev];
          updated[updated.length - 1] = {
            ...updated[updated.length - 1],
            value: updated[updated.length - 1].value + text,
          };
          return updated;
        }
        return [...prev, { id: nextId++, type: "text", value: text }];
      });
    }
  }, [activeSlot, navigateNextSlot, createBlock]);

  // Clear equation
  const handleClear = useCallback(() => {
    setBlocks([]);
    setActiveSlot(null);
  }, []);

  // Copy LaTeX
  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(latex).then(() => {
      // Could show a toast here
    });
  }, [latex]);

  // Slot click handler
  const handleSlotClick = useCallback((blockIndex, slotName) => {
    setActiveSlot({ blockIndex, slotName });
  }, []);

  // Get info about active slot for keyboard display
  const activeInfo = useMemo(() => {
    if (!activeSlot) return null;
    if (activeSlot.blockIndex >= blocks.length) return null;
    const block = blocks[activeSlot.blockIndex];
    if (!block || block.type === "text") return null;
    const template = BLOCK_TEMPLATES[block.type];
    return {
      symbol: template?.symbol || block.type,
      slotName: activeSlot.slotName,
    };
  }, [activeSlot, blocks]);

  // Keyboard view
  if (showKeyboard) {
    return (
      <div className="keyboard-wrapper">
        {/* Toolbar */}
        <div className="keyboard-toolbar">
          <h2 className="keyboard-title">Equation Editor</h2>
          <div className="keyboard-toolbar-actions">
            <button className="toolbar-btn" onClick={handleCopy} title="Copy LaTeX to clipboard">
              📋 Copy LaTeX
            </button>
            <button className="toolbar-btn toolbar-btn-danger" onClick={handleClear} title="Clear equation">
              ✕ Clear
            </button>
          </div>
        </div>

        {/* Interactive equation editor - click slots to edit */}
        <InteractiveEquation
          blocks={blocks}
          activeSlot={activeSlot}
          onSlotClick={handleSlotClick}
          onDeactivate={() => setActiveSlot(null)}
        />

        {/* KaTeX live preview */}
        <EquationDisplay latex={latex} />

        {/* Virtual keyboard */}
        <VirtualKeyboard onAction={handleAction} activeInfo={activeInfo} />
      </div>
    );
  }

  // Hero view
  return (
    <section
      className="hero-section"
      style={heroFading ? { animation: "fadeOut 0.4s ease forwards" } : undefined}
    >
      <div className="hero-orb hero-orb-1" />
      <div className="hero-orb hero-orb-2" />
      <div className="hero-orb hero-orb-3" />

      <div className="hero-badge">
        <span className="badge-dot" />
        Built for Mathematicians
      </div>

      <h1 className="hero-title">
        Start asking <span className="gradient-text">Doubts</span>
      </h1>

      <p className="hero-subtitle">
        A professional-grade mathematical keyboard with full LaTeX support.
        Type integrals, limits, summations with proper bounds — click any
        placeholder to set your own values.
      </p>

      <div className="hero-actions">
        <button
          className="btn-primary"
          onClick={() => {
            const btn = document.getElementById("keyboard-btn");
            if (btn) btn.click();
          }}
        >
          ⌨&nbsp;&nbsp;Launch Keyboard
        </button>
        <a href="#reference" className="btn-secondary">
          LaTeX Reference →
        </a>
      </div>
    </section>
  );
}
