import React from "react";
import { createRoot } from "react-dom/client";
import ShoppingAssistant from "./components/ShoppingAssistant/ShoppingAssistant";
import tailwindCSS from "./styles/globals.css";

const mapping = {
  "--spacing": "4px", // 0.25rem
  "--text-xs": "12px", // 0.75rem
  "--text-xs--line-height": "calc(1 / 0.75)", // stays as-is (ratio)
  "--text-sm": "14px", // 0.875rem
  "--text-sm--line-height": "calc(1.25 / 0.875)", // stays as-is
  "--text-lg": "18px", // 1.125rem
  "--text-lg--line-height": "calc(1.75 / 1.125)", // stays as-is
  "--font-weight-normal": "400",
  "--font-weight-medium": "500",
  "--font-weight-semibold": "600",
  "--font-weight-bold": "700",
  "--leading-tight": "1.25",
  "--leading-snug": "1.375",
  "--radius-sm": "4px", // 0.25rem
  "--radius-md": "6px", // 0.375rem
  "--radius-lg": "8px", // 0.5rem
  "--radius-xl": "12px", // 0.75rem
  "--radius-2xl": "16px", // 1rem
  "--radius-3xl": "24px", // 1.5rem
  "--ease-out": "cubic-bezier(0, 0, 0.2, 1)",
  "--blur-md": "12px",
  "--default-transition-duration": "150ms",
  "--default-transition-timing-function": "cubic-bezier(0.4, 0, 0.2, 1)",
  "--default-font-family": "var(--font-sans)",
  "--default-mono-font-family": "var(--font-mono)",
  "--color-textLightgray": "#71717a",
  "--color-textGray": "#212529",
  "--color-textRed": "#e53f3c",
  "--color-chatResultsBackground": "#ffffff",
  "--color-borderGray": "#e4e4e7",
  "--color-userMessageBackground": "#ffffff",
  "--color-assistantMessageBackground": "#ffffff",
  "--background": "#e2e2e2",
};

const initShoppingAssistant = () => {
  const container = document.getElementById("shopping-assistant-root");
  if (!container) return;

  const shadowRoot = container.attachShadow({ mode: "open" });
  const shadowContainer = document.createElement("div");

  const styleTag = document.createElement("style");
  console.log("CHECK THIS tailwindCSS :: ", typeof tailwindCSS);

  let updatedTailwindCSS = tailwindCSS;
  Object.keys(mapping).map((key) => {
    const replaceKey = `var(${key})`;
    const replaceValue = mapping[key];

    updatedTailwindCSS =
      `
      :host {
        font-size: 16px; /* sets the base for em and percentages */
      }
      *, ::before, ::after, ::backdrop {
      --tw-rotate-x: initial;
      --tw-rotate-y: initial;
      --tw-rotate-z: initial;
      --tw-skew-x: initial;
      --tw-skew-y: initial;
      --tw-border-style: solid;
      --tw-gradient-position: initial;
      --tw-gradient-from: #0000;
      --tw-gradient-via: #0000;
      --tw-gradient-to: #0000;
      --tw-gradient-stops: initial;
      --tw-gradient-via-stops: initial;
      --tw-gradient-from-position: 0%;
      --tw-gradient-via-position: 50%;
      --tw-gradient-to-position: 100%;
      --tw-leading: initial;
      --tw-font-weight: initial;
      --tw-shadow: 0 0 #0000;
      --tw-shadow-color: initial;
      --tw-shadow-alpha: 100%;
      --tw-inset-shadow: 0 0 #0000;
      --tw-inset-shadow-color: initial;
      --tw-inset-shadow-alpha: 100%;
      --tw-ring-color: initial;
      --tw-ring-shadow: 0 0 #0000;
      --tw-inset-ring-color: initial;
      --tw-inset-ring-shadow: 0 0 #0000;
      --tw-ring-inset: initial;
      --tw-ring-offset-width: 0px;
      --tw-ring-offset-color: #fff;
      --tw-ring-offset-shadow: 0 0 #0000;
      --tw-outline-style: solid;
      --tw-blur: initial;
      --tw-brightness: initial;
      --tw-contrast: initial;
      --tw-grayscale: initial;
      --tw-hue-rotate: initial;
      --tw-invert: initial;
      --tw-opacity: initial;
      --tw-saturate: initial;
      --tw-sepia: initial;
      --tw-drop-shadow: initial;
      --tw-drop-shadow-color: initial;
      --tw-drop-shadow-alpha: 100%;
      --tw-drop-shadow-size: initial;
      --tw-backdrop-blur: initial;
      --tw-backdrop-brightness: initial;
      --tw-backdrop-contrast: initial;
      --tw-backdrop-grayscale: initial;
      --tw-backdrop-hue-rotate: initial;
      --tw-backdrop-invert: initial;
      --tw-backdrop-opacity: initial;
      --tw-backdrop-saturate: initial;
      --tw-backdrop-sepia: initial;
      --tw-duration: initial;
      --tw-ease: initial;
      --tw-scale-x: 1;
      --tw-scale-y: 1;
      --tw-scale-z: 1;
      --tw-content: "";
      --tw-translate-x: 0;
      --tw-translate-y: 0;
      --tw-translate-z: 0;
    }` + updatedTailwindCSS.replaceAll(replaceKey, replaceValue);
  });
  styleTag.textContent = updatedTailwindCSS;

  shadowRoot.appendChild(styleTag);
  shadowRoot.appendChild(shadowContainer);

  const root = createRoot(shadowContainer);
  root.render(<ShoppingAssistant />);
};

// Run after DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initShoppingAssistant);
} else {
  setTimeout(initShoppingAssistant, 100);
}
