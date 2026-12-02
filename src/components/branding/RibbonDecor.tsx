export function SidebarBottomRibbon() {
  return (
    <svg
      viewBox="0 0 260 90"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute right-0 bottom-0 left-0 h-20 w-full select-none"
      preserveAspectRatio="none"
    >
      <path
        d="M0 18C52 38 118 56 196 90H0V18Z"
        fill="#278568"
        fillOpacity="0.92"
      />
      <path
        d="M0 44C62 56 124 72 174 90H0V44Z"
        fill="#F2A23A"
      />
      <path
        d="M84 90C140 72 198 62 260 66V90H84Z"
        fill="#1E5C9A"
        fillOpacity="0.35"
      />
    </svg>
  );
}

export function WelcomeBannerRibbons() {
  return (
    <>
      {/* Subtle translucent soft blue wave across backdrop */}
      <svg
        viewBox="0 0 900 220"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full select-none"
        preserveAspectRatio="none"
      >
        <path
          d="M520 0C620 68 720 120 900 130V0H520Z"
          fill="#2B72BA"
          fillOpacity="0.22"
        />
        <path
          d="M0 165C160 115 310 140 480 220H0V165Z"
          fill="#0C2A4D"
          fillOpacity="0.35"
        />
      </svg>

      {/* Top-left curved green & orange ribbon */}
      <svg
        viewBox="0 0 180 78"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-16 w-40 select-none sm:h-20 sm:w-44"
        preserveAspectRatio="none"
      >
        <path d="M0 0H168C118 32 62 54 0 68V0Z" fill="#278568" />
        <path d="M0 0H122C82 26 42 42 0 50V0Z" fill="#F2A23A" />
      </svg>

      {/* Bottom-right curved green & orange ribbon */}
      <svg
        viewBox="0 0 220 76"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-14 w-44 select-none sm:h-18 sm:w-56"
        preserveAspectRatio="none"
      >
        <path d="M220 76H24C98 52 162 28 220 0V76Z" fill="#278568" />
        <path d="M220 76H82C136 58 182 40 220 20V76Z" fill="#F2A23A" />
      </svg>
    </>
  );
}

export function ServiceCardBottomRibbon({
  accent,
}: {
  accent: 'green' | 'blue' | 'orange';
}) {
  const fills: Record<'green' | 'blue' | 'orange', { primary: string; secondary: string }> = {
    green: { primary: '#278568', secondary: '#55B394' },
    blue: { primary: '#2A72BA', secondary: '#74B0EA' },
    orange: { primary: '#F2A23A', secondary: '#F8C57C' },
  };
  const { primary, secondary } = fills[accent];

  return (
    <svg
      viewBox="0 0 360 34"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute right-0 bottom-0 left-0 h-6 w-full select-none"
      preserveAspectRatio="none"
    >
      <path
        d="M0 24C92 32 214 22 360 2V34H0V24Z"
        fill={secondary}
        fillOpacity="0.28"
      />
      <path
        d="M0 30C120 30 232 22 360 8V34H0V30Z"
        fill={primary}
      />
    </svg>
  );
}

export function CardCornerRibbon() {
  return (
    <svg
      viewBox="0 0 180 64"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute right-0 bottom-0 h-14 w-40 select-none"
      preserveAspectRatio="none"
    >
      <path d="M180 64H18C82 46 134 26 180 0V64Z" fill="#278568" />
      <path d="M180 64H74C118 50 152 36 180 18V64Z" fill="#F2A23A" />
    </svg>
  );
}
