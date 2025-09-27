import React, { createContext, useState, useEffect, useCallback, useMemo } from 'react';
import { ThemeSettings, ThemeContextType } from '../types';
import { generateRgbPalette } from '../utils/colors';

const defaultTheme: ThemeSettings = {
  mode: 'light',
  primaryColor: '#2563eb', // Tailwind blue-600
  secondaryColor: '#64748b', // Tailwind slate-500
};

export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [themeSettings, setThemeSettings] = useState<ThemeSettings>(() => {
    try {
      const savedSettings = localStorage.getItem('themeSettings');
      return savedSettings ? JSON.parse(savedSettings) : defaultTheme;
    } catch (error) {
      console.error("Failed to parse theme settings from localStorage", error);
      return defaultTheme;
    }
  });

  const applyPalette = useCallback((prefix: 'primary' | 'secondary', palette: Record<string, string>) => {
    Object.entries(palette).forEach(([shade, rgbString]) => {
      document.documentElement.style.setProperty(`--color-${prefix}-${shade}`, rgbString);
    });
  }, []);

  useEffect(() => {
    localStorage.setItem('themeSettings', JSON.stringify(themeSettings));
    const root = document.documentElement;

    const defaultLightPrimaryPalette = generateRgbPalette(defaultTheme.primaryColor);
    const defaultLightSecondaryPalette = generateRgbPalette(defaultTheme.secondaryColor);
    const defaultDarkPrimaryPalette = generateRgbPalette('#60a5fa'); // Tailwind blue-400
    const defaultDarkSecondaryPalette = generateRgbPalette('#94a3b8'); // Tailwind slate-400

    if (themeSettings.mode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    if (themeSettings.mode === 'custom') {
      applyPalette('primary', generateRgbPalette(themeSettings.primaryColor));
      applyPalette('secondary', generateRgbPalette(themeSettings.secondaryColor));
    } else if (themeSettings.mode === 'dark') {
      applyPalette('primary', defaultDarkPrimaryPalette);
      applyPalette('secondary', defaultDarkSecondaryPalette);
    } else { // light mode
      applyPalette('primary', defaultLightPrimaryPalette);
      applyPalette('secondary', defaultLightSecondaryPalette);
    }
  }, [themeSettings, applyPalette]);

  const value = useMemo(() => ({ themeSettings, setThemeSettings }), [themeSettings]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};
