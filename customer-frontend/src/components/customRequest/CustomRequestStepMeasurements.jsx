import React from 'react';
import { Ruler, Video, MessageSquare, Store, MapPin, Calendar, CheckCircle2 } from 'lucide-react';

const MEASUREMENT_MODES = [
  {
    id: 'help_needed',
    title: 'Video Call Guidance',
    desc: 'Our master tailor will guide you step-by-step over a 10-minute video call.',
    icon: Video,
  },
  {
    id: 'enter_now',
    title: 'Enter Measurements Now',
    desc: 'Provide your standard tailoring numbers in Inches or Centimeters.',
    icon: Ruler,
  },
  {
    id: 'share_later',
    title: 'Share on WhatsApp Later',
    desc: 'Send your existing tailor measurements / photos on chat before stitching.',
    icon: MessageSquare,
  },
  {
    id: 'studio_visit',
    title: 'Studio Atelier Visit',
    desc: 'In-person measurements at our Hyderabad design atelier by appointment.',
    icon: Store,
  },
];

const CustomRequestStepMeasurements = ({
  formData,
  errors,
  onChange,
  onMeasurementChange,
  onMeasurementModeSelect,
}) => {
  const measurements = formData.measurements || {};
  const isEnteringNow = formData.measurement_mode === 'enter_now';

  // Get tomorrow's date for date-picker min
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* 1. Measurement Approach */}
      <div>
        <div className="mb-4">
          <h3 className="font-serif text-lg text-forest-950 flex items-center gap-2">
            <Ruler className="w-4 h-4 text-forest-900" />
            <span>1. How Would You Like to Provide Measurements?</span>
          </h3>
          <p className="text-xs text-stone-500 font-sans mt-0.5">
            Every custom piece at GreenBird is stitched to your unique silhouette. Choose what's easiest for you.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          {MEASUREMENT_MODES.map((mode) => {
            const Icon = mode.icon;
            const isSelected = formData.measurement_mode === mode.id;

            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => onMeasurementModeSelect(mode.id)}
                className={`p-4 rounded-xl border text-left transition-all flex items-start gap-3.5 ${
                  isSelected
                    ? 'border-forest-900 bg-forest-900 text-white shadow-sm ring-2 ring-forest-900/10'
                    : 'border-stone-200 bg-stone-50/60 text-stone-700 hover:border-stone-300'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                    isSelected ? 'bg-forest-800 text-gold' : 'bg-white text-forest-900 border border-stone-200'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-serif text-xs font-semibold">{mode.title}</h4>
                  <p
                    className={`text-[11px] font-sans mt-0.5 leading-relaxed ${
                      isSelected ? 'text-stone-300' : 'text-stone-500'
                    }`}
                  >
                    {mode.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Structured Measurement Fields (If enter_now selected) */}
        {isEnteringNow && (
          <div className="p-5 bg-stone-50/80 rounded-2xl border border-stone-200 space-y-4 animate-fade-in">
            <div className="flex items-center justify-between border-b border-stone-200 pb-2">
              <span className="text-xs font-serif font-semibold text-forest-950">
                Garment Measurements (Inches)
              </span>
              <span className="text-[10px] text-stone-500 font-sans">
                *Leave blank if unsure — our tailor will confirm
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-sans font-semibold text-stone-700 mb-1">
                  Bust / Chest
                </label>
                <input
                  type="text"
                  placeholder="e.g. 36 in"
                  value={measurements.bust || ''}
                  onChange={(e) => onMeasurementChange('bust', e.target.value)}
                  className="w-full px-3 py-2 text-xs font-sans border border-stone-300 rounded-lg bg-white focus:ring-2 focus:ring-forest-900/20"
                />
              </div>

              <div>
                <label className="block text-[11px] font-sans font-semibold text-stone-700 mb-1">
                  Waist
                </label>
                <input
                  type="text"
                  placeholder="e.g. 30 in"
                  value={measurements.waist || ''}
                  onChange={(e) => onMeasurementChange('waist', e.target.value)}
                  className="w-full px-3 py-2 text-xs font-sans border border-stone-300 rounded-lg bg-white focus:ring-2 focus:ring-forest-900/20"
                />
              </div>

              <div>
                <label className="block text-[11px] font-sans font-semibold text-stone-700 mb-1">
                  Hip / Seat
                </label>
                <input
                  type="text"
                  placeholder="e.g. 40 in"
                  value={measurements.hip || ''}
                  onChange={(e) => onMeasurementChange('hip', e.target.value)}
                  className="w-full px-3 py-2 text-xs font-sans border border-stone-300 rounded-lg bg-white focus:ring-2 focus:ring-forest-900/20"
                />
              </div>

              <div>
                <label className="block text-[11px] font-sans font-semibold text-stone-700 mb-1">
                  Shoulder Width
                </label>
                <input
                  type="text"
                  placeholder="e.g. 14.5 in"
                  value={measurements.shoulder || ''}
                  onChange={(e) => onMeasurementChange('shoulder', e.target.value)}
                  className="w-full px-3 py-2 text-xs font-sans border border-stone-300 rounded-lg bg-white focus:ring-2 focus:ring-forest-900/20"
                />
              </div>

              <div>
                <label className="block text-[11px] font-sans font-semibold text-stone-700 mb-1">
                  Sleeve Length
                </label>
                <input
                  type="text"
                  placeholder="e.g. 11 in"
                  value={measurements.sleeve_length || ''}
                  onChange={(e) => onMeasurementChange('sleeve_length', e.target.value)}
                  className="w-full px-3 py-2 text-xs font-sans border border-stone-300 rounded-lg bg-white focus:ring-2 focus:ring-forest-900/20"
                />
              </div>

              <div>
                <label className="block text-[11px] font-sans font-semibold text-stone-700 mb-1">
                  Garment / Total Length
                </label>
                <input
                  type="text"
                  placeholder="e.g. 42 in"
                  value={measurements.garment_length || ''}
                  onChange={(e) => onMeasurementChange('garment_length', e.target.value)}
                  className="w-full px-3 py-2 text-xs font-sans border border-stone-300 rounded-lg bg-white focus:ring-2 focus:ring-forest-900/20"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-sans font-semibold text-stone-700 mb-1">
                Additional Fit Notes / Height Details
              </label>
              <input
                type="text"
                placeholder="e.g. Height 5 ft 6 in, prefer loose relaxed armhole fitting..."
                value={measurements.fit_notes || ''}
                onChange={(e) => onMeasurementChange('fit_notes', e.target.value)}
                className="w-full px-3 py-2 text-xs font-sans border border-stone-300 rounded-lg bg-white focus:ring-2 focus:ring-forest-900/20"
              />
            </div>
          </div>
        )}
      </div>

      {/* 2. Delivery Location & Target Date */}
      <div className="pt-6 border-t border-stone-200">
        <div className="mb-4">
          <h3 className="font-serif text-lg text-forest-950 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-forest-900" />
            <span>2. Delivery Location & Required Date</span>
          </h3>
          <p className="text-xs text-stone-500 font-sans mt-0.5">
            We deliver bespoke couture across India and internationally.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Delivery Location / Address */}
          <div>
            <label className="block text-xs font-sans font-semibold text-stone-700 mb-1.5">
              Delivery City / Area / Full Address
            </label>
            <textarea
              name="delivery_location"
              rows={3}
              value={formData.delivery_location}
              onChange={onChange}
              placeholder="e.g. Flat 402, Jubilee Hills, Road No. 45, Hyderabad - 500033"
              className="w-full px-3.5 py-2.5 text-xs font-sans border border-stone-300 rounded-lg focus:ring-2 focus:ring-forest-900/20 focus:border-forest-900 bg-white leading-relaxed"
            />
          </div>

          {/* Required Delivery Date */}
          <div>
            <label className="block text-xs font-sans font-semibold text-stone-700 mb-1.5">
              Target Delivery / Event Date <span className="text-stone-400 font-normal">(Optional)</span>
            </label>
            <div className="relative">
              <input
                type="date"
                name="required_delivery_date"
                min={minDate}
                value={formData.required_delivery_date}
                onChange={onChange}
                className="w-full px-3.5 py-2.5 text-xs font-sans border border-stone-300 rounded-lg focus:ring-2 focus:ring-forest-900/20 focus:border-forest-900 bg-white"
              />
            </div>
            {errors.required_delivery_date && (
              <p className="text-[11px] text-rose-600 font-sans mt-1">{errors.required_delivery_date}</p>
            )}
            <p className="text-[11px] text-stone-500 font-sans mt-2">
              ✦ Standard custom stitching requires 10–18 days depending on embroidery intensity.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomRequestStepMeasurements;
