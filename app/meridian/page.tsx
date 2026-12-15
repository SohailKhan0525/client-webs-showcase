import { sharePage } from "../metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, ChevronLeft } from "lucide-react";
import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import { linkedin } from "../shared";
import { mark } from "./Watch";
import { Blueprint, Gears, ProfileSketch } from "./Drawings";
import {
  CompareButton,
  Collection,
  DialStudy,
  FitGuide,
  HeroWatch,
  Menu,
  Palette,
  Selection,
} from "./Collection";
import styles from "./meridian.module.css";

export const metadata: Metadata = sharePage(
  "meridian",
  "Méridien • Solstice Automatic",
  "Explore an original watch concept by Mohd Zaheer Uddin. Compare dial finishes, inspect the details and preview the 38 mm case on your wrist.",
  "Solstice Automatic, a green and gold timepiece by Méridien",
);

const specifications = [
  ["Case", "38 mm diameter · 42 mm lug to lug"],
  ["Profile", "9 mm thick · domed crystal"],
  ["Dial", "Sunburst finish · applied gold markers"],
  ["Movement", "Self-winding · central seconds"],
  ["Bracelet", "Integrated three-link · tapering to 18 mm"],
  ["Clasp", "Concealed double fold"],
];

export default function MeridianPage() {
  return (
    <Collection>
      <header className={styles.header}>
        <div className={styles.leftNav}>
          <Link href="/">
            <ChevronLeft size={16} /> All sites
          </Link>
          <span>Design concept</span>
        </div>
        <a className={styles.logo} href="#solstice">
          <svg viewBox="-22 -14 44 28" width="35" height="23" fill="none" aria-hidden="true">
            <path d={mark} stroke="currentColor" strokeWidth="1.6" />
          </svg>
          Méridien
        </a>
        <Menu />
        <span data-progress="" className={styles.progress} />
      </header>
      <main>
        <section id="solstice" className={styles.hero}>
          <div className={styles.intro}>
            <p data-intro="" className={styles.eyebrow}>
              The signature collection
            </p>
            <h1 data-intro="">
              Solstice <em>Automatic</em>
            </h1>
            <p data-intro="" className={styles.copy}>
              A sunburst dial set in a 38 mm gold case. Three colours, each with a different play of light.
            </p>
            <div className={styles.heroActions}>
              <a className={styles.action} href="#design">
                Explore the watch <ArrowDown size={16} />
              </a>
              <CompareButton />
            </div>
          </div>
          <HeroWatch />
        </section>
        <section id="design" className={styles.paper}>
          <div className={styles.split}>
            <div>
              <p className={styles.eyebrow}>01 / Proportion</p>
              <h2>
                A circle, <em>softly framed.</em>
              </h2>
              <p className={styles.copy}>
                Short, sloping lugs guide the eye from the curve of the case to the straight edges of the
                bracelet.
              </p>
              <dl className={styles.stats}>
                <div>
                  <dt>Diameter</dt>
                  <dd>
                    38 <small>mm</small>
                  </dd>
                </div>
                <div>
                  <dt>Lug span</dt>
                  <dd>
                    42 <small>mm</small>
                  </dd>
                </div>
                <div>
                  <dt>Height</dt>
                  <dd>
                    9 <small>mm</small>
                  </dd>
                </div>
              </dl>
              <a className={styles.textLink} href="#fit">
                See it on your wrist <ArrowDown size={15} />
              </a>
            </div>
            <figure className={styles.blueprint}>
              <Blueprint />
              <figcaption>Fig. 01 &nbsp; / &nbsp; Case study</figcaption>
            </figure>
          </div>
        </section>
        <DialStudy />
        <section id="movement" className={styles.dark}>
          <div className={styles.split}>
            <figure className={styles.gears}>
              <Gears />
              <figcaption>Fig. 02 &nbsp; / &nbsp; Gear ratio 3 ∶ 2</figcaption>
            </figure>
            <div>
              <p className={styles.eyebrow}>03 / Movement</p>
              <h2>
                From wrist <em>to wheel.</em>
              </h2>
              <p className={styles.copy}>
                The concept pairs a winding rotor with a mechanical gear train. As the wrist moves, the
                rotor winds the mainspring. The spring releases that energy through a series of meshed
                wheels.
              </p>
              <p className={styles.detail}>
                In this simplified pair, every turn of the 48-tooth wheel turns the smaller wheel one and a
                half times.
              </p>
            </div>
          </div>
        </section>
        <Palette />
        <FitGuide />
        <section id="specifications" className={styles.paper}>
          <div className={styles.split}>
            <div>
              <p className={styles.eyebrow}>06 / Specifications</p>
              <h2>
                The finer <em>details.</em>
              </h2>
              <p className={styles.detail}>
                Proposed dimensions and materials for the Solstice concept in all three finishes.
              </p>
              <figure className={styles.sideView}>
                <ProfileSketch />
              </figure>
            </div>
            <dl className={styles.specs}>
              {specifications.map(([key, value]) => (
                <div key={key}>
                  <dt>{key}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
        <Selection />
      </main>
      <footer className={styles.footer}>
        <a className={styles.logotype} href="#solstice" aria-label="Méridien, back to top">
          <span>Méridien</span>
        </a>
        <div>
          <p>Méridien is an original design concept. No watches are for sale.</p>
          <p>Website by Mohd Zaheer Uddin.</p>
        </div>
        <a href={linkedin} target="_blank" rel="noopener noreferrer">
          Message the designer on LinkedIn <ArrowUpRight size={17} />
        </a>
        <Link href="/">
          All sites <ArrowUpRight size={17} />
        </Link>
      </footer>
    </Collection>
  );
}
