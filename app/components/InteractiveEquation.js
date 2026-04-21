"use client";
import React from "react";

/*
 * InteractiveEquation — Renders equation blocks with clickable/editable slots.
 *
 * Each structured block (integral, sum, etc.) shows its symbol with
 * dashed-border placeholder slots for upper/lower bounds. Clicking a
 * slot activates it for keyboard input.
 */

const BLOCK_TEMPLATES = {
  integral:         { symbol: "∫",   slotNames: ["lower", "upper"], placeholders: { lower: "lower", upper: "upper" } },
  double_integral:  { symbol: "∬",   slotNames: ["lower", "upper"], placeholders: { lower: "lower", upper: "upper" } },
  contour_integral: { symbol: "∮",   slotNames: ["lower"],          placeholders: { lower: "C" } },
  sum:              { symbol: "∑",   slotNames: ["lower", "upper"], placeholders: { lower: "i=1", upper: "n" } },
  product:          { symbol: "∏",   slotNames: ["lower", "upper"], placeholders: { lower: "i=1", upper: "n" } },
  limit:            { symbol: "lim", slotNames: ["approach"],        placeholders: { approach: "x → ∞" } },
  fraction:         { symbol: null,  slotNames: ["num", "den"],     placeholders: { num: "num", den: "den" } },
  sqrt:             { symbol: "√",   slotNames: ["content"],         placeholders: { content: "expr" } },
  nthroot:          { symbol: "√",   slotNames: ["n", "content"],   placeholders: { n: "n", content: "expr" } },
  derivative:       { symbol: null,  slotNames: ["var"],             placeholders: { var: "x" } },
};

function SlotSpan({ block, blockIndex, slotName, activeSlot, onSlotClick, className = "" }) {
  const template = BLOCK_TEMPLATES[block.type];
  const value = block.slots[slotName];
  const isActive = activeSlot?.blockIndex === blockIndex && activeSlot?.slotName === slotName;
  const placeholder = template?.placeholders?.[slotName] || "?";

  return (
    <span
      className={`slot ${className} ${isActive ? "slot-active" : ""}`}
      onClick={(e) => { e.stopPropagation(); onSlotClick(blockIndex, slotName); }}
      title={`Click to edit ${slotName}`}
    >
      {value ? (
        <span className="slot-value">{value}</span>
      ) : (
        <span className="slot-ph">{placeholder}</span>
      )}
      {isActive && <span className="slot-cursor" />}
    </span>
  );
}

function renderBlock(block, index, activeSlot, onSlotClick) {
  if (block.type === "text") {
    return (
      <span key={block.id} className="block-text">
        {block.value}
      </span>
    );
  }

  const template = BLOCK_TEMPLATES[block.type];
  if (!template) return null;

  // Operators with upper/lower bounds (integral, sum, product, etc.)
  const isLimitType = ["integral", "double_integral", "contour_integral", "sum", "product"].includes(block.type);

  if (isLimitType) {
    const hasUpper = template.slotNames.includes("upper");
    const hasLower = template.slotNames.includes("lower");

    return (
      <span key={block.id} className="block-operator">
        <span className="op-main">
          <span className="op-symbol">{template.symbol}</span>
          <span className="op-bounds">
            {hasUpper && (
              <SlotSpan
                block={block} blockIndex={index} slotName="upper"
                activeSlot={activeSlot} onSlotClick={onSlotClick}
                className="slot-bound slot-upper"
              />
            )}
            {hasLower && (
              <SlotSpan
                block={block} blockIndex={index} slotName="lower"
                activeSlot={activeSlot} onSlotClick={onSlotClick}
                className="slot-bound slot-lower"
              />
            )}
          </span>
        </span>
      </span>
    );
  }

  if (block.type === "limit") {
    return (
      <span key={block.id} className="block-operator">
        <span className="op-main">
          <span className="op-symbol op-symbol-text">lim</span>
          <span className="op-bounds op-bounds-below">
            <SlotSpan
              block={block} blockIndex={index} slotName="approach"
              activeSlot={activeSlot} onSlotClick={onSlotClick}
              className="slot-bound slot-approach"
            />
          </span>
        </span>
      </span>
    );
  }

  if (block.type === "fraction") {
    return (
      <span key={block.id} className="block-fraction">
        <SlotSpan
          block={block} blockIndex={index} slotName="num"
          activeSlot={activeSlot} onSlotClick={onSlotClick}
          className="slot-frac slot-num"
        />
        <span className="frac-line" />
        <SlotSpan
          block={block} blockIndex={index} slotName="den"
          activeSlot={activeSlot} onSlotClick={onSlotClick}
          className="slot-frac slot-den"
        />
      </span>
    );
  }

  if (block.type === "sqrt") {
    return (
      <span key={block.id} className="block-sqrt">
        <span className="sqrt-symbol">√</span>
        <SlotSpan
          block={block} blockIndex={index} slotName="content"
          activeSlot={activeSlot} onSlotClick={onSlotClick}
          className="slot-sqrt-content"
        />
      </span>
    );
  }

  if (block.type === "nthroot") {
    return (
      <span key={block.id} className="block-sqrt">
        <SlotSpan
          block={block} blockIndex={index} slotName="n"
          activeSlot={activeSlot} onSlotClick={onSlotClick}
          className="slot-rootn"
        />
        <span className="sqrt-symbol">√</span>
        <SlotSpan
          block={block} blockIndex={index} slotName="content"
          activeSlot={activeSlot} onSlotClick={onSlotClick}
          className="slot-sqrt-content"
        />
      </span>
    );
  }

  if (block.type === "derivative") {
    return (
      <span key={block.id} className="block-fraction">
        <span className="slot-static">d</span>
        <span className="frac-line" />
        <span className="deriv-bottom">
          <span className="slot-static">d</span>
          <SlotSpan
            block={block} blockIndex={index} slotName="var"
            activeSlot={activeSlot} onSlotClick={onSlotClick}
            className="slot-inline"
          />
        </span>
      </span>
    );
  }

  return null;
}

export default function InteractiveEquation({ blocks, activeSlot, onSlotClick, onDeactivate }) {
  return (
    <div
      className="interactive-equation"
      onClick={onDeactivate}
    >
      {blocks.length === 0 ? (
        <span className="interactive-equation-empty">
          Click a symbol below to start building your equation...
        </span>
      ) : (
        blocks.map((block, index) => renderBlock(block, index, activeSlot, onSlotClick))
      )}
    </div>
  );
}

// Export template definitions for use by other components
export { BLOCK_TEMPLATES };
