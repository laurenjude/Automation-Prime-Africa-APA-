import { useState, useEffect } from "react";

/**
 * Types `text` once, then holds the full line.
 * Characters from `highlightFrom` onward render in gold.
 * Untyped characters are kept invisible so the layout never jumps,
 * and the full text is always present for screen readers and search engines.
 */
export default function TypewriterText({ text, highlightFrom }) {
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const [typedCount, setTypedCount] = useState(prefersReducedMotion ? text.length : 0);
  const [showCursor, setShowCursor] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;

    let typeInterval;
    let blinkInterval;
    setTypedCount(0);

    const startDelay = setTimeout(() => {
      setShowCursor(true);
      let current = 0;
      typeInterval = setInterval(() => {
        current++;
        setTypedCount(current);
        if (current >= text.length) {
          clearInterval(typeInterval);
          // Cursor blinks 3 times, then disappears and the line stays
          let blinks = 0;
          blinkInterval = setInterval(() => {
            blinks++;
            setShowCursor((prev) => !prev);
            if (blinks >= 6) {
              clearInterval(blinkInterval);
              setShowCursor(false);
            }
          }, 350);
        }
      }, 45);
    }, 400);

    return () => {
      clearTimeout(startDelay);
      clearInterval(typeInterval);
      clearInterval(blinkInterval);
    };
  }, [text, prefersReducedMotion]);

  const goldStart = highlightFrom ? text.indexOf(highlightFrom) : -1;

  return (
    <span style={{ position: "relative", display: "inline" }}>
      {/* Full headline for screen readers and search engines */}
      <span className="sr-only">{text}</span>

      <span aria-hidden="true">
        {text.split("").map((char, index) => {
          const isGold = goldStart !== -1 && index >= goldStart;
          const isTyped = index < typedCount;
          return (
            <span
              key={index}
              style={{
                color: isGold ? "#D4A843" : "white",
                opacity: isTyped ? 1 : 0,
              }}>
              {char}
              {showCursor && index === typedCount - 1 && (
                <span
                  style={{
                    position: "absolute",
                    color: "#D4A843",
                    animation: "blink 0.7s infinite",
                    marginLeft: "2px",
                  }}>
                  |
                </span>
              )}
            </span>
          );
        })}
      </span>
    </span>
  );
}
