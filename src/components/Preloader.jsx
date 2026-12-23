// src/components/Preloader.jsx

import React, { useEffect } from "react";
import styled, { keyframes } from "styled-components";
import { motion } from "framer-motion";

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const PreloaderContainer = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, var(--bg), var(--bg-alt));
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 10000;
`;

const Logo = styled(motion.div)`
  font-size: 4rem;
  font-weight: 800;
  background: linear-gradient(135deg, #6366f1, #8b5cf6, #ec4899);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 2rem;
`;

const Spinner = styled.div`
  width: 60px;
  height: 60px;
  border: 4px solid rgba(99, 102, 241, 0.2);
  border-top: 4px solid #6366f1;
  border-radius: 50%;
  animation: ${spin} 1s linear infinite;
`;

const LoadingText = styled(motion.p)`
  margin-top: 2rem;
  color: var(--text-3);
  font-size: 1.1rem;
  font-weight: 600;
`;

const MIN_VISIBLE = 500;
const MAX_WAIT = 2500;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const pageLoaded = () =>
  document.readyState === "complete"
    ? Promise.resolve()
    : new Promise((resolve) => window.addEventListener("load", resolve, { once: true }));

export const Preloader = ({ onComplete }) => {
  // Leave as soon as the page has loaded, and never later than MAX_WAIT.
  useEffect(() => {
    let active = true;
    Promise.all([wait(MIN_VISIBLE), Promise.race([pageLoaded(), wait(MAX_WAIT)])]).then(() => {
      if (active) onComplete();
    });
    return () => {
      active = false;
    };
  }, [onComplete]);

  return (
    <PreloaderContainer exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
      <Logo
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, type: "spring" }}
      >
        AJ
      </Logo>
      <Spinner />
      <LoadingText>Loading Portfolio...</LoadingText>
    </PreloaderContainer>
  );
};
