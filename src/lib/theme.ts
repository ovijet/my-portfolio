export type ThemeMode = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";
export type BrandPalette = "iris" | "glacier" | "ember" | "verdant" | "magenta";

export interface PaletteOption {
  id: BrandPalette;
  label: string;
  swatchLeft: string;
  swatchRight: string;
}

export const BRAND_PALETTES: PaletteOption[] = [
  { id: "iris", label: "Iris", swatchLeft: "#6366f1", swatchRight: "#a855f7" },
  {
    id: "glacier",
    label: "Glacier",
    swatchLeft: "#0ea5e9",
    swatchRight: "#2dd4bf",
  },
  { id: "ember", label: "Ember", swatchLeft: "#d97706", swatchRight: "#f59e0b" },
  {
    id: "verdant",
    label: "Verdant",
    swatchLeft: "#059669",
    swatchRight: "#34d399",
  },
  {
    id: "magenta",
    label: "Magenta",
    swatchLeft: "#be185d",
    swatchRight: "#f43f5e",
  },
];

const MODE_KEY = "ovijit-theme-mode";
const PALETTE_KEY = "ovijit-brand-palette";

const modeListeners = new Set<() => void>();
const paletteListeners = new Set<() => void>();

export function resolveThemeMode(mode: ThemeMode): ResolvedTheme {
  if (mode === "light" || mode === "dark") return mode;
  if (typeof window === "undefined") return "dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function getThemeModeSnapshot(): ThemeMode {
  if (typeof window === "undefined") return "dark";
  try {
    const saved = window.localStorage.getItem(MODE_KEY);
    if (saved === "light" || saved === "dark" || saved === "system") {
      return saved;
    }
    return "dark";
  } catch {
    return "dark";
  }
}

export function getServerThemeModeSnapshot(): ThemeMode {
  return "dark";
}

export function subscribeThemeMode(listener: () => void): () => void {
  modeListeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === MODE_KEY) listener();
  };
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const onMedia = () => {
    if (getThemeModeSnapshot() === "system") {
      applyThemeAttributes("system", getPaletteSnapshot());
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  media.addEventListener("change", onMedia);
  return () => {
    modeListeners.delete(listener);
    window.removeEventListener("storage", onStorage);
    media.removeEventListener("change", onMedia);
  };
}

export function getPaletteSnapshot(): BrandPalette {
  if (typeof window === "undefined") return "glacier";
  try {
    const saved = window.localStorage.getItem(PALETTE_KEY);
    if (
      saved === "iris" ||
      saved === "glacier" ||
      saved === "ember" ||
      saved === "verdant" ||
      saved === "magenta"
    ) {
      return saved;
    }
    return "glacier";
  } catch {
    return "glacier";
  }
}

export function getServerPaletteSnapshot(): BrandPalette {
  return "glacier";
}

export function subscribePalette(listener: () => void): () => void {
  paletteListeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === PALETTE_KEY) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    paletteListeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function applyThemeAttributes(
  mode: ThemeMode,
  palette: BrandPalette
): void {
  if (typeof document === "undefined") return;
  document.documentElement.dataset.theme = resolveThemeMode(mode);
  document.documentElement.dataset.palette = palette;
}

export function setThemeMode(next: ThemeMode): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(MODE_KEY, next);
  } catch {
    // Ignore storage errors
  }
  applyThemeAttributes(next, getPaletteSnapshot());
  modeListeners.forEach((listener) => listener());
}

export function setBrandPalette(next: BrandPalette): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PALETTE_KEY, next);
  } catch {
    // Ignore storage errors
  }
  applyThemeAttributes(getThemeModeSnapshot(), next);
  paletteListeners.forEach((listener) => listener());
}
