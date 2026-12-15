import { sharePage } from "./metadata";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, ArrowDown, ArrowDownRight } from "lucide-react";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource-variable/instrument-sans";
import Knot from "./Knot";
import { Current } from "./Current";
import { DesignSketch, BuildSketch, LaunchSketch, Flight } from "./StudioArt";
import { Budget, Choreography, Header, Gallery, Questions } from "./Portfolio";
import Cup from "./daybreak/Cup";
import Watch from "./meridian/Watch";
import Sculpture from "./phase/Sculpture";
import { Ink, LinkedIcon, Logo } from "./Brand";
import { linkedin, personalPortfolio } from "./shared";
import { projects, mini } from "./projects";
import s from "./home.module.css";

export const metadata = sharePage(
  "home",
  "Zaheer — Web Designer & Developer",
  `Websites from ${mini.price}. Try three live concepts by Mohd Zaheer Uddin and plan your site by LinkedIn message.`,
  `Websites with character. Web design by Mohd Zaheer Uddin from ${mini.price}.`,
);

const services = [
  [
    DesignSketch,
    "Design for your brand",
    "I match the type, colours and layout to your business using your logo, photos and copy.",
  ],
  [
    BuildSketch,
    "Responsive development",
    "I build in Next.js and test your pages on phones, tablets and desktops, with a keyboard and by touch.",
  ],
  [
    LaunchSketch,
    "Launch & handover",
    "I publish the site and set up its social preview. You get the source files and a link you can share.",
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
    "Pricing",
    `Can I start with ${mini.price}?`,
    "Yes. A Mini site gives you a mobile-friendly introduction with your name, a few words about what you do and a contact link. Send me your idea and your budget on LinkedIn. We’ll agree on what fits before I start.",
  ],
  [
    "Pricing",
    `What do I get for ${projects[0].price}?`,
    "You supply the text, logo and any photos. I design, build and launch a mobile-friendly page with up to four sections, such as an introduction, about, services and contact. Features like the café’s interactive order builder are quoted separately.",
  ],
  [
    "Process",
    "Are these websites client projects?",
    "These are original concepts you can try for yourself. Explore a coffee menu, change a watch dial or compose a loop. Your site will have its own design and content.",
  ],
  [
    "Process",
    "Can we work entirely by text?",
    "Yes. We’ll use LinkedIn messages for the brief, preview links, feedback and approvals. There’s no need to schedule a call.",
  ],
  [
    "Process",
    "How long will my website take?",
    "The time depends on how many pages you need, the interactions involved and how much of your copy and branding is ready. Tell me your target date and I’ll confirm a schedule before we start.",
  ],
  [
    "Launch",
    "Can you use my existing branding and domain?",
    "Yes. Send a link to your current site and any brand guidelines you’d like to keep. We can connect your domain at launch. You keep control of your domain and hosting accounts.",
  ],
  [
    "Pricing",
    "Are payments or ongoing updates included?",
    "Online checkout, third-party integrations and ongoing maintenance need their own scope. Mention what you need in your first message so I can include it in the quote.",
  ],
  [
    "Launch",
    "What do I receive when the site goes live?",
    "You’ll get a link to the published website, a social preview and your project source files. I’ll send the handover details in our LinkedIn conversation.",
  ],
  [
    "Process",
    "Can I ask for changes after seeing the preview?",
    "Yes. Open the preview on your phone or computer and message me your notes. We’ll agree on the revisions before launch and confirm any extra work in writing.",
  ],
] as const;

export default function Home() {
  return (
    <Choreography>
      <a href="#work" className={s.skip}>
        Skip to live demos
      </a>
      <Header />
      <main>
        <section id="intro" className={s.intro}>
          <div className={s.atmosphere} aria-hidden="true">
            <div className={s.aurora} />
            <svg viewBox="0 0 1200 630" preserveAspectRatio="none" data-wind="">
              <Current id="wind" />
            </svg>
          </div>
          <div className={s.frame}>
            <div className={s.introCopy}>
              <p className={s.availability} data-enter="">
                <span data-status-dot="" />
                Available for projects
              </p>
              <h1>
                <span data-enter="">Websites with</span>{" "}
                <em data-enter="">
                  character.
                  <Ink />
                </em>
              </h1>
              <p className={s.bio} data-enter="">
                I’m{" "}
                <a className={s.name} href={personalPortfolio} target="_blank" rel="noopener noreferrer">
                  <strong>Mohd Zaheer Uddin</strong>
                  <ArrowUpRight aria-hidden size={15} />
                </a>
                . I design and build websites for founders, small businesses and independent brands.
              </p>
              <div className={s.heroActions} data-enter="">
                <a href="#work" className={s.button + " " + s.ditherButton}>
                  Explore work <ArrowDown size={18} />
                </a>
                <a href="#pricing" className={s.smallLink}>
                  <span>
                    Sites from <b>{mini.price}</b>
                  </span>{" "}
                  <ArrowDownRight size={17} />
                </a>
              </div>
            </div>
            <div className={s.showpiece}>
              <Knot />
            </div>
          </div>
        </section>
        <Gallery>
          {projects.map((p, i) => (
            <article key={p.slug}>
              <Link href={"/" + p.slug} prefetch={false} className={s.card} aria-description={p.action}>
                <div className={s.poster + " " + s[p.slug]} data-poster="" data-light="">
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
                    <p>
                      {p.kind} <span>·</span> Concept
                    </p>
                    <span className={s.projectNote}>{p.action}.</span>
                  </div>
                  <span>
                    <span className={s.openSite}>
                      Open demo <ArrowUpRight size={16} />
                    </span>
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
          <div className={s.starlight} data-starlight="" aria-hidden="true" />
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
                  <span data-stop="">0{i + 1}</span>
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
        <Questions questions={faqs} />
        <section id="contact" className={s.contact}>
          <svg viewBox="0 0 1200 630" preserveAspectRatio="none" className={s.signOff} aria-hidden="true">
            <Current id="current-footer" />
          </svg>
          <h2>
            Have a project{" "}
            <em>
              in mind?
              <Ink />
            </em>
          </h2>
          <p>
            Share your idea and your budget. Mini sites start at {mini.price}, and we can plan everything by
            text.
          </p>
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
          <nav aria-label="Footer">
            <a href="#work">Work</a>
            <a href="#pricing">Pricing</a>
            <a className={s.personal} href={personalPortfolio} target="_blank" rel="noopener noreferrer">
              Personal portfolio <ArrowUpRight aria-hidden size={15} />
            </a>
          </nav>
          <span>© {new Date().getFullYear()} Mohd Zaheer Uddin</span>
          <a href="#top" className={s.smallLink}>
            Back to top <ArrowUp size={15} />
          </a>
        </div>
      </footer>
    </Choreography>
  );
}
