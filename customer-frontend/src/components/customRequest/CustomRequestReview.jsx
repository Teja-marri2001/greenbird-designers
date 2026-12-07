import React from 'react';
import {
  CheckCircle2,
  User,
  Scissors,
  Layers,
  Ruler,
  Calendar,
  MapPin,
  FileImage,
  Edit3,
  Sparkles,
  AlertCircle,
  Clock,
} from 'lucide-react';
import Button from '../common/Button';

const CustomRequestReview = ({
  formData,
  files,
  productContext,
  onGoToStep,
  onSubmit,
  loading,
  serverError,
}) => {
  const getMeasurementModeLabel = (mode) => {
    switch (mode) {
      case 'help_needed':
        return 'Video Call Guidance with Master Tailor';
      case 'enter_now':
        return 'Custom Measurements Entered';
      case 'share_later':
        return 'Will Share on WhatsApp Later';
      case 'studio_visit':
        return 'Studio Atelier Visit in Hyderabad';
      default:
        return 'To Be Confirmed';
    }
  };

  const getBudgetText = () => {
    if (formData.budget_min && formData.budget_max) {
      return `₹${Number(formData.budget_min).toLocaleString('en-IN')} – ₹${Number(formData.budget_max).toLocaleString('en-IN')}`;
    }
    if (formData.budget_min) {
      return `Starting from ₹${Number(formData.budget_min).toLocaleString('en-IN')}`;
    }
    if (formData.budget_max) {
      return `Up to ₹${Number(formData.budget_max).toLocaleString('en-IN')}`;
    }
    return 'Flexible / Need Stylist Guidance';
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="border-b border-stone-200 pb-4">
        <h3 className="font-serif text-xl text-forest-950 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-forest-900" />
          <span>Review Your Custom Request</span>
        </h3>
        <p className="text-xs text-stone-500 font-sans mt-0.5">
          Please verify your details before submitting. You can click "Edit" on any section to make quick adjustments.
        </p>
      </div>

      {/* Server Error Alert */}
      {serverError && (
        <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl flex items-start gap-3 text-xs text-rose-800 font-sans">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold block">{serverError.message || 'Submission failed'}</span>
            {serverError.errors && Array.isArray(serverError.errors) && serverError.errors.length > 0 && (
              <ul className="mt-1 space-y-0.5 list-disc list-inside text-[11px] text-rose-700">
                {serverError.errors.map((err, i) => (
                  <li key={i}>{typeof err === 'string' ? err : err.message || err.field}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {/* Summary Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Card 1: Contact Details */}
        <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-xs relative">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-serif text-xs font-semibold text-forest-950 uppercase tracking-wider flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-forest-900" />
              <span>Contact Profile</span>
            </h4>
            <button
              type="button"
              onClick={() => onGoToStep(1)}
              className="text-xs font-sans text-forest-900 hover:text-gold-dark font-semibold flex items-center gap-1"
            >
              <Edit3 className="w-3 h-3" />
              <span>Edit</span>
            </button>
          </div>

          <div className="space-y-1.5 text-xs font-sans text-stone-700">
            <div>
              <span className="text-stone-400">Name:</span> <strong className="text-forest-950">{formData.name}</strong>
            </div>
            <div>
              <span className="text-stone-400">WhatsApp / Phone:</span> {formData.phone}
            </div>
            {formData.email && (
              <div>
                <span className="text-stone-400">Email:</span> {formData.email}
              </div>
            )}
            {formData.city && (
              <div>
                <span className="text-stone-400">City:</span> {formData.city}
              </div>
            )}
          </div>
        </div>

        {/* Card 2: Outfit & Category */}
        <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-xs relative">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-serif text-xs font-semibold text-forest-950 uppercase tracking-wider flex items-center gap-1.5">
              <Scissors className="w-3.5 h-3.5 text-forest-900" />
              <span>Outfit & Occasion</span>
            </h4>
            <button
              type="button"
              onClick={() => onGoToStep(1)}
              className="text-xs font-sans text-forest-900 hover:text-gold-dark font-semibold flex items-center gap-1"
            >
              <Edit3 className="w-3 h-3" />
              <span>Edit</span>
            </button>
          </div>

          <div className="space-y-1.5 text-xs font-sans text-stone-700">
            {productContext && (
              <div className="text-[11px] text-forest-900 font-semibold bg-forest-50 p-1.5 rounded">
                ✦ Based on: {productContext.name}
              </div>
            )}
            <div>
              <span className="text-stone-400">Garment Type:</span>{' '}
              <strong className="text-forest-950">
                {formData.clothing_type === 'Custom / Other' && formData.custom_clothing_type
                  ? formData.custom_clothing_type
                  : formData.clothing_type}
              </strong>
            </div>
            <div>
              <span className="text-stone-400">Department:</span>{' '}
              <span className="capitalize">{formData.gender || "Women's Couture"}</span>
            </div>
            {formData.occasion && (
              <div>
                <span className="text-stone-400">Occasion:</span> {formData.occasion}
              </div>
            )}
          </div>
        </div>

        {/* Card 3: Style & Fabric */}
        <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-xs relative">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-serif text-xs font-semibold text-forest-950 uppercase tracking-wider flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-forest-900" />
              <span>Fabric & Budget</span>
            </h4>
            <button
              type="button"
              onClick={() => onGoToStep(2)}
              className="text-xs font-sans text-forest-900 hover:text-gold-dark font-semibold flex items-center gap-1"
            >
              <Edit3 className="w-3 h-3" />
              <span>Edit</span>
            </button>
          </div>

          <div className="space-y-1.5 text-xs font-sans text-stone-700">
            <div>
              <span className="text-stone-400">Preferred Fabric:</span>{' '}
              {formData.preferred_fabric || 'To be discussed with designer'}
            </div>
            <div>
              <span className="text-stone-400">Color Palette:</span>{' '}
              {formData.preferred_color || 'Open to suggestions'}
            </div>
            <div>
              <span className="text-stone-400">Quantity:</span>{' '}
              {formData.quantity} {formData.quantity > 1 ? 'Outfits' : 'Outfit'}
            </div>
            <div>
              <span className="text-stone-400">Budget Range:</span>{' '}
              <strong className="text-forest-950">{getBudgetText()}</strong>
            </div>
            {formData.additional_requirements && (
              <div className="pt-1 text-[11px] text-stone-600 border-t border-stone-100 italic">
                "{formData.additional_requirements}"
              </div>
            )}
          </div>
        </div>

        {/* Card 4: Measurements & Delivery */}
        <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-xs relative">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-serif text-xs font-semibold text-forest-950 uppercase tracking-wider flex items-center gap-1.5">
              <Ruler className="w-3.5 h-3.5 text-forest-900" />
              <span>Fitting & Delivery</span>
            </h4>
            <button
              type="button"
              onClick={() => onGoToStep(3)}
              className="text-xs font-sans text-forest-900 hover:text-gold-dark font-semibold flex items-center gap-1"
            >
              <Edit3 className="w-3 h-3" />
              <span>Edit</span>
            </button>
          </div>

          <div className="space-y-1.5 text-xs font-sans text-stone-700">
            <div>
              <span className="text-stone-400">Measurement Mode:</span>{' '}
              <strong className="text-forest-950">
                {getMeasurementModeLabel(formData.measurement_mode)}
              </strong>
            </div>

            {formData.delivery_location && (
              <div>
                <span className="text-stone-400">Delivery Address:</span> {formData.delivery_location}
              </div>
            )}

            {formData.required_delivery_date && (
              <div>
                <span className="text-stone-400">Target Date:</span>{' '}
                {new Date(formData.required_delivery_date).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Card 5: Attached Reference Images */}
      <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-xs">
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-serif text-xs font-semibold text-forest-950 uppercase tracking-wider flex items-center gap-1.5">
            <FileImage className="w-3.5 h-3.5 text-forest-900" />
            <span>Reference Photos ({files.length})</span>
          </h4>
          <button
            type="button"
            onClick={() => onGoToStep(4)}
            className="text-xs font-sans text-forest-900 hover:text-gold-dark font-semibold flex items-center gap-1"
          >
            <Edit3 className="w-3 h-3" />
            <span>Edit</span>
          </button>
        </div>

        {files.length > 0 ? (
          <div className="flex flex-wrap gap-2.5">
            {files.map((file, idx) => (
              <div
                key={idx}
                className="inline-flex items-center gap-2 bg-stone-50 px-3 py-1.5 rounded-lg border border-stone-200 text-xs font-sans text-stone-700"
              >
                <FileImage className="w-3.5 h-3.5 text-forest-900 shrink-0" />
                <span className="truncate max-w-[140px]">{file.name}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-stone-400 font-sans italic">
            No reference images attached. You can share screenshots on WhatsApp after submitting.
          </p>
        )}
      </div>

      {/* Reassurance Notice */}
      <div className="p-4 bg-emerald-50/70 border border-emerald-200/80 rounded-xl text-xs text-emerald-950 font-sans flex items-start gap-2.5">
        <Sparkles className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>Bespoke Consultation Guarantee:</strong> Submitting this requirement is 100% free and requires no upfront payment. Our master designer will connect with you on WhatsApp to discuss your silhouette, finalize fabric swatches, and provide an accurate quotation.
        </p>
      </div>

      {/* Submit Action Button */}
      <div className="pt-4 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onGoToStep(4)}
          className="text-xs text-stone-600 hover:text-forest-900 font-sans font-semibold order-2 sm:order-1"
        >
          ← Back to References
        </button>

        <Button
          type="button"
          onClick={onSubmit}
          disabled={loading}
          variant="primary"
          size="lg"
          icon={Sparkles}
          iconPosition="right"
          className="w-full sm:w-auto px-10 order-1 sm:order-2 shadow-md"
        >
          {loading ? 'Submitting Requirement...' : 'Submit Custom Request'}
        </Button>
      </div>
    </div>
  );
};

export default CustomRequestReview;
