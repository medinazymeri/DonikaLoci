import { colors, darkThemeColors } from './colors';
import { typography, fontSize, fontWeight, fontFamily } from './typography';
import { spacing, borderRadius } from './spacing';

export const lightTheme = {
  colors,
  typography,
  fontSize,
  fontWeight,
  fontFamily,
  spacing,
  borderRadius,
  isDark: false,
};

export const darkTheme = {
  colors: darkThemeColors,
  typography,
  fontSize,
  fontWeight,
  fontFamily,
  spacing,
  borderRadius,
  isDark: true,
};
