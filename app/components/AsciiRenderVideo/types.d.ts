export interface AsciiRendererVideoProps {
  src: string;
  width?: number;
  cellSize?: number;
  brightnessThreshold?: number;
  frameInterval?: number; // ms
  paused?: boolean;
  dev?: boolean;
  audioLevel?: number;
}
