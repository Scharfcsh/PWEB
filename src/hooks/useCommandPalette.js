import { createContext, useContext } from "react";

export const CommandPaletteContext = createContext({
  open: () => {},
  close: () => {},
  notify: () => {},
});

export function useCommandPalette() {
  return useContext(CommandPaletteContext);
}
