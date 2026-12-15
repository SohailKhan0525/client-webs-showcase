/** Original vector artwork. The same landscape is used on the free card and the Mini offer. */
const starPath = "M0 -8 Q.7 -.5 6 0 Q.7 .5 0 8 Q-.7 .5 -6 0 Q-.7 -.5 0 -8";
const treePath =
  "M0 0 -4 12 -2 11 -7 20 -4 19 -10 30 -5 29 -12 41 -6 40 -14 53 -2 51 -2 59 2 59 2 51 14 53 6 40 12 41 5 29 10 30 4 19 7 20 2 11 4 12Z";
function grove(count: number, start: number, end: number, base: number, slope: number, scale: number) {
  let d = "";
  for (let i = 0; i < count; i++) {
    const t = i / count;
    const x = Math.round(start + (end - start) * t);
    const y = Math.round(base + slope * t);
    const h = Math.round((6 + ((i * 331) % 29)) * scale * (0.4 + t));
    const w = Math.max(2, Math.round(h / 6));
    d += `M${x - w} ${y}l${w} -${h} ${w} ${h}z`;
  }
  return d;
}
const forest = grove(80, 960, 1210, 416, -72, 0.82) + grove(44, 770, 550, 415, -31, 0.5);
const stars = Array.from(
  { length: 84 },
  (_, i) => `M${(127 * i * i + 241 * i + 391) % 1199} ${(i * i * 11 + 97) % 301}h.2`,
).join("");
const reflections = Array.from({ length: 40 }, (_, i) => {
  const x = 853 + Math.sin(i * 73) * (20 + i * 2);
  const length = 105 - i * 2.45;
  return `M${Math.round(x - length / 2)} ${432 + i * 4 + Math.round(0.08 * i * i)}h${Math.round(length)}`;
});
const distant =
  "M0 391 300 340 460 320 581 338 646 295 677 320 699 310 719 338 742 330 813 380 837 373 856 379 896 357 922 360 992 300 1029 307 1089 257 1142 274 1200 264V436H0Z";
const near =
  "M350 419 463 300 553 311 604 368 663 369 724 396 768 402 811 417 873 423 940 399 992 385 1014 358 1057 365 1126 318 1194 323 1200 312V432H350Z";

