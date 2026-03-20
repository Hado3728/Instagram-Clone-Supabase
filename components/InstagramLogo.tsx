export default function InstagramLogo({ size = 52 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="ig-grad" cx="30%" cy="107%" r="130%">
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="10%" stopColor="#fdf497" />
          <stop offset="30%" stopColor="#fd5949" />
          <stop offset="60%" stopColor="#d6249f" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect
        x="5"
        y="5"
        width="90"
        height="90"
        rx="27"
        ry="27"
        fill="url(#ig-grad)"
      />
      <rect
        x="5"
        y="5"
        width="90"
        height="90"
        rx="27"
        ry="27"
        fill="none"
        stroke="none"
      />
      {/* Camera body border */}
      <rect
        x="20"
        y="20"
        width="60"
        height="60"
        rx="16"
        ry="16"
        fill="none"
        stroke="white"
        strokeWidth="6"
      />
      {/* Lens */}
      <circle cx="50" cy="50" r="15" fill="none" stroke="white" strokeWidth="6" />
      {/* Dot */}
      <circle cx="72" cy="28" r="4" fill="white" />
    </svg>
  );
}
