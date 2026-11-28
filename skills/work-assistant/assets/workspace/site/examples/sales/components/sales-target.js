// Example of a custom component an agent writes with the kit.
// Only k.h helpers produce markup, so the panel inherits the locked design.
WorkOS.register("salesTarget", {
  title: "Sales target",
  has: function (k) { return !!(k.data && k.data.target); },
  render: function (k) {
    var d = k.data, h = k.h;
    var dayOfMonth = Number(k.today.slice(8, 10));
    var daysInMonth = d.daysInMonth || 30;
    var expected = Math.round(dayOfMonth / daysInMonth * 100);
    var pct = Math.round(d.achieved / d.target * 100);
    var gap = Math.max(0, d.target - d.achieved);
    var monthStart = k.today.slice(0, 8) + "01";
    var monthEnd = k.today.slice(0, 8) + String(daysInMonth);
    return h.head(d.title || "Target this month", pct + "% reached, " + expected + "% of the month gone") +
      h.wells([
        { label: "Still needed", value: h.fmt(gap, "money"), tone: gap > 0 ? "warn" : "good" },
        { label: "Days left", value: daysInMonth - dayOfMonth },
        { label: "Deals won", value: (d.wins || []).filter(function (w) { return w.value > 0; }).length }
      ]) +
      h.body(
        h.progress(d.achieved, d.target, { format: "money", label: "won so far", expectedPct: expected }) +
        h.line(d.wins || [], { cumulative: true, target: d.target, format: "money", from: monthStart, to: monthEnd, label: "Won this month, day by day" })
      );
  }
});
