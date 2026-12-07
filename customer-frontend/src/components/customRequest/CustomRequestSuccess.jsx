import React from 'react';
import { CheckCircle2, MessageCircle, ArrowRight, Sparkles, Copy, Check } from 'lucide-react';
import Button from '../common/Button';
import { openWhatsApp } from '../../utils/whatsapp';

const CustomRequestSuccess = ({ result, formData, onReset }) => {
  const [copied, setCopied] = React.useState(false);

  const referenceNumber = result?.reference_number || result?.referenceId || 'GBD-REF-PENDING';

  const handleWhatsAppChat = () => {
    openWhatsApp({
      type: 'custom_request_submitted',
      data: {
        referenceNumber,
      },
    });
  };

  const handleCopyRef = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(referenceNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 sm:p-12 rounded-2xl border border-stone-200/90 shadow-xl text-center space-y-6 animate-fade-in">
      {/* Success Icon */}
      <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-xs">
        <CheckCircle2 className="w-9 h-9 stroke-[2.2]" />
      </div>

      {/* Main Title & Reference Box */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 bg-[#FAF6EE] px-4 py-1.5 rounded-full border border-gold/40">
          <span className="text-[11px] font-sans font-semibold text-stone-500 uppercase tracking-widest">
            Request Reference:
          </span>
          <span className="text-xs font-mono font-bold text-forest-950 tracking-wider">
            {referenceNumber}
          </span>
          <button
            type="button"
            onClick={handleCopyRef}
            className="text-stone-400 hover:text-forest-900 transition-colors ml-1"
            title="Copy reference code"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        </div>

        <h2 className="text-2xl sm:text-3xl font-serif text-forest-950 font-normal leading-tight">
          Your Requirement Has Been Received!
        </h2>

        <p className="text-stone-600 text-xs sm:text-sm font-sans max-w-md mx-auto leading-relaxed">
          Thank you, <strong className="text-forest-950">{formData?.name || 'Customer'}</strong>. Our master concierge and styling atelier are reviewing your bespoke specifications.
        </p>
      </div>

      {/* Submission Snapshot */}
      <div className="p-4 sm:p-5 bg-[#FAF6EE] rounded-xl border border-stone-200 text-left space-y-2 text-xs text-stone-700 font-sans">
        <div className="font-semibold text-forest-950 border-b border-stone-200/80 pb-1.5 flex items-center justify-between">
          <span>Requirement Snapshot</span>
          <span className="text-[10px] font-mono text-emerald-700 font-bold uppercase">Status: Received</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs">
          <div>
            <span className="text-stone-400">Garment Type:</span>{' '}
            <strong className="text-forest-950">
              {formData?.clothing_type === 'Custom / Other' && formData?.custom_clothing_type
                ? formData?.custom_clothing_type
                : formData?.clothing_type || 'Custom Outfit'}
            </strong>
          </div>
          <div>
            <span className="text-stone-400">Occasion:</span>{' '}
            <span>{formData?.occasion || 'Special Celebration'}</span>
          </div>
          <div>
            <span className="text-stone-400">Fabric Preference:</span>{' '}
            <span>{formData?.preferred_fabric || 'To be finalized'}</span>
          </div>
          <div>
            <span className="text-stone-400">Phone / WhatsApp:</span>{' '}
            <span>{formData?.phone}</span>
          </div>
        </div>
      </div>

      {/* Next Step Guidance */}
      <div className="p-4 bg-forest-950 text-white rounded-xl text-left space-y-2 border border-gold/30">
        <h4 className="font-serif text-sm text-gold flex items-center gap-1.5">
          <Sparkles className="w-4 h-4" />
          <span>What Happens Next?</span>
        </h4>
        <p className="text-xs text-stone-300 font-sans leading-relaxed">
          Our design team will review your requirements and contact you on WhatsApp to discuss sketches, fabric options, measurements, and a detailed timeline.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
        <Button
          onClick={handleWhatsAppChat}
          variant="whatsapp"
          size="md"
          icon={MessageCircle}
          className="w-full sm:w-auto shadow-md"
        >
          Continue on WhatsApp
        </Button>

        <Button
          to="/collections"
          variant="outline"
          size="md"
          icon={ArrowRight}
          iconPosition="right"
          className="w-full sm:w-auto"
        >
          Browse Collections
        </Button>

        <button
          type="button"
          onClick={onReset}
          className="text-xs text-stone-500 hover:text-forest-900 underline font-sans pt-2 sm:pt-0"
        >
          Submit Another Design Idea
        </button>
      </div>
    </div>
  );
};

export default CustomRequestSuccess;
