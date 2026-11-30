import assert from "node:assert/strict";
import test from "node:test";

// Pure model logic is duplicated into a tiny DOM shim only at import time.
globalThis.document = {
  querySelector: () => ({
    addEventListener: () => {},
    appendChild: () => {},
    className: "",
    hidden: false,
    innerHTML: "",
    style: {},
    textContent: "",
    value: "baker",
  }),
  createElement: () => ({ innerHTML: "", set textContent(value) { this.innerHTML = value; } }),
};

globalThis.fetch = async () => { throw new Error("network disabled in unit tests"); };

const { ROUTES, fitForest, forestPrediction, haversine, median, summarizeLeg } = await import("../summittime.js");

test("catalog includes ten reference routes", () => {
  assert.equal(Object.keys(ROUTES).length, 10);
  for (const route of Object.values(ROUTES)) {
    assert.ok(route.distance > 0);
    assert.ok(route.gain > 0);
    assert.equal(route.conditions.length, 3);
  }
});

test("median handles odd and even histories", () => {
  assert.equal(median([3, 1, 2]), 2);
  assert.equal(median([4, 1, 3, 2]), 2.5);
});

test("haversine produces a plausible one-degree distance", () => {
  const distance = haversine({ lat: 49, lon: -123 }, { lat: 50, lon: -123 });
  assert.ok(distance > 110 && distance < 112);
});

test("ascent summary calculates gain and duration", () => {
  const points = [
    { lat: 49, lon: -123, ele: 100, time: new Date("2026-01-01T00:00:00Z") },
    { lat: 49.01, lon: -123, ele: 200, time: new Date("2026-01-01T01:00:00Z") },
  ];
  const leg = summarizeLeg(points, "ascent");
  assert.equal(leg.verticalM, 100);
  assert.equal(leg.minutes, 60);
});

test("forest requires five legs and returns finite prediction", () => {
  const legs = [1, 2, 3, 4, 5].map((index) => ({
    distanceKm: 4 + index / 10,
    verticalM: 700 + index * 20,
    gradePct: 18 + index,
    startElevation: 1000 + index * 10,
    pace: 14 + index / 2,
  }));
  assert.equal(fitForest(legs.slice(0, 4)), null);
  const model = fitForest(legs);
  const prediction = forestPrediction(model, [4.5, 800, 20, 1050]);
  assert.ok(Number.isFinite(prediction.value));
  assert.ok(prediction.low <= prediction.high);
});

