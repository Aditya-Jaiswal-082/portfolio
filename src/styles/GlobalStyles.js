// src/styles/GlobalStyles.js

import { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
  :root {
    ${({ theme }) =>
      Object.entries(theme.vars).map(([key, value]) => `${key}: ${value};`).join('\n')}
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
    background: var(--bg);
  }

  body {
    min-width: 320px;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
      'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
      sans-serif;
    line-height: 1.5;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background: var(--bg);
    color: var(--text);
    transition: background 0.3s ease, color 0.3s ease;
  }

  body, html {
    max-width: 100vw;
    overflow-x: hidden;
  }

  #root {
    width: 100%;
    overflow-x: hidden;
  }

  button {
    font-family: inherit;
  }

  :focus-visible {
    outline: 3px solid var(--accent-text);
    outline-offset: 3px;
  }

  /* Keep section headings clear of the fixed navbar after a menu click */
  section[id] {
    scroll-margin-top: 40px;
  }

  @media (max-width: 768px) {
    section[id] {
      scroll-margin-top: 70px;
    }
  }

  /* Custom cursor only where there is a real mouse */
  @media (min-width: 1025px) and (hover: hover) and (pointer: fine) {
    * {
      cursor: none !important;
    }

    input, textarea {
      cursor: text !important;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }

    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }

  ::-webkit-scrollbar {
    width: 8px;
  }

  ::-webkit-scrollbar-track {
    background: var(--bg-alt);
  }

  ::-webkit-scrollbar-thumb {
    background: linear-gradient(135deg, #6366f1, #8b5cf6);
    border-radius: 10px;
  }

  @media (max-width: 768px) {
    ::-webkit-scrollbar {
      width: 4px;
    }
  }

  ::selection {
    background: rgba(99, 102, 241, 0.3);
    color: var(--text);
  }
`;
