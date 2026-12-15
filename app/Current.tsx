// Perspective light trails shared by the studio spread and the social preview.
export function Current({ id }: { id: string }) {
  return (
    <g fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
          <stop stopColor="#4a7aff" stopOpacity=".5" />
          <stop offset=".17" stopColor="#4375ff" stopOpacity=".05" />
          <stop offset=".43" stopColor="#4673ff" stopOpacity=".14" />
          <stop offset=".61" stopColor="#7eabff" />
          <stop offset=".84" stopColor="#6287ff" />
          <stop offset=".94" stopColor="#4473ff" />
          <stop offset="1" stopColor="#81ddff" />
        </linearGradient>
      </defs>
      {Array.from({ length: 42 }, (_, i) => {
        const n = i / 41;
        const y = 165 * n;
        return (
          <path
            key={i}
            d={`M-5 ${470 + y} C320 ${685 + y * 0.18} 486 ${587 - y} 738 ${488 - y * 0.61} S1110 ${420 + y} 1220 ${80 + y * 1.85}`}
            stroke={`url(#${id})`}
            strokeWidth={i % 11 === 0 ? 1.5 : 0.72}
            strokeOpacity={0.22 + 0.33 * (1 - n)}
          />
        );
      })}
    </g>
  );
}
