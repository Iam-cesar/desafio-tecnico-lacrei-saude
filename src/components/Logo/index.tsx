import React from 'react';

export function Logo({ height = 40 }: { height?: number }) {
  const titleId = React.useId();
  const width = (height * 170) / 48;
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 170 48"
      role="img"
      aria-labelledby={titleId}
      focusable="false"
    >
      <title id={titleId}>Lacrei Saúde</title>
      <g fill="#018762">
        <path d="M4 4h9v31h15v9H8a4 4 0 0 1-4-4V4Z" />
        <path d="M44 4H30a10 10 0 0 0 0 20h6a3 3 0 0 1 0 6H22v9h14a12 12 0 0 0 0-24h-6a2 2 0 0 1 0-4h14V4Z" />
        <text
          x="56"
          y="21"
          fontFamily="Nunito, sans-serif"
          fontWeight="800"
          fontSize="19"
          letterSpacing="0.2"
        >
          Lacrei
        </text>
        <text
          x="56"
          y="42"
          fontFamily="Nunito, sans-serif"
          fontWeight="800"
          fontSize="19"
          letterSpacing="0.2"
        >
          Saúde
        </text>
      </g>
    </svg>
  );
}
