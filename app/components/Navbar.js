"use client";
import React from "react";
import MathLogo from "./MathLogo";

export default function Navbar({ onStart, isActive }) {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="navbar-logo">
          <MathLogo size={34} />
          <span>
            <span className="logo-text-math">Math</span>
            <span className="logo-text-visual">Visual</span>
          </span>
        </div>
        <div className="navbar-links">
          <a href="#features" className="navbar-link">
            Features
          </a>
          <a href="#reference" className="navbar-link">
            LaTeX Ref
          </a>
          <button onClick={onStart} className="navbar-cta" id="keyboard-btn">
            {isActive ? "✦  Active" : "⌨  Open Keyboard"}
          </button>
        </div>
      </div>
    </nav>
  );
}
