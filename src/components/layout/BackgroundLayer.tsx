export function BackgroundLayer() {
  return (
    <div className="fixed inset-0 -z-10">
      {/* Background GIF */}
      <img
        alt="Pixel Art Cyberpunk City"
        className="w-full h-full object-cover absolute inset-0"
        src="/background.gif"
      />
      {/* Dark overlay — harus di atas img */}
      <div className="absolute inset-0 bg-black/60 z-10" />
      <div className="scanline" />
    </div>
  );
}