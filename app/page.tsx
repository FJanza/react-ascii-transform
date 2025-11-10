"use client";
import {useState} from "react";
import AsciiRendererVideo from "./components/AsciiRenderVideo";
import ConfigurationBoard from "./components/ConfigurationBoard";
import {VIDEOS_ARRAY_OBJ} from "./helpers/constants";

export default function Home() {
  const [width, setWidth] = useState<number>(1080);
  const [fps, setFps] = useState<number>(60);
  const [brightnessThreshold, setBrightnessThreshold] = useState(0.8);
  const [cellSize, setCellSize] = useState<number>(6);
  const [paused, setPaused] = useState<boolean>(true);
  const [selectedVideo, setSelectedVideo] = useState<string>(
    VIDEOS_ARRAY_OBJ[0].src
  );
  const [volume, setVolume] = useState<number>(1);
  // intervalo en ms calculado a partir de FPS (aseguramos al menos 1ms)
  const frameIntervalMs = Math.max(1, Math.round(1000 / fps));

  return (
    <div className="flex flex-col min-h-screen items-center justify-center gap-12 bg-zinc-50 font-sans dark:bg-black p-5">
      <AsciiRendererVideo
        src={selectedVideo} // video seleccionado
        cellSize={cellSize} // tamaño de cada "bloque" en caracteres
        brightnessThreshold={brightnessThreshold} // sensibilidad del brillo
        frameInterval={frameIntervalMs} // intervalo calculado desde FPS
        width={width}
        paused={paused}
        audioLevel={volume}
      />
      <ConfigurationBoard
        className="absolute top-5 right-5"
        width={width}
        setWidth={setWidth}
        fps={fps}
        setFps={setFps}
        frameIntervalMs={frameIntervalMs}
        brightnessThreshold={brightnessThreshold}
        setBrightnessThreshold={setBrightnessThreshold}
        cellSize={cellSize}
        setCellSize={setCellSize}
        paused={paused}
        setPaused={setPaused}
        selectedVideo={selectedVideo}
        setSelectedVideo={setSelectedVideo}
        volume={volume}
        setVolume={setVolume}
      />
    </div>
  );
}
