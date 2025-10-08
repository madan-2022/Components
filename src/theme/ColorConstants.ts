// theme/colors.ts
export const BaseColors = {
  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',

  // Brand
  primary: '#3C1053',
  secondary: '#A070BC',
  accent: '#FECB26',

  // Backgrounds
  background: '#FFFFFF',
  backgroundLight: '#F5F5F5',
  backgroundDark: '#3D1053',

  // Text
  textPrimary: '#333333',
  textSecondary: '#6D4C7E',
  textDisabled: '#8F8D95',
  textInverse: '#FFFFFF',

  // Borders
  border: '#DEDEDE',
  divider: '#EEEEEE',

  // Status
  success: '#1D8841',
  warning: '#EB9A21',
  error: '#F22643',
  info: '#3C1053',

  // Overlays
  overlay: 'rgba(0,0,0,0.5)',
};

export const NightColors = {
  primary: '#C65600',
  background: '#0D0D0D',
  backgroundLight: '#1C1C1C',

  textPrimary: '#F1F1F1',
  textSecondary: '#B5B5B5',
  textDisabled: '#847772',

  border: '#333333',
  divider: '#4D4D4D',
};

export const DayTheme = {
  type: 'light',
  colors: BaseColors,
};

export const NightTheme = {
  type: 'dark',
  colors: { ...BaseColors, ...NightColors },
};
