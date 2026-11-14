import { useState, useEffect, useRef } from 'react';

export default function PixieGirl() {
  const [isBlinking, setIsBlinking] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  // Natural eye-blink cycle every ~3.4s
  useEffect(() => {
    let blinkTimeout;
    const interval = setInterval(() => {
      setIsBlinking(true);
      blinkTimeout = setTimeout(() => {
        setIsBlinking(false);
      }, 180);
    }, 3400);

    return () => {
      clearInterval(interval);
      clearTimeout(blinkTimeout);
    };
  }, []);

  const triggerManualBlink = () => {
    setIsBlinking(true);
    setTimeout(() => setIsBlinking(false), 190);
  };

  const handleMouseMove = (e) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: relY * -12, y: relX * 12 });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      onClick={triggerManualBlink}
      title="Click to blink!"
      className="relative flex items-center justify-center w-full py-4 select-none"
    >
      {/* Ambient Lavender Glow Behind Her */}
      <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#9B8EC4]/35 dark:bg-[#7C3AED]/25 blur-3xl pointer-events-none" />

      {/* Floating Pixel Sparkles */}
      <svg
        viewBox="0 0 16 16"
        shapeRendering="crispEdges"
        className="w-6 h-6 absolute top-4 left-8 sm:left-14 animate-pulse pointer-events-none"
      >
        <path fill="#09090B" d="M7 2h2v4h4v2H9v4H7V8H3V6h4V2z" />
        <path fill="#DCD6F0" d="M7 3h2v3h3v2H9v3H7V8H4V6h3V3z" />
      </svg>
      <svg
        viewBox="0 0 16 16"
        shapeRendering="crispEdges"
        className="w-5 h-5 absolute bottom-8 right-8 sm:right-14 animate-bounce pointer-events-none"
      >
        <path fill="#09090B" d="M7 2h2v4h4v2H9v4H7V8H3V6h4V2z" />
        <path fill="#9B8EC4" d="M7 3h2v3h3v2H9v3H7V8H4V6h3V3z" />
      </svg>

      {/* Boxless Floating 48x48 Lo-Fi Headphone Pixel Girl */}
      <div
        style={{
          transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: 'transform 140ms ease-out',
        }}
        className="animate-float-hero relative z-10"
      >
        <svg
          viewBox="0 0 48 48"
          shapeRendering="crispEdges"
          aria-label="Floating pixel art girl wearing headphones with blinking eyes"
          className="w-64 h-64 sm:w-80 sm:h-80 md:w-[350px] md:h-[350px] drop-shadow-[6px_6px_0px_#09090B]"
        >
          {/* ================= OUTER PIXEL OUTLINE (#09090B) ================= */}
          <path
            fill="#09090B"
            d="M19 3h7v1h3v2h2v-2h5v1h3v2h2v4h1v14h-1v7h1v3h-2v1h-2v-1h-2v3h3v3h1v6H8v-4h1v-3h2v-2h2v-2h-1v-1h-2v-2H8v-4H7v-6H5v-2h2v-3h1v-3h2V9h2V7h3V5h4V3z"
          />

          {/* ================= HIGH PONYTAIL & HAIR (#4C3D75 / #352954) ================= */}
          {/* Ponytail Base */}
          <path
            fill="#4C3D75"
            d="M32 5h4v1h2v2h2v4h1v12h-1v6h1v3h-2v-2h-1v2h-2v-5h-1v-8h-1V8h-2V5z"
          />
          {/* Ponytail Shadow Depth */}
          <path
            fill="#352954"
            d="M36 7h2v3h1v11h-1v7h-1v-6h-1V9h-1V7h1z"
          />
          {/* Ponytail Lavender Highlights */}
          <path
            fill="#9B8EC4"
            d="M33 6h2v2h1v4h-1V9h-2V6zm3 9h1v5h-1v-5z"
          />

          {/* Main Crown & Bangs Hair */}
          <path
            fill="#4C3D75"
            d="M19 4h6v1h3v2h2v12h-2v8h-2v5h-2v-6h-1v-6h-2v-3h-2v2h-2v-3h-2v2h-2v-2H9v2H8v-3h1v-3h1v-2h2V8h3V6h4V4z"
          />
          {/* Hair Shine Crown Highlights */}
          <path
            fill="#9B8EC4"
            d="M18 6h6v1h2v2h-2V8h-6v1h-3V7h3V6zm-5 4h2v2h-2v-2zm11 1h2v2h-2v-2z"
          />
          {/* Framing Side Hair Strands */}
          <path
            fill="#09090B"
            d="M11 26h1v7h-1v-7zm13 1h1v7h-1v-7z"
          />
          <path
            fill="#4C3D75"
            d="M24 22h2v9h-2v-9z"
          />

          {/* ================= HEADPHONES (BLACK + CHARCOAL + LAVENDER ACCENTS) ================= */}
          {/* Headband */}
          <path
            fill="#18181B"
            d="M20 4h4v1h3v2h2v3h1v5h-2v-5h-1V7h-3V5h-4V4z"
          />
          <path
            fill="#71717A"
            d="M21 5h3v1h2v2h1v4h-1V8h-2V6h-3V5z"
          />
          {/* Earcup Outer Shell */}
          <path
            fill="#09090B"
            d="M26 16h6v1h2v2h1v6h-1v2h-2v1h-6v-1h-1v-9h1v-2z"
          />
          <path
            fill="#27272A"
            d="M27 17h5v1h1v7h-1v1h-5v-9z"
          />
          {/* Earcup Metallic/Lavender Rim & Core */}
          <path
            fill="#D4D4DC"
            d="M28 18h3v1h1v5h-1v1h-3v-7z"
          />
          <path
            fill="#18181B"
            d="M29 19h2v5h-2v-5z"
          />
          <path
            fill="#9B8EC4"
            d="M28 20h1v3h-1v-3z"
          />
          {/* Headphone Cord */}
          <path
            fill="#09090B"
            d="M28 28h1v13h-1V28z"
          />

          {/* ================= FACE & SKIN (#FFFFFF / #F4F4F6 / #D4D4DC) ================= */}
          <path
            fill="#FFFFFF"
            d="M12 17h2v-1h2v1h2v-1h2v2h3v7h2v3h-2v2h-2v1h-7v-1h-2v-2h-1v-3H9v-5h1v-2h2v-1z"
          />
          {/* Soft Under-Bang & Jaw Shading */}
          <path
            fill="#E4E4EC"
            d="M12 17h7v1h-7v-1zm-2 11h2v1h7v1h-7v-1h-2v-1z"
          />

          {/* Eyebrows */}
          <path
            fill="#09090B"
            d="M10 19h3v1h-3v-1zm7 0h4v1h-4v-1z"
          />

          {/* ================= BLINKING vs OPEN EYES ================= */}
          {isBlinking ? (
            <>
              {/* Closed Lo-Fi Lashes (matches your reference) */}
              <path
                fill="#09090B"
                d="M8 22h5v1H8v-1zm2 1h3v1h-3v-1zm6-1h6v1h-6v-1zm0 1h5v1h-5v-1z"
              />
            </>
          ) : (
            <>
              {/* Upper Eyelashes */}
              <path
                fill="#09090B"
                d="M8 21h5v1H8v-1zm8 0h6v1h-6v-1z"
              />
              {/* Left Eye Iris (Purple + Lavender + White Glint) */}
              <path fill="#09090B" d="M10 22h3v3h-3v-3z" />
              <path fill="#4C3D75" d="M11 22h2v3h-2v-3z" />
              <path fill="#9B8EC4" d="M11 24h2v1h-2v-1z" />
              <path fill="#FFFFFF" d="M11 22h1v1h-1v-1z" />

              {/* Right Eye Iris (Purple + Lavender + White Glint) */}
              <path fill="#09090B" d="M17 22h4v3h-4v-3z" />
              <path fill="#4C3D75" d="M18 22h3v3h-3v-3z" />
              <path fill="#9B8EC4" d="M18 24h3v1h-3v-1z" />
              <path fill="#FFFFFF" d="M18 22h1v1h-1v-1z" />
            </>
          )}

          {/* Soft Lavender Cheek Blush & Subtle Freckle Dots */}
          <path
            fill="#DCD6F0"
            d="M10 25h2v1h-2v-1zm10 0h3v1h-3v-1z"
          />
          <path
            fill="#4C3D75"
            d="M11 24h1v1h-1v-1zm10 0h1v1h-1v-1z"
          />

          {/* Cute Minimal Pixel Mouth */}
          <path
            fill="#9B8EC4"
            d="M13 28h2v1h-2v-1z"
          />

          {/* Tiny White Pixel Earring */}
          <path
            fill="#FFFFFF"
            d="M26 28h2v2h-2v-2z"
          />

          {/* ================= NECK, INNER SHIRT & GRAY HOODIE ================= */}
          {/* Neck */}
          <path
            fill="#E4E4EC"
            d="M18 31h5v4h-5v-4z"
          />
          {/* White Inner Tee */}
          <path
            fill="#FFFFFF"
            d="M17 34h7v8h-7v-8z"
          />
          <path
            fill="#9B8EC4"
            d="M18 35h2v5h-2v-5z"
          />

          {/* Gray Pixel Hoodie (#71717A / #52525B / #A1A1AA) */}
          <path
            fill="#71717A"
            d="M12 35h5v9H9v-4h1v-3h2v-2zm12-1h7v2h4v2h2v6H24V34z"
          />
          {/* Hoodie Collar & Fold Highlights */}
          <path
            fill="#A1A1AA"
            d="M13 34h4v2h-4v-2zm11 0h5v2h-5v-2zm-13 5h4v1h-4v-1zm16 0h6v1h-6v-1z"
          />
          {/* Hoodie Shadow Creases */}
          <path
            fill="#3F3F46"
            d="M15 37h2v7h-2v-7zm9 0h2v7h-2v-7zm6 3h5v4h-5v-4z"
          />
        </svg>
      </div>
    </div>
  );
}