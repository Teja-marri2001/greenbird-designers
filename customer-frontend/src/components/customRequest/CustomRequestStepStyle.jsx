import React from 'react';
import { Layers, Palette, IndianRupee, Sparkles, Hash } from 'lucide-react';

const POPULAR_FABRICS = [
  'Pure Raw Silk',
  'Banarasi Brocade',
  'Velvet',
  'Organza',
  'Georgette',
  'Chanderi Silk',
  'Tussar Silk',
  'Linen',
  'Mulmul Cotton',
  'To Be Decided',
];

const BUDGET_PRESETS = [
  { label: 'Under ₹10,000', min: 0, max: 10000, desc: 'Simple Stitching / Light Work' },
  { label: '₹10,000 – ₹25,000', min: 10000, max: 25000, desc: 'Festive / Hand-Embroidered' },
  { label: '₹25,000 – ₹50,000', min: 25000, max: 50000, desc: 'Heavy Zardozi / Bridal Silks' },
  { label: '₹50,000+', min: 50000, max: 150000, desc: 'Grand Royal Couture' },
  { label: 'Custom Range', min: '', max: '', desc: 'Specify Min & Max' },
];

const CustomRequestStepStyle = ({ formData, errors, onChange, onFabricSelect, onBudgetPresetSelect }) => {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* 1. Fabric & Color Preferences */}
      <div>
        <div className="mb-4">
          <h3 className="font-serif text-lg text-forest-950 flex items-center gap-2">
            <Layers className="w-4 h-4 text-forest-900" />
            <span>Fabric & Color Preferences</span>
          </h3>
          <p className="text-xs text-stone-500 font-sans mt-0.5">
            Select your preferred textiles and shade palette. We will share fabric swatches on WhatsApp.
          </p>
        </div>

        {/* Fabric Chips */}
        <div className="mb-4">
          <label className="block text-xs font-sans font-semibold text-stone-700 mb-2">
            Preferred Fabric
          </label>
          <div className="flex flex-wrap gap-2">
            {POPULAR_FABRICS.map((fabric) => (
              <button
                key={fabric}
                type="button"
                onClick={() => onFabricSelect(fabric)}
                className={`py-1.5 px-3 rounded-full text-xs font-sans transition-all border ${
                  formData.preferred_fabric === fabric
                    ? 'bg-forest-900 text-gold border-forest-900 font-semibold shadow-2xs'
                    : 'bg-white text-stone-700 border-stone-300 hover:border-forest-700'
                }`}
              >
                {fabric}
              </button>
            ))}
          </div>
          <div className="mt-2.5">
            <input
              type="text"
              name="preferred_fabric"
              value={formData.preferred_fabric}
              onChange={onChange}
              placeholder="Or type specific fabric details (e.g. 100% Mulberry Silk, Khadi Cotton...)"
              className="w-full px-3.5 py-2.5 text-xs font-sans border border-stone-300 rounded-lg focus:ring-2 focus:ring-forest-900/20 focus:border-forest-900 bg-white"
            />
          </div>
        </div>

        {/* Color Palette */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div>
            <label className="block text-xs font-sans font-semibold text-stone-700 mb-1.5">
              Preferred Color / Shade
            </label>
            <div className="relative">
              <input
                type="text"
                name="preferred_color"
                value={formData.preferred_color}
                onChange={onChange}
                placeholder="e.g. Emerald Green, Rose Gold, Dusty Pink, Ivory"
                className="w-full px-3.5 py-2.5 text-xs font-sans border border-stone-300 rounded-lg focus:ring-2 focus:ring-forest-900/20 focus:border-forest-900 bg-white"
              />
            </div>
          </div>

          {/* Quantity */}
          <div>
            <label className="block text-xs font-sans font-semibold text-stone-700 mb-1.5">
              Quantity / Number of Pieces
            </label>
            <div className="flex items-center gap-3">
              <div className="w-32">
                <input
                  type="number"
                  name="quantity"
                  min="1"
                  max="50"
                  value={formData.quantity}
                  onChange={onChange}
                  className="w-full px-3.5 py-2.5 text-xs font-sans border border-stone-300 rounded-lg focus:ring-2 focus:ring-forest-900/20 focus:border-forest-900 bg-white"
                />
              </div>
              <span className="text-xs text-stone-500 font-sans">
                {formData.quantity > 1 ? 'Outfits' : 'Outfit'}
              </span>
            </div>
            {errors.quantity && <p className="text-[11px] text-rose-600 font-sans mt-1">{errors.quantity}</p>}
          </div>
        </div>
      </div>

      {/* 2. Budget Range */}
      <div className="pt-6 border-t border-stone-200">
        <div className="mb-4">
          <h3 className="font-serif text-lg text-forest-950 flex items-center gap-2">
            <IndianRupee className="w-4 h-4 text-forest-900" />
            <span>Estimated Budget Range</span>
          </h3>
          <p className="text-xs text-stone-500 font-sans mt-0.5">
            Helping us curate the right grade of fabric, zardozi work, and embellishments.
          </p>
        </div>

        {/* Budget Presets */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-4">
          {BUDGET_PRESETS.slice(0, 4).map((preset) => {
            const isSelected =
              formData.budget_min === preset.min && formData.budget_max === preset.max;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => onBudgetPresetSelect(preset)}
                className={`p-3 rounded-xl border text-left transition-all ${
                  isSelected
                    ? 'border-forest-900 bg-forest-900 text-white shadow-xs'
                    : 'border-stone-200 bg-stone-50/60 text-stone-800 hover:border-stone-300'
                }`}
              >
                <div className="font-serif text-xs font-semibold">{preset.label}</div>
                <div className={`text-[10px] font-sans mt-0.5 ${isSelected ? 'text-gold' : 'text-stone-500'}`}>
                  {preset.desc}
                </div>
              </button>
            );
          })}
        </div>

        {/* Custom Min / Max Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-stone-50/70 rounded-xl border border-stone-200">
          <div>
            <label className="block text-[11px] font-sans font-semibold text-stone-600 mb-1">
              Minimum Budget (₹)
            </label>
            <input
              type="number"
              name="budget_min"
              value={formData.budget_min}
              onChange={onChange}
              placeholder="e.g. 15000"
              className="w-full px-3.5 py-2 text-xs font-sans border border-stone-300 rounded-lg focus:ring-2 focus:ring-forest-900/20 focus:border-forest-900 bg-white"
            />
          </div>

          <div>
            <label className="block text-[11px] font-sans font-semibold text-stone-600 mb-1">
              Maximum Budget (₹)
            </label>
            <input
              type="number"
              name="budget_max"
              value={formData.budget_max}
              onChange={onChange}
              placeholder="e.g. 35000"
              className="w-full px-3.5 py-2 text-xs font-sans border border-stone-300 rounded-lg focus:ring-2 focus:ring-forest-900/20 focus:border-forest-900 bg-white"
            />
          </div>
          {errors.budget_max && (
            <div className="sm:col-span-2 text-[11px] text-rose-600 font-sans">{errors.budget_max}</div>
          )}
        </div>
      </div>

      {/* 3. Design Description / Details */}
      <div className="pt-6 border-t border-stone-200">
        <div className="mb-2">
          <label className="block text-xs font-sans font-semibold text-stone-700 mb-1">
            Describe Your Design Idea & Specific Styling Notes
          </label>
          <p className="text-[11px] text-stone-500 font-sans mb-2">
            Share details such as neckline type (sweetheart, boat neck, round), sleeve length, flare volume, border embroidery style, back pattern, or any celebrity references.
          </p>
        </div>

        <textarea
          name="additional_requirements"
          rows={4}
          value={formData.additional_requirements}
          onChange={onChange}
          placeholder="e.g. Deep back with latkans, elbow-length sleeves with zardozi border, high flare can-can lining..."
          className="w-full px-3.5 py-2.5 text-xs font-sans border border-stone-300 rounded-lg focus:ring-2 focus:ring-forest-900/20 focus:border-forest-900 bg-white leading-relaxed"
        />
      </div>
    </div>
  );
};

export default CustomRequestStepStyle;
