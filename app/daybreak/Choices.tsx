"use client";

import {
  createContext,
  useContext,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import {
  ArrowUpRight,
  Check,
  ChevronRight,
  Copy,
  Minus,
  Plus,
  Printer,
  Coffee,
  Snowflake,
  Pause,
  Play,
  RotateCcw,
  Ban,
  Shuffle,
} from "lucide-react";
import { Sunny, Drink, Dripper, Baked, QuestionCup } from "./Art";
import style from "./daybreak.module.css";

import gsap from "gsap";

const menu = [
  {
    name: "Double espresso",
    slug: "espresso",
    price: 89,
    description: "Two short shots of First Light, our house blend.",
    size: "2 oz",
    temp: "Hot",
    note: "Bold",
  },
  {
    name: "Flat white",
    slug: "flat-white",
    price: 99,
    description: "A double shot under a thin layer of silky milk.",
    size: "6 oz",
    temp: "Hot",
    note: "Creamy",
  },
  {
    name: "Honey cinnamon latte",
    slug: "honey-latte",
    price: 139,
    description: "Espresso, steamed oat milk, honey and cinnamon.",
    size: "10 oz",
    temp: "Hot",
    note: "Sweet",
  },
  {
    name: "Citrus green tea",
    slug: "green-tea",
    price: 69,
    description: "Bright green tea with lemon zest and fresh mint.",
    size: "10 oz",
    temp: "Hot",
    note: "Fruity",
  },
  {
    name: "Slow cold brew",
    slug: "cold-brew",
    price: 129,
    description: "Black coffee steeped overnight, poured over ice.",
    size: "12 oz",
    temp: "Iced",
    note: "Bold",
  },
  {
    name: "Iced oat latte",
    slug: "oat-latte",
    price: 149,
    description: "Espresso, cold oat milk and a pinch of sea salt.",
    size: "12 oz",
    temp: "Iced",
    note: "Creamy",
  },
  {
    name: "Vanilla cloud",
    slug: "vanilla",
    price: 159,
    description: "Cold brew with vanilla syrup and a cap of whipped cream.",
    size: "12 oz",
    temp: "Iced",
    note: "Sweet",
  },
  {
    name: "Sunrise spritz",
    slug: "spritz",
    price: 149,
    description: "Sparkling orange soda, ice and a float of espresso.",
    size: "12 oz",
    temp: "Iced",
    note: "Fruity",
  },
];

const bakes = [
  {
    name: "Butter croissant",
    short: "Croissant",
    kind: "butter",
    price: 99,
    drink: "flat-white",
    text: "A flat white catches every flaky, buttery crumb.",
  },
  {
    name: "Cinnamon bun",
    short: "Bun",
    kind: "bun",
    price: 89,
    drink: "cold-brew",
    text: "Black cold brew cuts through the sweet vanilla glaze.",
  },
  {
    name: "Choc chip cookie",
    short: "Cookie",
    kind: "cookie",
    price: 59,
    drink: "espresso",
    text: "Double espresso brings out the dark chocolate and sea salt.",
  },
] as const;
type DrinkItem = (typeof menu)[number];
type Pastry = (typeof bakes)[number];
const initialDrink = menu[5];
const TicketContext = createContext<{
  drink: DrinkItem;
  pastry: Pastry | undefined;
  choose: (next: DrinkItem, side?: Pastry) => void;
} | null>(null);

function ticketURL(drink: DrinkItem, pastry?: Pastry) {
  const url = new URL(window.location.pathname, window.location.origin);
  url.searchParams.set("cup", drink.slug);
  if (pastry) url.searchParams.set("side", pastry.kind);
  url.hash = "match";
  return url.href;
}

export function TicketProvider({ children }: { children: ReactNode }) {
  const [drink, setDrink] = useState(initialDrink);
  const [pastry, setPastry] = useState<Pastry>();
  useEffect(() => {
    const restore = () => {
      const params = new URLSearchParams(location.search);
      if (params.has("cup")) {
        setDrink(menu.find((item) => item.slug === params.get("cup")) ?? initialDrink);
        setPastry(bakes.find((item) => item.kind === params.get("side")));
      }
    };
    restore();
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, []);
  function choose(next: DrinkItem, side?: Pastry) {
    setDrink(next);
    setPastry(side);
    if (new URLSearchParams(location.search).has("cup")) {
      const url = new URL(ticketURL(next, side));
      url.hash = location.hash;
      history.replaceState(history.state, "", url);
    }
  }
  return <TicketContext.Provider value={{ drink, pastry, choose }}>{children}</TicketContext.Provider>;
}

function Amount({ price }: { price: number }) {
  const target = useRef<HTMLSpanElement>(null);
  const previous = useRef(price);
  const [initial] = useState(price);
  useEffect(() => {
    const span = target.current;
    if (!span || previous.current === price) return;
    const counter = { n: previous.current };
    const tween = gsap.to(counter, {
      n: price,
      duration: 0.38,
      ease: "power3.out",
      onUpdate() {
        previous.current = Math.round(counter.n);
        span.textContent = String(previous.current);
      },
    });
    return () => {
      tween.kill();
    };
  }, [price]);
  return (
    <b>
      <span className={style.reader}>₹{price}</span>
      <span aria-hidden="true">
        ₹<span ref={target}>{initial}</span>
      </span>
    </b>
  );
}

export function Pastries() {
  const { choose } = useContext(TicketContext)!;
  return (
    <div className={style.bakes}>
      {bakes.map((pastry) => {
        const { name, kind, text, drink, price } = pastry;
        const companion = menu.find((item) => item.slug === drink)!;
        return (
          <article key={name} data-depth="">
            <div data-bake={kind}>
              <span aria-hidden="true" data-crumbs="">
                <i />
                <i />
                <i />
                <i />
              </span>
              <Baked kind={kind} />
              <span className={style.sideDrink} aria-hidden="true">
                <Drink note={companion.note} temp={companion.temp} />
              </span>
            </div>
            <h3>{name}</h3>
            <p>{text}</p>
            <a className={style.choiceLink} href="#match" onClick={() => choose(companion, pastry)}>
              Try this pair <span>₹{price + companion.price}</span> <ArrowUpRight size={16} aria-hidden />
            </a>
          </article>
        );
      })}
    </div>
  );
}

export function HousePick() {
  const { choose, pastry } = useContext(TicketContext)!;
  return (
    <a className={style.choiceLink} href="#match" onClick={() => choose(menu[7], pastry)}>
      Pick one spritz <span>₹{menu[7].price}</span>
      <ArrowUpRight size={16} aria-hidden />
    </a>
  );
}

function Options({
  segmented = false,
  label,
  options,
  current,
  onSelect,
}: {
  segmented?: boolean;
  label: string;
  options: string[];
  current: string;
  onSelect: (option: string) => void;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={style.options}
      data-segmented={segmented}
      style={
        segmented
          ? ({ "--choices": options.length, "--chosen": options.indexOf(current) } as CSSProperties)
          : undefined
      }
    >
      {options.map((option) => (
        <button
          type="button"
          key={option}
          aria-pressed={option === current}
          onClick={() => onSelect(option)}
        >
          {option === "Hot" && <Coffee size={17} aria-hidden />}
          {option === "Iced" && <Snowflake size={17} aria-hidden />}
          {option}
        </button>
      ))}
    </div>
  );
}

export function SpritzMeasures() {
  const [count, setCount] = useState(1);
  return (
    <>
      <div className={style.glasses}>
        <b>Glasses</b>
        <Options
          segmented
          label="Spritz glasses"
          options={["1", "2", "3", "4"]}
          current={String(count)}
          onSelect={(n) => setCount(Number(n))}
        />
      </div>
      <dl className={style.ingredients} aria-live="polite" aria-atomic="true">
        {[
          [count * 2 + " shots", "Espresso"],
          [count * 120 + " ml", "Orange soda"],
          [count === 1 ? "1 slice" : count + " slices", "Orange"],
        ].map(([amount, ingredient]) => (
          <div key={ingredient}>
            <dt>{ingredient}</dt>
            <dd key={count}>{amount}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

export function Menu() {
  const { choose, pastry, drink: current } = useContext(TicketContext)!;
  const [filter, setFilter] = useState("All");
  const drinks = menu.filter((drink) => filter === "All" || drink.temp === filter);
  function surprise() {
    const pool = drinks.filter((drink) => drink !== current);
    choose(pool[Math.floor(Math.random() * pool.length)], pastry);
  }
  return (
    <section className={style.paper} id="menu" aria-labelledby="menu-title">
      <div className={style.frame}>
        <div className={style.menuTop}>
          <h2 id="menu-title">
            The menu<span>.</span>
          </h2>
          <Options
            segmented
            label="Filter drinks"
            options={["All", "Hot", "Iced"]}
            current={filter}
            onSelect={setFilter}
          />
        </div>
        <div className={style.menuHint}>
          <p>Choose a drink for your café ticket. Sample prices in rupees.</p>
          <a href="#match" onClick={surprise}>
            <Shuffle size={18} aria-hidden /> Surprise me
          </a>
        </div>
        <div className={style.rule} data-menu-line="" />
        <dl className={style.drinks} aria-live="polite">
          {drinks.map((drink, i) => (
            <div key={filter + drink.name} style={{ "--delay": i * 38 + "ms" } as CSSProperties}>
              <dt>
                <span className={style.thumb} data-drink="">
                  <small aria-hidden="true" data-order-no="">
                    0{menu.indexOf(drink) + 1}
                  </small>
                  <Drink note={drink.note} temp={drink.temp} />
                </span>
                <a href="#match" onClick={() => choose(drink, pastry)}>
                  {drink.name}
                </a>
              </dt>
              <dd>{drink.description}</dd>
              <dd>
                <b>₹{drink.price}</b>
                <ChevronRight size={17} aria-hidden />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Match() {
  const { drink: selected, pastry, choose } = useContext(TicketContext)!;
  const [copy, setCopy] = useState("");
  const { note, temp } = selected;
  function switchDrink(nextNote: string, nextTemp: string) {
    choose(
      menu.find((d) => d.note === nextNote && d.temp === nextTemp)!,
      pastry,
    );
  }
  const key = selected.slug + (pastry?.kind ?? "");
  const total = selected.price + (pastry?.price ?? 0);
  const [shared, setShared] = useState("");
  async function share() {
    const url = ticketURL(selected, pastry);
    try {
      await navigator.clipboard.writeText(url);
      setCopy("Link copied");
    } catch {
      setCopy(url);
    }
    setShared(key);
  }
  useEffect(() => {
    if (copy !== "Link copied") return;
    const reset = window.setTimeout(() => setCopy(""), 3000);
    return () => window.clearTimeout(reset);
  }, [copy, shared]);
  const result = shared === key ? copy : "";
  return (
    <section className={style.match} id="match" aria-labelledby="match-title">
      <div className={style.frame}>
        <div>
          <h2 id="match-title">Find your cup.</h2>
          <p>
            Pick your drink, add a bite and save your ticket. This café is a demo and doesn’t take orders.
          </p>
          <div className={style.config}>
            <h3>Temperature</h3>
            <Options
              segmented
              label="Drink temperature"
              options={["Hot", "Iced"]}
              current={temp}
              onSelect={(t) => switchDrink(note, t)}
            />
            <h3>Flavor</h3>
            <Options
              label="Flavor profile"
              options={["Bold", "Creamy", "Sweet", "Fruity"]}
              current={note}
              onSelect={(n) => switchDrink(n, temp)}
            />
            <h3>Bakery pairing</h3>
            <div className={style.pairing} role="group" aria-label="Bakery pairing">
              {[undefined, ...bakes].map((bake) => (
                <button
                  type="button"
                  key={bake?.kind ?? "plain"}
                  aria-pressed={bake === pastry}
                  onClick={() => choose(selected, bake)}
                >
                  <span aria-hidden="true">
                    {bake ? <Baked kind={bake.kind} /> : <Ban size={25} aria-hidden />}
                  </span>
                  <b>{bake?.short ?? "None"}</b>
                  <small>{bake ? "+₹" + bake.price : "₹0"}</small>
                  <Check size={14} aria-hidden />
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className={style.ticketStack}>
          <div className={style.ticket} data-ticket="">
            <div data-sun="">
              <Sunny />
            </div>
            <span className={style.label}>Daybreak · Takeaway ticket</span>
            <span className={style.pressMarks} aria-hidden="true" />
            <div role="status" aria-atomic="true">
              <div className={style.result} key={key}>
                <div>
                  <h3>{selected.name}</h3>
                  <p>{selected.description}</p>
                </div>
                <span className={style.matchDrink}>
                  <Drink note={selected.note} temp={selected.temp} />
                  {pastry && (
                    <span aria-hidden="true">
                      <Baked kind={pastry.kind} />
                    </span>
                  )}
                </span>
              </div>
              <div className={style.items} key={"items-" + key}>
                <div>
                  <span>
                    {temp} · {note} · {selected.size}
                  </span>
                  <b>₹{selected.price}</b>
                </div>
                {pastry && (
                  <div>
                    <span>{pastry.name}</span>
                    <b>₹{pastry.price}</b>
                  </div>
                )}
              </div>
              <div className={style.receipt}>
                <span>Sample total</span>
                <Amount price={total} />
              </div>
            </div>
          </div>
          <div className={style.ticketActions}>
            <button type="button" className={style.button} onClick={share}>
              <Copy aria-hidden size={16} />
              <span aria-live="polite">{result === "Link copied" ? result : "Copy link"}</span>
            </button>
            <button type="button" className={style.matchLink} onClick={() => window.print()}>
              <Printer size={17} aria-hidden />
              Print ticket
            </button>
          </div>
          {result.startsWith("http") && (
            <label className={style.fallback}>
              Copy your ticket link
              <input autoFocus value={result} readOnly onFocus={(e) => e.currentTarget.select()} />
            </label>
          )}
        </div>
      </div>
    </section>
  );
}

const bloomMs = 30_000;
function BloomTimer({ step, begin, finish }: { step: number; begin: () => void; finish: () => void }) {
  const [deadline, setDeadline] = useState<number | null>(null);
  const [remaining, setRemaining] = useState(bloomMs);
  const complete = useEffectEvent(finish);
  useEffect(() => {
    if (step !== 1) {
      setDeadline(null);
      setRemaining(step > 1 ? 0 : bloomMs);
      return;
    }
    if (deadline === null) return;
    const tick = () => {
      const left = Math.max(0, deadline - Date.now());
      setRemaining(left);
      if (!left) {
        setDeadline(null);
        complete();
      }
    };
    const id = window.setInterval(tick, 100);
    return () => window.clearInterval(id);
  }, [deadline, step]);
  const running = deadline !== null;
  const seconds = Math.ceil(remaining / 1000);
  return (
    <div className={style.timer}>
      <button
        type="button"
        onClick={() => {
          if (running) {
            setRemaining(Math.max(0, deadline - Date.now()));
            setDeadline(null);
          } else {
            begin();
            const duration = remaining || bloomMs;
            setRemaining(duration);
            setDeadline(Date.now() + duration);
          }
        }}
      >
        {running ? <Pause size={15} aria-hidden /> : <Play size={15} aria-hidden />}
        {running
          ? "Pause"
          : remaining === 0
            ? "Bloom again"
            : remaining === bloomMs
              ? "Time the bloom"
              : "Resume"}
      </button>
      <div className={style.clock}>
        <span role="timer" aria-label="Bloom time left">
          0:{String(seconds).padStart(2, "0")}
        </span>
        <div>
          <i style={{ transform: "scaleX(" + (1 - remaining / bloomMs) + ")" }} />
        </div>
      </div>
      <button
        type="button"
        disabled={remaining === bloomMs && !running}
        aria-label="Reset bloom timer"
        onClick={() => {
          setDeadline(null);
          setRemaining(bloomMs);
          begin();
        }}
      >
        <RotateCcw size={17} aria-hidden />
      </button>
    </div>
  );
}

export function Recipe() {
  const [cups, setCups] = useState(1);
  const [step, setStep] = useState(0);
  function mark(index: number) {
    return (
      <button
        data-step=""
        type="button"
        aria-current={index === step ? "step" : undefined}
        aria-label={index < step ? "Revisit step " + (index + 1) : "Complete step " + (index + 1)}
        onClick={() => setStep(index < step ? index : index + 1)}
      >
        {index < step ? <Check size={19} aria-hidden /> : index + 1}
      </button>
    );
  }
  return (
    <section className={style.brew} id="brew" aria-labelledby="brew-title">
      <div className={style.frame}>
        <div>
          <span className={style.label}>Brew at home</span>
          <h2 id="brew-title">
            The morning
            <br />
            pour-over.
          </h2>
          <div className={style.dripper} data-stage={step}>
            <Dripper />
          </div>
          <div className={style.servings}>
            <button aria-label="Fewer servings" disabled={cups === 1} onClick={() => setCups(cups - 1)}>
              <Minus aria-hidden size={19} />
            </button>
            <span aria-live="polite">
              {cups} {cups === 1 ? "serving" : "servings"}
            </span>
            <button aria-label="More servings" disabled={cups === 4} onClick={() => setCups(cups + 1)}>
              <Plus aria-hidden size={19} />
            </button>
          </div>
          <div className={style.measure} key={cups}>
            <b>{15 * cups} g</b> coffee<span>+</span>
            <b>{240 * cups} g</b> water
          </div>
        </div>
        <div>
          <ol className={style.steps}>
            <li data-done={step > 0}>
              {mark(0)}
              <h3>Rinse and grind</h3>
              <p>
                Rinse a paper filter in your dripper with hot water. Discard the rinse and add {15 * cups} g
                of medium-ground coffee.
              </p>
            </li>
            <li data-done={step > 1}>
              {mark(1)}
              <h3>Let it bloom</h3>
              <p>
                Pour {45 * cups} g of hot water slowly over the grounds. Wait 30 seconds for the bubbles to
                settle.
              </p>
              <BloomTimer step={step} begin={() => setStep(1)} finish={() => setStep(2)} />
            </li>
            <li data-done={step > 2}>
              {mark(2)}
              <h3>Pour in circles</h3>
              <p>
                Add water in small, steady circles until the scale reads {240 * cups} g in total. Let it
                drain, then give it a swirl.
              </p>
            </li>
          </ol>
          <div className={style.brewActions}>
            <button type="button" className={style.button} onClick={() => setStep((s) => (s + 1) % 4)}>
              {["Ready to bloom", "Bloom complete", "Finish brew", "Brew again"][step]}
              {step === 3 ? <RotateCcw size={16} aria-hidden /> : <Check size={17} aria-hidden />}
            </button>
            <span role="status">{step === 3 ? "Enjoy your coffee!" : "Step " + (step + 1) + " of 3"}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

const questions = [
  [
    "How do I make a creamier iced coffee?",
    "Use a little less ice and swap some of the milk for full-fat oat milk. Shake the milk in a closed jar before pouring for a foamy finish.",
  ],
  [
    "Can I make the spritz less sweet?",
    "Swap half of the orange soda for sparkling water and squeeze a wedge of fresh orange over the ice.",
  ],
  [
    "What if I don’t have a pour-over dripper?",
    "Try a French press using the same amounts of coffee and water. Grind the beans a little coarser, steep for four minutes and press slowly.",
  ],
  [
    "Why does my coffee taste bitter?",
    "Try grinding a little coarser so water spends less time with the coffee. Keep the amount of coffee and water the same while you test.",
  ],
];

const ticketQuestions = [
  [
    "Can I order from this café?",
    "Daybreak is a design concept. The ticket is a keepsake you can share or print. No order or payment goes through.",
  ],
  [
    "How do I save my drink?",
    "Choose a drink, then select Copy link beneath your ticket. Save the link and open it again to bring back your combination.",
  ],
  [
    "Can I skip the pastry?",
    "Choose None under Bakery pairing to keep just the drink on the ticket. Its price updates as soon as you make your choice.",
  ],
  [
    "Can I share a pairing?",
    "Yes. Pick a pairing in the bakery section, then send a friend the ticket link. They can try other combinations on their own copy.",
  ],
];

export function CoffeeQuestions() {
  const [topic, setTopic] = useState("Brewing");
  return (
    <div className={style.frame}>
      <div>
        <h2 id="questions-title">
          Coffee Q&amp;A<span>.</span> <QuestionCup />
        </h2>
        <Options
          label="Question topic"
          segmented
          options={["Brewing", "Tickets"]}
          current={topic}
          onSelect={setTopic}
        />
      </div>
      <div>
        {(topic === "Brewing" ? questions : ticketQuestions).map(([q, a], i) => (
          <div key={i}>
            <div data-faq-rule="" className={style.rule} />
            <details key={q} name="coffee-questions">
              <summary>
                {q}
                <Plus size={23} aria-hidden />
              </summary>
              <p>{a}</p>
            </details>
          </div>
        ))}
      </div>
    </div>
  );
}
