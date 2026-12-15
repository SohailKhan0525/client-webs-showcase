import { sharePage } from "./metadata";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, ArrowDown, Plus, PenTool, CodeXml, Rocket } from "lucide-react";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource-variable/instrument-sans";
import { Budget, Choreography, Header } from "./Portfolio";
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
  "Websites that stand out. Three designs featuring a walking coffee cup, a luxury watch and a liquid chrome sculpture.",
);

const services = [
  [
    PenTool,
    "Custom design",
    "A visual direction built around your brand, from the typography and colours to the details in each illustration.",
  ],
  [
    CodeXml,
    "Responsive development",
    "A Next.js site with layouts for phones and desktops, keyboard-friendly controls and a reduced-motion option.",
  ],
  [
    Rocket,
    "Launch & handover",
    "A working deployment, page titles, social sharing previews and the source code for your project.",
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
          <p className={s.availability} data-enter="">
            <span />
            Available for projects
          </p>
          <h1 data-enter="">
            Websites that{" "}
            <em>
              stand out.
              <Ink />
            </em>
          </h1>
          <p className={s.bio} data-enter="">
            I’m <strong>Mohd Zaheer Uddin</strong>, a web designer and developer building custom websites
            for founders and small businesses.
          </p>
        </section>
        <section id="work" aria-labelledby="work-title" className={s.frame + " " + s.work}>
          <div className={s.workHeader}>
            <h2 id="work-title">
              Live demos<span>03</span>
            </h2>
            <a href="#pricing">
              Compare pricing
              <ArrowDown size={16} />
            </a>
          </div>
          <div className={s.posters}>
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
                      <h3>{p.name}</h3>
                      <p>{p.kind}</p>
                    </div>
                    <span>
                      From <b>{p.price}</b>
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </section>
        <section id="services" className={s.services + " " + s.block}>
          <div className={s.frame}>
            <h2>
              Included in <em>every build.</em>
            </h2>
            <div className={s.grid}>
              {services.map(([Icon, title, copy]) => (
                <div key={title}>
                  <Icon data-symbol="" size={34} strokeWidth={1.7} />
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="process" className={s.process + " " + s.block}>
          <div className={s.frame}>
            <h2>
              From first message <em>to launch.</em>
            </h2>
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
          <p>Open my LinkedIn profile and choose Message. I work entirely by text.</p>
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
