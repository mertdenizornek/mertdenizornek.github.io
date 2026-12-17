import { type CSSProperties, useId } from "react";

// The crest heights are sampled from the supplied SVGs, in their 1440 × 190 view box.
const waves = {
  launches: { heights: [79, 105, 117, 91, 69, 74, 100, 110, 88, 75], phase: 1.1, from: "dark", to: "light" },
  "how-i-work": { heights: [90, 118, 105, 80, 75, 79, 87, 108, 114, 83], phase: 0.3, from: "light", to: "light" },
  prototypes: { heights: [97, 120, 101, 67, 70, 92, 101, 104, 101, 78], phase: 0.7, from: "light", to: "dark" },
  "self-development": { heights: [102, 113, 93, 62, 70, 104, 112, 95, 84, 76], phase: 1.2, from: "dark", to: "light" },
  about: { heights: [103, 98, 84, 65, 77, 112, 116, 85, 69, 79], phase: 2, from: "light", to: "dark" },
  skills: { heights: [100, 81, 77, 77, 88, 113, 112, 76, 61, 85], phase: 2.6, from: "dark", to: "light" },
  experience: { heights: [94, 66, 74, 92, 100, 107, 101, 72, 62, 93], phase: 3, from: "light", to: "light" },
  contact: { heights: [86, 60, 76, 107, 108, 95, 86, 73, 72, 100], phase: 3.6, from: "light", to: "dark" },
};

const width = 1440;
const height = 190;

function wavePath(heights: number[]) {
  const step = width / (heights.length - 1);
  // Each pair of cubic segments shares a tangent at its meeting point.
  const tangents = heights.map((_, index) => (
    (heights[Math.min(index + 1, heights.length - 1)] - heights[Math.max(index - 1, 0)]) / 6
  ));
  const segments = heights.slice(1).map((end, index) => {
    const x = index * step;
    const firstControlY = (heights[index] + tangents[index]).toFixed(2);
    const secondControlY = (end - tangents[index + 1]).toFixed(2);
    return `C ${(x + step / 3).toFixed(2)} ${firstControlY} ${(x + 2 * step / 3).toFixed(2)} ${secondControlY} ${x + step} ${end.toFixed(2)}`;
  });
  return `M 0 ${heights[0].toFixed(2)} ${segments.join(" ")}`;
}

export function SectionWave({ variant }: { variant: keyof typeof waves }) {
  const id = useId();
  const { heights, phase, from, to } = waves[variant];
  const crest = wavePath(heights);
  const below = `${crest} V ${height} H 0 Z`;
  const above = `${crest} V 0 H 0 Z`;
  const mask = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none"><path d="${below}"/></svg>`;
  const contours = Array.from({ length: 17 }, (_, index) => {
    const offset = (index - 8) * 5.5;
    return wavePath(heights.map((y, point) => (
      y + offset + Math.sin(point * 0.78 + phase + offset * 0.075) * (5 + Math.abs(offset) * 0.17)
    )));
  });

  return (
    <div className="section-wave" aria-hidden="true" style={{
      "--section-wave-mask": `url("data:image/svg+xml,${encodeURIComponent(mask)}")`,
    } as CSSProperties}>
      <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" focusable="false">
        <defs>
          <clipPath id={`${id}-above`}><path d={above} /></clipPath>
          <clipPath id={`${id}-below`}><path d={below} /></clipPath>
          <g id={`${id}-contours`}>
            {contours.map((path, index) => (
              <path key={path} d={path} opacity={1 - Math.abs(index - 8) * 0.07} vectorEffect="non-scaling-stroke" />
            ))}
            <path d={crest} opacity=".65" vectorEffect="non-scaling-stroke" />
          </g>
        </defs>
        <use href={`#${id}-contours`} clipPath={`url(#${id}-above)`} className={`section-wave-ink-${from}`} />
        <use href={`#${id}-contours`} clipPath={`url(#${id}-below)`} className={`section-wave-ink-${to}`} />
      </svg>
    </div>
  );
}
