import s from "./home.module.css";

export function Logo() {
  return (
    <a href="#top" aria-label="Zaheer home" className={s.logo}>
      <svg width="37" height="36" viewBox="0 0 44 40" fill="currentColor" aria-hidden="true">
        <path d="M9 2h33l-7.5 7.6h-29zM2 38l27-26h11L21 30.4h18.5L36 38z" />
        <path d="M3 28.4 19.8 12h5L1 35.3z" />
      </svg>
      Zaheer<span>.</span>
    </a>
  );
}
export function LinkedIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M4 1.5h16A2.5 2.5 0 0 1 22.5 4v16a2.5 2.5 0 0 1-2.5 2.5H4A2.5 2.5 0 0 1 1.5 20V4A2.5 2.5 0 0 1 4 1.5ZM5 9.4h3V19H5zM6.5 4.5a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5ZM10.1 9.4V19h3v-4.74c0-1.56.62-2.34 1.76-2.34 1.2 0 1.55.76 1.55 2.25V19h3v-5.41c0-3.12-1.35-4.41-3.6-4.41-1.47 0-2.4.81-2.79 1.55V9.4z"
      />
    </svg>
  );
}
export function Ink() {
  return (
    <svg className={s.ink} aria-hidden="true" viewBox="0 0 340 25" fill="none" preserveAspectRatio="none">
      <path
        data-stroke=""
        d="M4 19Q143 -4 334 8Q224 4 96 20"
        stroke="currentColor"
        pathLength="1"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
