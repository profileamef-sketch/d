
// This is a simplified shade generator. A real-world one would use a more complex color theory model (like HSL/HSV).
const mix = (c1: number[], c2: number[], weight: number): number[] => {
    return c1.map((c, i) => Math.round(c * (1 - weight) + c2[i] * weight));
}

// Generates a map of Tailwind color shade keys to RGB color strings (e.g., "255 255 255")
export const generateRgbPalette = (baseHex: string): Record<string, string> => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(baseHex);
    if (!result) return {};
    
    const baseRgb = [parseInt(result[1], 16), parseInt(result[2], 16), parseInt(result[3], 16)];
    const white = [255, 255, 255];
    // Use a dark slate color instead of pure black for softer shades
    const black = [15, 23, 42]; 

    const palette: Record<string, number[]> = {
        '500': baseRgb,
        '400': mix(baseRgb, white, 0.20),
        '300': mix(baseRgb, white, 0.40),
        '200': mix(baseRgb, white, 0.60),
        '100': mix(baseRgb, white, 0.80),
        '50': mix(baseRgb, white, 0.95),
        '600': mix(baseRgb, black, 0.15),
        '700': mix(baseRgb, black, 0.30),
        '800': mix(baseRgb, black, 0.50),
        '900': mix(baseRgb, black, 0.70),
        '950': mix(baseRgb, black, 0.85),
    };

    const rgbStringPalette: Record<string, string> = {};
    for (const key in palette) {
        rgbStringPalette[key] = palette[key].join(' ');
    }
    
    return rgbStringPalette;
}
