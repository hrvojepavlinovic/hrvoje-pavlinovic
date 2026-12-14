import { assert, assertEquals } from "$std/assert/mod.ts";
import home from "../data/home.json" with { type: "json" };
import projects from "../data/projects.json" with { type: "json" };
import cv from "../data/cv.json" with { type: "json" };
import { currentPage, navigation, navigationHref } from "./navigation.ts";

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
