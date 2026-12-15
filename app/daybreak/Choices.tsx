"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { Sunny, Drink } from "./Art";
import style from "./daybreak.module.css";

const menu = [
  {
    name: "Double espresso",
    description: "Two short shots of First Light, our house blend.",
    size: "2 oz",
    temp: "Hot",
    note: "Bold",
  },
  {
    name: "Flat white",
    description: "A double shot under a thin layer of silky milk.",
    size: "6 oz",
    temp: "Hot",
    note: "Creamy",
  },
  {
    name: "Honey cinnamon latte",
    description: "Espresso, steamed oat milk, honey and cinnamon.",
    size: "10 oz",
    temp: "Hot",
    note: "Sweet",
  },
  {
    name: "Citrus green tea",
    description: "Bright green tea with lemon zest and fresh mint.",
    size: "10 oz",
    temp: "Hot",
    note: "Fruity",
  },
  {
    name: "Slow cold brew",
    description: "Black coffee steeped overnight, poured over ice.",
    size: "12 oz",
    temp: "Iced",
    note: "Bold",
  },
  {
    name: "Iced oat latte",
    description: "Espresso, cold oat milk and a pinch of sea salt.",
    size: "12 oz",
    temp: "Iced",
    note: "Creamy",
  },
  {
    name: "Vanilla cloud",
    description: "Cold brew with vanilla syrup and a cap of whipped cream.",
    size: "12 oz",
    temp: "Iced",
    note: "Sweet",
  },
  {
    name: "Sunrise spritz",
    description: "Sparkling orange soda, ice and a float of espresso.",
    size: "12 oz",
    temp: "Iced",
    note: "Fruity",
  },
];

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
        <div className={style.rule} data-menu-line="" />
        <dl className={style.drinks} aria-live="polite">
          {drinks.map((drink) => (
            <div key={filter + drink.name}>
              <dt>
                <span className={style.thumb} data-drink="">
                  <Drink note={drink.note} temp={drink.temp} />
                </span>
                {drink.name}
              </dt>
              <dd>{drink.description}</dd>
              <dd>{drink.size}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Match() {
  const [note, setNote] = useState("Creamy");
  const [temp, setTemp] = useState("Iced");
  const selected = menu.find((drink) => drink.note === note && drink.temp === temp)!;
  return (
    <section className={style.match} id="match" aria-labelledby="match-title">
      <div className={style.frame}>
        <div>
          <h2 id="match-title">Find your cup.</h2>
          <p>Pick the temperature and flavor you’re after.</p>
          <Options label="Drink temperature" options={["Hot", "Iced"]} current={temp} onSelect={setTemp} />
          <Options
            label="Flavor profile"
            options={["Bold", "Creamy", "Sweet", "Fruity"]}
            current={note}
            onSelect={setNote}
          />
        </div>
        <div className={style.ticket} data-ticket="">
          <div data-sun="">
            <Sunny />
          </div>
          <span className={style.label}>Your match</span>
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
            <div className={style.receipt}>
              <span>
                {temp} • {note}
              </span>
              <span>{selected.size}</span>
            </div>
          </div>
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
