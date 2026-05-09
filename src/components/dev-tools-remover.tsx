"use client";

import { useEffect } from "react";

export function DevToolsRemover() {
  useEffect(() => {
    // Function to remove Next.js dev tools button
    const removeDevTools = () => {
      // Find all buttons
      const buttons = document.querySelectorAll("button");
      buttons.forEach((btn) => {
        const text = btn.textContent?.trim();
        const title = btn.getAttribute("title");
        const ariaLabel = btn.getAttribute("aria-label");

        // Look for the N logo button - it typically has just "N" as text
        if (
          text === "N" ||
          title?.includes("Dev Tools") ||
          ariaLabel?.includes("Dev Tools") ||
          ariaLabel?.includes("Next.js")
        ) {
          btn.style.display = "none !important";
          btn.remove();
        }
      });

      // Also check for any divs containing the button
      const allDivs = document.querySelectorAll("div");
      allDivs.forEach((div) => {
        const button = div.querySelector("button");
        if (button && button.textContent?.trim() === "N") {
          div.style.display = "none !important";
          div.remove();
        }
      });
    };

    // Remove on load
    removeDevTools();

    // Also try removing after delays to catch dynamically injected elements
    const timers = [
      setTimeout(removeDevTools, 100),
      setTimeout(removeDevTools, 500),
      setTimeout(removeDevTools, 1000),
    ];

    // Listen for DOM changes and aggressively remove
    let mutationCount = 0;
    const observer = new MutationObserver(() => {
      mutationCount++;
      if (mutationCount > 100) {
        observer.disconnect(); // Stop observing after many mutations
        return;
      }
      removeDevTools();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      timers.forEach((timer) => clearTimeout(timer));
      observer.disconnect();
    };
  }, []);

  return null;
}
