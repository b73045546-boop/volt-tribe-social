import { describe, expect, it } from "vitest";
import { calcCharge, calcCost, calcRange, parseNumber, readField } from "./ev-calc";

describe("parseNumber", () => {
  it("accepts Turkish decimal comma", () => {
    expect(parseNumber("6,5")).toBe(6.5);
  });
  it("accepts thousands separators", () => {
    expect(parseNumber("20.000")).toBe(20000);
  });
  it("rejects empty or non-numeric input", () => {
    expect(parseNumber("")).toBeNull();
    expect(parseNumber("abc")).toBeNull();
  });
  it("readField rejects values outside the allowed range", () => {
    expect(readField("0", 2, 30)).toBeNull();
    expect(readField("7,5", 2, 30)).toBe(7.5);
  });
});

describe("calcCost", () => {
  it("compares yearly energy cost of EV and petrol car", () => {
    const r = calcCost({
      yearlyKm: 20000,
      evConsumption: 18,
      electricityPrice: 6.5,
      petrolConsumption: 7.5,
      petrolPrice: 43,
    });
    expect(r.evCost).toBeCloseTo(23400);
    expect(r.petrolCost).toBeCloseTo(64500);
    expect(r.savings).toBeCloseTo(41100);
    expect(r.monthlySavings).toBeCloseTo(3425);
  });
  it("reports negative savings when electricity is more expensive", () => {
    const r = calcCost({
      yearlyKm: 10000,
      evConsumption: 20,
      electricityPrice: 20,
      petrolConsumption: 5,
      petrolPrice: 40,
    });
    expect(r.savings).toBeLessThan(0);
  });
});

describe("calcRange", () => {
  it("divides battery by consumption and applies the condition factor", () => {
    const r = calcRange(60, 15, 0.88);
    expect(r.baseRange).toBeCloseTo(400);
    expect(r.adjustedRange).toBeCloseTo(352);
  });
});

describe("calcCharge", () => {
  const base = {
    battery: 60,
    consumption: 15,
    fromSoc: 20,
    toSoc: 80,
    vehicleAcLimit: 11,
    vehicleDcPeak: 150,
  };

  it("AC: energy over station power with charging losses", () => {
    const r = calcCharge({ ...base, chargerPower: 11, chargerType: "AC", efficiency: 0.9 });
    expect(r.energyAdded).toBeCloseTo(36);
    expect(r.hours).toBeCloseTo(36 / 9.9);
    expect(r.addedRange).toBeCloseTo(240);
  });

  it("AC: the car's on-board limit caps a faster station", () => {
    const r = calcCharge({ ...base, chargerPower: 22, chargerType: "AC", efficiency: 0.9 });
    expect(r.peakPower).toBe(11);
    expect(r.limitedByVehicle).toBe(true);
  });

  it("DC: slows down above 80%", () => {
    const r = calcCharge({
      ...base,
      toSoc: 100,
      chargerPower: 150,
      chargerType: "DC",
      efficiency: 0.92,
    });
    // ortalama güç = min(150*0.92, 150*0.65) = 97.5 kW
    expect(r.averagePower).toBeCloseTo(97.5);
    expect(r.hours).toBeCloseTo(36 / 97.5 + 12 / (97.5 / 3));
    expect(r.tapered).toBe(true);
  });

  it("returns zero time when target is not above start", () => {
    const r = calcCharge({ ...base, fromSoc: 80, toSoc: 50, chargerPower: 11, chargerType: "AC", efficiency: 0.9 });
    expect(r.energyAdded).toBe(0);
    expect(r.hours).toBe(0);
  });
});

import { calcCost as _calcCostCo2 } from "./ev-calc";
import { test as _t, expect as _e } from "vitest";
_t("egzoz CO₂: 20.000 km, 7,5 L/100 km -> 1500 L, 3465 kg", () => {
  const r = _calcCostCo2({ yearlyKm: 20000, evConsumption: 18, electricityPrice: 6.5, petrolConsumption: 7.5, petrolPrice: 43 });
  _e(r.petrolLitres).toBe(1500);
  _e(r.tailpipeCo2Kg).toBeCloseTo(3465);
});
