import { describe, expect, it } from "vitest";
import { gocharEvents, skyAt } from "../src/index";

const ist = (iso: string) => new Date(Date.parse(iso) + 330 * 60000).toISOString().slice(0, 16).replace("T", " ");

describe("gochar calendar", () => {
  const ev = gocharEvents(new Date("2026-10-25T00:00:00Z"), new Date("2026-12-20T00:00:00Z"));
  const find = (planet: string, kind: string) => ev.find((e) => e.planet === planet && e.kind === kind);

  // Published by Nakshtra Tak (Swiss Ephemeris, Lahiri), IST.
  it.each([
    ["jupiter", "ingress", "2026-10-31 12:02"],
    ["mars", "ingress", "2026-11-12 20:19"],
    ["mercury", "direct", "2026-11-13 21:24"],
    ["sun", "ingress", "2026-11-16 19:43"],
    ["sun", "ingress", "2026-12-16 10:25"],
  ])("%s %s near %s IST", (planet, kind, when) => {
    const all = ev.filter((e) => e.planet === planet && e.kind === kind).map((e) => ist(e.at));
    const target = Date.parse(when.replace(" ", "T") + ":00Z");
    const closest = Math.min(...all.map((a) => Math.abs(Date.parse(a.replace(" ", "T") + ":00Z") - target)));
    expect(closest).toBeLessThan(20 * 60000);
  });

  it("puts Rahu and Ketu opposite each other", () => {
    const sky = skyAt(new Date("2026-11-11T06:00:00Z"));
    const r = sky.find((p) => p.id === "rahu")!;
    const k = sky.find((p) => p.id === "ketu")!;
    expect((k.sign - r.sign + 12) % 12).toBe(6);
    expect(find("saturn", "direct")).toBeDefined();
  });
});
