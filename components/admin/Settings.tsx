import React from 'react';
import Card from '../shared/Card';
import { ThemeSettings } from '../../types';
import { useTheme } from '../../hooks/useTheme';

const Settings: React.FC = () => {
  const { themeSettings, setThemeSettings } = useTheme();

  const handleModeChange = (mode: ThemeSettings['mode']) => {
    setThemeSettings({ ...themeSettings, mode });
  };

  const handleColorChange = (colorType: 'primaryColor' | 'secondaryColor', value: string) => {
    setThemeSettings({ ...themeSettings, [colorType]: value });
  };

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-secondary-900 dark:text-secondary-100">Setări Temă</h2>
      <Card>
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-medium mb-2">Mod Afișare</h3>
            <div className="flex flex-wrap gap-4">
              {['light', 'dark', 'custom'].map((mode) => (
                <button
                  key={mode}
                  onClick={() => handleModeChange(mode as ThemeSettings['mode'])}
                  className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                    themeSettings.mode === mode
                      ? 'bg-primary-600 text-white shadow-lg'
                      : 'bg-secondary-200 dark:bg-secondary-700 hover:bg-secondary-300 dark:hover:bg-secondary-600'
                  }`}
                >
                  {mode.charAt(0).toUpperCase() + mode.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {themeSettings.mode === 'custom' && (
            <div>
              <h3 className="text-lg font-medium mb-4">Culori Personalizate</h3>
              <div className="flex items-center gap-8 flex-wrap">
                <div className="flex flex-col items-center">
                  <label htmlFor="primaryColor" className="mb-2 font-medium">Culoare Primară</label>
                  <input
                    type="color"
                    id="primaryColor"
                    value={themeSettings.primaryColor}
                    onChange={(e) => handleColorChange('primaryColor', e.target.value)}
                    className="w-24 h-12 p-0 border-none rounded-md cursor-pointer bg-transparent"
                  />
                </div>
                <div className="flex flex-col items-center">
                  <label htmlFor="secondaryColor" className="mb-2 font-medium">Culoare Secundară</label>
                  <input
                    type="color"
                    id="secondaryColor"
                    value={themeSettings.secondaryColor}
                    onChange={(e) => handleColorChange('secondaryColor', e.target.value)}
                    className="w-24 h-12 p-0 border-none rounded-md cursor-pointer bg-transparent"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

export default Settings;
