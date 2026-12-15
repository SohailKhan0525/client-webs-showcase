import { Toppings, Shades, GarnishOrbit } from "./Pours";
const ink = "#301c16";
const cream = "#fff9df";
const red = "#f44b2c";
const biscuit = "#f7c780";

/** Daybreak's hand-drawn cup. Shares no IDs or style dependencies with the host page. */
export default function Cup({ story = false }: { story?: boolean }) {
  return (
    <svg
      viewBox="0 0 580 510"
      width="100%"
      height="100%"
      fill={cream}
      stroke={ink}
      strokeWidth="6"
      strokeLinejoin="round"
      strokeLinecap="round"
      role="img"
      aria-label={
        story
          ? "A smiling runner in bright sneakers changes from an oat latte with sunglasses to a citrus spritz, then catches a hot coffee lid and waves."
          : "A smiling coffee cup in red sneakers strides forward, flashing a peace sign."
      }
      data-illustration="daybreak-cup"
      style={{ display: "block" }}
    >
      <ellipse data-shadow="" cx="300" cy="482" rx="163" ry="10" fill={ink} stroke="none" />
      {story && <GarnishOrbit />}
      <g data-stride="">
        <g data-skip="">
          {/* Springy legs, shoes and ribbed socks */}
          <path d="M258 304Q234 368 161 379M310 314Q386 269 376 402" fill="none" strokeWidth="30" />
          <g data-sock="left">
            <path d="M201 355Q194 367 214 390L179 410L149 363Z" />
            <path d="M188 358Q181 373 201 396" fill="none" stroke={red} strokeWidth="5" />
            <path d="M152 358Q168 347 178 366L191 392Q199 409 180 415L133 425L123 383Z" />
            <path
              d="M136 352Q144 346 157 357L182 396Q188 407 174 408L163 412Q164 425 188 436C216 451 207 472 191 472C149 474 140 437 117 421L86 399Q75 392 85 383Z"
              fill={red}
              data-sneaker=""
            />
            <path d="M122 364Q109 347 103 356Q97 364 111 373M139 381L149 398" fill="none" strokeWidth="5" />
            <path d="M81 385Q69 394 78 405L117 436Q148 481 185 480Q205 478 202 464Q166 467 135 429C121 410 86 396 81 385Z" />
            <path d="M170 424C175 427 204 430 204 455Q204 465 195 465Q172 466 149 446Q149 432 170 424Z" />
            <path d="M153 402L169 394M158 415L174 406" strokeWidth="5" />
            <path d="M153 402L169 394M158 415L174 406" stroke={cream} strokeWidth="4" />
            <circle cx="117" cy="389" r="11" strokeWidth="4" />
            <path d="M113 387L120 392M119 387L114 393" strokeWidth="2.7" />
          </g>
          <g data-sock="right">
            <g transform="rotate(-20 390 424)">
              <path d="M369 347L408 356L398 396L354 405Z" transform="rotate(20 370 385)" />
              <path d="M369 366L396 381" stroke={red} strokeWidth="6" />
              <path d="M345 392Q344 377 358 379L395 385Q407 385 408 400L399 427L348 416Z" />
              <path
                d="M352 397Q336 391 335 410L333 449Q332 463 351 464L444 463Q495 463 487 434C484 411 453 396 429 410C415 419 405 408 396 398Q389 390 379 403Q370 411 352 397Z"
                fill={red}
                data-sneaker=""
              />
              <path
                d="M336 421Q312 415 325 403Q331 399 338 409M416 412Q406 392 417 391Q428 389 424 410"
                fill="none"
                strokeWidth="5"
              />
              <path d="M329 453Q331 445 344 447C392 453 477 450 489 433Q496 457 461 464C427 470 361 470 338 466Q328 465 329 453Z" />
              <path d="M437 449C434 421 453 406 466 408Q486 411 489 433Q475 446 437 449Z" />
              <circle cx="363" cy="425" r="12" strokeWidth="4" />
              <path d="M358 423L367 427M365 421L360 429" strokeWidth="2.8" />
              <path d="M392 422L403 408M409 429L419 414M426 431L433 418" strokeWidth="8" />
              <path d="M392 422L403 408M409 429L419 414M426 431L433 418" stroke={cream} strokeWidth="4" />
            </g>
          </g>
          {/* Rubber-hose arms and the tucked fist */}
          <path d="M200 193Q106 185 96 249M366 175C387 261 452 261 469 182" fill="none" strokeWidth="25" />
          <path d="M110 234Q135 240 129 252C125 265 119 263 113 262L71 256Q47 248 66 235Q77 228 110 234Z" />
          <path d="M70 255Q55 259 48 281C36 318 55 334 69 327Q91 342 102 324C120 325 125 304 119 296C149 297 139 269 111 262Z" />
          <path
            d="M117 295Q108 279 94 280Q83 282 84 292Q84 301 102 304Q108 312 102 324M69 327Q62 323 67 310M84 317Q82 327 91 331"
            fill="none"
            strokeWidth="4.3"
          />

          {/* Raised glove */}
          <g data-peace="">
            <path d="M437 178Q431 168 446 162L495 174Q506 194 484 196L451 190Q442 189 437 178Z" />
            <path d="M450 168C436 161 431 141 440 129Q412 81 428 71Q445 60 467 118C481 97 498 53 515 66C529 77 493 120 493 128C524 132 515 161 491 178Q474 180 450 168Z" />
            <path
              d="M493 128Q468 111 463 133Q463 138 470 142C485 150 472 157 460 151M442 128Q459 108 467 128M493 143C485 129 475 137 477 149C478 160 489 161 496 151M446 149Q445 139 457 136"
              fill="none"
              strokeWidth="4.6"
            />
          </g>
          {/* Cup and snap lid */}
          <g transform="rotate(-10 270 216)">
            <path
              data-paper=""
              d="M154 106H387L356 309C354 326 327 336 270 336C213 336 186 326 184 309Z"
              fill={cream}
            />
            <path
              d="M162 130L186 305C188 325 225 328 249 328C224 317 219 302 217 285L196 130Z"
              data-edge=""
              fill={biscuit}
              stroke="none"
            />
            <path d="M157 120Q267 146 383 120L381 146Q246 170 161 142Z" fill={ink} stroke="none" />
            <path d="M184 298C225 316 323 315 358 298" fill="none" strokeWidth="4" />
            {story && <Toppings />}
            <g data-garnish="hot">
              <path
                d="M159 102L163 73Q166 62 183 61L214 61L221 48Q281 43 353 50Q370 51 374 69L382 98Z"
                fill={ink}
              />
              <path
                d="M179 79Q183 73 190 73H226L232 62Q274 58 310 61"
                fill="none"
                stroke={cream}
                strokeWidth="5"
              />
              <path
                d="M149 98Q151 88 165 89Q272 81 375 89Q388 90 390 97L397 118Q399 128 384 130C315 137 207 138 150 128Q137 127 140 115Z"
                fill={ink}
              />
              <path
                d="M162 101Q225 94 297 98M311 98H329M155 117Q169 120 205 121"
                fill="none"
                stroke={cream}
                strokeWidth="5"
              />
            </g>
            <path d="M225 180Q231 159 249 167M296 165Q311 151 323 169" strokeWidth="6" fill="none" />
            <g fill={ink} stroke="none" data-look="">
              <path d="M257 194L247 204L259 207C261 231 235 238 234 205C232 177 250 175 257 194Z" />
              <path d="M315 191L304 201L317 204C319 228 293 235 292 202C290 174 308 172 315 191Z" />
            </g>
            {story && <Shades />}
            <ellipse cx="223" cy="233" rx="16" ry="10" stroke="none" fill={red} />
            <ellipse cx="336" cy="227" rx="15" ry="10" stroke="none" fill={red} />
            <path
              d="M233 239Q282 257 322 233C317 271 302 285 282 285Q257 287 233 239Z"
              fill={ink}
              strokeWidth="5"
            />
            <path
              d="M261 271Q275 258 285 266Q298 253 310 261Q288 298 261 271Z"
              fill={red}
              strokeWidth="3"
            />
            <path d="M226 245Q224 236 238 233M315 229Q324 225 330 236" strokeWidth="5" fill="none" />
          </g>
        </g>
      </g>
      <g data-rays="">
        <path
          d="M88 89L103 122L66 104Z M126 34L141 77L113 51Z M61 151L94 159L54 166Z"
          fill={red}
          stroke={red}
          strokeWidth="4"
        />
        <path
          d="M385 24Q387 52 409 54Q388 57 385 80Q381 57 362 54Q381 50 385 24ZM497 264Q502 301 526 305Q502 309 497 341Q492 308 468 305Q493 301 497 264Z"
          strokeWidth="5"
        />
        <path
          d="M403 139Q405 150 415 153Q404 155 403 167Q400 155 391 153Q400 151 403 139ZM56 344Q58 355 68 358Q57 360 56 372Q53 360 44 358Q53 356 56 344Z"
          fill={ink}
          strokeWidth="3"
        />
        <path
          d="M39 197L104 185M64 211L87 206M62 434L96 443M49 453L109 459M515 199Q524 190 527 177M522 208Q538 195 539 182"
          fill="none"
          strokeWidth="5"
        />
      </g>
    </svg>
  );
}
