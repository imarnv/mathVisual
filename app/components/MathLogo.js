"use client";
import React from "react";

export default function MathLogo({ size = 34 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="MathVisual Logo"
    >
      {/* Background */}
      <rect width="40" height="40" rx="8" fill="#111827" />

      {/* Sine wave / graph curve */}
      <path
        d="M6 24 C10 14, 14 14, 18 24 C22 34, 26 34, 30 24"
        stroke="#ffffff"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Integral symbol */}
      <path
        d="M33 10 C33 10, 32 8, 30.5 8 C29 8, 28.5 9.5, 28.5 11 L28.5 29 C28.5 30.5, 28 32, 26.5 32 C25 32, 24 30, 24 30"
        stroke="#818cf8"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />

      {/* X-axis */}
      <line x1="4" y1="24" x2="34" y2="24" stroke="rgba(255,255,255,0.15)" strokeWidth="0.8" />

      {/* Axis dots */}
      <circle cx="6" cy="24" r="1.5" fill="#818cf8" opacity="0.7" />
      <circle cx="18" cy="24" r="1.5" fill="#818cf8" opacity="0.7" />
      <circle cx="30" cy="24" r="1.5" fill="#818cf8" opacity="0.7" />
    </svg>
  );
}
