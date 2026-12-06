export const HeroMainLinePattern = () => {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
      viewBox="0 0 1440 800"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden
    >
      <defs>
        <filter id="curveGlow">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <filter id="curveSoft">
          <feGaussianBlur stdDeviation="2.5" />
        </filter>
      </defs>

      <g stroke="white" strokeWidth="1.2">
        <g className="hero-line hero-line-a">
          <path
            d="M-100 550 C180 250 350 750 650 430 S1050 150 1540 400"
            opacity=".3"
            filter="url(#curveGlow)"
            strokeWidth="7"
          />
          <path
            d="M-100 550 C180 250 350 750 650 430 S1050 150 1540 400"
            opacity=".65"
            filter="url(#curveSoft)"
          />
        </g>

        <g className="hero-line hero-line-b">
          <path
            d="M-100 680 C200 400 430 850 750 560 S1150 300 1540 520"
            opacity=".35"
            filter="url(#curveGlow)"
            strokeWidth="6"
          />
          <path
            d="M-100 680 C200 400 430 850 750 560 S1150 300 1540 520"
            opacity=".5"
            filter="url(#curveSoft)"
          />
        </g>

        <g className="hero-line hero-line-c">
          <path
            d="M-100 300 C250 100 400 500 720 280 S1200 100 1540 250"
            opacity=".2"
            filter="url(#curveGlow)"
            strokeWidth="8"
          />
        </g>
      </g>
    </svg>
  );
};
