"use client";
import React, { useState } from "react";
import Navbar from "./components/Navbar";
import KeyboardSection from "./components/KeyboardSection";
import LaTeXReference from "./components/LaTeXReference";

export default function Home() {
  const [isStarted, setIsStarted] = useState(false);

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar onStart={() => setIsStarted(true)} isActive={isStarted} />

      <main className="container" style={{ flex: 1 }}>
        <KeyboardSection isStarted={isStarted} />

        {/* Features & LaTeX Reference (shown on landing) */}
        {!isStarted && (
          <>
            <div className="section-divider" id="features" />

            <div className="stats-bar">
              <div className="stat-item">
                <div className="stat-value">80+</div>
                <div className="stat-label">LaTeX Symbols</div>
              </div>
              <div className="stat-item">
                <div className="stat-value">7</div>
                <div className="stat-label">Categories</div>
              </div>
              <div className="stat-item">
                <div className="stat-value">∞</div>
                <div className="stat-label">Possibilities</div>
              </div>
            </div>

            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-card-icon">🖊️</div>
                <h3>Interactive Placeholders</h3>
                <p>
                  Click on any bound or limit placeholder to edit it directly.
                  Set upper and lower limits on integrals, sums, and products
                  with a single click.
                </p>
              </div>
              <div className="feature-card">
                <div className="feature-card-icon">📐</div>
                <h3>Precise LaTeX</h3>
                <p>
                  Every symbol maps to a real LaTeX command. See live KaTeX
                  rendering as you type. Hover any key to see its LaTeX code.
                </p>
              </div>
              <div className="feature-card">
                <div className="feature-card-icon">📋</div>
                <h3>Copy & Export</h3>
                <p>
                  Copy the generated LaTeX code to paste into Overleaf,
                  Jupyter notebooks, research papers, or any LaTeX editor.
                </p>
              </div>
            </div>

            <div className="section-divider" id="reference" />

            <LaTeXReference />
          </>
        )}
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <p className="footer-text">© 2024 MathVisual. Crafted with precision.</p>
          <div className="footer-links">
            <a href="#" className="footer-link">Privacy</a>
            <a href="#" className="footer-link">Terms</a>
            <a href="#" className="footer-link">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
