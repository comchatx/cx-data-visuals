import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, it } from "vitest";
import { loadPackage, scratch } from "./pi.js";

const ROOT = resolve(fileURLToPath(new URL("..", import.meta.url)));
const manifest = (): Record<string, any> => JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8"));

it("the pinned pi loads its one skill, find-and-show, and nothing else", async () => {
  const { loader, extensions, errors } = await loadPackage(ROOT);
  expect([errors, extensions]).toEqual([[], []]);
  const skills = loader.getSkills();
  expect(skills.diagnostics).toEqual([]);
  expect(skills.skills.map((skill) => [skill.name, skill.filePath])).toEqual([["find-and-show", join(ROOT, "skills", "find-and-show", "SKILL.md")]]);
  expect(Object.keys(manifest()["comchatx"]["skills"])).toEqual(["find-and-show"]);
});

it("is @comchatx/cx-data-visuals, needs cx-board and carries no copy of it, and stands after the board and its inbox", () => {
  expect([manifest()["name"], manifest()["repository"]["url"]]).toEqual(["@comchatx/cx-data-visuals", "git+https://github.com/comchatx/cx-data-visuals.git"]);
  expect(manifest()["comchatx"]["builds"]).toEqual(["@comchatx/cx-board"]);
  expect([manifest()["dependencies"], manifest()["bundleDependencies"]]).toEqual([undefined, undefined]);
  // The board is 110 and its inbox 111.
  expect([manifest()["comchatx"]["section"], manifest()["comchatx"]["order"]]).toEqual(["extensions", 112]);
});

it("ships its skill, both READMEs and the notices of the works it read", () => {
  const answer = JSON.parse(execFileSync("npm", ["pack", "--dry-run", "--json", "--ignore-scripts", "--pack-destination", scratch()], { cwd: ROOT, encoding: "utf8" })) as { files: { path: string }[] }[] | Record<string, { files: { path: string }[] }>;
  const [packed] = Array.isArray(answer) ? answer : Object.values(answer);
  expect(packed!.files.map((file) => file.path).sort()).toEqual(["LICENSE", "NOTICE.md", "README.md", "README.zh-CN.md", "package.json", "skills/find-and-show/SKILL.md"]);
}, 60_000);
