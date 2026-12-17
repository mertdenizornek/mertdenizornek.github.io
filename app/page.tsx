"use client";

import { type ReactNode, useEffect, useState } from "react";
import { HowIWork } from "./how-i-work";
import { SectionWave } from "./section-wave";
import { SkillsTools } from "./skills-tools";
import { SelfDevelopment } from "./self-development";

const contactEmail = "periquitas44@gmail.com";
const contactPhone = "+905319232697";
const linkedInUrl = "https://www.linkedin.com/in/mertdenizornek/";
const portfolioUrl = "https://www.behance.net/gallery/258006177/Game-Design-Portfolio-Mert-Deniz-OErnek-2026";

const navigationLinks = [
  { id: "games", label: "Games" },
  { id: "how-i-work", label: "How I Work" },
  { id: "prototypes", label: "Prototypes" },
  { id: "self-development", label: "Self Development" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

type Game = {
  number: string;
  slug: string;
  name: string;
  subtitle: string;
  genre: string;
  publisher: string;
  artwork: string;
  screenshots: string[];
  description: ReactNode;
  appStore: string;
  googlePlay: string;
};

const games: Game[] = [
  {
    number: "01",
    slug: "drop-away",
    name: "Drop Away",
    subtitle: "Color Puzzle",
    genre: "Puzzle",
    publisher: "Rollic Games",
    artwork: "/drop-away.jpg",
    screenshots: ["/launches/drop-away-01.jpg", "/launches/drop-away-02.jpg", "/launches/drop-away-03.jpg"],
    description: (
      <>
        I helped shape the concept and contributed to <strong>progression and the player funnel</strong>. I stayed involved through performance reviews and publisher feedback, deepening my work on puzzle mechanics, difficulty pacing, and long-term engagement.
        {"\n\n"}
        Drop Away launched globally and <strong>surpassed 5 million downloads</strong>.
      </>
    ),
    appStore: "https://apps.apple.com/us/app/drop-away-color-puzzle/id6648791704",
    googlePlay: "https://play.google.com/store/apps/details?id=com.brewgames.dropaway",
  },
  {
    number: "02",
    slug: "battle-bag",
    name: "Battle Bag",
    subtitle: "War Zone",
    genre: "Strategy",
    publisher: "Voodoo",
    artwork: "/battle-bag.jpg",
    screenshots: ["/battle-bag-gdd/appstore-defeat.webp", "/battle-bag-gdd/appstore-boss.webp", "/battle-bag-gdd/appstore-loadout.webp"],
    description: (
      <>
        Battle Bag combines bag planning with a puzzle layer and builds on it with deep meta progression. I worked on design from concept and prototyping through soft launch and live development, owning the core and meta loops, the economy, <strong>over 100 levels</strong>, and <strong>more than 20 mechanics</strong>.
        {"\n\n"}
        The first prototype showed <strong>strong retention and playtime</strong>. Battle Bag went on to <strong>surpass 5 million downloads</strong> across iOS and Android.
      </>
    ),
    appStore: "https://apps.apple.com/us/app/battle-bag-war-zone/id6746075769",
    googlePlay: "https://play.google.com/store/apps/details?id=com.brewgames.battlebagwarzone",
  },
  {
    number: "03",
    slug: "miner-tycoon",
    name: "Miner Tycoon",
    subtitle: "Big Dynamite",
    genre: "Simulation",
    publisher: "Brew Games",
    artwork: "/miner-tycoon.png",
    screenshots: ["/launches/miner-tycoon-01.jpg", "/launches/miner-tycoon-02.jpg", "/launches/miner-tycoon-03.jpg"],
    description: (
      <>
        A long-running hybrid casual title that has remained live for <strong>more than 4 years</strong>. Ongoing content updates and iteration turned a lightweight concept into a sustainable product. Miner Tycoon reached <strong>2 million downloads across iOS and Android</strong>.
        {"\n\n"}
        I contributed to ideation, <strong>economy improvements</strong>, new features, and growth initiatives throughout its life cycle. I also helped develop <strong>monetization concepts</strong>.
      </>
    ),
    appStore: "https://apps.apple.com/us/app/miner-tycoon-big-dynamite/id1624886117",
    googlePlay: "https://play.google.com/store/apps/details?id=com.brewgames.minertycoonbigdynamite",
  },
];

type Prototype = {
  id: string;
  name: string;
  artwork: string;
  appStore: string;
  role?: string;
  linkLabel?: string;
};

const recentBrewPrototypes: Prototype[] = [
  { id: "6815554753", name: "Plant Legion: Garden Defense", artwork: "/prototypes/6815554753.jpg", appStore: "https://apps.apple.com/us/app/plant-legion-garden-defense/id6815554753", role: "GAME DESIGNER" },
  { id: "6821867888", name: "Foodfront: Kitchen Wars", artwork: "/prototypes/6821867888.jpg", appStore: "https://apps.apple.com/us/app/foodfront-kitchen-wars/id6821867888", role: "GAME DESIGNER" },
  { id: "6793429836", name: "Boulderoll: Cog Battle", artwork: "/prototypes/6793429836.jpg", appStore: "https://apps.apple.com/us/app/boulderoll-cog-battle/id6793429836", role: "GAME DESIGNER" },
  { id: "6801574921", name: "Warstack: Merge Squad", artwork: "/prototypes/6801574921.jpg", appStore: "https://apps.apple.com/us/app/warstack-merge-squad/id6801574921", role: "GAME DESIGNER" },
  { id: "6802639490", name: "Hexarena: Merge Defense", artwork: "/prototypes/6802639490.jpg", appStore: "https://apps.apple.com/us/app/hexarena-merge-defense/id6802639490", role: "GAME DESIGNER" },
];

const earlierBrewPrototypes: Prototype[] = [
  { id: "6759793094", name: "Warship Master Arena!", artwork: "/prototypes/6759793094.jpg", appStore: "https://apps.apple.com/tr/app/warship-master-arena/id6759793094?l=tr" },
  { id: "6756562405", name: "Fall of the Ages", artwork: "/prototypes/6756562405.jpg", appStore: "https://apps.apple.com/tr/app/fall-of-the-ages/id6756562405?l=tr" },
  { id: "6756109998", name: "Space: Hole Squad", artwork: "/prototypes/6756109998.jpg", appStore: "https://apps.apple.com/tr/app/space-hole-squad/id6756109998?l=tr" },
  { id: "6753949871", name: "Fill Defense: Bouncy Balls", artwork: "/prototypes/6753949871.jpg", appStore: "https://apps.apple.com/tr/app/fill-defense-bouncy-balls/id6753949871?l=tr" },
  { id: "6753219302", name: "Swipe Heroes: City Battle", artwork: "/prototypes/6753219302.jpg", appStore: "https://apps.apple.com/tr/app/swipe-heroes-city-battle/id6753219302?l=tr" },
  { id: "6752393093", name: "Trap Defense: Stop Them!", artwork: "/prototypes/6752393093.jpg", appStore: "https://apps.apple.com/tr/app/trap-defense-stop-them/id6752393093?l=tr" },
  { id: "6751239129", name: "Boat Defense: Bag Blast", artwork: "/prototypes/6751239129.jpg", appStore: "https://apps.apple.com/tr/app/boat-defense-bag-blast/id6751239129?l=tr" },
  { id: "6749848532", name: "Helix Fight", artwork: "/prototypes/6749848532.jpg", appStore: "https://apps.apple.com/tr/app/helix-fight/id6749848532?l=tr" },
  { id: "6748298946", name: "Hexile TD", artwork: "/prototypes/6748298946.jpg", appStore: "https://apps.apple.com/tr/app/hexile-td/id6748298946?l=tr" },
  { id: "6747806273", name: "Bouncy Dice: Loop Defense", artwork: "/prototypes/6747806273.jpg", appStore: "https://apps.apple.com/tr/app/bouncy-dice-loop-defense/id6747806273?l=tr" },
  { id: "6747190560", name: "Dice Cannon: Battle Roll", artwork: "/prototypes/6747190560.jpg", appStore: "https://apps.apple.com/tr/app/dice-cannon-battle-roll/id6747190560?l=tr" },
  { id: "6742712617", name: "Go Go Hero!", artwork: "/prototypes/6742712617.jpg", appStore: "https://apps.apple.com/tr/app/go-go-hero/id6742712617?l=tr" },
  { id: "6741387527", name: "Super TD Bros", artwork: "/prototypes/6741387527.jpg", appStore: "https://apps.apple.com/tr/app/super-td-bros/id6741387527?l=tr" },
  { id: "6740339420", name: "Bullet Merge Master", artwork: "/prototypes/6740339420.jpg", appStore: "https://apps.apple.com/tr/app/bullet-merge-master/id6740339420?l=tr" },
  { id: "castle-duel", name: "Castle Duel: PvP Card War", artwork: "/prototypes/castle-duel.jpg", appStore: "https://www.bluestacks.com/apps/strategy/castle-duel-pvp-card-war-on-pc.html", role: "GAME DESIGNER", linkLabel: "BlueStacks" },
  { id: "bullet-bounce-td", name: "Bullet Bounce TD", artwork: "/prototypes/bullet-bounce-td.png", appStore: "https://www.taptap.io/app/33817635", role: "GAME DESIGNER", linkLabel: "TapTap" },
];

const prototypes = [...recentBrewPrototypes, ...earlierBrewPrototypes];
const [dropAway, battleBag, minerTycoon] = games;

const experience = [
  {
    company: "Brew Games",
    roles: [
      {
        title: "Team Lead",
        icon: "/experience/role-icons/best-employee.png",
        start: { label: "OCT 2025", date: "2025-10" },
        end: { label: "NOV 2026", date: "2026-11" },
        paragraphs: [
          "I owned Battle Bag: War Zone from concept through launch and live operations. I built more than 100 levels and designed the core loops, features, more than 4 meta systems, and monetization. I refined the UI and UX through iteration, led cross-team meetings, wrote detailed reports, and tracked game performance. I also created playable ads, contributed to marketing and store operations, and helped with Q&A and player support.",
          "On the self-publishing team, I applied my puzzle-action and midcore experience to original in-house games. I led ideation sessions and designed the first-time user experience and onboarding levels. Four prototypes surpassed our initial benchmarks for retention and playtime, and beat our target cost per install (CPI).",
        ],
      },
      {
        title: "Senior Game Designer & Product Manager",
        icon: "/experience/role-icons/puzzle.png",
        start: { label: "JUN 2024", date: "2024-06" },
        end: { label: "SEP 2025", date: "2025-09" },
        paragraphs: [
          "On the puzzle team, I worked with Rollic to create 10+ casual puzzle prototypes, designing levels, first-time player flows, and UI and UX. I helped shape Drop Away from its earliest concepts, designed core mechanics, and built more than 25 levels.",
          "On the midcore team, I created 30+ prototypes for Voodoo, exploring hybrid midcore and puzzle-action concepts across survivor, shooter, action, bag management, and PvP games. I owned products from concept through launch and designed economies, levels, and meta systems. I helped the team develop its own design approach while meeting Voodoo’s requirements, and worked on marketing and store operations, tracking campaigns and analyzing performance.",
        ],
      },
    ],
    games: [
      ...[dropAway, battleBag, minerTycoon].map(({ name, subtitle, artwork, appStore }) => ({
        name: `${name}: ${subtitle}`,
        artwork,
        url: appStore,
      })),
      ...[...earlierBrewPrototypes, ...recentBrewPrototypes].map(({ name, artwork, appStore }) => ({
        name,
        artwork,
        url: appStore,
      })),
    ],
  },
  {
    company: "Hero Games",
    roles: [
      {
        title: "Game Designer / Product Owner",
        icon: "/experience/role-icons/experiment.png",
        start: { label: "APR 2023", date: "2023-04" },
        end: { label: "MAY 2024", date: "2024-05" },
        paragraphs: [
          "I created N’ice Farm in collaboration with Lion Studios. I designed the first-time user experience (FTUE), gameplay flow, core features, meta loops, and economy, and helped shape the UI. Working with consultant Gabriel Lefebvre deepened my expertise in sequencing, pacing, and advanced game economies.",
          "I also used AI tools to create visuals and helped build an in-house AI app, contributing to its UI and UX.",
        ],
      },
      {
        title: "Game Designer",
        icon: "/experience/role-icons/light.png",
        start: { label: "DEC 2021", date: "2021-12" },
        end: { label: "MAR 2023", date: "2023-03" },
        paragraphs: [
          "I explored casual, hybrid-casual, and idle game concepts, designed core mechanics and features, built levels, and helped shape the event system for N’ice Cream. Working on live operations gave me hands-on experience in data analysis and product management.",
          "I developed N’ice City as a new thematic take on N’ice Cream and helped shape the N’ice franchise, which grew to include 4 idle games.",
        ],
      },
    ],
    games: [
      { name: "N'ice Cream: Idle Tycoon", artwork: "/experience/nice-cream.webp", url: "https://apprecs.com/ios/1636188103/nice-cream-idle-dessert-tycoon" },
      { name: "N'ice Farm", artwork: "/experience/nice-farm.webp", url: "https://www.taptap.io/app/342315" },
      { name: "N'ice City", artwork: "/experience/nice-city.webp", url: "https://www.taptap.io/app/276805" },
    ],
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  return (
    <main>
      <header className="topbar">
        <nav id="primary-navigation" className={menuOpen ? "open" : ""} aria-label="Primary navigation">
          {navigationLinks.map(({ id, label }) => (
            <a href={`#${id}`} key={id} onClick={() => setMenuOpen(false)}>
              <img src={`/navigation/${id}.png`} alt="" width={20} height={20} />
              {label}
            </a>
          ))}
        </nav>
        <button className="menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-controls="primary-navigation" aria-expanded={menuOpen}>
          <span /><span />
        </button>
      </header>

      <section className="profile-strip" id="top" aria-labelledby="intro-title">
        <div className="profile-strip-copy">
          <h1 id="intro-title" lang="tr">Mert<br /><em>Deniz Örnek</em></h1>
          <p>Senior Game Designer with 5+ years of experience, turning intuitive mechanics into engaging systems, meaningful player decisions, and scalable game experiences.</p>
        </div>
        <div className="profile-strip-person">
          <div className="profile-portrait">
            <img src="/mert-deniz-ornek-illustration.webp" alt="Illustrated portrait of Mert Deniz Örnek" width={1227} height={1282} />
          </div>
          <div className="profile-strip-links">
            <a className="profile-linkedin" href={linkedInUrl} target="_blank" rel="noreferrer">
              <img src="/profile-links/linkedin.png" alt="" width={18} height={18} />
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
            <a className="profile-portfolio" href={portfolioUrl} target="_blank" rel="noreferrer">
              <img src="/profile-links/portfolio.png" alt="" width={18} height={18} />
              Portfolio <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div className="profile-strip-foot" style={{ gap: "1.5ch" }}>
          <span>SCROLL TO EXPLORE</span>
          <img src="/scroll-arrow.png" alt="" width={32} height={32} style={{ width: 34.224, height: "auto" }} />
        </div>
      </section>

      <section className="launches wave-section" id="games" aria-labelledby="launches-title">
        <SectionWave variant="launches" />
        <div className="launches-intro">
          <span>Shipped products / 3 titles</span>
          <h2 id="launches-title">Launches<span>.</span></h2>
          <p>Published titles shaped around clear player decisions, satisfying feedback, and systems that hold up in production.</p>
        </div>

        <div className="launch-grid">
          {games.map((game) => (
            <article className="launch-card" key={game.slug} id={game.slug} aria-labelledby={`${game.slug}-title`}>
              <div className="launch-copy">
                <div className="launch-heading">
                  <img className="launch-icon" src={game.artwork} alt="" width={100} height={100} loading="lazy" />
                  <div>
                    <p className="launch-publisher">{game.publisher}</p>
                    <h3 id={`${game.slug}-title`}>{game.name}: {game.subtitle}</h3>
                    <p className="launch-meta">{game.genre}</p>
                  </div>
                </div>
                <p className="launch-description">{game.description}</p>
                <div className="launch-role">ROLE <strong>Game Designer</strong></div>
                <div className="launch-links" aria-label={`${game.name} links`}>
                  <a href={game.appStore} target="_blank" rel="noreferrer" aria-label={`${game.name} on the App Store`}>App Store <span aria-hidden="true">↗</span></a>
                  <a href={game.googlePlay} target="_blank" rel="noreferrer" aria-label={`${game.name} on Google Play`}>Google Play <span aria-hidden="true">↗</span></a>
                </div>
              </div>
              <div className="launch-shots" aria-label={`${game.name} App Store screenshots`}>
                {game.screenshots.map((src, index) => (
                  <img key={src} src={src} alt={`${game.name} — App Store screenshot ${index + 1}`} loading="lazy" decoding="async" />
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <HowIWork />

      <section className="prototypes wave-section" id="prototypes">
        <SectionWave variant="prototypes" />
        <div className="prototype-intro">
          <h2>MY<br />PROTOTYPES<span>.</span></h2>
        </div>

        <div className="prototype-grid">
          {prototypes.map((prototype, index) => (
            <a className="prototype-card" href={prototype.appStore} target="_blank" rel="noreferrer" key={prototype.id} aria-label={`Open ${prototype.name} on ${prototype.linkLabel ?? "the App Store"}`}>
              <img src={prototype.artwork} alt={`${prototype.name} app icon`} />
              <div className="prototype-card-copy">
                <div className="prototype-meta">
                  <span>PROTOTYPE {String(index + 1).padStart(2, "0")}</span>
                  <strong>{prototype.role === "GAME DEVELOPER" ? "LOOTCOPTER GAMES" : "BREW GAMES"}</strong>
                </div>
                <h3>{prototype.name}</h3>
                <small className={prototype.role === "GAME DEVELOPER" ? "game-developer" : undefined}>ROLE · {prototype.role ?? "GAME DESIGNER"}</small>
              </div>
              <b aria-hidden="true">↗</b>
              <div className="prototype-shots" aria-label={`${prototype.name} store screenshots`}>
                {[1, 2, 3].map((shotNumber) => (
                  <img
                    className="prototype-shot"
                    src={`/prototypes/screenshots/${prototype.id}-${String(shotNumber).padStart(2, "0")}.jpg`}
                    alt={`${prototype.name} store screenshot ${shotNumber}`}
                    loading="lazy"
                    decoding="async"
                    key={shotNumber}
                  />
                ))}
              </div>
            </a>
          ))}
        </div>
      </section>
      <SelfDevelopment />

      <section className="about wave-section" id="about">
        <SectionWave variant="about" />
        <div className="about-title">
          <span>ABOUT ME</span>
          <h2>DESIGNER<br /><em>WHO BUILDS.</em></h2>
        </div>
        <div className="about-copy">
          <p className="lead">I enjoy understanding what makes games fun, why players keep playing, and how individual mechanics come together to create meaningful experiences.</p>
          <p>For 5+ years, I’ve designed mobile games across multiple genres, working from early-stage ideation and prototyping to complex systems, economy design, and live operations. My approach combines creative exploration, systemic thinking, and data-driven decision-making, with player experience at the heart of every iteration.</p>
          <div className="about-stats">
            <div><strong>3</strong><span>Published titles</span></div>
            <div><strong>10M+</strong><span>Downloads</span></div>
            <div><strong>5+</strong><span>Years designing games</span></div>
          </div>
        </div>
      </section>

      <SkillsTools />

      <section className="backstory wave-section" id="experience">
        <SectionWave variant="experience" />
        <div className="backstory-heading">
          <span>MY EXPERIENCE</span>
          <h2>MY <em>BACKSTORY.</em></h2>
          <p>A journey through different genres, design challenges, and products that shaped the way I think about games and player experiences today.</p>
        </div>
        <div className="experience-timeline">
          {experience.map(({ company, roles, games }) => (
            <section className="experience-company" key={company}>
              <h3>{company}</h3>
              <div className="experience-roles">
                {roles.map(({ title, icon, start, end, paragraphs }) => (
                  <article className="experience-item" key={start.date}>
                    <img className="experience-marker" src={icon} alt="" width={44} height={44} loading="lazy" />
                    <header className="experience-meta">
                      <h4>{title}</h4>
                      <span><time dateTime={start.date}>{start.label}</time> – <time dateTime={end.date}>{end.label}</time></span>
                    </header>
                    <div className="experience-content">
                      {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    </div>
                  </article>
                ))}
              </div>
              <div className="experience-games" role="group" aria-label={`Featured projects at ${company}`}>
                {games.map((game) => (
                  <a href={game.url} target="_blank" rel="noreferrer" aria-label={`Open ${game.name}`} title={game.name} key={game.name}>
                    <img src={game.artwork} alt="" loading="lazy" />
                  </a>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>

      <footer className="wave-section" id="contact">
        <SectionWave variant="contact" />
        <div className="contact-top">CONTACT</div>
        <h2>LET’S MAKE<br /><em>SOMETHING PLAYABLE<span className="contact-period">.</span></em></h2>
        <a className="email" href={`mailto:${contactEmail}`}><span>{contactEmail}</span><b>↗</b></a>
        <dl className="contact-details">
          <div><dt>Phone</dt><dd><a href={`tel:${contactPhone}`}>{contactPhone}</a></dd></div>
          <div><dt>Based in</dt><dd>Ankara, Turkey</dd></div>
        </dl>
        <div className="footer-row">
          <span>© 2026 Mert Deniz Örnek</span>
          <a href="#top">BACK TO TOP ↑</a>
        </div>
      </footer>
    </main>
  );
}
