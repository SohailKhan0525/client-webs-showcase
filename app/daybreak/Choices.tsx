"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { ArrowUpRight, ChevronRight, Copy, Minus, Plus, Printer } from "lucide-react";
import { Sunny, Drink, Dripper, Baked } from "./Art";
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
              <Baked kind={kind} />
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
      Pick the spritz <span>₹{menu[7].price}</span>
      <ArrowUpRight size={16} aria-hidden />
    </a>
  );
}

function Options({
  label,
  options,
  current,
  onSelect,
}: {
  label: string;
  options: string[];
  current: string;
  onSelect: (option: string) => void;
}) {
  return (
    <div role="group" aria-label={label} className={style.options}>
      {options.map((option) => (
        <button
          type="button"
          key={option}
          aria-pressed={option === current}
          onClick={() => onSelect(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export function Menu() {
  const { choose, pastry } = useContext(TicketContext)!;
  const [filter, setFilter] = useState("All");
  const drinks = menu.filter((drink) => filter === "All" || drink.temp === filter);
  return (
    <section className={style.paper} id="menu" aria-labelledby="menu-title">
      <div className={style.frame}>
        <div className={style.menuTop}>
          <h2 id="menu-title">
            The menu<span>.</span>
          </h2>
          <Options
            label="Filter drinks"
            options={["All", "Hot", "Iced"]}
            current={filter}
            onSelect={setFilter}
          />
        </div>
        <p className={style.menuHint}>
          Choose a drink to make your own café ticket. Sample prices in rupees.
        </p>
        <div className={style.rule} data-menu-line="" />
        <dl className={style.drinks} aria-live="polite">
          {drinks.map((drink, i) => (
            <div key={filter + drink.name} style={{ "--delay": i * 38 + "ms" } as CSSProperties}>
              <dt>
                <span className={style.thumb} data-drink="">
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
            <Options
              label="Bakery pairing"
              options={["None", ...bakes.map((b) => b.short)]}
              current={pastry?.short ?? "None"}
              onSelect={(label) =>
                choose(
                  selected,
                  bakes.find((b) => b.short === label),
                )
              }
            />
          </div>
        </div>
        <div className={style.ticketStack}>
          <div className={style.ticket} data-ticket="">
            <div data-sun="">
              <Sunny />
            </div>
            <span className={style.label}>Daybreak · Takeaway ticket</span>
            <div role="status" aria-atomic="true">
              <div className={style.result} key={selected.name}>
                <div>
                  <h3>{selected.name}</h3>
                  <p>{selected.description}</p>
                </div>
                <span className={style.matchDrink}>
                  <Drink note={selected.note} temp={selected.temp} />
                </span>
              </div>
              <div className={style.items} key={key}>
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

export function Recipe() {
  const [cups, setCups] = useState(1);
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
          <div className={style.dripper}>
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
        <ol className={style.steps} aria-live="polite" aria-atomic="true">
          <li>
            <span data-step="">1</span>
            <h3>Rinse and grind</h3>
            <p>
              Rinse a paper filter in your dripper with hot water. Discard the rinse and add {15 * cups} g
              of medium-ground coffee.
            </p>
          </li>
          <li>
            <span data-step="">2</span>
            <h3>Let it bloom</h3>
            <p>
              Pour {45 * cups} g of hot water slowly over the grounds. Wait 30 seconds for the bubbles to
              settle.
            </p>
          </li>
          <li>
            <span data-step="">3</span>
            <h3>Pour in circles</h3>
            <p>
              Add water in small, steady circles until the scale reads {240 * cups} g in total. Let it
              drain, then give it a swirl.
            </p>
          </li>
        </ol>
      </div>
    </section>
  );
}
