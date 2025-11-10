import React, {useState} from "react";
import {twMerge} from "tailwind-merge";
import {ConfigurationBoardProps} from "./types";
import {VIDEOS_ARRAY_OBJ} from "@/app/helpers/constants";

const ConfigurationBoard: React.FC<ConfigurationBoardProps> = ({
  width,
  setWidth,
  fps,
  setFps,
  frameIntervalMs,
  brightnessThreshold,
  setBrightnessThreshold,
  cellSize,
  setCellSize,
  paused,
  setPaused,
  selectedVideo,
  setSelectedVideo,
  volume,
  setVolume,
  className,
}) => {
  const [isMinimized, setIsMinimized] = useState(false);

  return (
    <div
      className={twMerge(
        "flex flex-col gap-4 w-fit max-w-md bg-white dark:bg-zinc-900 rounded-lg shadow-lg transition-all duration-300 ease-in-out overflow-hidden",
        isMinimized ? "py-2 px-0 gap-0" : "p-6 w-full",
        className
      )}
    >
      {/* Header con botón de minimizar */}
      <div
        className={
          !isMinimized
            ? "flex justify-between items-center gap-6"
            : "flex flex-col items-center gap-3"
        }
      >
        <span className="font-medium text-gray-700 dark:text-gray-300">
          Configuración
        </span>
        <div
          className={
            isMinimized
              ? "flex flex-row gap-3"
              : "w-full flex flex-row justify-end gap-20"
          }
        >
          {/* Botón de pausa/reanudar global */}
          <div className="flex justify-center">
            <button
              onClick={() => setPaused((p) => !p)}
              className="p-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors cursor-pointer"
              title={paused ? "Reanudar" : "Pausar"}
            >
              {paused ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                    clipRule="evenodd"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
            </button>
          </div>
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="p-2 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-lg transition-colors cursor-pointer bg-zinc-50/10"
          >
            {isMinimized ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-gray-700 dark:text-gray-300"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M5 10a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1z"
                  clipRule="evenodd"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-gray-700 dark:text-gray-300"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                  clipRule="evenodd"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Contenido del panel (controles) */}
      <div
        className={`space-y-4 transition-all duration-300 ease-in-out ${
          isMinimized ? "h-0 opacity-0" : "h-auto opacity-100"
        }`}
      >
        {/* Control de Ancho */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Ancho del video: {width}px
          </label>
          <input
            type="range"
            min="200"
            max="1200"
            value={width}
            onChange={(e) => setWidth(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
          />
        </div>

        {/* Control de FPS */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            FPS: {fps} (~{frameIntervalMs} ms por frame)
          </label>
          <input
            type="range"
            min="1"
            max="60"
            value={fps}
            onChange={(e) => setFps(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
          />
        </div>

        {/* Control de Brillo */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Umbral de brillo: {brightnessThreshold.toFixed(2)}
          </label>
          <input
            type="range"
            min="0.01"
            max="3"
            step="0.01"
            value={brightnessThreshold}
            onChange={(e) => setBrightnessThreshold(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
          />
        </div>

        {/* Control de Tamaño de Celda */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Tamaño de celda (altura de caracter): {cellSize}px
          </label>
          <input
            type="range"
            min="1"
            max="10"
            value={cellSize}
            onChange={(e) => setCellSize(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
          />
        </div>

        {/* Control de Volumen */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Volumen: {(volume * 100).toFixed(0)}%
          </label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
          />
        </div>

        {/* dropdown para elegir videos */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Seleccionar video:
          </label>
          <select
            value={selectedVideo}
            onChange={(e) => setSelectedVideo(e.target.value)}
            className="w-full bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 p-2 rounded"
          >
            {VIDEOS_ARRAY_OBJ.map((video) => (
              <option key={video.src} value={video.src}>
                {video.title}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default ConfigurationBoard;
