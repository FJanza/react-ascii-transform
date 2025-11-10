export interface ConfigurationBoardProps {
  width: number;
  setWidth: React.Dispatch<React.SetStateAction<number>>;
  fps: number;
  setFps: React.Dispatch<React.SetStateAction<number>>;
  frameIntervalMs: number;
  brightnessThreshold: number;
  setBrightnessThreshold: React.Dispatch<React.SetStateAction<number>>;
  cellSize: number;
  setCellSize: React.Dispatch<React.SetStateAction<number>>;
  paused: boolean;
  setPaused: React.Dispatch<React.SetStateAction<boolean>>;
  selectedVideo: string;
  setSelectedVideo: React.Dispatch<React.SetStateAction<string>>;
  volume: number;
  setVolume: React.Dispatch<React.SetStateAction<number>>;
  className: string;
}
