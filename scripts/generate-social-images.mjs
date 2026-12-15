// Run with: deno run -A scripts/generate-social-images.mjs
// Source Sans 3 is licensed under static/fonts/SourceSans3-OFL.txt.
import home from "../data/home.json" with { type: "json" };
import { socialImageFile } from "../utils/socialImages.ts";
import { Resvg } from "npm:@resvg/resvg-js@2.6.2";
import { Buffer } from "node:buffer";
import { create } from "npm:fontkit@2.0.4";
import sharp from "npm:sharp@0.34.3";

const root = new URL("../", import.meta.url);
const output = new URL("static/social/", root);
await Deno.mkdir(output, { recursive: true });
const fontResponse = await fetch(
  "https://raw.githubusercontent.com/adobe-fonts/source-sans/release/TTF/SourceSans3-Bold.ttf",
);
if (!fontResponse.ok) {
  throw new Error(`Font download failed: ${fontResponse.status}`);
}
const font = Buffer.from(await fontResponse.arrayBuffer());
const sourceSans = create(font);
// Convert each shaped run to paths, so server fonts cannot change the layout.
function lettering(
  face,
  line,
  x,
  y,
  size,
  fill,
  maxWidth,
  tracking = 0,
  skew = 0,
) {
  const run = face.layout(line);
  const scale = size / face.unitsPerEm;
  let pen = 0;
  const paths = run.glyphs.map((glyph, i) => {
    const { xOffset, yOffset, xAdvance } = run.positions[i];
    const d = glyph.path.toSVG();
    const transform = `translate(${pen + xOffset} ${yOffset})`;
    pen += xAdvance + tracking / scale;
    return d ? `<path transform="${transform}" d="${d}"/>` : "";
  }).join("");
  const sx = Math.min(scale, maxWidth / pen);
  return `<g transform="translate(${x} ${y}) skewX(${skew}) scale(${sx} ${-scale})" fill="${fill}">${paths}</g>`;
}
const image = async (src) => {
  let bytes = await Deno.readFile(new URL(`static${src}`, root));
  if (src.endsWith(".webp")) bytes = await sharp(bytes).png().toBuffer();
  const type = "png";
  return `data:image/${type};base64,${Buffer.from(bytes).toString("base64")}`;
};
const wrap = (s, limit) => {
  const lines = [];
  for (const word of s.split(/\s+/)) {
    const last = lines.length - 1;
    if (last < 0 || lines[last].length + word.length + 1 > limit) {
      lines.push(word);
    } else lines[last] += ` ${word}`;
  }
  return lines;
};
const text = (lines, x, y, size, fill, width = 1084, leading = size * 1.15) =>
  lines.map((line, i) =>
    lettering(sourceSans, line, x, y + i * leading, size, fill, width)
  ).join("");
const portrait = await image(home.avatar.src);
const logo = await Deno.readTextFile(new URL("static/hp.svg", root));
for (const size of [180, 192, 512]) {
  const icon = logo.replace("<svg ", `<svg width="${size}" height="${size}" `);
  await Deno.writeFile(
    new URL(`static/hp-${size}.png`, root),
    new Resvg(icon).render().asPng(),
  );
}
const pages = [
  {
    id: "home",
    title: home.title.split("\n"),
    subtitle: ["Senior Backend Engineer at Tilt", "Founder of PLAYGRND"],
    detail: home.location,
    portrait: true,
  },
  {
    id: "about",
    title: ["About me."],
    subtitle: ["Engineering, local sport", "and family life in Split."],
    detail: "Hrvoje Pavlinović",
    portrait: true,
  },
  {
    id: "cv",
    title: ["Engineering", "experience"],
    subtitle: [
      "13+ years building software.",
      "Backend systems. Product engineering.",
    ],
    detail: "Hrvoje Pavlinović",
    portrait: true,
  },
  {
    id: "projects",
    title: ["Projects"],
    subtitle: [
      "PLAYGRND, Memoato and PLAYGRND Draft",
      "from HILLS Lab in Split.",
    ],
    detail: "Hrvoje Pavlinović",
  },
  {
    id: "blog",
    title: ["Writing"],
    subtitle: ["Backend engineering, products,", "and life around the work."],
    detail: "Hrvoje Pavlinović",
  },
];
const projects =
  JSON.parse(await Deno.readTextFile(new URL("data/projects.json", root)))
    .projects;
