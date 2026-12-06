"use client";

import { useMemo, useState } from "react";
import { CATALOG, buildAmazonUrl, detectUserAmazonRegion } from "@/lib/amazon";

const FULLNESS_PRESETS = [
  { label: "1.5x (Tailored / Minimal)", value: 1.5 },
  { label: "2.0x (Standard Classic)", value: 2.0 },
  { label: "2.5x (Lush Pinch Pleat)", value: 2.5 },
  { label: "3.0x (Sheer / Ultra Full)", value: 3.0 },
];

const FABRIC_WIDTH_PRESETS = [
  { label: '54" Standard Drapery', value: 54 },
  { label: '45" Quilting / Cotton', value: 45 },
  { label: '108"–118" Wide-Width Sheer', value: 108 },
];

export default function CurtainCalculator() {
  const [rodWidth, setRodWidth] = useState(72);
  const [finishedLength, setFinishedLength] = useState(96);
  const [fabricWidth, setFabricWidth] = useState(54);
  const [fullness, setFullness] = useState(2.0);
  const [fabricPricePerYard, setFabricPricePerYard] = useState(24);
  const [topHeaderAllowance, setTopHeaderAllowance] = useState(5);
  const [bottomHemAllowance, setBottomHemAllowance] = useState(8);
  const [sideHemPerPanel, setSideHemPerPanel] = useState(3);
  const [patternRepeat, setPatternRepeat] = useState(0);
  const [includeBlackoutLining, setIncludeBlackoutLining] = useState(true);
  const [liningPricePerYard, setLiningPricePerYard] = useState(11);

  const calc = useMemo(() => {
    const safeRod = Math.max(12, rodWidth || 0);
    const safeLen = Math.max(18, finishedLength || 0);
    const safeFabWidth = Math.max(24, fabricWidth || 54);
    const safeFullness = Math.max(1, fullness || 2);

    // Total finished width across all panels
    const totalPleatedWidth = safeRod * safeFullness;
    // Estimate panels first to account for side hems
    const usableWidthPerPanel = Math.max(16, safeFabWidth - sideHemPerPanel);
    const panelsNeeded = Math.max(2, Math.ceil(totalPleatedWidth / usableWidthPerPanel));

    // Cut length per panel before pattern repeat
    const baseCutLengthInches = safeLen + topHeaderAllowance + bottomHemAllowance;

    // Pattern matching: round cut length up to next full vertical repeat if > 0
    const cutLengthWithRepeatInches =
      patternRepeat > 0
        ? Math.ceil(baseCutLengthInches / patternRepeat) * patternRepeat
        : baseCutLengthInches;

    const extraRepeatInchesPerPanel = cutLengthWithRepeatInches - baseCutLengthInches;

    const totalMainInches = panelsNeeded * cutLengthWithRepeatInches;
    const exactMainYards = totalMainInches / 36;
    // Round up to nearest quarter yard for US fabric stores
    const buyMainYards = Math.ceil(exactMainYards * 4) / 4;

    // Lining is cut slightly shorter (no pattern repeat needed, 2" shorter hem)
    const liningCutLengthInches = Math.max(18, baseCutLengthInches - 2);
    const exactLiningYards = (panelsNeeded * liningCutLengthInches) / 36;
    const buyLiningYards = Math.ceil(exactLiningYards * 4) / 4;

    const mainFabricCost = buyMainYards * Math.max(0, fabricPricePerYard);
    const liningCost = buyLiningYards * Math.max(0, liningPricePerYard);

    const unlinedTotal = mainFabricCost;
    const linedTotal = mainFabricCost + liningCost;
    const costPerWindowPanelUnlined = unlinedTotal / panelsNeeded;
    const costPerWindowPanelLined = linedTotal / panelsNeeded;

    return {
      panelsNeeded,
      baseCutLengthInches,
      cutLengthWithRepeatInches,
      extraRepeatInchesPerPanel,
      exactMainYards,
      buyMainYards,
      buyLiningYards,
      mainFabricCost,
      liningCost,
      unlinedTotal,
      linedTotal,
      activeTotal: includeBlackoutLining ? linedTotal : unlinedTotal,
      costPerWindowPanelUnlined,
      costPerWindowPanelLined,
      totalWidthCovered: panelsNeeded * usableWidthPerPanel,
    };
  }, [
    rodWidth,
    finishedLength,
    fabricWidth,
    fullness,
    fabricPricePerYard,
    topHeaderAllowance,
    bottomHemAllowance,
    sideHemPerPanel,
    patternRepeat,
    includeBlackoutLining,
    liningPricePerYard,
  ]);

  const region = typeof window !== "undefined" ? detectUserAmazonRegion() : "US";
  const liningUrl = buildAmazonUrl(CATALOG.ROCLON_BLACKOUT_LINING, region);
  const rodUrl = buildAmazonUrl(CATALOG.HEAVY_DUTY_1_INCH_ROD, region);
  const pleatUrl = buildAmazonUrl(CATALOG.PINCH_PLEAT_TAPE_KIT, region);

  return (
    <section
      id="calculator"
      aria-label="Curtain Yardage and Cost Calculator"
      className="rounded-3xl border border-[#dfd7c8] bg-white p-5 sm:p-8 shadow-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#efe9df] pb-5 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-cysagesoft px-3 py-1 text-xs font-extrabold text-cysage">
            US Inches &amp; Yards · Live Pattern-Match Engine
          </span>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-cyink">
            Curtain Yardage &amp; Project Cost Calculator
          </h2>
        </div>
        <div className="text-right">
          <p className="text-xs font-semibold text-stone-500">Recommended Purchase</p>
          <p className="font-display text-3xl font-extrabold text-cysage">
            {calc.buyMainYards.toFixed(2)} yds
          </p>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* LEFT: INPUTS */}
        <div className="lg:col-span-7 space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-bold uppercase tracking-wider text-stone-600">
                Curtain Rod Width (inches)
              </span>
              <input
                type="number"
                min={12}
                max={360}
                value={rodWidth}
                onChange={(e) => setRodWidth(Number(e.target.value))}
                className="mt-1.5 w-full rounded-xl border border-[#dfd7c8] bg-cycream/50 px-3.5 py-2.5 text-sm font-bold text-cyink outline-none focus:border-cysage"
              />
              <span className="mt-1 block text-[11px] text-stone-500">
                Tip: Extend rod 4"–6" past window frame on each side.
              </span>
            </label>

            <label className="block">
              <span className="text-xs font-bold uppercase tracking-wider text-stone-600">
                Finished Curtain Length (inches)
              </span>
              <input
                type="number"
                min={18}
                max={240}
                value={finishedLength}
                onChange={(e) => setFinishedLength(Number(e.target.value))}
                className="mt-1.5 w-full rounded-xl border border-[#dfd7c8] bg-cycream/50 px-3.5 py-2.5 text-sm font-bold text-cyink outline-none focus:border-cysage"
              />
              <span className="mt-1 block text-[11px] text-stone-500">
                Common US drops: 84", 96", 108", 120".
              </span>
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-bold uppercase tracking-wider text-stone-600">
                Fabric Width (inches)
              </span>
              <select
                value={
                  FABRIC_WIDTH_PRESETS.some((p) => p.value === fabricWidth)
                    ? fabricWidth
                    : "custom"
                }
                onChange={(e) => {
                  if (e.target.value !== "custom") setFabricWidth(Number(e.target.value));
                }}
                className="mt-1.5 w-full rounded-xl border border-[#dfd7c8] bg-cycream/50 px-3.5 py-2.5 text-sm font-bold text-cyink outline-none focus:border-cysage"
              >
                {FABRIC_WIDTH_PRESETS.map((p) => (
                  <option key={p.value} value={p.value}>
                    {p.label}
                  </option>
                ))}
                <option value="custom">Custom Width ({fabricWidth}")</option>
              </select>
            </label>

            <label className="block">
              <span className="text-xs font-bold uppercase tracking-wider text-stone-600">
                Desired Fullness Ratio
              </span>
              <select
                value={fullness}
                onChange={(e) => setFullness(Number(e.target.value))}
                className="mt-1.5 w-full rounded-xl border border-[#dfd7c8] bg-cycream/50 px-3.5 py-2.5 text-sm font-bold text-cyink outline-none focus:border-cysage"
              >
                {FULLNESS_PRESETS.map((p) => (
                  <option key={p.value} value={p.value}>
                    {p.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-bold uppercase tracking-wider text-stone-600">
                Main Fabric Price ($ / yard)
              </span>
              <input
                type="number"
                min={0}
                step={0.5}
                value={fabricPricePerYard}
                onChange={(e) => setFabricPricePerYard(Number(e.target.value))}
                className="mt-1.5 w-full rounded-xl border border-[#dfd7c8] bg-cycream/50 px-3.5 py-2.5 text-sm font-bold text-cyink outline-none focus:border-cysage"
              />
            </label>

            <label className="block">
              <span className="text-xs font-bold uppercase tracking-wider text-stone-600">
                Vertical Pattern Repeat (inches)
              </span>
              <input
                type="number"
                min={0}
                max={48}
                step={0.5}
                value={patternRepeat}
                onChange={(e) => setPatternRepeat(Number(e.target.value))}
                className="mt-1.5 w-full rounded-xl border border-[#dfd7c8] bg-cycream/50 px-3.5 py-2.5 text-sm font-bold text-cyink outline-none focus:border-cysage"
              />
              <span className="mt-1 block text-[11px] text-stone-500">
                Enter 0 for solid fabrics; e.g. 13.5" or 27" for florals/stripes.
              </span>
            </label>
          </div>

          {/* Hem & Header Allowances */}
          <div className="rounded-2xl border border-[#efe9df] bg-cycream/60 p-4">
            <p className="text-xs font-extrabold uppercase tracking-wider text-cyink mb-3">
              Hem &amp; Header Allowances (inches)
            </p>
            <div className="grid grid-cols-3 gap-3">
              <label className="block">
                <span className="text-[11px] font-semibold text-stone-600">Top Header</span>
                <input
                  type="number"
                  min={1}
                  max={12}
                  value={topHeaderAllowance}
                  onChange={(e) => setTopHeaderAllowance(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-[#dfd7c8] bg-white px-2.5 py-1.5 text-sm font-bold text-cyink"
                />
              </label>
              <label className="block">
                <span className="text-[11px] font-semibold text-stone-600">Bottom Hem</span>
                <input
                  type="number"
                  min={2}
                  max={16}
                  value={bottomHemAllowance}
                  onChange={(e) => setBottomHemAllowance(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-[#dfd7c8] bg-white px-2.5 py-1.5 text-sm font-bold text-cyink"
                />
              </label>
              <label className="block">
                <span className="text-[11px] font-semibold text-stone-600">Side Hems</span>
                <input
                  type="number"
                  min={1}
                  max={8}
                  value={sideHemPerPanel}
                  onChange={(e) => setSideHemPerPanel(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-[#dfd7c8] bg-white px-2.5 py-1.5 text-sm font-bold text-cyink"
                />
              </label>
            </div>
          </div>

          {/* Blackout Lining Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#dfd7c8] bg-cysagesoft/50 p-4">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={includeBlackoutLining}
                onChange={(e) => setIncludeBlackoutLining(e.target.checked)}
                className="h-5 w-5 rounded accent-cysage"
              />
              <div>
                <p className="text-sm font-extrabold text-cyink">
                  Include 3-Pass Blackout Lining
                </p>
                <p className="text-xs text-stone-600">
                  Compare unlined vs. blackout-lined cost side by side.
                </p>
              </div>
            </label>

            <label className="flex items-center gap-2">
              <span className="text-xs font-bold text-stone-600">Lining $/yd:</span>
              <input
                type="number"
                min={0}
                step={0.5}
                value={liningPricePerYard}
                onChange={(e) => setLiningPricePerYard(Number(e.target.value))}
                className="w-20 rounded-lg border border-[#dfd7c8] bg-white px-2.5 py-1.5 text-sm font-bold text-cyink"
              />
            </label>
          </div>
        </div>

        {/* RIGHT: LIVE RESULTS & UNLINED VS LINED COMPARISON */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-5">
          <div className="rounded-2xl bg-cyink p-6 text-white shadow-lg">
            <p className="text-xs font-bold uppercase tracking-wider text-cygold">
              Your Cut &amp; Purchase Blueprint
            </p>
            <div className="mt-4 grid grid-cols-2 gap-4 border-b border-white/15 pb-4">
              <div>
                <p className="text-xs text-white/65">Fabric Panels Needed</p>
                <p className="font-display text-2xl font-extrabold">{calc.panelsNeeded} widths</p>
              </div>
              <div>
                <p className="text-xs text-white/65">Cut Length / Panel</p>
                <p className="font-display text-2xl font-extrabold">
                  {calc.cutLengthWithRepeatInches}"
                </p>
              </div>
              <div>
                <p className="text-xs text-white/65">Main Fabric to Buy</p>
                <p className="font-display text-2xl font-extrabold text-cygold">
                  {calc.buyMainYards.toFixed(2)} yds
                </p>
              </div>
              <div>
                <p className="text-xs text-white/65">Blackout Lining</p>
                <p className="font-display text-2xl font-extrabold">
                  {includeBlackoutLining ? `${calc.buyLiningYards.toFixed(2)} yds` : "0.00 yds"}
                </p>
              </div>
            </div>

            {patternRepeat > 0 && (
              <p className="mt-3 text-xs text-amber-200">
                Pattern matching adds{" "}
                <strong>{calc.extraRepeatInchesPerPanel.toFixed(1)}" per panel</strong> so motifs align horizontally across all {calc.panelsNeeded} panels.
              </p>
            )}

            <div className="mt-4 flex items-baseline justify-between">
              <span className="text-sm text-white/75">
                Estimated Fabric Total ({includeBlackoutLining ? "Blackout Lined" : "Unlined"})
              </span>
              <span className="font-display text-3xl font-extrabold text-cygold">
                ${calc.activeTotal.toFixed(2)}
              </span>
            </div>
          </div>

          {/* Unlined vs Blackout Lined Comparison Table */}
          <div className="rounded-2xl border border-[#dfd7c8] bg-cycream p-5">
            <h3 className="font-display text-base font-extrabold text-cyink mb-3">
              Unlined vs. Blackout Lined Cost Comparison
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#dfd7c8] text-stone-500">
                    <th className="py-2 pr-2 font-bold">Option</th>
                    <th className="py-2 px-2 font-bold">Total Yards</th>
                    <th className="py-2 pl-2 text-right font-bold">Est. Cost</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#efe9df]">
                  <tr>
                    <td className="py-2.5 pr-2 font-semibold text-cyink">
                      Unlined (Face Fabric Only)
                    </td>
                    <td className="py-2.5 px-2">{calc.buyMainYards.toFixed(2)} yds</td>
                    <td className="py-2.5 pl-2 text-right font-extrabold text-cyink">
                      ${calc.unlinedTotal.toFixed(2)}
                    </td>
                  </tr>
                  <tr className="bg-cysagesoft/60">
                    <td className="py-2.5 pr-2 font-bold text-cysage">
                      Blackout Lined (Face + 3-Pass Lining)
                    </td>
                    <td className="py-2.5 px-2">
                      {(calc.buyMainYards + calc.buyLiningYards).toFixed(2)} yds
                    </td>
                    <td className="py-2.5 pl-2 text-right font-extrabold text-cysage">
                      ${calc.linedTotal.toFixed(2)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-4 grid gap-2 sm:grid-cols-3">
              <a
                href={liningUrl}
                target="_blank"
                rel="nofollow sponsored noopener noreferrer"
                className="rounded-xl border border-cygold/60 bg-white px-3 py-2 text-center text-[11px] font-extrabold text-cyink hover:bg-cygold/15 transition"
              >
                Shop Blackout Lining →
              </a>
              <a
                href={rodUrl}
                target="_blank"
                rel="nofollow sponsored noopener noreferrer"
                className="rounded-xl border border-cygold/60 bg-white px-3 py-2 text-center text-[11px] font-extrabold text-cyink hover:bg-cygold/15 transition"
              >
                Heavy-Duty Rods →
              </a>
              <a
                href={pleatUrl}
                target="_blank"
                rel="nofollow sponsored noopener noreferrer"
                className="rounded-xl border border-cygold/60 bg-white px-3 py-2 text-center text-[11px] font-extrabold text-cyink hover:bg-cygold/15 transition"
              >
                Pleat Tape &amp; Hooks →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
