import { useState, useEffect, useRef } from 'react';

function PurpleBunnySprite({ frame, facingLeft, isSprinting }) {
  return (
    <svg
      viewBox="0 0 18 18"
      shapeRendering="crispEdges"
      style={{
        transform: `${facingLeft ? 'scaleX(-1)' : 'scaleX(1)'} ${
          isSprinting && frame === 1 ? 'translateY(-4px)' : 'translateY(0px)'
        }`,
        transition: 'transform 110ms steps(2, end)',
      }}
      className="w-12 h-12 sm:w-14 sm:h-14 drop-shadow-[3px_3px_0px_#09090B]"
    >
      {/* Outer Dark Purple Outline */}
      <path
        fill="#4C3D75"
        d={
          frame === 0
            ? 'M4 1h3v2h1v2h2V3h1V1h3v4h1v6h-1v2h1v3h-4v-1H7v1H3v-3h1v-2H3V5h1V1z'
            : 'M4 2h3v2h1v1h2V4h1V2h3v3h1v6h-1v2h1v2h-4v-1H7v1H3v-2h1v-2H3V5h1V2z'
        }
      />
      {/* Crisp White Fur Body & Face */}
      <path
        fill="#FFFFFF"
        d="M5 2h1v3H5V2zm6 0h1v3h-1V2zM4 6h10v5H4V6zm1 5h8v3H5v-3z"
      />
      {/* Lavender Ears, Cheeks & Belly */}
      <path
        fill="#9B8EC4"
        d="M5 3h1v2H5V3zm6 0h1v2h-1V3zM4 8h2v2H4V8zm8 0h2v2h-2V8zm-4 1h2v1H8V9zm-1 2h4v2H7v-2z"
      />
      {/* Crisp Black Pixel Eyes */}
      <path fill="#09090B" d="M6 7h1v2H6V7zm5 0h1v2h-1V7z" />
    </svg>
  );
}

export default function CodePet() {
  // Position in viewport percentages (x: 4% -> 90%, y: 12% -> 88%)
  const [pos, setPos] = useState({ x: 82, y: 84 });
  const [facingLeft, setFacingLeft] = useState(true);
  const [isScrolling, setIsScrolling] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [frame, setFrame] = useState(0);
  const [bubbleText, setBubbleText] = useState(null);

  const dirRef = useRef({ vx: -0.22, vy: 0.04 });
  const isScrollingRef = useRef(false);
  const isPausedRef = useRef(false);
  const scrollTimerRef = useRef(null);
  const lastScrollYRef = useRef(0);

  // Sync ref states for smooth animation loop
  useEffect(() => {
    isScrollingRef.current = isScrolling;
  }, [isScrolling]);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  // React to user scrolling: boost sprint speed & nudge vertical travel with scroll direction
  useEffect(() => {
    lastScrollYRef.current = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      const deltaY = currentY - lastScrollYRef.current;
      lastScrollYRef.current = currentY;

      setIsScrolling(true);

      // Nudge pet vertically based on scroll direction so it roams across the page as you scroll
      if (Math.abs(deltaY) > 1) {
        dirRef.current.vy = deltaY > 0 ? Math.abs(dirRef.current.vy || 0.14) : -Math.abs(dirRef.current.vy || 0.14);
      }

      clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = setTimeout(() => {
        setIsScrolling(false);
      }, 280);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(scrollTimerRef.current);
    };
  }, []);

  // Continuous free-roaming movement loop across the entire screen
  useEffect(() => {
    let animId;

    const step = () => {
      if (!isPausedRef.current) {
        // Sprint 3.2x faster while the user is actively scrolling
        const speedMultiplier = isScrollingRef.current ? 3.2 : 1;

        setPos((prev) => {
          let nextX = prev.x + dirRef.current.vx * speedMultiplier;
          let nextY = prev.y + dirRef.current.vy * speedMultiplier;

          // Bounce off left and right viewport edges
          if (nextX <= 3) {
            nextX = 3;
            dirRef.current.vx = Math.abs(dirRef.current.vx);
            setFacingLeft(false);
          } else if (nextX >= 91) {
            nextX = 91;
            dirRef.current.vx = -Math.abs(dirRef.current.vx);
            setFacingLeft(true);
          }

          // Bounce off top (below navbar) and bottom viewport edges
          if (nextY <= 11) {
            nextY = 11;
            dirRef.current.vy = Math.abs(dirRef.current.vy);
          } else if (nextY >= 88) {
            nextY = 88;
            dirRef.current.vy = -Math.abs(dirRef.current.vy);
          }

          return { x: nextX, y: nextY };
        });
      }

      animId = requestAnimationFrame(step);
    };

    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, []);

  // Occasional playful direction & vertical drift change so roaming feels organic
  useEffect(() => {
    const wanderTimer = setInterval(() => {
      if (isPausedRef.current) return;
      const randomSignX = Math.random() > 0.35 ? 1 : -1;
      const newVx = dirRef.current.vx * randomSignX;
      dirRef.current.vx = newVx;
      setFacingLeft(newVx < 0);

      // Gentle vertical wander between -0.14 and +0.14
      dirRef.current.vy = (Math.random() - 0.5) * 0.28;
    }, 3800);

    return () => clearInterval(wanderTimer);
  }, []);

  // 2-frame pixel leg/ear hop animation (faster when sprinting during scroll)
  useEffect(() => {
    const frameInterval = setInterval(
      () => {
        if (!isPaused) {
          setFrame((f) => (f === 0 ? 1 : 0));
        }
      },
      isScrolling ? 110 : 320
    );

    return () => clearInterval(frameInterval);
  }, [isScrolling, isPaused]);

  const handlePetClick = () => {
    const quips = [
      'Zoomies activated!!',
      'Caught me! Purr.exe',
      'Scroll faster, I love running!',
      'Pixie OS patrol mode!',
    ];
    setBubbleText(quips[Math.floor(Math.random() * quips.length)]);
    // Flip direction playfully on click
    dirRef.current.vx = -dirRef.current.vx;
    setFacingLeft(dirRef.current.vx < 0);

    setTimeout(() => {
      setBubbleText(null);
    }, 2200);
  };

  return (
    <div
      style={{
        left: `${pos.x}%`,
        top: `${pos.y}%`,
      }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="fixed z-40 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none"
    >
      <div className="relative flex flex-col items-center">
        {/* Pop-up Pixel Speech Bubble on Click or Scroll */}
        {(bubbleText || isScrolling) && (
          <div className="mb-1.5 whitespace-nowrap bg-white dark:bg-[#181622] border-2 border-[#09090B] shadow-pixel-sm px-2 py-0.5 font-pixel text-[9px] text-[#4C3D75] dark:text-[#DCD6F0]">
            {bubbleText || 'NYOOM! 💨'}
          </div>
        )}

        {/* Clickable Free-Roaming Purple Bunny Sprite */}
        <button
          onClick={handlePetClick}
          title="Click me while I roam!"
          className="pointer-events-auto bg-transparent border-0 p-1 focus:outline-none"
        >
          <PurpleBunnySprite
            frame={frame}
            facingLeft={facingLeft}
            isSprinting={isScrolling}
          />
        </button>
      </div>
    </div>
  );
}