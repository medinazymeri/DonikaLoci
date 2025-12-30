import { Platform } from 'react-native';

export const fontFamily = {
  // Headlines - Playfair Display (using system fonts as fallback)
  headlineBold: Platform.select({
    ios: 'Georgia',
    android: 'serif',
  }),
  headlineMedium: Platform.select({
    ios: 'Georgia',
    android: 'serif',
  }),
  
  // Body - Montserrat
  bodyRegular: Platform.select({
    ios: 'System',
    android: 'sans-serif',
  }),
  bodyLight: Platform.select({
    ios: 'System',
    android: 'sans-serif',
  }),
  
  // Captions - Open Sans
  caption: Platform.select({
    ios: 'Helvetica Neue',
    android: 'sans-serif',
  }),
};

export const fontSize = {
  // Headings
  h1: 48,
  h2: 40,
  h3: 32,
  h4: 28,
  h5: 24,
  h6: 20,
  
  // Body
  body: 16,
  bodyLarge: 18,
  bodySmall: 14,
  
  // Captions
  caption: 12,
  captionSmall: 10,
};

export const lineHeight = {
  tight: 1.2,
  normal: 1.5,
  relaxed: 1.8,
};

export const fontWeight = {
  light: '300',
  regular: '400',
  medium: '500',
  semiBold: '600',
  bold: '700',
};

export const typography = {
  h1: {
    fontFamily: fontFamily.headlineBold,
    fontSize: fontSize.h1,
    fontWeight: fontWeight.bold,
    lineHeight: fontSize.h1 * lineHeight.tight,
  },
  h2: {
    fontFamily: fontFamily.headlineBold,
    fontSize: fontSize.h2,
    fontWeight: fontWeight.bold,
    lineHeight: fontSize.h2 * lineHeight.tight,
  },
  h3: {
    fontFamily: fontFamily.headlineMedium,
    fontSize: fontSize.h3,
    fontWeight: fontWeight.semiBold,
    lineHeight: fontSize.h3 * lineHeight.tight,
  },
  h4: {
    fontFamily: fontFamily.headlineMedium,
    fontSize: fontSize.h4,
    fontWeight: fontWeight.semiBold,
    lineHeight: fontSize.h4 * lineHeight.normal,
  },
  bodyLarge: {
    fontFamily: fontFamily.bodyRegular,
    fontSize: fontSize.bodyLarge,
    fontWeight: fontWeight.regular,
    lineHeight: fontSize.bodyLarge * lineHeight.normal,
  },
  body: {
    fontFamily: fontFamily.bodyRegular,
    fontSize: fontSize.body,
    fontWeight: fontWeight.regular,
    lineHeight: fontSize.body * lineHeight.normal,
  },
  bodySmall: {
    fontFamily: fontFamily.bodyLight,
    fontSize: fontSize.bodySmall,
    fontWeight: fontWeight.regular,
    lineHeight: fontSize.bodySmall * lineHeight.normal,
  },
  caption: {
    fontFamily: fontFamily.caption,
    fontSize: fontSize.caption,
    fontWeight: fontWeight.regular,
    lineHeight: fontSize.caption * lineHeight.normal,
  },
};
