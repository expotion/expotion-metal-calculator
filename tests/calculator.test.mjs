import assert from "node:assert/strict";
import test from "node:test";

import { calculateWeight, metalAlloys, metalShapes, metals } from "expotion-metal-calculator";

const steel = { metalId: 1, alloyId: null, length: 2 };

// For a two-metre piece of steel at 7,800 kg/m³, each mm² contributes 0.0156 kg.
const examples = [
  [1, { width: 100, height: 200, s: 10, s2: 5 }, "45.24"],
  [2, { width: 20 }, "6.24"],
  [3, { diameter: 20 }, "4.90"],
  [4, { width: 2000, height: 1000, s: 3, quantity: 2 }, "93.60"],
  [5, { width: 20, s: 5 }, "1.56"],
  [6, { diameter: 50, s: 5 }, "11.03"],
  [7, { width: 80, height: 40, s: 3 }, "10.67"],
  [8, { width: 80, height: 40, s: 5 }, "8.97"],
  [9, { width: 80, height: 40, s: 5 }, "11.70"],
  [10, { diameter: 20 }, "5.40"],
];

for (const [shapeId, dimensions, weight] of examples) {
  test(`reference mass for shape ${shapeId}`, () => {
    assert.deepEqual(calculateWeight({ ...steel, shapeId, ...dimensions }), { weight, errors: [] });
  });
}

function expectInvalid(input) {
  const result = calculateWeight(input);
  assert.equal(result.weight, "0.00");
  assert.ok(result.errors.length > 0);
}

test("all required measurements must be finite and positive", () => {
  for (const [shapeId, dimensions] of examples) {
    const input = { ...steel, shapeId, ...dimensions };
    const fields = Object.keys(dimensions);
    if (shapeId !== 4) fields.push("length");
    for (const field of fields) {
      for (const value of [undefined, 0, -1, NaN, Infinity, "123"]) {
        expectInvalid({ ...input, [field]: value });
      }
    }
  }
});

test("rejects fractional and unsafe sheet counts", () => {
  for (const quantity of [0.5, 1.5, 2 ** 53]) {
    expectInvalid({ ...steel, shapeId: 4, width: 10, height: 10, s: 1, quantity });
  }
});

test("rejects walls that exceed the space available", () => {
  for (const invalidProfile of [
    { shapeId: 1, width: 4, height: 100, s: 1, s2: 5 },
    { shapeId: 1, width: 50, height: 3, s: 2, s2: 1 },
    { shapeId: 6, diameter: 3, s: 2 },
    { shapeId: 7, width: 3, height: 20, s: 2 },
    { shapeId: 8, width: 20, height: 1, s: 2 },
    { shapeId: 9, width: 3, height: 20, s: 2 },
    { shapeId: 9, width: 20, height: 1, s: 2 },
  ]) {
    expectInvalid({ ...steel, ...invalidProfile });
  }
});

test("unknown shape, metal or alloy returns an error; alloy must match metal", () => {
  const input = { ...steel, shapeId: 2, width: 100 };
  for (const overrides of [
    { shapeId: 11 },
    { shapeId: "constructor" },
    { metalId: 1000 },
    { metalId: 1000, alloyId: 1 },
    { alloyId: 1000 },
    { alloyId: -1 },
    { metalId: 2, alloyId: 1 },
  ]) {
    expectInvalid({ ...input, ...overrides });
  }
  assert.deepEqual(calculateWeight({ ...input, alloyId: 0 }), calculateWeight(input));
});

test("catalog IDs are unique, all alloys refer to a metal, densities match a 1 m³ sample", () => {
  const sample = { shapeId: 2, width: 1000, length: 1 };
  for (const catalog of [metalShapes, metals, metalAlloys]) {
    assert.equal(new Set(catalog.map(({ id }) => id)).size, catalog.length);
  }
  assert.deepEqual(
    metalShapes.map(({ id }) => id),
    examples.map(([id]) => id),
  );
  for (const { id, density } of metals) {
    assert.ok(Number.isFinite(density) && density > 0);
    assert.deepEqual(calculateWeight({ ...sample, metalId: id, alloyId: null }), {
      weight: density.toFixed(2),
      errors: [],
    });
  }
  for (const { id, metalId, density } of metalAlloys) {
    assert.ok(Number.isFinite(density) && density > 0);
    assert.ok(metals.some((metal) => metal.id === metalId));
    assert.deepEqual(calculateWeight({ ...sample, metalId, alloyId: id }), {
      weight: density.toFixed(2),
      errors: [],
    });
  }
});

test("overflow reports a validation error", () => {
  expectInvalid({ ...steel, shapeId: 2, width: Number.MAX_VALUE });
  expectInvalid({ ...steel, shapeId: 2, width: 1000, length: 1e21 / 7800 });
  const large = calculateWeight({ ...steel, shapeId: 2, width: 1000, length: 1e16 });
  assert.deepEqual(large, { weight: "78000000000000000000.00", errors: [] });
});
