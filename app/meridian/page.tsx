import { sharePage } from "../metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, ChevronLeft } from "lucide-react";
import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import { linkedin, personalPortfolio } from "../shared";
import { mini } from "../projects";
import { mark } from "./Watch";
import { CaseStudy, GearStudy } from "./Studies";
import {
  CompareButton,
  Collection,
  DialStudy,
  FitGuide,
  HeroWatch,
  Menu,
  Palette,
  Selection,
  Specifications,
} from "./Collection";
import styles from "./meridian.module.css";

export const metadata: Metadata = sharePage(
  "meridian",
  "Méridien • Solstice Automatic",
  "Explore an original watch concept by Mohd Zaheer Uddin. Compare dial finishes, inspect the details and preview the 38 mm case on your wrist.",
  "Solstice Automatic, a green and gold timepiece by Méridien",
);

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
            <CaseStudy />
          </div>
        </section>
        <DialStudy />
        <section id="movement" className={styles.dark}>
          <div className={styles.split}>
            <GearStudy />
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
        <Specifications />
        <Selection />
      </main>
      <footer className={styles.footer}>
        <a className={styles.logotype} href="#solstice" aria-label="Méridien, back to top">
          <span>Méridien</span>
        </a>
        <div>
          <p>Méridien is an original design concept. No watches are for sale.</p>
          <a className={styles.byline} href={personalPortfolio} target="_blank" rel="noopener noreferrer">
            Site by Mohd Zaheer Uddin <ArrowUpRight size={14} />
          </a>
        </div>
        <div className={styles.enquiries}>
          <p>Website projects from {mini.price}</p>
          <a href={linkedin} target="_blank" rel="noopener noreferrer">
            Message me on LinkedIn <ArrowUpRight size={16} />
          </a>
        </div>
        <Link href="/">
          All sites <ArrowUpRight size={17} />
        </Link>
      </footer>
    </Collection>
  );
}
