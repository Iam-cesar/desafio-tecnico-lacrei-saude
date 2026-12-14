'use client';

import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  *, *::before, *::after { box-sizing: border-box; }

  html { -webkit-text-size-adjust: 100%; scroll-behavior: smooth; }

  ${({ theme }) => theme.media.reducedMotion} {
    html { scroll-behavior: auto; }
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      transition-duration: 0.01ms !important;
    }
  }

  body {
    margin: 0;
    font-family: ${({ theme }) => theme.typography.fontFamily};
    font-size: ${({ theme }) => theme.typography.text.base.size};
    line-height: ${({ theme }) => theme.typography.text.base.lineHeight};
    color: ${({ theme }) => theme.color.text.body};
    background: ${({ theme }) => theme.color.background.default};
    -webkit-font-smoothing: antialiased;
  }

  h1, h2, h3, h4, p, ul, ol, figure { margin: 0; }
  h1, h2, h3, h4 { color: ${({ theme }) => theme.color.text.heading}; }
  ul[role='list'], ol[role='list'] { list-style: none; padding: 0; }

  img, svg { display: block; max-width: 100%; }
  button, input, select, textarea { font: inherit; color: inherit; }

  a { color: ${({ theme }) => theme.color.text.accent}; }
  a:hover { color: ${({ theme }) => theme.color.text.hover}; }

  :root {
    --vlibras-btn-focus-visible-outline: 3px solid ${({ theme }) => theme.color.border.focus};
    --vlibras-btn-focus-visible-shadow: 0 0 0 2px ${({ theme }) => theme.color.border.focusOffset};
  }

  :focus-visible {
    outline: 3px solid ${({ theme }) => theme.color.border.focus};
    outline-offset: 2px;
    box-shadow: 0 0 0 2px ${({ theme }) => theme.color.border.focusOffset};
  }

  .sr-only {
    position: absolute !important;
    width: 1px; height: 1px;
    padding: 0; margin: -1px;
    overflow: hidden; clip: rect(0, 0, 0, 0);
    white-space: nowrap; border: 0;
  }
`;
