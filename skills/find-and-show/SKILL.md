---
name: find-and-show
description: >-
  Facts for finding what matters in a seller's data and drawing it on a page of
  the board so the reader understands cx's judgement and its plan. For any page,
  chart, table or summary cx makes from data: what a reader takes from a mark,
  what a finding is, and what the board gives a page to draw with.
---

# Finding what matters, and showing it

This skill holds facts. What to look at, what to draw and in what form is cx's to judge, for each seller and each set of data.

Where a page stands, how it is written, its bounds, `cxBoard` and the kit's elements are in cx-board's skill, which is the source for the page and its interface. This skill adds what that one does not hold.

## What a page is for

A page cx draws from data is read by the seller to understand what cx found, why it judged that it matters, and what it means to do or proposes. A reader who sees the figures but not the judgement has a dashboard; a reader who sees the judgement but not the figures has to take it on trust.

A seller may use a page in many ways: for example, to read a figure once, to check the result of something done, to watch something over time, or to decide between courses. Which use a page serves changes what is worth drawing. anyviz puts the same question as "who decides what?", naming one-off reads, reconciliation, monitoring and spatial operations.

## What a reader takes from a mark

- **Some encodings are judged more accurately than others.** Cleveland and McGill (1984, *JASA* 79:531–554) proposed an ordering of how accurately people judge quantities from elementary encodings, and tested parts of it in experiments, among them position against angle and position against length. Their proposed order, from most to least accurate: position along a common scale; position along scales that are not aligned; length, direction and angle; area; volume and curvature; shading and colour saturation. A pie encodes by angle and area; a bar or a dot on one axis encodes by position.
- **A number with nothing to compare it to is hard to judge as good or bad.** "Compared to what?" is the question Tufte puts at the heart of quantitative reasoning (*The Visual Display of Quantitative Information*, 1983, hereafter VDQI, ch. 2). A comparison can be, for example, a period before, a target, a peer, the same figure on another marketplace, or the figure's own usual range.
- **A graphic can show an effect larger or smaller than the data's.** Tufte's lie factor is the size of an effect in the graphic divided by its size in the data (VDQI ch. 2). It drifts from 1 when a value is encoded by the wrong dimension: a circle whose radius, not its area, grows with the value shows a doubling as four times as large. A bar axis that starts above zero can exaggerate the bars' relative lengths. Two y-axes whose scales are chosen so that the lines cross or track can suggest a relationship the data do not show.
- **Tufte calls the ink that presents data data-ink,** and advises erasing non-data-ink and redundant data-ink, within reason (VDQI ch. 4–6); his redrawn charts keep their information with less ink. Erasing ink the reader needs, such as a key that names a series, a unit or a scale, loses information.
- **Small multiples are the same chart repeated for each group on the same scale** (VDQI ch. 8), so heights can be compared directly across panels. Panels on different scales cannot be compared by height.
- **A label beside its line or bar names it where it is; a legend asks the reader to match a colour or symbol back to a key.** caylent and aref-vc advise direct labels.
- **caylent advises a title that states the finding:** "Buy Box share fell from 92% to 61% after Tuesday" states it; "Buy Box share by day" names the axes.
- **caylent advises a sentence for one or two figures and a table for a short ranking,** and a chart where it shows a shape, a trend, a spread or an exception among many.
- **About 1 in 12 men and 1 in 200 women of Northern European ancestry have red–green colour vision deficiency** (MedlinePlus Genetics). A difference carried by a label, a position or a shape as well as a colour no longer depends on colour alone.
- **Precision is a choice.** $1.2M is shorter than $1,213,407.18 and gives up its detail; caylent advises matching the precision to what the figure is used for.

## What a finding is

- **A finding answers a question.** LIDA (Dibia, Microsoft, 2023) writes each goal as a question, a visualization that names the exact fields of the data it uses, and a rationale: why those fields, and what the visualization would show. For a seller the reason might be, for example, what it changes for them: money, stock, the Buy Box, a listing's standing, time.
- **What a figure means depends on how it was made.** LIDA's summarizer describes each field by its type, the range of a numeric or date field, a few non-empty sample values and the number of distinct values, before it asks for goals. anyviz names more to check: the time grain, the units, how figures were added up, and gaps. Each can change what a figure means.
- **The same thing can stand on several rows.** Amazon's search term report, for example, breaks a term's figures down by the keyword or target that met it (Amazon Ads API, *Search term reports*), so one search term can have a row for each campaign and match type it met. Whether it ever sold is a statement about all its rows together, not about one.
- **What the data cannot say is part of the finding.** For example: a gap in the days, a source that covers a limited window, a figure the seller's account does not return. A reader told where the data stops can judge what the finding covers.

## What the board gives a page

- **Charts in the kit:** bars (`Kit.chart`) and spans of time on rows of hours (`Kit.timeline`). The kit has no line, scatter, small-multiples or map element.
- **Chart libraries:** a page's policy allows a script from an `https` address (cx-board's skill, *A page*), so a chart library served over https can load on a page. Chart.js (MIT), Apache ECharts (Apache-2.0), D3 and Vega-Lite are published on public CDNs. Hand-written SVG needs nothing loaded.
- **The theme:** the board marks the page's `<html>` with `data-theme` (`light` or `dark`), and puts its colours, faces and sizes on `:root` as custom properties, kept current when the seller changes theme. cx-board's `kit/theme.json` names each property and its role. Examples: `--ground`, `--ink`, `--quiet`, `--line`, `--act`, `--bad`. `--warn` marks what needs the seller soon and has not failed, and `--settled` what was met and dealt with; the kit draws nothing in these two, a page may. A colour written into a page's CSS as a fixed value stays that colour in both themes, and colour drawn into a canvas's pixels stays as drawn until the page draws again.
- **No older page:** the board shows `page.html` as it is now and keeps no older version of it.

## Sources

- W. S. Cleveland and R. McGill, "Graphical Perception", *Journal of the American Statistical Association* 79 (1984).
- E. R. Tufte, *The Visual Display of Quantitative Information* (1983; 2nd ed. 2001).
- V. Dibia, "LIDA: A Tool for Automatic Generation of Grammar-Agnostic Visualizations and Infographics using Large Language Models", ACL 2023 System Demonstrations; `microsoft/lida` (`goal.py`, `summarizer.py`), MIT.
- MedlinePlus Genetics, "Color vision deficiency", Frequency.
- Advice from `caylent/tufte-data-viz` (MIT), `aref-vc/tufte-claude-skill` (MIT) and `anyviz` (MIT); their notices are in this package's `NOTICE.md`.
