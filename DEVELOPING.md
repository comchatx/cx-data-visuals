# Developing cx-data-visuals

What a seller reads is `README.md`, which npm and the Plugins page show. This page is for whoever works on the package.

A [pi](https://pi.dev) package with one skill, `find-and-show`. It gives cx the facts for finding what matters in a seller's data and drawing it on a page of the board, so the seller can see what cx found, why it judged it matters, and what it plans. It holds facts and sources, not rules: what to look at and what to draw is cx's call.

It builds on Flex Board (`@comchatx/cx-board`), named in `comchatx.builds` and required: pages stand on the board. How a page is written, its bounds, `cxBoard` and the kit's elements are in cx-board's skill, which is their source.

## Sources and notices

The skill's facts rest on Cleveland and McGill (1984), Tufte (1983), LIDA (Dibia, 2023) and MedlinePlus Genetics, and were also read in `caylent/tufte-data-viz`, `aref-vc/tufte-claude-skill` and `anyviz`, all MIT. Their notices are in `NOTICE.md`, which ships in the package.

## Tests

`npm ci`, then `npm run typecheck` and `npm test`. `test/package.test.ts` loads the package in the pinned pi and holds what it ships.

## Releases

A pushed `v*` tag runs `release.yml`, which publishes by npm trusted publishing. The tag names the version in `package.json`.
