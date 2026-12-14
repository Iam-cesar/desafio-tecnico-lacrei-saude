export const primitives = {
  emerald: {
    10: '#DFF2ED',
    20: '#B2DFD0',
    30: '#80CAB1',
    40: '#4FB494',
    50: '#29A480',
    60: '#018762',
    70: '#007756',
    80: '#014C37',
  },
  green: {
    10: '#EBF9F0',
    20: '#C4EED1',
    30: '#9CE2B2',
    40: '#75D693',
    50: '#4ECB74',
    60: '#00B15C',
    70: '#298A46',
    80: '#113B1E',
  },
  red: {
    10: '#FBEEEA',
    20: '#FCE9E9',
    30: '#F5BCBC',
    40: '#EE9090',
    50: '#963D1D',
    60: '#BC1C1C',
    70: '#9B1717',
    80: '#6F1111',
  },
  orange: {
    10: '#FDF4E6',
    20: '#F9E8CC',
    30: '#F7DDB3',
    40: '#F3D199',
    50: '#F1C580',
    60: '#EEB966',
    70: '#EBAE4D',
    80: '#E8A233',
    90: '#B5520F',
  },
  blue: {
    10: '#EBF2F9',
    20: '#C4D8EE',
    30: '#9CBEE2',
    40: '#75A4D7',
    50: '#4D8ACB',
    60: '#28588A',
    70: '#1D3F63',
    80: '#11263B',
  },
  gray: {
    10: '#FFFFFF',
    20: '#F0F0F0',
    30: '#CFCFCF',
    40: '#BFBFBF',
    50: '#737373',
    60: '#515151',
    70: '#2D2D2D',
    80: '#131313',
  },
} as const;

const p = primitives;

export const color = {
  background: {
    default: p.gray[10],
    subtle: p.gray[20],
    accent: p.emerald[60],
    accentHover: p.emerald[70],
    accentPressed: p.emerald[80],
    accentSubtle: p.emerald[10],
    successPressed: p.emerald[30],
    error: p.red[60],
    errorHover: p.red[70],
    errorPressed: p.red[80],
    errorSubtle: p.red[20],
    warning: p.orange[10],
    info: p.blue[10],
    disabled: p.gray[20],
  },
  text: {
    invert: p.gray[10],
    heading: p.gray[80],
    body: p.gray[70],
    accent: p.emerald[60],
    hover: p.emerald[70],
    pressed: p.emerald[80],
    disabledSubtle: p.gray[40],
    disabled: p.gray[60],
    error: p.red[60],
    warning: p.orange[90],
    success: p.green[70],
    info: p.blue[60],
  },
  border: {
    focusOffset: p.gray[10],
    subtle: p.gray[70],
    default: p.gray[80],
    disabled: p.gray[30],
    hover: p.emerald[50],
    pressed: p.emerald[80],
    accent: p.emerald[60],
    success: p.green[70],
    divider: p.emerald[20],
    focus: p.blue[60],
  },
  gradient: {
    subtle: `linear-gradient(180deg, ${p.gray[10]} 0%, ${p.emerald[10]} 100%)`,
  },
} as const;

export const spacing = {
  '4xs': '2px',
  '3xs': '4px',
  '2xs': '8px',
  xs: '12px',
  s: '16px',
  m: '24px',
  l: '32px',
  xl: '40px',
  '2xl': '48px',
  '3xl': '56px',
  layoutL: '64px',
  layoutXl: '96px',
  layout2xl: '128px',
} as const;

export const radius = {
  none: '0',
  xs: '4px',
  sm: '8px',
  md: '16px',
  lg: '24px',
  pill: '60px',
  circle: '50%',
} as const;

export const shadow = {
  sm: '0 1px 3px rgba(0, 0, 0, 0.10)',
  md: '0 5px 10px rgba(0, 0, 0, 0.30)',
  lg: '0 15px 25px rgba(0, 0, 0, 0.50)',
  inner: 'inset 2px 9px 20px rgba(0, 0, 0, 0.70)',
  header: '0 4px 4px rgba(0, 0, 0, 0.25)',
  dropdown: '0 1px 4px rgba(0, 0, 0, 1)',
} as const;

export const typography = {
  fontFamily: "'Nunito', system-ui, -apple-system, 'Segoe UI', sans-serif",
  headline: {
    xl: { size: '48px', lineHeight: '1.2', weight: 700 },
    lg: { size: '40px', lineHeight: '1.2', weight: 700 },
    base: { size: '32px', lineHeight: '1.2', weight: 700 },
    sm: { size: '24px', lineHeight: '1.5', weight: 400 },
    smHigh: { size: '24px', lineHeight: '1.5', weight: 700 },
  },
  text: {
    xl: { size: '18px', lineHeight: '1.5', weight: 400 },
    xlHigh: { size: '18px', lineHeight: '1.5', weight: 700 },
    base: { size: '16px', lineHeight: '1.5', weight: 400 },
    baseHigh: { size: '16px', lineHeight: '1.5', weight: 700 },
    sm: { size: '14px', lineHeight: '1.5', weight: 400 },
    smHigh: { size: '14px', lineHeight: '1.5', weight: 700 },
    xs: { size: '12px', lineHeight: '1.5', weight: 400 },
    xsHigh: { size: '12px', lineHeight: '1.5', weight: 700 },
  },
} as const;

export const breakpoints = {
  tablet: '600px',
  desktop: '1024px',
  wide: '1440px',
} as const;

export const media = {
  tablet: `@media (min-width: ${breakpoints.tablet})`,
  desktop: `@media (min-width: ${breakpoints.desktop})`,
  wide: `@media (min-width: ${breakpoints.wide})`,
  reducedMotion: '@media (prefers-reduced-motion: reduce)',
} as const;

export const theme = {
  color,
  primitives,
  spacing,
  radius,
  shadow,
  typography,
  breakpoints,
  media,
  layout: { maxWidth: '1216px' },
} as const;

export type AppTheme = typeof theme;
