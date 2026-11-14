const STAR_FIELD = [
  // Top sky & upper constellation
  { top: '5%', left: '4%', size: 'w-4 h-4', delay: '0s', variant: 'lilac', type: 'burst' },
  { top: '9%', left: '19%', size: 'w-3 h-3', delay: '0.6s', variant: 'white', type: 'dot' },
  { top: '6%', left: '33%', size: 'w-5 h-5', delay: '1.1s', variant: 'purple', type: 'four' },
  { top: '14%', left: '46%', size: 'w-5 h-5', delay: '0.3s', variant: 'lilac', type: 'burst' },
  { top: '7%', left: '61%', size: 'w-3.5 h-3.5', delay: '1.5s', variant: 'white', type: 'four' },
  { top: '12%', right: '22%', size: 'w-4 h-4', delay: '0.8s', variant: 'purple', type: 'burst' },
  { top: '6%', right: '8%', size: 'w-3.5 h-3.5', delay: '1.9s', variant: 'lilac', type: 'dot' },

  // Mid sky around typography & Pixie Girl
  { top: '26%', left: '8%', size: 'w-3.5 h-3.5', delay: '1.4s', variant: 'purple', type: 'four' },
  { top: '22%', left: '39%', size: 'w-4 h-4', delay: '0.2s', variant: 'white', type: 'burst' },
  { top: '33%', left: '52%', size: 'w-5 h-5', delay: '1.7s', variant: 'lilac', type: 'burst' },
  { top: '28%', right: '5%', size: 'w-4 h-4', delay: '0.5s', variant: 'purple', type: 'four' },
  { top: '44%', left: '44%', size: 'w-3 h-3', delay: '2.2s', variant: 'white', type: 'dot' },
  { top: '48%', right: '3%', size: 'w-5 h-5', delay: '1.0s', variant: 'lilac', type: 'burst' },

  // Lower sky constellation
  { top: '64%', left: '5%', size: 'w-5 h-5', delay: '0.9s', variant: 'lilac', type: 'burst' },
  { top: '72%', left: '18%', size: 'w-3.5 h-3.5', delay: '1.6s', variant: 'purple', type: 'four' },
  { top: '82%', left: '10%', size: 'w-3 h-3', delay: '0.4s', variant: 'white', type: 'dot' },
  { top: '68%', left: '42%', size: 'w-4 h-4', delay: '1.2s', variant: 'purple', type: 'burst' },
  { top: '80%', left: '34%', size: 'w-4 h-4', delay: '2.0s', variant: 'lilac', type: 'four' },
  { top: '85%', left: '51%', size: 'w-5 h-5', delay: '0.7s', variant: 'white', type: 'burst' },
  { top: '66%', right: '42%', size: 'w-3.5 h-3.5', delay: '1.3s', variant: 'purple', type: 'dot' },
  { top: '78%', right: '14%', size: 'w-5 h-5', delay: '0.1s', variant: 'lilac', type: 'burst' },
  { top: '86%', right: '6%', size: 'w-4 h-4', delay: '1.8s', variant: 'purple', type: 'four' },
];

function getStarFill(variant) {
  if (variant === 'purple') return '#9B8EC4';
  if (variant === 'white') return '#FFFFFF';
  return '#DCD6F0';
}

function FourPointPixelStar({ className, variant }) {
  const fill = getStarFill(variant);
  return (
    <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={className}>
      <path fill="#09090B" d="M7 1h2v4h1v1h4v2h-4v1H9v4H7V9H6V8H2V6h4V5h1V1z" />
      <path fill={fill} d="M7 2h2v4h4v2H9v4H7V8H3V6h4V2z" />
    </svg>
  );
}

function BurstSparkleStar({ className, variant }) {
  const fill = getStarFill(variant);
  return (
    <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={className}>
      {/* Black crisp pixel outline */}
      <path
        fill="#09090B"
        d="M7 0h2v4h1v2h2v1h4v2h-4v1h-2v2H9v4H7v-4H6v-2H4V9H0V7h4V6h2V4h1V0z"
      />
      {/* Main sparkle cross */}
      <path
        fill={fill}
        d="M7 1h2v5h1v1h5v2h-5v1H9v5H7v-5H6V9H1V7h5V6h1V1z"
      />
      {/* Diagonal corner twinkle pixels + bright white core */}
      <path fill="#9B8EC4" d="M4 4h1v1H4V4zm7 0h1v1h-1V4zM4 11h1v1H4v-1zm7 0h1v1h-1v-1z" />
      <path fill="#FFFFFF" d="M7 7h2v2H7V7z" />
    </svg>
  );
}

