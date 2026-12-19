(function (root, factory) {
  "use strict";
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.PortalMonitorData = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function missing(value) {
    return value == null || value === "" || value === "n/i" || value === "n_i";
  }

  function positiveNumber(value) {
    if (missing(value) || typeof value === "boolean") return null;
    var number = typeof value === "string" ? Number(value.replace(",", ".")) : Number(value);
    return Number.isFinite(number) && number > 0 ? number : null;
  }

  function resolutionPx(product) {
    var source = product && product.resolutionPx;
    var width = source && positiveNumber(source.width);
    var height = source && positiveNumber(source.height);
    if (width && height) return { width: width, height: height };

    var legacy = product && product.pixels;
    var match = typeof legacy === "string" && legacy.match(/^\s*(\d+)\s*[x×]\s*(\d+)\s*$/i);
    if (!match) return null;
    width = positiveNumber(match[1]);
    height = positiveNumber(match[2]);
    return width && height && Number.isInteger(width) && Number.isInteger(height)
      ? { width: width, height: height }
      : null;
  }

  function calculatePpi(diagonalIn, resolution) {
    var diagonal = positiveNumber(diagonalIn);
    var width = resolution && positiveNumber(resolution.width);
    var height = resolution && positiveNumber(resolution.height);
    if (!diagonal || !width || !height || !Number.isInteger(width) || !Number.isInteger(height)) return null;
    return Math.hypot(width, height) / diagonal;
  }

  function ppi(product) {
    var calculated = calculatePpi(product && product.displaySize, resolutionPx(product));
    if (calculated != null) return calculated;
    return positiveNumber(product && product.ppi);
  }

  function ppiText(product, digits) {
    var value = ppi(product);
    return value == null ? "n/i" : value.toFixed(digits == null ? 0 : digits) + " PPI";
  }

  function resolutionText(product) {
    var value = resolutionPx(product);
    return value ? value.width + "×" + value.height : "n/i";
  }

  function pixelDensityText(product) {
    var value = product && product.pixelDensity;
    return missing(value) ? "n/i" : Array.isArray(value) ? value.join(", ") : String(value);
  }

  function macScore(product) {
    var score = product && product.macM4 && positiveNumber(product.macM4.score);
    return score && Number.isInteger(score) && score >= 1 && score <= 5 ? score : null;
  }

  function macM4(product) {
    var source = product && product.macM4 || {};
    var score = macScore(product);
    return {
      score: score,
      label: missing(source.label) ? "n/i" : String(source.label),
      notes: missing(source.notes) ? "n/i" : source.notes,
      recommendedScaling: missing(source.recommendedScaling) ? "n/i" : source.recommendedScaling,
      hidpi2x: typeof source.hidpi2x === "boolean" ? source.hidpi2x : null,
      bandwidthCaveat: missing(source.bandwidthCaveat) && missing(source.bandwidthCaveats) ? (missing(source.caveats && source.caveats.bandwidth) ? (missing(source.bandwidth) ? "n/i" : source.bandwidth) : source.caveats.bandwidth) : (source.bandwidthCaveat || source.bandwidthCaveats),
      portsCaveat: missing(source.portsCaveat) && missing(source.portsCaveats) ? (missing(source.caveats && source.caveats.ports) ? (missing(source.ports) ? "n/i" : source.ports) : source.caveats.ports) : (source.portsCaveat || source.portsCaveats)
    };
  }

  function macLabel(product) {
    var value = macM4(product);
    return value.score == null ? value.label : value.score + "/5 · " + value.label;
  }

  function joinText(value) {
    if (missing(value)) return "n/i";
    return Array.isArray(value) ? value.join("; ") : String(value);
  }

  function offerObject(type, value) {
    if (missing(value)) return null;
    if (typeof value === "number" || typeof value === "string") value = { price: value };
    if (!value || typeof value !== "object") return null;
    var count = positiveNumber(value.installments || value.count || value.parcelas || value.installmentCount);
    var installmentValue = positiveNumber(value.installmentValue || value.parcelaValue || value.amountPerInstallment || value.monthly);
    var total = positiveNumber(value.total || value.totalPrice || value.price);
    if (!count && !installmentValue && !total) return null;
    return {
      type: type,
      price: positiveNumber(value.price),
      total: total,
      installments: count,
      installmentValue: installmentValue,
      prime: type === "amazonPrime" || value.prime === true,
      note: missing(value.note) ? "" : String(value.note)
    };
  }

  function offers(store) {
    var source = store && store.offers;
    var values = [];
    var add = function (type, value) {
      var normalized = offerObject(type, value);
      if (normalized) values.push(normalized);
    };

    if (Array.isArray(source)) {
      source.forEach(function (item) {
        if (!item) return;
        var rawType = String(item.type || item.kind || item.method || "").toLowerCase();
        var type = /prime|amazon/.test(rawType) || item.prime === true ? "amazonPrime" : /pix/.test(rawType) ? "pix" : "installment";
        add(type, item);
      });
    } else if (source && typeof source === "object") {
      add("pix", source.pix);
      add("installment", source.parcelado || source.installment || source.installments || source.creditCard);
      add("amazonPrime", source.amazonPrime || source.amazonPrimeInstallment || source.amazonPrimeInstallments || source.amazonPrimeParcelamento || source.parcelamentoAmazonPrime || source.amazon_prime);
    }
    add("pix", store && (store.pixOffer || store.offerPix));
    add("installment", store && (store.installmentOffer || store.offerInstallment));
    add("amazonPrime", store && (store.amazonPrimeOffer || store.amazonPrimeInstallment || store.amazonPrimeInstallments || store.parcelamentoAmazonPrime));
    return values;
  }

  return {
    missing: missing,
    positiveNumber: positiveNumber,
    resolutionPx: resolutionPx,
    calculatePpi: calculatePpi,
    ppi: ppi,
    ppiText: ppiText,
    resolutionText: resolutionText,
    pixelDensityText: pixelDensityText,
    macScore: macScore,
    macM4: macM4,
    macLabel: macLabel,
    joinText: joinText,
    offers: offers
  };
});
