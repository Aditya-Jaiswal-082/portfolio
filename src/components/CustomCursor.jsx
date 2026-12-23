// src/components/CustomCursor.jsx

import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { motion } from "framer-motion";

const CursorDot = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  width: 8px;
  height: 8px;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  border-radius: 50%;
  pointer-events: none;
  z-index: 10000;
  mix-blend-mode: var(--cursor-blend);

  display: none;

  @media (min-width: 1025px) and (hover: hover) and (pointer: fine) {
    display: block;
  }
`;

const CursorOutline = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  width: 40px;
  height: 40px;
  border: 2px solid rgba(99, 102, 241, 0.5);
  border-radius: 50%;
  pointer-events: none;
  z-index: 10000;
  mix-blend-mode: var(--cursor-blend);

  display: none;

  @media (min-width: 1025px) and (hover: hover) and (pointer: fine) {
    display: block;
  }
`;

export const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState(null);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      setIsHovering(Boolean(e.target.closest?.('a, button, [role="button"]')));
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  if (!mousePosition) return null;

  return (
    <>
      <CursorDot
        initial={false}
        animate={{
          x: mousePosition.x - 4,
          y: mousePosition.y - 4,
          scale: isHovering ? 2 : 1,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
      />
      <CursorOutline
        initial={false}
        animate={{
          x: mousePosition.x - 20,
          y: mousePosition.y - 20,
          scale: isHovering ? 1.5 : 1,
        }}
        transition={{ type: "spring", stiffness: 150, damping: 15 }}
      />
    </>
  );
};
