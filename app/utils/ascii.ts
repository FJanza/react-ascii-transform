import {CHARS_ASCII} from "../helpers/constants";

/**
 * Convierte una imagen en arte ASCII
 * @param height - Altura total de la imagen en píxeles
 * @param width - Ancho total de la imagen en píxeles
 * @param cellSize - Tamaño de cada celda ASCII en píxeles
 * @param imgData - Array con los datos de la imagen (RGBA)
 * @param brightnessThreshold - Factor de ajuste del brillo (1.0 = sin ajuste)
 * @returns String con la representación ASCII de la imagen
 */
export const toAscii = (
  height: number,
  width: number,
  cellSize: number,
  imgData: Uint8ClampedArray,
  brightnessThreshold: number
) => {
  let output = "";

  for (let y = 0; y < height; y += cellSize) {
    for (let x = 0; x < width; x += cellSize) {
      const i = (y * width + x) * 4;
      const r = imgData[i];
      const g = imgData[i + 1];
      const b = imgData[i + 2];
      const brightness = (r + g + b) / 3;

      const adjusted = Math.min(255, brightness * brightnessThreshold);
      const charIndex = Math.floor((adjusted / 255) * (CHARS_ASCII.length - 1));
      const char = CHARS_ASCII[CHARS_ASCII.length - 1 - charIndex];
      output += char;
    }
    output += "\n";
  }

  return output;
};
