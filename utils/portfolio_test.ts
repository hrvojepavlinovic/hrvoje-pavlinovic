import { assert, assertEquals } from "$std/assert/mod.ts";
import home from "../data/home.json" with { type: "json" };
import projects from "../data/projects.json" with { type: "json" };
import cv from "../data/cv.json" with { type: "json" };
import { currentPage, navigation, navigationHref } from "./navigation.ts";
import { socialImageFile } from "./socialImages.ts";

Deno.test("every recommendation has one work entry and a distinct anchor", () => {
  assertEquals(
    home.teams.map((t) => t.company).sort(),
    cv.references.map((r) => r.company).sort(),
  );
  assertEquals(new Set(home.teams.map((t) => t.id)).size, home.teams.length);
});

Deno.test("project and article routes inherit the right navigation state", () => {
  const active = (path: string) =>
    navigation.filter((link) => currentPage(path, link.href)).map((link) =>
      link.href
    );
  assertEquals(active("/projects/playgrnd"), ["/projects"]);
  assertEquals(active("/blog/field-notes"), ["/blog"]);
  assertEquals(active("/"), []);
  assertEquals(active("/cv"), ["/cv"]);
  assertEquals(navigationHref("/", "/#playgrnd"), "#playgrnd");
  assertEquals(navigationHref("/blog", "/#work"), "/#work");
});

Deno.test("investor pitch, match replay and email have separate destinations", () => {
  const { feature } = home;
  assertEquals(new URL(feature.pitch).pathname, "/en/investor/");
  assertEquals(new URL(feature.email).pathname, cv.profile.email);
  assert(
    new URL(feature.email).searchParams.get("subject")?.includes("PLAYGRND"),
  );
  assert(new URL(feature.goal).searchParams.has("t"));
  assert(new URL(feature.match).pathname.startsWith("/matches/"));
});

Deno.test("the PLAYGRND case study identifies three distinct prototype screens", async () => {
  const product = projects.projects.find((project) =>
    project.id === "playgrnd"
  );
  assert(product?.screenshot && product.prototype);
  const screens = [product.screenshot, ...product.prototype.screens];
  assertEquals(screens.map((screen) => screen.caption), [
    "Desktop",
    "Mobile web",
    "iOS",
  ]);
  assertEquals(
    new Set(screens.map((screen) => screen.src)).size,
    screens.length,
  );
  for (const screen of screens) {
    const file = new URL(`../static${screen.src}`, import.meta.url);
    assert((await Deno.stat(file)).isFile);
  }
  assert(product.prototype.note.includes("examples"));
});

Deno.test("live projects have distinct desktop and phone captures", async () => {
  const seen = new Set<string>();
  for (const project of projects.projects) {
    if (project.status !== "live" || project.prototype) continue;
    const shot = project.screenshot;
    assert(shot?.mobile && shot.alt && shot.caption, project.id);
    assert(shot.width > shot.height && shot.mobile.height > shot.mobile.width);
    for (const { src } of [shot, shot.mobile]) {
      assert(!seen.has(src), src);
      seen.add(src);
      assert(
        (await Deno.stat(new URL(`../static${src}`, import.meta.url))).size > 0,
      );
    }
  }
});

Deno.test("the project index and every detail page have a 1200 by 630 cover", async () => {
  const pages = [
    "projects",
    ...projects.projects.map((p) => `project-${p.id}`),
  ];
  for (const page of pages) {
    const file = new URL(
      `../static/social/${socialImageFile(page)}`,
      import.meta.url,
    );
    const data = await Deno.readFile(file);
    const header = new DataView(data.buffer, data.byteOffset, data.byteLength);
    assertEquals(header.getUint32(0), 0x89504e47);
    assertEquals(
      [header.getUint32(16), header.getUint32(20)],
      [1200, 630],
      page,
    );
  }
});

Deno.test("the installable site uses icons with the advertised sizes", async () => {
  const root = new URL("../static/", import.meta.url);
  const manifest = JSON.parse(
    await Deno.readTextFile(new URL("site.webmanifest", root)),
  );
  for (const { src, sizes } of manifest.icons) {
    const data = await Deno.readFile(new URL(src.slice(1), root));
    const header = new DataView(data.buffer, data.byteOffset, data.byteLength);
    assertEquals(header.getUint32(0), 0x89504e47);
    assertEquals(`${header.getUint32(16)}x${header.getUint32(20)}`, sizes);
  }
});
