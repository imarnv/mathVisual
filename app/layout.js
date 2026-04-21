import { Inter } from "next/font/google";
import "katex/dist/katex.min.css";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "MathVisual — Professional Mathematical Keyboard",
  description:
    "A stunning, interactive mathematical keyboard for typing complex calculus, algebra, and scientific equations with full LaTeX support.",
  keywords: ["math", "keyboard", "calculus", "equations", "LaTeX", "scientific", "symbols"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
