import { sharePage } from "../metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUp, ArrowUpRight } from "lucide-react";
import "@fontsource-variable/fraunces/full.css";
import Cup from "./Cup";
import {
  CoffeeHorizon,
  Morning,
  Soda,
  RoastBag,
  Sunrise,
  Checks,
  Hills,
  CoffeeSeal,
  Bean,
  Stars,
} from "./Art";
import { Menu, Match, Recipe, Pastries, TicketProvider, HousePick, CoffeeQuestions } from "./Choices";
import CafeNav from "./CafeNav";
import Choreography from "./Choreography";
import { linkedin } from "../shared";
import style from "./daybreak.module.css";

export const metadata: Metadata = sharePage(
  "daybreak",
  "Daybreak Coffee — A café concept by Zaheer",
  "Explore a sunny café menu, find a drink that fits your taste, and make a pour-over at home. An interactive concept by Mohd Zaheer Uddin.",
  "Daybreak Coffee and a walking takeaway cup in red sneakers",
);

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
        <CafeNav />
        <Link href="/" className={style.back}>
          All sites <ArrowUpRight size={18} aria-hidden />
        </Link>
      </header>
      <main>
        <section className={style.hero} id="morning" aria-labelledby="morning-title">
          <div className={style.horizon}>
            <CoffeeHorizon edition="opening" />
          </div>
          <div className={style.frame}>
            <div className={style.heroContent}>
              <div className={style.morningLabel} data-label="">
                <Stars /> Coffee &amp; bakes <Stars />
              </div>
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
            <div className={style.heroArt} data-depth="">
              <Sunrise />
              <Cup />
              <span data-beanstamp="" className={style.hopA}>
                <Bean />
              </span>
              <span data-beanstamp="" className={style.hopB}>
                <Bean />
              </span>
            </div>
          </div>
          <div className={style.checks}>
            <Checks />
          </div>
        </section>
        <TicketProvider>
          <Menu />
          <Match />
          <section className={style.special} id="special" aria-labelledby="special-title">
            <div className={style.frame}>
              <div className={style.art} data-depth="">
                <Soda />
                <span data-seal="" className={style.seal}>
                  <CoffeeSeal />
                </span>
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
                <HousePick />
              </div>
            </div>
          </section>
          <section className={style.bakery} id="bakery" aria-labelledby="bakery-title">
            <div className={style.frame}>
              <span className={style.label}>From the bakery</span>
              <h2 id="bakery-title">
                Something on the side<span>?</span>
              </h2>
              <Pastries />
            </div>
          </section>
        </TicketProvider>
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
              <ul className={style.notes} aria-label="Tasting notes">
                <li>
                  <Bean />
                  Toasted hazelnut
                </li>
                <li>
                  <Bean />
                  Red apple
                </li>
              </ul>
              <a className={style.button} href="#brew">
                Brew it at home <ArrowDown size={19} aria-hidden />
              </a>
            </div>
            <div className={style.art} data-depth="">
              <RoastBag />
            </div>
          </div>
        </section>
        <Recipe />
        <section className={style.questions} id="questions" aria-labelledby="questions-title">
          <CoffeeQuestions />
        </section>
      </main>
      <footer className={style.footer}>
        <div className={style.horizon}>
          <CoffeeHorizon edition="closing" />
        </div>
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