function PixelDustStar({ className, variant }) {
  const fill = getStarFill(variant);
  return (
    <svg viewBox="0 0 8 8" shapeRendering="crispEdges" className={className}>
      <path fill="#09090B" d="M3 1h2v2h2v2H5v2H3V5H1V3h2V1z" />
      <path fill={fill} d="M3 2h2v1h1v2H5v1H3V5H2V3h1V2z" />
    </svg>
  );
}

export default function HeroSky() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0"
    >
      {/* Crisp 24x24 Pixel Crescent Moon (Top-Right Sky) */}
      <div className="animate-float-hero absolute top-3 right-4 sm:top-6 sm:right-12">
        <svg
          viewBox="0 0 24 24"
          shapeRendering="crispEdges"
          className="w-14 h-14 sm:w-20 sm:h-20 drop-shadow-[4px_4px_0px_#09090B]"
        >
          <path
            fill="#09090B"
            d="M9 2h5v2h-2v2h-2v3H9v6h1v3h2v2h4v-1h2v-2h2v3h-2v2h-3v1H8v-1H5v-2H3v-3H2V9h1V6h2V4h4V2z"
          />
          <path
            fill="#DCD6F0"
            d="M9 3h3v1h-2v2H8v3H7v6h1v3h2v2h5v-1h3v1h-2v1H8v-1H6v-2H4v-3H3V9h1V6h2V4h3V3z"
          />
          <path
            fill="#9B8EC4"
            d="M4 13h2v3h2v2h2v2h5v1H8v-1H6v-2H4v-5z"
          />
          <path fill="#FFFFFF" d="M6 5h2v2H6V5zM5 8h1v3H5V8z" />
        </svg>
      </div>

      {/* 22-Star Sparkly Pixel Constellation */}
      {STAR_FIELD.map((star, idx) => (
        <div
          key={idx}
          style={{
            top: star.top,
            left: star.left,
            right: star.right,
            animationDelay: star.delay,
          }}
          className={`${
            star.type === 'burst' ? 'animate-sparkle-burst' : 'animate-pixel-twinkle'
          } absolute`}
        >
          {star.type === 'burst' && (
            <BurstSparkleStar className={star.size} variant={star.variant} />
          )}
          {star.type === 'four' && (
            <FourPointPixelStar className={star.size} variant={star.variant} />
          )}
          {star.type === 'dot' && (
            <PixelDustStar className={star.size} variant={star.variant} />
          )}
        </div>
      ))}

      {/* Primary Diagonal Pixel Shooting Star */}
      <div className="animate-shooting-star absolute top-8 right-16 sm:right-32 flex items-center">
        <svg
          viewBox="0 0 40 24"
          shapeRendering="crispEdges"
          className="w-24 h-14 sm:w-32 sm:h-20"
        >
          <path fill="#DCD6F0" d="M34 2h3v2h-3V2zm-5 3h4v2h-4V5zm-5 3h4v2h-4V8z" />
          <path fill="#9B8EC4" d="M19 11h5v2h-5v-2zm-5 3h5v2h-5v-2z" />
          <path fill="#09090B" d="M8 13h2v3h3v2h-3v3H8v-3H5v-2h3v-3z" />
          <path fill="#FFFFFF" d="M8 14h2v2h2v2h-2v2H8v-2H6v-2h2v-2z" />
        </svg>
      </div>

      {/* Secondary Staggered Shooting Star */}
      <div
        style={{ animationDelay: '2.8s' }}
        className="animate-shooting-star absolute top-28 left-1/2 flex items-center"
      >
        <svg
          viewBox="0 0 40 24"
          shapeRendering="crispEdges"
          className="w-20 h-12 sm:w-24 sm:h-16 opacity-85"
        >
          <path fill="#DCD6F0" d="M34 2h3v2h-3V2zm-5 3h4v2h-4V5zm-5 3h4v2h-4V8z" />
          <path fill="#9B8EC4" d="M19 11h5v2h-5v-2zm-5 3h5v2h-5v-2z" />
          <path fill="#09090B" d="M8 13h2v3h3v2h-3v3H8v-3H5v-2h3v-3z" />
          <path fill="#DCD6F0" d="M8 14h2v2h2v2h-2v2H8v-2H6v-2h2v-2z" />
        </svg>
      </div>
    </div>
  );
}