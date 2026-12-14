export default function FallbackTree({ t }) {
  const lights = [
    [100, 70], [76, 118], [124, 116], [62, 176],
    [100, 158], [138, 176], [88, 200], [116, 198],
  ];

  return (
    <div className="flex flex-col items-center justify-center gap-4 py-6">
      <svg
        viewBox="0 0 200 240"
        role="img"
        aria-label="Árbol de Navidad decorado"
        className="h-64 w-auto drop-shadow-xl sm:h-80"
      >
        <rect x="92" y="206" width="16" height="24" rx="3" fill="#6b4a2e" />
        <polygon points="100,38 28,128 172,128" fill="#1f4d3a" />
        <polygon points="100,88 40,168 160,168" fill="#1f4d3a" />
        <polygon points="100,132 18,206 182,206" fill="#174030" />
        <polygon points="100,8 106,22 120,22 109,30 113,44 100,36 87,44 91,30 80,22 94,22" fill="#c9a85c" />
        {lights.map(([cx, cy], i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r="4"
            fill="#ffd98a"
            className="animate-pulse"
            style={{ animationDelay: `${i * 0.3}s` }}
          />
        ))}
      </svg>
      <p className="max-w-xs text-center font-sans text-sm text-forest/70">{t.noWebgl}</p>
    </div>
  );
}
