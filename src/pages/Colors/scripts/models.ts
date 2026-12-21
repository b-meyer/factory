/**
 * A Linux terminal colour theme.
 */
export interface Theme {
  Name: string;
  PrimaryHue: number;
  OffsetHue: number;
  ColorsDark: Color[];
  ColorsLight: Color[];
  ColorBackground: Color[];
  ColorForeground: Color[];
  ColorBorder: Color[];
  ColorHighlight: Color[];
}
/**
 * Theme factory.
 */
export const Theme = {
  New: (data?: Partial<Theme>): Theme => ({
    Name: 'New Theme',
    PrimaryHue: 0,
    OffsetHue: 0,
    ColorsDark: Array.from({ length: 8 }, () => Color.New()),
    ColorsLight: Array.from({ length: 8 }, () => Color.New()),
    ColorBackground: Array.from({ length: 2 }, () => Color.New()),
    ColorForeground: Array.from({ length: 2 }, () => Color.New()),
    ColorBorder: Array.from({ length: 2 }, () => Color.New()),
    ColorHighlight: Array.from({ length: 2 }, () => Color.New()),
    ...data,
  }),
};
/**
 * An HSL colour; `Primary` colours take their hue from the theme.
 */
export interface Color {
  H: number;
  S: number;
  L: number;
  Primary: boolean;
}
/**
 * Color factory.
 */
export const Color = {
  New: (data?: Partial<Color>): Color => ({
    H: 0,
    S: 0,
    L: 0,
    Primary: false,
    ...data,
  }),
};
