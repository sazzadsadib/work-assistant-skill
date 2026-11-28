# Dashboard

`site/index.html` is a fixed template. `build.mjs` copies it and puts inside it:

- `data.json`, in `<script id="workos-data" type="application/json">`;
- `dashboard.json`, in `<script id="workos-layout" type="application/json">`;
- each file in `site/components/`, as a `workos-component` script.

In the embedded JSON every `<` is written as `\u003c`, and the two Unicode line separators (2028 and 2029) are escaped, so data can't close the script tag.

## Panels

`groupFilter`, `tiles`, `groupHealth`, `pipeline`, `calendar`, `schedule`, `attention`, `tasks`, `agenda`, `itemTable`, `waiting`, `mail` (shown as Messages), `levels`, `goals`, `habits`, `practice`, `activity`.

`dashboard.json` picks the panels and their order. A panel with no data hides itself.

## Custom panels

A component calls `WorkOS.register(name, { title, has, render })` and builds its markup with the `k.h` helpers. The working example is [`sales-target.js`](../skills/work-assistant/assets/workspace/site/examples/sales/components/sales-target.js), and the rules are in manual Part 11.3.

The check refuses a component that uses web addresses, `fetch`, storage, `eval`, script tags, its own colours or fonts, or `!important`. If a component fails while running, only its own panel goes blank.

## File and served modes

Normally the owner opens the HTML file. The header says "Saved copy" with the time, and turns amber after a day. If someone serves the `site` folder instead, the page reloads its data every minute.

Times are shown in the time zone in `data.json`.
