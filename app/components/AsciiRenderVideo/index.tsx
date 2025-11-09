"use client";
import {toAscii} from "@/app/utils/ascii";
import React, {useEffect, useRef, useState} from "react";
import {AsciiRendererVideoProps} from "./types";

export default function AsciiRendererVideo({
  src,
  width,
  cellSize = 4,
  brightnessThreshold = 1,
  frameInterval = 100,
  paused,
  dev = false,
}: AsciiRendererVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ascii, setAscii] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [internalBrightnessThreshold, setInternalBrightnessThreshold] =
    useState(brightnessThreshold);

  // Ref para evitar re-render del efecto principal
  const brightnessRef = useRef(brightnessThreshold);
  // Mantener el ref sincronizado con el estado interno de brillo o con la prop si está definida
  useEffect(() => {
    brightnessRef.current = internalBrightnessThreshold ?? brightnessThreshold;
  }, [internalBrightnessThreshold, brightnessThreshold]);

  // Si el prop `brightnessThreshold` cambia desde el padre, sincronizamos el estado interno
  useEffect(() => {
    if (brightnessThreshold !== undefined) {
      // Actualizar de forma asíncrona para evitar renders encadenados detectados por el linter
      if (brightnessThreshold !== internalBrightnessThreshold) {
        setTimeout(
          () => setInternalBrightnessThreshold(brightnessThreshold),
          0
        );
      }
    }
  }, [brightnessThreshold, internalBrightnessThreshold]);
  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let intervalId: NodeJS.Timeout;

    const captureFrame = () => {
      if (!video || video.paused || video.ended) return;

      // Evitar procesar frames si las dimensiones del video no están disponibles aún
      if (!video.videoWidth || !video.videoHeight) {
        // limpiar salida para evitar restos incorrectos
        // (por ejemplo: cuando se cambia `width` antes de que cargue metadata)
        setAscii("");
        return;
      }

      const finalWidth = width || video.videoWidth;
      // asegurar que sea entero
      const finalWidthInt = Math.max(1, Math.floor(finalWidth));
      const scale = finalWidthInt / video.videoWidth;
      const height = Math.max(1, Math.floor(video.videoHeight * scale));

      canvas.width = finalWidthInt;
      canvas.height = height;
      ctx.drawImage(video, 0, 0, finalWidthInt, height);

      // getImageData lanzará si las dimensiones son inválidas; usamos enteros y >0
      let frameData: Uint8ClampedArray;
      try {
        frameData = ctx.getImageData(0, 0, finalWidthInt, height).data;
      } catch {
        // en caso de error limpia
        setAscii("");
        return;
      }
      const asciiFrame = toAscii(
        height,
        finalWidthInt,
        cellSize,
        frameData,
        brightnessRef.current
      );

      setAscii(asciiFrame);
    };

    const startCapture = () => {
      if (intervalId) clearInterval(intervalId);
      intervalId = setInterval(captureFrame, frameInterval);
    };

    const stopCapture = () => {
      if (intervalId) clearInterval(intervalId);
    };

    video.addEventListener("play", startCapture);
    video.addEventListener("pause", stopCapture);
    video.addEventListener("ended", stopCapture);

    // Si el video ya está reproduciéndose cuando este efecto corre, iniciar la captura inmediatamente
    if (!video.paused && !video.ended) {
      startCapture();
    }

    return () => {
      stopCapture();
      video.removeEventListener("play", startCapture);
      video.removeEventListener("pause", stopCapture);
      video.removeEventListener("ended", stopCapture);
    };
  }, [width, cellSize, frameInterval]);

  // Permitir controlar la pausa/reproducción desde el padre mediante la prop `paused`
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (paused === undefined) return;
    if (paused) {
      video.pause();
      // Evitar setState síncrono dentro del efecto
      setTimeout(() => setIsPlaying(false), 0);
    } else {
      // play() devuelve una promesa a veces
      void video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  }, [paused]);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <video
        ref={videoRef}
        src={src}
        crossOrigin="anonymous"
        controls={dev}
        className="hidden"
      />
      <canvas ref={canvasRef} style={{display: "none"}} />
      {paused && (
        <pre
          style={{
            fontFamily: "monospace",
            lineHeight: `${cellSize * 1.2}px`,
            letterSpacing: "1px",
            whiteSpace: "pre",
            color: "transparent",
            backgroundColor: "rgba(68, 85, 85, 0.15)",
            position: "absolute",
          }}
        >
          {ascii}
        </pre>
      )}
      <pre
        style={{
          fontFamily: "monospace",
          lineHeight: `${cellSize * 1.2}px`,
          letterSpacing: "1px",
          whiteSpace: "pre",
          color: paused ? "#fafafa" : "",
        }}
      >
        {ascii}
      </pre>

      {dev && (
        <div className="flex flex-row justify-center items-center gap-12">
          <button
            onClick={() => {
              const video = videoRef.current;
              if (!video) return;
              if (isPlaying) video.pause();
              else video.play();
              setIsPlaying(!isPlaying);
            }}
            style={{marginTop: "8px"}}
          >
            {isPlaying ? "Pause" : "Play"}
          </button>
          <div className="flex flex-col items-center">
            <label>Brightness: {internalBrightnessThreshold.toFixed(1)}</label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={internalBrightnessThreshold}
              onChange={(e) => {
                const newThreshold = parseFloat(e.target.value);
                setInternalBrightnessThreshold(newThreshold);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
