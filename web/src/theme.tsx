import { useEffect, useMemo, useState, type ReactNode } from "react";
import { ConfigProvider, theme as antTheme } from "antd";
import { FONT_MONO, FONT_SANS, RADIUS, palettes, type Mode } from "./tokens";
import { ThemeContext } from "./useTheme";

// Not "llmgw.theme": older versions saved "dark" there on the first visit, whether the user wanted it or not.
const STORAGE_KEY = "llmgw.console.theme";

function initialMode(): Mode {
  return localStorage.getItem(STORAGE_KEY) === "dark" ? "dark" : "light"; // light is the default
}

// Provides the theme to Ant Design and mirrors the palette into CSS variables on <html>.
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<Mode>(initialMode);
  const palette = palettes[mode];

  useEffect(() => {
    const root = document.documentElement;
    root.style.colorScheme = mode; // native scrollbars and form controls follow the theme
    Object.entries(palette).forEach(([k, v]) => root.style.setProperty(`--${k}`, v));
    root.style.setProperty("--radius", `${RADIUS}px`);
    root.style.setProperty("--font-sans", FONT_SANS);
    root.style.setProperty("--font-mono", FONT_MONO);
  }, [mode, palette]);

  const value = useMemo(() => {
    // Only a choice made by the user is saved, so everyone else keeps following the default.
    const toggle = () => {
      const next = mode === "dark" ? "light" : "dark";
      localStorage.setItem(STORAGE_KEY, next);
      setMode(next);
    };
    return { mode, palette, toggle };
  }, [mode, palette]);

  // Main buttons and switched-on controls are pieces of the green sign, so their white letters and ticks stay readable.
  const signControl = { colorPrimary: palette.sign, colorPrimaryHover: palette.signHover };
  const focus = { activeBorderColor: palette.data, hoverBorderColor: palette.textMuted };

  return (
    <ThemeContext.Provider value={value}>
      <ConfigProvider
        renderEmpty={() => <span className="muted">No data</span>}
        theme={{
          algorithm: mode === "dark" ? antTheme.darkAlgorithm : antTheme.defaultAlgorithm,
          token: {
            colorPrimary: palette.data,
            colorBgBase: palette.bg,
            colorBgContainer: palette.surface,
            colorBgElevated: palette.surface,
            colorBorder: palette.border,
            colorBorderSecondary: palette.border,
            colorText: palette.text,
            colorTextSecondary: palette.textMuted,
            colorTextPlaceholder: palette.textMuted,
            colorSuccess: palette.ok,
            colorWarning: palette.warn,
            colorError: palette.err,
            colorInfo: palette.data,
            colorLink: palette.data,
            borderRadius: RADIUS,
            borderRadiusLG: RADIUS,
            controlHeight: 32,
            controlOutline: `${palette.data}33`,
            fontFamily: FONT_SANS,
            fontFamilyCode: FONT_MONO,
            fontSize: 14,
          },
          components: {
            Alert: { colorWarningBg: palette.surface, colorWarningBorder: palette.border },
            Button: {
              ...signControl,
              colorPrimaryActive: palette.sign,
              primaryColor: "#ffffff",
              primaryShadow: "none",
              defaultShadow: "none",
              dangerShadow: "none",
            },
            Input: focus,
            InputNumber: focus,
            Checkbox: signControl,
            Radio: signControl,
            Switch: signControl,
            DatePicker: { ...focus, ...signControl },
            Select: { ...focus, optionSelectedBg: palette.hover },
            Segmented: {
              trackBg: palette.hover,
              itemSelectedBg: mode === "dark" ? palette.border : palette.surface,
              itemColor: palette.textMuted,
            },
            Table: {
              colorBgContainer: palette.bg, // tables lie on the page, not on a card
              headerBg: palette.bg,
              headerColor: palette.textMuted,
              headerSplitColor: "transparent",
              rowExpandedBg: palette.surface,
              rowHoverBg: palette.hover,
              cellPaddingBlock: 7,
              cellPaddingInline: 10,
            },
          },
        }}
      >
        {children}
      </ConfigProvider>
    </ThemeContext.Provider>
  );
}
