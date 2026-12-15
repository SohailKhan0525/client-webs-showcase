import { sharePage } from "../metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUp, ArrowUpRight, Plus } from "lucide-react";
import "@fontsource-variable/fraunces/full.css";
import Cup from "./Cup";
import { Morning, Soda, Baked, RoastBag, Sunrise, Checks, Hills } from "./Art";
import { Menu, Match, Recipe } from "./Choices";
import Choreography from "./Choreography";
import { linkedin } from "../shared";
import style from "./daybreak.module.css";

export const metadata: Metadata = sharePage(
  "daybreak",
  "Daybreak Coffee — A café concept by Zaheer",
  "Explore a sunny café menu, find a drink that fits your taste, and make a pour-over at home. An interactive concept by Mohd Zaheer Uddin.",
  "Daybreak Coffee and a walking takeaway cup in red sneakers",
);

const bakes = [
  {
    name: "Butter croissant",
    kind: "butter",
    text: "Try it with a flat white. The silky milk catches every flaky, buttery crumb.",
  },
  {
    name: "Cinnamon bun",
    kind: "bun",
    text: "Go for a cold brew. The coffee cuts through the sweet vanilla glaze.",
  },
  {
    name: "Choc chip cookie",
    kind: "cookie",
    text: "A double espresso brings out the dark chocolate and flakes of sea salt.",
  },
] as const;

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

function Wordmark() {
  return (
    <a className={style.wordmark} href="#daybreak" aria-label="Daybreak home">
      <Morning />
      Daybreak
    </a>
  );
}

export default function Daybreak() {
  return (
    <Choreography className={style.page}>
      <header className={style.header}>
        <Wordmark />
        <nav aria-label="Daybreak">
          <a href="#menu">Menu</a>
          <a href="#special">House special</a>
          <a href="#brew">Brew guide</a>
        </nav>
        <Link href="/" className={style.back}>
          All sites <ArrowUpRight size={18} aria-hidden />
        </Link>
      </header>
      <main>
        <section className={style.hero} id="morning" aria-labelledby="morning-title">
          <div className={style.frame}>
            <div className={style.heroContent}>
              <h1 id="morning-title">
                <span data-headline="">Good days</span>
                <span data-headline="">
                  start{" "}
                  <span className={style.here}>
                    here<span>.</span>
                    <svg viewBox="0 0 230 18" aria-hidden="true" className={style.swoop}>
                      <path
                        data-swoop=""
                        d="M5 15Q100 -1 225 9Q155 7 81 15"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                        pathLength="1"
                        strokeWidth="5"
                      />
                    </svg>
                  </span>
                </span>
              </h1>
              <p data-copy="">Small-batch coffee, fresh bakes and a little sunshine in every cup.</p>
              <div className={style.actions}>
                <a href="#menu" className={style.button}>
                  View the menu <ArrowDown size={19} aria-hidden />
                </a>
                <a href="#match" className={style.matchLink}>
                  Find my drink
                </a>
              </div>
            </div>
            <div className={style.heroArt}>
              <Sunrise />
              <Cup />
            </div>
          </div>
          <div className={style.checks}>
            <Checks />
          </div>
        </section>
        <Menu />
        <Match />
        <section className={style.special} id="special" aria-labelledby="special-title">
          <div className={style.frame}>
            <div className={style.art}>
              <Soda />
            </div>
            <div>
              <span className={style.label}>House special</span>
              <h2 id="special-title">
                Sunrise spritz<span>.</span>
              </h2>
              <p>
                A bright, bubbly twist on your morning espresso. Fill a tall glass with ice, add orange
                soda, then pour a double shot over the back of a spoon for that sunset swirl.
              </p>
              <p>Finish with a wheel of fresh orange.</p>
              <dl className={style.ingredients}>
                {[
                  ["2 shots", "Espresso"],
                  ["120 ml", "Orange soda"],
                  ["1 slice", "Orange"],
                ].map(([amount, ingredient]) => (
                  <div key={ingredient}>
                    <dt>{ingredient}</dt>
                    <dd>{amount}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
        <section className={style.bakery} id="bakery" aria-labelledby="bakery-title">
          <div className={style.frame}>
            <span className={style.label}>From the bakery</span>
            <h2 id="bakery-title">
              Something on the side<span>?</span>
            </h2>
            <div className={style.bakes}>
              {bakes.map(({ name, kind, text }) => (
                <article key={name}>
                  <div data-bake={kind}>
                    <Baked kind={kind} />
                  </div>
                  <h3>{name}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className={style.roast} id="roast" aria-labelledby="roast-title">
          <div className={style.hills}>
            <Hills />
          </div>
          <div className={style.frame}>
            <div>
              <span className={style.label}>House blend · Medium roast</span>
              <h2 id="roast-title">First Light.</h2>
              <p>
                Brazilian beans give this medium roast a toasted hazelnut base. A splash of Colombian coffee
                brings the sweetness of ripe red apples.
              </p>
              <a className={style.button} href="#brew">
                Brew it at home <ArrowDown size={19} aria-hidden />
              </a>
            </div>
            <div className={style.art}>
              <RoastBag />
            </div>
          </div>
        </section>
        <Recipe />
        <section className={style.questions} id="questions" aria-labelledby="questions-title">
          <div className={style.frame}>
            <h2 id="questions-title">
              Coffee Q&amp;A<span>.</span>
            </h2>
            <div>
              {questions.map(([q, a]) => (
                <div key={q}>
                  <div data-faq-rule="" className={style.rule} />
                  <details>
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
        </section>
      </main>
      <footer className={style.footer}>
        <div className={style.frame}>
          <div>
            <Wordmark />
            <p>A café concept by Mohd Zaheer Uddin.</p>
          </div>
          <a className={style.button} href={linkedin} target="_blank" rel="noopener noreferrer">
            Message Zaheer on LinkedIn <ArrowUpRight size={18} aria-hidden />
          </a>
          <a href="#daybreak" className={style.top} aria-label="Back to top">
            <ArrowUp size={20} aria-hidden />
          </a>
        </div>
      </footer>
    </Choreography>
  );
}
