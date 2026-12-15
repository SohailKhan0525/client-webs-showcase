import { sharePage } from "./metadata";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, ArrowDown, Plus, ArrowDownRight } from "lucide-react";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource-variable/instrument-sans";
import Knot from "./Knot";
import { DesignSketch, BuildSketch, LaunchSketch, Flight } from "./StudioArt";
import { Budget, Choreography, Header, Gallery } from "./Portfolio";
import Cup from "./daybreak/Cup";
import Watch from "./meridian/Watch";
import Sculpture from "./phase/Sculpture";
import { Ink, LinkedIcon, Logo } from "./Brand";
import { linkedin } from "./shared";
import { projects } from "./projects";
import s from "./home.module.css";

export const metadata = sharePage(
  "home",
  "Zaheer — Web Designer & Developer",
  "Try three live concept sites by Mohd Zaheer Uddin, compare starting prices and plan a website for your business.",
  "Websites that stand out. A three-loop cobalt ribbon by Mohd Zaheer Uddin, web designer and developer.",
);

const services = [
  [
    DesignSketch,
    "Custom design",
    "A look that feels like your brand, right down to the type, colour palette and original illustrations.",
  ],
  [
    BuildSketch,
    "Responsive development",
    "A fast Next.js website with layouts for every screen, smooth transitions and keyboard-friendly controls.",
  ],
  [
    LaunchSketch,
    "Launch & handover",
    "A live website, custom link previews and a copy of your source code so you can build on it.",
  ],
] as const;

const steps = [
  ["Send a message", "Share what you do, who the site is for and what visitors should do first."],
  ["Agree on the brief", "We’ll settle the pages, features, price and timeline in writing on LinkedIn."],
  ["Review a live preview", "Try the site on your phone or laptop and send feedback by text."],
  ["Go live", "After your approval, I’ll publish the site and hand over the project files."],
];
const faqs = [
  [
    "Are these websites client projects?",
    "These are original concepts you can try for yourself. Explore a coffee menu, change a watch dial or compose a loop. Your site will have its own design and content.",
  ],
  [
    "Can we work entirely by text?",
    "Yes. We’ll use LinkedIn messages for the brief, preview links, feedback and approvals. There’s no need to schedule a call.",
  ],
  [
    "How long will my website take?",
    "The time depends on how many pages you need, the interactions involved and how much of your copy and branding is ready. Tell me your target date and I’ll confirm a schedule before we start.",
  ],
  [
    "Can you use my existing branding and domain?",
    "Yes. Send a link to your current site and any brand guidelines you’d like to keep. We can connect your domain at launch. You keep control of your domain and hosting accounts.",
  ],
  [
    "Are payments or ongoing updates included?",
    "Online checkout, third-party integrations and ongoing maintenance need their own scope. Mention what you need in your first message so I can include it in the quote.",
  ],
];

export default function Home() {
  return (
    <Choreography>
      <a href="#work" className={s.skip}>
        Skip to live demos
      </a>
      <Header />
      <main>
        <section id="intro" className={s.intro}>
          <div className={s.frame}>
            <div className={s.introCopy}>
              <p className={s.availability} data-enter="">
                <span />
                Available for projects
              </p>
              <h1>
                <span data-enter="">Websites that</span>{" "}
                <em data-enter="">
                  stand out.
                  <Ink />
                </em>
              </h1>
              <p className={s.bio} data-enter="">
                I’m <strong>Mohd Zaheer Uddin</strong>, a web designer and developer building custom
                websites for founders and small businesses.
              </p>
              <div className={s.heroActions} data-enter="">
                <a href="#work" className={s.button}>
                  Explore work <ArrowDown size={18} />
                </a>
                <a href="#pricing" className={s.smallLink}>
                  View pricing <ArrowDownRight size={17} />
                </a>
              </div>
            </div>
            <Knot />
          </div>
        </section>
        <Gallery>
          {projects.map((p, i) => (
            <article key={p.slug}>
              <Link href={"/" + p.slug} prefetch={false} className={s.card} aria-description={p.action}>
                <div className={s.poster + " " + s[p.slug]}>
                  <div className={s.picture} aria-hidden="true" data-illustration={p.slug + "-cover"}>
                    {i === 0 ? <Cup /> : i === 1 ? <Watch /> : <Sculpture />}
                  </div>
                  <span className={s.tag}>
                    <span className={s.level} aria-hidden="true">
                      {[0, 1, 2].map((n) => (
                        <i key={n} style={{ opacity: n <= i ? 1 : 0.27 }} />
                      ))}
                    </span>
                    {p.tier}
                  </span>
                  <span className={s.visit}>
                    <ArrowUpRight size={22} />
                  </span>
                </div>
                <div className={s.caption}>
                  <div>
                    <h3>
                      {p.name}
                      <ArrowUpRight size={17} aria-hidden="true" />
                    </h3>
                    <p>{p.kind}</p>
                    <span className={s.projectNote}>{p.action}.</span>
                  </div>
                  <span>
                    From <b>{p.price}</b>
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </Gallery>
        <section id="services" className={s.services + " " + s.block}>
          <div className={s.frame}>
            <h2>
              Included in <em>every build.</em>
            </h2>
            <div className={s.grid}>
              {services.map(([Icon, title, copy]) => (
                <div key={title}>
                  <Icon />
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="process" className={s.process + " " + s.block}>
          <div className={s.frame}>
            <div className={s.processTop}>
              <h2>
                From first message <em>to launch.</em>
              </h2>
              <Flight />
            </div>
            <div className={s.sequence}>
              <div className={s.track}>
                <div data-line="" />
              </div>
              {steps.map(([title, copy], i) => (
                <div key={title} className={s.step}>
                  <span>0{i + 1}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{copy}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <Budget />
        <section id="faq" className={s.faq + " " + s.block}>
          <div className={s.frame}>
            <h2>
              Common <em>questions.</em>
            </h2>
            <div>
              {faqs.map(([q, a]) => (
                <details key={q}>
                  <summary>
                    {q}
                    <span data-cross="">
                      <Plus size={22} />
                    </span>
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <section id="contact" className={s.contact}>
          <h2>
            Have a project{" "}
            <em>
              in mind?
              <Ink />
            </em>
          </h2>
          <p>Send me a message on LinkedIn. We’ll plan every detail by text.</p>
          <a href={linkedin} className={s.button} target="_blank" rel="noopener noreferrer">
            <LinkedIcon />
            Message me on LinkedIn
            <ArrowUpRight size={18} />
          </a>
        </section>
      </main>
      <footer className={s.footer}>
        <div className={s.frame}>
          <Logo />
          <span>© {new Date().getFullYear()} Mohd Zaheer Uddin</span>
          <a href="#top" className={s.smallLink}>
            Back to top <ArrowUp size={15} />
          </a>
        </div>
      </footer>
    </Choreography>
  );
}
