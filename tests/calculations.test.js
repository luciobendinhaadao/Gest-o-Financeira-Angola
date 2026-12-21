import test from "node:test";
import assert from "node:assert/strict";
import { calculateMetrics, dailySalesNeeded } from "../src/calculations.js";

test("sem vendas não inventa margem nem ponto de equilíbrio", () => {
  const m = calculateMetrics([]);
  assert.equal(m.sales, 0);
  assert.equal(m.profit, 0);
  assert.equal(m.margin, 0);
  assert.equal(m.breakEven, null);
});
test("lucro negativo inclui custos, perdas e despesas fixas", () => {
  const m = calculateMetrics([{sales:100,cost:90,losses:20}], 15, 5);
  assert.equal(m.profit, -25);
  assert.equal(m.margin, -0.25);
  assert.equal(m.hourlyGain, -5);
});
test("ponto de equilíbrio usa margem de contribuição", () => {
  const m = calculateMetrics([{sales:1000,cost:600,losses:0}], 200, 10);
  assert.equal(m.contributionMargin, 0.4);
  assert.equal(m.breakEven, 500);
  assert.equal(m.profit, 200);
});
test("meta atingida não exige vendas adicionais", () => {
  assert.equal(dailySalesNeeded(1000,1200,10,0.3), 0);
});
test("sem prazo ou margem positiva não prevê vendas diárias", () => {
  assert.equal(dailySalesNeeded(1000,0,0,0.3), null);
  assert.equal(dailySalesNeeded(1000,0,10,0), null);
});