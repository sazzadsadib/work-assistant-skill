# Dashboard

`site/index.html` is a locked template. `build.mjs` copies it and embeds:
- `data.json` in `<script id="workos-data" type="application/json">`;
- `dashboard.json` in `<script id="workos-layout" type="application/json">`;
- every `site/components/*.js` as `<script class="workos-component">`.

JSON is escaped (`<` becomes `<`; U+2028 and U+2029 are escaped) so data cannot end the script tag.

## Panels

Built in: `groupFilter`, `tiles`, `groupHealth`, `pipeline`, `calendar`, `schedule`, `attention`, `tasks`, `agenda`, `itemTable`, `waiting`, `mail` (shown as Messages), `levels`, `goals`, `habits`, `practice`, `activity`.

The layout in `dashboard.json` picks panels and their order. A panel with no data hides itself.

## Custom panels

```js
WorkOS.register("sales-target", {
  title: "Target",
  has: (d) => !!d.target,
  render: (d, k) => k.h("div", { class: "card" }, k.h("b", {}, d.target.done + " / " + d.target.goal)),
});
```

Rules, checked by `check.mjs`: no network calls, no `eval`, no `innerHTML`, no outside scripts. A failing panel shows an error in its own box; the rest of the page still works. Example: `site/examples/sales/components/sales-target.js`.

## Modes

- **File** (default): the owner opens the HTML file. It shows "Saved copy" and the time it was made, and a "stale" chip after 24 hours.
- **Served**: if the folder is served, the page reloads data every 60 seconds.

Times are shown in `data.timezone`.
