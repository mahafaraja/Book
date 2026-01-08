import { Platform, StyleSheet } from "react-native";
import { colors } from "./colors";

export const typography= StyleSheet.create({
    heading: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.textPrimary,
  },

  subheading: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textPrimary,
  },

  body: {
    fontSize: 16,
    color: colors.textSecondary,
  },

  caption: {
    fontSize: 13,
    color: colors.textMuted,
  },
});

export const fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});