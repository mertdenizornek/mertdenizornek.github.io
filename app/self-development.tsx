import { SectionWave } from "./section-wave";

type PersonalProject = {
  slug: string;
  name: string;
  icon: string;
  screenshotWidth: number;
  screenshotHeight: number;
  screenshots: { src: string; caption: string; width?: number; height?: number }[];
};

const personalProjects: PersonalProject[] = [
  {
    slug: "knit-pull",
    name: "Knit Pull!",
    icon: "/self-development/knit-pull/icon-bfb1da86f5.webp",
    screenshotWidth: 739,
    screenshotHeight: 1599,
    screenshots: [
      { src: "/self-development/knit-pull/level-5-60f37f0a4e.webp", caption: "Level 5" },
      { src: "/self-development/knit-pull/level-11-f0b123c80c.webp", caption: "Level 11" },
      { src: "/self-development/knit-pull/level-8-cd1a7666fc.webp", caption: "Level 8" },
    ],
  },
  {
    slug: "arrow-voxel",
    name: "Arrow Voxel",
    icon: "/self-development/arrow-voxel/icon-6e9cfd959a.webp",
    screenshotWidth: 739,
    screenshotHeight: 1599,
    screenshots: [
      { src: "/self-development/arrow-voxel/level-4-4a532dbd5f.webp", caption: "Level 4" },
      { src: "/self-development/arrow-voxel/level-20-03b8fa078e.webp", caption: "Level 20" },
      { src: "/self-development/arrow-voxel/level-26-36bdb8208c.webp", caption: "Level 26" },
    ],
  },
  {
    slug: "match-factory",
    name: "Match Factory!",
    icon: "/self-development/match-factory/icon-2fb8c1edd8.webp",
    screenshotWidth: 739,
    screenshotHeight: 1599,
    screenshots: [
      { src: "/self-development/match-factory/level-5-d368b2b6af.webp", caption: "Level 5" },
      { src: "/self-development/match-factory/level-41-ba25cb70b9.webp", caption: "Level 41" },
      { src: "/self-development/match-factory/level-77-9dd9b6b5dd.webp", caption: "Level 77" },
    ],
  },
  {
    slug: "smash-royale",
    name: "Smash Royale",
    icon: "/self-development/smash-royale/icon-39a04a3f9d.webp",
    screenshotWidth: 739,
    screenshotHeight: 1599,
    screenshots: [
      { src: "/self-development/smash-royale/level-14-0a63d64e42.webp", caption: "Level 14" },
      { src: "/self-development/smash-royale/level-62-7ba889983a.webp", caption: "Level 62" },
      { src: "/self-development/smash-royale/level-77-5433356986.webp", caption: "Level 77" },
    ],
  },
  {
    slug: "kitty-path",
    name: "Kitty Path",
    icon: "/self-development/kitty-path/icon.webp",
    screenshotWidth: 739,
    screenshotHeight: 1599,
    screenshots: [
      { src: "/self-development/kitty-path/level-13-e39c016aa8.webp", caption: "Level 13" },
      { src: "/self-development/kitty-path/level-18-5000396257.webp", caption: "Level 18" },
      { src: "/self-development/kitty-path/level-30-244e283078.webp", caption: "Level 30" },
    ],
  },
  {
    slug: "buss-flow",
    name: "Buss Flow!",
    icon: "/self-development/buss-flow/icon.jpg",
    screenshotWidth: 739,
    screenshotHeight: 1600,
    screenshots: [
      { src: "/self-development/buss-flow/level-13.jpg", caption: "Level 13" },
      { src: "/self-development/buss-flow/level-10.jpg", caption: "Level 10" },
      { src: "/self-development/buss-flow/level-16.jpg", caption: "Level 16" },
    ],
  },
];

export function SelfDevelopment() {
  return (
    <section className="self-development wave-section" id="self-development" aria-labelledby="self-development-title">
      <SectionWave variant="self-development" />
      <div className="self-development-heading">
        <span className="self-development-eyebrow">INDEPENDENT PROJECTS</span>
        <h2 id="self-development-title">Self<br />Development<span>.</span></h2>
        <p className="self-development-credit">Designed &amp; Developed by Me</p>
      </div>

      <div className="self-development-projects">
        {personalProjects.map((project, index) => (
          <article className="personal-project" key={project.slug} aria-labelledby={`${project.slug}-title`}>
            <header className="personal-project-heading">
              <img className="personal-project-icon" src={project.icon} alt={`${project.name} app icon`} width={512} height={512} loading="lazy" decoding="async" />
              <div className="personal-project-copy">
                <span className="self-development-eyebrow">PERSONAL PROJECT / {String(index + 1).padStart(2, "0")}</span>
                <h3 id={`${project.slug}-title`}>{project.name}</h3>
              </div>
            </header>
            <div className="personal-project-gallery-heading">
              <span>GAMEPLAY GALLERY</span>
              <span className="personal-project-swipe-hint">Swipe to explore <span aria-hidden="true">→</span></span>
            </div>
            <div className="personal-project-gallery" role="region" aria-label={`${project.name} gameplay screenshots`} tabIndex={0}>
              {project.screenshots.map((screenshot) => (
                <figure key={screenshot.src}>
                  <img src={screenshot.src} alt={`${project.name} — ${screenshot.caption}`} width={screenshot.width ?? project.screenshotWidth} height={screenshot.height ?? project.screenshotHeight} loading="lazy" decoding="async" />
                  <figcaption>{screenshot.caption}</figcaption>
                </figure>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
