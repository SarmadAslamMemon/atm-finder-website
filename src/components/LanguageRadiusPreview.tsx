"use client";

import { useState } from "react";

export default function LanguageRadiusPreview() {
  const [selectedLanguage, setSelectedLanguage] = useState<"en" | "ur">("en");
  const [previewRadius, setPreviewRadius] = useState(5);

  return (
    <div className="mx-auto max-w-xl space-y-6 text-center">
      <p className="section-label">Pakistan-first</p>

      {/* Both English and Urdu headings remain in the rendered HTML DOM for bilingual indexing */}
      <h2 className="display-title">
        <span className={selectedLanguage === "en" ? "inline" : "sr-only"}>
          Designed in Pakistan,{" "}
          <span className="text-brand-500">for Pakistan.</span>
        </span>
        <span
          lang="ur"
          dir="rtl"
          className={
            selectedLanguage === "ur"
              ? "inline font-urdu leading-relaxed"
              : "sr-only"
          }
        >
          پاکستان کے عوام کے لیے، اردو زبان میں۔
        </span>
      </h2>

      <p className="text-sm leading-relaxed text-ink-500 sm:text-base">
        <span className={selectedLanguage === "en" ? "inline" : "sr-only"}>
          Switch seamlessly between English and native RTL Urdu (اردو). Tune
          your GPS search radius from 1 to 20 km to conserve mobile data and
          battery while travelling.
        </span>
        <span
          lang="ur"
          dir="rtl"
          className={
            selectedLanguage === "ur"
              ? "inline font-urdu text-lg leading-loose text-ink-700"
              : "sr-only"
          }
        >
          قریبی اے ٹی ایم، بینک برانچز اور کیش کی دستیابی باآسانی معلوم کریں۔
          ایک کلک سے اردو منتخب کریں۔
        </span>
      </p>

      <div className="mx-auto max-w-sm space-y-4 rounded-2xl border border-canvas-border bg-white p-5 text-left shadow-soft">
        <div className="text-xs font-bold uppercase tracking-wider text-ink-500">
          Language &amp; radius preview
        </div>
        <div className="inline-flex rounded-full border border-canvas-border bg-canvas-soft p-1">
          <button
            type="button"
            id="lang-toggle-en"
            onClick={() => setSelectedLanguage("en")}
            aria-pressed={selectedLanguage === "en"}
            className={`rounded-full px-5 py-2 text-xs font-bold transition ${
              selectedLanguage === "en"
                ? "bg-ink-950 text-white"
                : "text-ink-500 hover:text-ink-950"
            }`}
          >
            English
          </button>
          <button
            type="button"
            id="lang-toggle-ur"
            onClick={() => setSelectedLanguage("ur")}
            aria-pressed={selectedLanguage === "ur"}
            className={`rounded-full px-5 py-2 font-urdu text-xs font-bold transition ${
              selectedLanguage === "ur"
                ? "bg-ink-950 text-white"
                : "text-ink-500 hover:text-ink-950"
            }`}
          >
            اردو
          </button>
        </div>

        <div className="pt-1">
          <div className="mb-2.5 flex items-baseline justify-between gap-3">
            <label
              htmlFor="radius-preview-slider"
              className="text-sm font-medium text-ink-700"
            >
              Search radius
            </label>
            <span className="text-sm font-semibold tabular-nums text-ink-950">
              {previewRadius}
              <span className="ml-1 font-normal text-ink-400">km</span>
            </span>
          </div>
          <input
            id="radius-preview-slider"
            type="range"
            min={1}
            max={20}
            value={previewRadius}
            onChange={(e) => setPreviewRadius(Number(e.target.value))}
            className="range-accent w-full"
            aria-label="Search radius in kilometers"
          />
          <div className="mt-2 flex justify-between text-[11px] text-ink-400">
            <span>1 km</span>
            <span>10 km</span>
            <span>20 km</span>
          </div>
        </div>
      </div>
    </div>
  );
}
