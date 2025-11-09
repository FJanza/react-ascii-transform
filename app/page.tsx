import AsciiRendererPhoto from "./components/AsciiRenderPhoto";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <AsciiRendererPhoto
        src="./duki-fumando.webp"
        cellSize={3}
        brightnessThreshold={0.7}
        width={600}
      />
    </div>
  );
}