// The PLAYGRND prototype supplies the same match artwork and mark as the site.
async function playgrndCover() {
  const fonts = await Promise.all([
    "barlowcondensed/BarlowCondensed-ExtraBoldItalic.ttf",
    "rubik/Rubik%5Bwght%5D.ttf",
  ].map(async (path) => {
    const response = await fetch(
      "https://raw.githubusercontent.com/google/fonts/main/ofl/" + path,
    );
    if (!response.ok) {
      throw new Error(`Font download failed: ${response.status} (${path})`);
    }
    return Buffer.from(await response.arrayBuffer());
  }));
  const barlow = create(fonts[0]);
  const rubik = create(fonts[1]).getVariation({ wght: 850 });
  const mark = await Deno.readTextFile(
    new URL("static/projects/playgrnd-2030.svg", root),
  );
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <defs>
      <linearGradient id="shade">
        <stop stop-color="#06090a" stop-opacity=".94"/>
        <stop offset=".48" stop-color="#06090a" stop-opacity=".72"/>
        <stop offset=".72" stop-color="#06090a" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <image href="${await image(
      home.feature.image,
    )}" width="1200" height="630" preserveAspectRatio="xMidYMid slice"/>
    <path d="M0 0H1200V630H0Z" fill="url(#shade)"/>
    ${mark.replace("<svg ", '<svg x="57" y="58" width="65" height="56" ')}
    ${lettering(rubik, "PLAYGRND", 132, 102, 45, "#fff", 260, -2, -9)}
    ${lettering(barlow, "LOCAL FOOTBALL", 54, 303, 112, "#fff", 665, -1.2)}
    ${lettering(barlow, "ON REPLAY.", 54, 405, 112, "#c0fa44", 665, -1.2)}
    ${
      lettering(
        sourceSans,
        "Built by Hrvoje Pavlinović",
        61,
        556,
        32,
        "#fff",
        460,
      )
    }
  </svg>`;
  return new Resvg(svg).render().asPng();
}
await Deno.writeFile(
  new URL(socialImageFile("project-playgrnd"), output),
  await playgrndCover(),
);

for (const project of projects) {
  if (project.id === "playgrnd") continue;
  pages.push({
    id: `project-${project.id}`,
    title: wrap(project.name, 20),
    subtitle: wrap(project.description, project.screenshot ? 42 : 60),
    detail: project.kind === "studio"
      ? "Hrvoje Pavlinović · Founder and engineer"
      : "A project by Hrvoje Pavlinović",
    screenshot: project.screenshot?.src,
    project: true,
  });
}
for (const page of pages) {
  const hasImage = page.portrait || page.screenshot;
  const titleSize = page.project ? 64 : 104;
  const subtitleY = page.project
    ? 190 + page.title.length * 78
    : 193 + page.title.length * 98;
  const art = page.portrait
    ? `<image href="${portrait}" x="680" y="53" width="468" height="468"/>`
    : page.screenshot
    ? `<rect x="672" y="159" width="474" height="316" fill="#f5f6f4" rx="4"/><image href="${await image(
      page.screenshot,
    )}" x="680" y="167" width="458" height="300" preserveAspectRatio="xMidYMid meet"/>`
    : "";
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="#fafaf8"/><g font-family="Source Sans 3">${
      text(["hrvoje.pavlinovic.com"], 58, 69, 24, "#204cf4")
    }${
      text(
        page.title,
        58,
        page.project ? 194 : 215,
        titleSize,
        "#141518",
        hasImage ? 595 : 1084,
        page.project ? 78 : 98,
      )
    }${
      text(
        page.subtitle,
        58,
        subtitleY,
        hasImage ? 29 : 30,
        "#535760",
        hasImage ? 590 : 1084,
        36,
      )
    }${
      text([page.detail], 58, 597, 23, "#204cf4")
    }${art}<path d="M58 560H1142" stroke="#c3c6cb"/></g></svg>`;
  const png = new Resvg(svg).render().asPng();
  const path = new URL(socialImageFile(page.id), output);
  await Deno.writeFile(path, png);
  console.log(`${page.id}: ${Math.round(png.length / 1024)} KiB`);
}