export function Lake({ print = false }: { print?: boolean }) {
  const id = print ? "print-" : "shore-";
  const paint = (name: string) => "url(#" + id + name + ")";
  return (
    <svg
      data-illustration="lake"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      width="1600"
      height="900"
      viewBox={print ? "0 0 1200 675" : "0 94 1200 505"}
      preserveAspectRatio={print ? "xMidYMid meet" : "xMaxYMid slice"}
    >
      <defs>
        <linearGradient id={id + "sky"} x2="0" y2="1">
          <stop stopColor="#0a163c" />
          <stop offset=".37" stopColor="#3035a0" />
          <stop offset=".49" stopColor="#9761b3" />
          <stop offset=".6" stopColor="#ff9e7e" />
          <stop offset="1" stopColor="#f9d284" />
        </linearGradient>
        <radialGradient id={id + "glow"}>
          <stop stopColor="#fff5bb" />
          <stop offset=".17" stopColor="#ffe99b" />
          <stop offset=".47" stopColor="#fa836c" stopOpacity=".77" />
          <stop offset="1" stopColor="#fe789d" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id + "water"} x2="0" y2="1">
          <stop stopColor="#e997ac" />
          <stop offset=".12" stopColor="#9966bf" />
          <stop offset=".45" stopColor="#354dab" />
          <stop offset="1" stopColor="#12215b" />
        </linearGradient>
        <linearGradient id={id + "mountain"} x2=".8" y2="1">
          <stop stopColor="#101743" />
          <stop offset=".55" stopColor="#3c379b" />
          <stop offset="1" stopColor="#8363c7" />
        </linearGradient>
        <linearGradient id={id + "shadow"}>
          <stop stopColor="#070d26" />
          <stop offset={print ? ".39" : ".3"} stopColor="#0b1234" stopOpacity=".98" />
          <stop offset={print ? ".62" : ".63"} stopColor="#121d45" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={id + "trail"} x2="0" y2="1">
          <stop stopColor="#fff3bc" />
          <stop offset=".55" stopColor="#ff9797" />
          <stop offset="1" stopColor="#f09eff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path fill={paint("sky")} d="M0 0H1200V675H0Z" />
      <path d={stars} stroke="#fff" strokeOpacity=".55" strokeWidth="2" strokeLinecap="round" />
      <g fill="#fff" data-stars="">
        <path d={starPath} transform="translate(678 219) scale(1.35)" />
        <path d={starPath} transform="translate(928 109)" />
        <path d={starPath} transform="translate(1091 167) scale(1.6)" />
        <path d={starPath} transform="translate(741 159)" />
        <path d={starPath} transform="translate(293 199)" />
      </g>
      <g data-dawn="">
        <ellipse cx="847" cy="340" rx="390" ry="244" fill={paint("glow")} />
        <circle fill="#fff8dc" cx="847" cy="338" r="76" />
        <g fill="none" stroke="#fff9dd" strokeOpacity=".4">
          <circle cx="847" cy="338" r="97" />
          <circle cx="847" cy="338" r="119" opacity=".54" />
          <circle cx="847" cy="338" r="145" opacity=".3" />
        </g>
      </g>
      <path
        fill="#ffdfbb"
        opacity=".45"
        d="M601 270q40-7 65 0h30q15-11 49-7l23 6 57 4H577zm247 49 82-5 32-7q28-8 74 6l114 3-149 6zM763 341l-110-5 37-6 24-4 25 7 90 7z"
      />
      <g data-ridges="">
        <path fill="#ad67a0" d={distant} />
        <path
          fill="#ffc6ac"
          d="m646 295 31 25-14-4-1 7-8-16-9 3-10-5zm244 74 102-69-10 17-3-7-13 19-23 7-15 18zm199-112-14 21-14 4-14 14-18 11z"
        />
        <path fill={paint("mountain")} d={near} />
        <path
          fill="#272975"
          d="M1200 212 1113 280 1093 282 1020 358 1086 323 1147 298 1200 304ZM462 215l161 131 57 35 26 26-334-33Z"
        />
        <path fill="#bc85ca" d="M1200 212 1113 280 1093 282 1020 358l48-38 25-17 36-11-4-7 43-24-14 3Z" />
        <path
          d="M934 427 985 403 1001 405 1123 350 1200 305V430zM687 410l-160-68 69 1 163 71Z"
          fill="#282976"
        />
      </g>
      <g fill="#131d55">
        <path d={forest} />
        <path d="M434 360 545 380 759 412 801 425H400ZM1200 338l-239 74-51 15h290Z" />
      </g>
      <path d="M0 427h1200v248H0Z" fill={paint("water")} />
      <g fill="none">
        <path d="M0 427h1200" stroke="#ffdece" strokeWidth="3" />
        <g stroke={paint("trail")} strokeLinecap="round" data-sparkles="">
          {[0, 1, 2, 3].map((i) => (
            <path
              key={i}
              d={reflections.filter((_, j) => j % 4 === i).join("")}
              strokeWidth={1.3 + i * 0.7}
            />
          ))}
        </g>
        <path
          stroke="#abd7ff"
          opacity=".58"
          strokeWidth="2"
          d="M580 432h171m204 22h133m-71 29h86m-337-34h29m-95 39h8m-50-26h140m41 23h13m55 29h76m-335 17h167m238 13h80m-361 16h17m64 17h162"
        />
      </g>
      <g data-boat="">
        <ellipse fill="#161a59" opacity=".5" cx="836" cy="501" rx="53" ry="3" />
        <path fill="#ffc8ce" opacity=".38" d="M784 506h101l-20 6h-60zm23 12h54l-15 4h-29z" />
        <path fill="#ffe0c6" d="m776 470 119-4-31 33h-57z" />
        <path fill="#c67698" d="m776 470 58 10 61-14-57 30z" />
        <path fill="#fff8df" d="m807 480 28-44 27 41z" />
        <path fill="#ee976e" d="m835 436 27 41-26 6z" />
        <path fill="#fbb0a5" d="m776 470 60 13 28 16h-57z" />
        <path fill="#fff4d5" d="m895 466-88 33h57z" />
      </g>
      <path
        fill="#0c143d"
        d="M0 437 513 432 634 491 693 533 759 569 875 608 963 583 1089 522 1200 473V675H0Z"
      />
      <g fill="#111b4f">
        <path d="M1200 445 1114 472 1022 536 1200 499Z" />
        {[1020, 1050, 1061, 1080, 1102, 1119, 1144, 1157, 1168, 1190].map((x, i) => (
          <path
            key={x}
            d={treePath}
            transform={`translate(${x} ${530 - i * 7 - ((i % 4) + 2) * 13}) scale(${((i % 4) + 2) * 0.34})`}
          />
        ))}
      </g>
      <g fill="#080f32">
        {[944, 971, 995, 1062, 1096, 1137, 1185, 1199].map((x, i) => (
          <path
            key={x}
            d={treePath}
            transform={`translate(${x} ${591 - i * 9 - ((i % 3) + 1) * 38 - i * i * 3}) scale(${((i % 3) + 1) * 0.75 + i * i * 0.054})`}
          />
        ))}
        <path d="M862 639 960 574 1093 532 1200 495V675H0V458H604L747 572Z" />
      </g>
      <g data-birds="" fill="none" stroke="#22163c" strokeWidth="3" strokeLinecap="round">
        <path d="M948 213q10-1 15 7 1-9 11-12m-68 25q8-2 13 5 2-7 8-8m30 16q8 0 10 5 2-7 8-9" />
      </g>
      <path fill={paint("shadow")} d="M0 0H1200V675H0Z" />
    </svg>
  );
}
