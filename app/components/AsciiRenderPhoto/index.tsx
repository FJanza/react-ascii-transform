"use client";
import {useEffect, useRef, useState} from "react";
import {AsciiRendererProps} from "./types";
import {toAscii} from "@/app/utils/ascii";

export default function AsciiRendererPhoto({
  src,
  width,
  cellSize = 4,
  brightnessThreshold = 1, // va de 0 a 1
}: AsciiRendererProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ascii, setAscii] = useState("");

  useEffect(() => {
    const img = new Image();
    img.src = src;
    img.crossOrigin = "Anonymous";
    img.onload = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const finalWidth = width || img.width;

      const scale = finalWidth / img.width;
      const height = img.height * scale;
      canvas.width = finalWidth;
      canvas.height = height;

      ctx.drawImage(img, 0, 0, finalWidth, height);

      const imageData = ctx.getImageData(0, 0, finalWidth, height).data;
      const imageAscii = toAscii(
        height,
        finalWidth,
        cellSize,
        imageData,
        brightnessThreshold
      );

      setAscii(imageAscii);
    };
  }, [src, width, cellSize, brightnessThreshold]);

  return (
    <div
      style={{display: "flex", flexDirection: "column", alignItems: "center"}}
    >
      <canvas ref={canvasRef} style={{display: "none"}} />
      <pre
        style={{
          fontFamily: "monospace",
          lineHeight: `${cellSize * 1.2}px`,
          letterSpacing: "1px",
        }}
      >
        {ascii}
      </pre>
    </div>
  );
}
