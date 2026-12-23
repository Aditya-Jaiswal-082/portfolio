// src/components/AudienceTransition.jsx
//
// A brief full-screen "wipe" played when the Dev/Data toggle is clicked.
// The overlay slides up to cover the screen, the underlying content swaps
// (invisible, mid-wipe), then the overlay slides away to reveal it.

import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";

const Overlay = styled(motion.div)`
  position: fixed;
  inset: 0;
  z-index: 20000;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #6366f1, #8b5cf6, #ec4899);
  pointer-events: none;
`;

const Label = styled(motion.div)`
  font-size: 1.8rem;
  font-weight: 800;
  color: white;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-shadow: 0 4px 20px rgba(0, 0, 0, 0.25);

  @media (max-width: 640px) {
    font-size: 1.3rem;
  }
`;

export const AudienceTransition = ({ audience }) => {
  const label =
    audience === "data" ? "📊 Switching to Data View" : "💻 Switching to Dev View";

  return (
    <Overlay
      initial={{ y: "100%" }}
      animate={{ y: ["100%", "0%", "0%", "-100%"] }}
      transition={{ duration: 0.9, times: [0, 0.35, 0.6, 1], ease: "easeInOut" }}
    >
      <Label
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: [0, 1, 1, 0], scale: [0.9, 1, 1, 0.95] }}
        transition={{ duration: 0.9, times: [0, 0.35, 0.6, 1] }}
      >
        {label}
      </Label>
    </Overlay>
  );
};
