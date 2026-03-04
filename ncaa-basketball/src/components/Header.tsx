function Header() {
  return (
    <header className="relative overflow-hidden bg-gradient-to-br from-orange-500 via-orange-600 to-red-600 text-white py-16 px-6 text-center">
      {/* Basketball court outline */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.08]"
        viewBox="0 0 940 500"
        fill="none"
        stroke="white"
        strokeWidth="3"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Outer boundary */}
        <rect x="10" y="10" width="920" height="480" rx="4" />
        {/* Half-court line */}
        <line x1="470" y1="10" x2="470" y2="490" />
        {/* Center circle */}
        <circle cx="470" cy="250" r="60" />
        {/* Left free-throw lane */}
        <rect x="10" y="170" width="190" height="160" />
        {/* Left free-throw circle */}
        <circle cx="200" cy="250" r="60" />
        {/* Right free-throw lane */}
        <rect x="740" y="170" width="190" height="160" />
        {/* Right free-throw circle */}
        <circle cx="740" cy="250" r="60" />
        {/* Left three-point arc */}
        <path d="M 10,90 L 60,90 Q 280,250 60,410 L 10,410" />
        {/* Right three-point arc */}
        <path d="M 930,90 L 880,90 Q 660,250 880,410 L 930,410" />
      </svg>

      <div className="relative z-10 max-w-3xl mx-auto animate-fade-in-up">
        <div className="inline-block bg-white/20 backdrop-blur-sm rounded-full px-5 py-1.5 mb-5">
          <p className="uppercase tracking-[0.25em] text-white font-bold text-xs">
            College Basketball
          </p>
        </div>
        <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-3 drop-shadow-lg">
          March Madness
        </h1>
        <div className="flex items-center justify-center gap-3 my-5">
          <span className="h-px w-12 bg-white/40" />
          <span className="h-px w-12 bg-white/40" />
        </div>
        <p className="text-base md:text-lg text-orange-100 max-w-xl mx-auto leading-relaxed">
          Explore every NCAA basketball team — search by school, mascot, or
          location to find your favorites.
        </p>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" className="w-full text-gray-50 block">
          <path
            fill="currentColor"
            d="M0,60 L0,20 Q720,80 1440,20 L1440,60 Z"
          />
        </svg>
      </div>
    </header>
  );
}

export default Header;
