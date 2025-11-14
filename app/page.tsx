// app/page.tsx (or pages/index.tsx)
"use client";

import React from "react";
import GradientBackground from "../components/GradientBackground";

export default function Page() {
  return (
    <>
      {/* Background */}
      <GradientBackground />

      {/* Top navigation pill */}
      <header style={styles.headerWrap}>
        <div
          style={styles.navPill}
          role="navigation"
          aria-label="Main navigation"
        >
          <div style={styles.brand}>
            {/* simple SVG logo */}
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              aria-hidden
              focusable="false"
              style={{ marginRight: 12 }}
            >
              <path
                fill="white"
                d="M12 2L15 9H21L16 13L18 20L12 16L6 20L8 13L3 9H9L12 2Z"
                opacity="0.95"
              />
            </svg>
            <span style={styles.brandText}>React Bits</span>
          </div>

          <nav style={styles.links}>
            <a href="#" style={styles.link}>
              Home
            </a>
            <a href="#" style={styles.link}>
              Docs
            </a>
          </nav>
        </div>
      </header>

      {/* Centered fixed hero content (Option B) */}
      <div style={styles.fixedCenter}>
        <div style={styles.heroInner}>
          <div style={styles.badge} aria-hidden>
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              style={{ marginRight: 8 }}
            >
              <path fill="white" d="M3 6h18v2H3zM3 11h18v2H3zM3 16h18v2H3z" />
            </svg>
            New Background
          </div>

          <h1 style={styles.title}>
            Smooth gradients make
            <br />
            everything better
          </h1>

          <div style={styles.ctaRow}>
            <a href="#get-started" style={styles.ctaPrimary}>
              Get Started
            </a>
            <a href="#learn-more" style={styles.ctaGhost}>
              Learn More
            </a>
          </div>
        </div>
      </div>

      {/* Small css for glass, shadows, responsive scaling */}
      <style>{`
        /* keep interactive elements accessible on top */
        a { text-decoration: none; }

        /* small responsive tweaks */
        @media (max-width: 720px) {
          .title { font-size: 2.25rem !important; }
        }
      `}</style>
    </>
  );
}

/* Inline-style objects (keeps the page self-contained) */
const styles: { [k: string]: React.CSSProperties } = {
  headerWrap: {
    position: "fixed",
    inset: "18px 24px auto 24px",
    zIndex: 20,
    display: "flex",
    justifyContent: "center",
    pointerEvents: "none", // allow background interactions to pass through; nav clickable by inner pointer-events
  },
  navPill: {
    pointerEvents: "auto",
    display: "flex",
    alignItems: "center",
    gap: 28,
    padding: "12px 28px",
    borderRadius: 999,
    background:
      "linear-gradient(180deg, rgba(255,255,255,0.03), rgba(0,0,0,0.05))",
    boxShadow:
      "0 6px 30px rgba(2,6,23,0.6), inset 0 1px 0 rgba(255,255,255,0.02)",
    backdropFilter: "blur(8px)",
    border: "1px solid rgba(255,255,255,0.04)",
    maxWidth: 1100,
    width: "100%",
    alignSelf: "center",
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    color: "white",
    fontWeight: 600,
    fontSize: 16,
  },
  brandText: {
    color: "white",
    letterSpacing: 0.2,
  },
  links: {
    marginLeft: "auto",
    display: "flex",
    gap: 18,
  },
  link: {
    color: "white",
    opacity: 0.95,
    fontWeight: 600,
    padding: "8px 10px",
  },

  fixedCenter: {
    position: "fixed",
    inset: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 10,
    pointerEvents: "none", // allow clicks to pass through unless inner content overrides
    padding: "0 24px",
  },
  heroInner: {
    pointerEvents: "auto", // allow interactions inside hero (buttons)
    textAlign: "center",
    maxWidth: 920,
    width: "100%",
  },
  badge: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    background:
      "linear-gradient(90deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))",
    padding: "10px 18px",
    borderRadius: 999,
    color: "white",
    fontWeight: 700,
    fontSize: 14,
    margin: "0 auto 20px auto",
    boxShadow:
      "0 6px 18px rgba(2,6,23,0.5), inset 0 1px 0 rgba(255,255,255,0.02)",
    backdropFilter: "blur(6px)",
  },
  title: {
    color: "white",
    fontSize: "3.5rem",
    fontWeight: 800,
    lineHeight: 1.02,
    margin: "10px 0 28px 0",
    textShadow: "0 6px 30px rgba(2,6,23,0.6)",
    // class name for small-screen override (used by style block)
    // @ts-ignore
    className: "title",
  } as React.CSSProperties,
  ctaRow: {
    display: "flex",
    gap: 18,
    justifyContent: "center",
    marginTop: 16,
    flexWrap: "wrap",
  },
  ctaPrimary: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "14px 30px",
    borderRadius: 999,
    background: "white",
    color: "#0b1220",
    fontWeight: 700,
    boxShadow: "0 10px 30px rgba(2,6,23,0.45)",
  },
  ctaGhost: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "14px 30px",
    borderRadius: 999,
    background:
      "linear-gradient(90deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))",
    color: "rgba(255,255,255,0.9)",
    fontWeight: 700,
    boxShadow:
      "0 6px 24px rgba(2,6,23,0.4), inset 0 1px 0 rgba(255,255,255,0.02)",
    border: "1px solid rgba(255,255,255,0.03)",
  },
};
