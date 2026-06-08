

import { useColorScheme } from "./use-color-scheme";


const Colors: { [key: string]: any } = (() => {
  try {
    
    const mod = require("../constants/theme");
    return mod && mod.Colors
      ? mod.Colors
      : { light: {}, dark: {}, unspecified: {} };
  } catch (e) {
    return { light: {}, dark: {}, unspecified: {} };
  }
})();

export function useTheme() {
  const scheme = useColorScheme();
  const theme = scheme === "unspecified" ? "light" : scheme;

  return Colors[theme];
}
