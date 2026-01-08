import { StyleSheet } from "react-native";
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