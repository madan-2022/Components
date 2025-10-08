// src/components/CustomText.tsx
import React from "react";
import {
  Text as RNText,
  StyleSheet,
  TextStyle,
  TextProps,
  I18nManager,
} from "react-native";
import { useTranslation } from "react-i18next";
import { BaseColors } from "../theme/ColorConstants";
import { DimensionConstants } from "../constants/DimensionConstant";

type FontWeight =
  | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900
  | "100" | "200" | "300" | "400" | "500" | "600" | "700" | "800" | "900"
  | "normal" | "bold" | "ultralight" | "thin" | "light"
  | "medium" | "semibold" | "heavy";

type Variant =
  | "h1" | "h2" | "h3" | "h4"
  | "body" | "caption" | "small"
  | "custom";

interface CustomTextProps extends TextProps {
  variant?: Variant;
  style?: TextStyle | TextStyle[];
  fontWeight?: FontWeight;
  color?: string;
  fontFamily?: string;
  fontSize?: number;
  children?: React.ReactNode;
  
  // i18n props
  i18nKey?: string; // Translation key
  i18nValues?: Record<string, string | number>; // Interpolation values
  namespace?: string; // Namespace for organized translations
  defaultValue?: string; // Fallback text if translation is missing
  
  // Text direction override
  textAlign?: 'auto' | 'left' | 'right' | 'center' | 'justify';
  writingDirection?: 'auto' | 'ltr' | 'rtl';
}



/** Define your font families */
const fontFamilies: Record<string, Record<string, string>> = {
  karbon: {
    hairline: "Karbon-Hairline",
    thin: "Karbon-Thin",
    light: "Karbon-Light",
    regular: "Karbon-Regular",
    medium: "Karbon-Medium",
    semibold: "Karbon-Semibold",
    bold: "Karbon-Bold",
  },
  luma: {
    thin: "Luma-Thin",
    light: "Luma-Light",
    regular: "Luma-Regular",
    semibold: "Luma-SemiBold",
  },
};

/** Define variants */
const textVariants: Record<Variant, TextStyle> = {
  h1: { fontSize: DimensionConstants.thirtyTwo, fontWeight: "bold", color: BaseColors.white },
  h2: { fontSize: DimensionConstants.twentyEight, fontWeight: "600", color: BaseColors.white },
  h3: { fontSize: DimensionConstants.twentyFour, fontWeight: "bold", color: BaseColors.white },
  h4: { fontSize: DimensionConstants.twenty, fontWeight: "400", color: BaseColors.white },
  body: { fontSize: DimensionConstants.sixteen, fontWeight: "400", color: BaseColors.white },
  caption: { fontSize: DimensionConstants.twelve, fontWeight: "300", color: BaseColors.white },
  small: { fontSize: DimensionConstants.ten, fontWeight: "300", color: BaseColors.white },
  custom: {},
};

const CustomText: React.FC<CustomTextProps> = ({
  variant = "body",
  style,
  fontWeight,
  fontFamily,
  fontSize,
  color,
  children,
  i18nKey,
  i18nValues,
  namespace,
  defaultValue,
  textAlign = 'auto',
  writingDirection = 'auto',
  ...rest
}) => {
  const { t, i18n } = useTranslation(namespace);
     const RTL_LANGUAGES = ['ar', 'he', 'fa', 'ur'];
   
   const isRTLLanguage = (languageCode: string): boolean => {
     return RTL_LANGUAGES.includes(languageCode);
   };
  
  // Determine if RTL based on current language
  const isRTL = isRTLLanguage(i18n.language);
  const selectedFontFamilies = isRTL ? fontFamilies.luma : fontFamilies.karbon;

  // Get translated text if i18nKey is provided
  let displayText: React.ReactNode = children;
  if (i18nKey) {
    try {
      displayText = t(i18nKey, { ...i18nValues, defaultValue: defaultValue || i18nKey });
    } catch (error) {
      console.warn(`Translation error for key "${i18nKey}":`, error);
      displayText = defaultValue || i18nKey;
    }
  }

  let baseStyle: TextStyle = textVariants[variant] || textVariants.custom;

  // Map fontWeight → fontFamily
  let resolvedFontFamily = fontFamily;
  if (!resolvedFontFamily && fontWeight) {
    switch (fontWeight) {
      case "100":
      case "ultralight":
        resolvedFontFamily = selectedFontFamilies.hairline || selectedFontFamilies.thin;
        break;
      case "200":
      case "thin":
        resolvedFontFamily = selectedFontFamilies.thin;
        break;
      case "300":
      case "light":
        resolvedFontFamily = selectedFontFamilies.light;
        break;
      case "400":
      case "normal":
        resolvedFontFamily = selectedFontFamilies.regular;
        break;
      case "500":
      case "medium":
        resolvedFontFamily = selectedFontFamilies.medium || selectedFontFamilies.regular;
        break;
      case "600":
      case "semibold":
        resolvedFontFamily = selectedFontFamilies.semibold;
        break;
      case "700":
      case "bold":
      case "800":
      case "heavy":
      case "900":
        resolvedFontFamily = selectedFontFamilies.bold || selectedFontFamilies.semibold;
        break;
      default:
        resolvedFontFamily = selectedFontFamilies.regular;
    }
  }

  // Determine text alignment
  let finalTextAlign: TextStyle['textAlign'] = 'left';
  if (textAlign === 'auto') {
    finalTextAlign = isRTL ? 'right' : 'left';
  } else if (textAlign !== 'auto') {
    finalTextAlign = textAlign;
  }

  // Determine writing direction
  let finalWritingDirection: TextStyle['writingDirection'] = undefined;
  if (writingDirection === 'auto') {
    finalWritingDirection = isRTL ? 'rtl' : 'ltr';
  } else if (writingDirection !== 'auto') {
    finalWritingDirection = writingDirection;
  }

  const finalStyle = StyleSheet.flatten([
    baseStyle,
    { 
      fontFamily: resolvedFontFamily,
      textAlign: finalTextAlign,
      writingDirection: finalWritingDirection,
    },
    fontSize && { fontSize },
    color && { color },
    style,
  ]);

  return (
    <RNText style={finalStyle} {...rest}>
      {displayText}
    </RNText>
  );
};

export default CustomText;