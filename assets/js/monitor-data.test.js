"use strict";
var assert = require("node:assert/strict");
var data = require("./monitor-data.js");

assert.equal(data.calculatePpi(27, { width: 3840, height: 2160 }).toFixed(1), "163.2");
assert.equal(data.calculatePpi(0, { width: 3840, height: 2160 }), null);
assert.equal(data.calculatePpi(27, { width: -1, height: 2160 }), null);
assert.deepEqual(data.resolutionPx({ pixels: "3840×2160" }), { width: 3840, height: 2160 });
assert.deepEqual(data.resolutionPx({ resolutionPx: { width: "1920", height: 1080 }, pixels: "bad" }), { width: 1920, height: 1080 });
assert.equal(data.ppi({ displaySize: 27, pixels: "3840×2160" }).toFixed(1), "163.2");
assert.equal(data.ppi({ ppi: 100, displaySize: null, pixels: null }), 100);
assert.equal(data.macScore({ macM4: { score: 6 } }), null);
assert.equal(data.macScore({ macM4: { score: 4 } }), 4);
assert.equal(data.macM4({}).hidpi2x, null);
assert.deepEqual(data.offers({ offers: { pix: { price: 1000 }, parcelado: { installments: 10, installmentValue: 110 }, amazonPrime: { installments: 12, installmentValue: 100 } } }).map(function (offer) { return offer.type; }), ["pix", "installment", "amazonPrime"]);
assert.deepEqual(data.offers({ price: 900 }), []);
console.log("monitor-data tests: ok");
