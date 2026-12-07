import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Container from '../components/common/Container';
import Button from '../components/common/Button';
import CustomRequestProgress from '../components/customRequest/CustomRequestProgress';
import CustomRequestStepIdea from '../components/customRequest/CustomRequestStepIdea';
import CustomRequestStepStyle from '../components/customRequest/CustomRequestStepStyle';
import CustomRequestStepMeasurements from '../components/customRequest/CustomRequestStepMeasurements';
import CustomRequestStepImages from '../components/customRequest/CustomRequestStepImages';
import CustomRequestReview from '../components/customRequest/CustomRequestReview';
import CustomRequestSuccess from '../components/customRequest/CustomRequestSuccess';
import { openWhatsApp } from '../utils/whatsapp';
import { submitCustomRequest } from '../services/customRequestService';
import SEO from '../components/common/SEO';
import {
  Sparkles,
  Scissors,
  MessageCircle,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Headphones,
} from 'lucide-react';

const INITIAL_FORM_DATA = {
  name: '',
  phone: '',
  email: '',
  city: '',
  gender: 'womens',
  clothing_type: '',
  custom_clothing_type: '',
  occasion: '',
  preferred_fabric: '',
  preferred_color: '',
  quantity: 1,
  budget_min: '',
  budget_max: '',
  additional_requirements: '',
  measurement_mode: 'help_needed',
  measurements: {
    bust: '',
    waist: '',
    hip: '',
    shoulder: '',
    sleeve_length: '',
    garment_length: '',
    fit_notes: '',
  },
  delivery_location: '',
  required_delivery_date: '',
  product_id: null,
};

const CustomDesignPage = () => {
  const [searchParams] = useSearchParams();

  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [files, setFiles] = useState([]);
  const [productContext, setProductContext] = useState(null);

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);

  // Initialize product context from URL parameters if available
  useEffect(() => {
    const prodId = searchParams.get('productId');
    const prodName = searchParams.get('name');
    const prodSlug = searchParams.get('slug');

    if (prodId && prodName) {
      setProductContext({
        id: prodId,
        name: decodeURIComponent(prodName),
        slug: prodSlug || '',
      });
      setFormData((prev) => ({
        ...prev,
        product_id: parseInt(prodId, 10),
        clothing_type: prev.clothing_type || decodeURIComponent(prodName).split(' ')[0] || 'Custom / Other',
        additional_requirements: prev.additional_requirements || `Customization inspired by: "${decodeURIComponent(prodName)}"`,
      }));
    }
  }, [searchParams]);

  // Generic input change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear field-level error on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleClothingTypeSelect = (type) => {
    setFormData((prev) => ({
      ...prev,
      clothing_type: type,
      custom_clothing_type: type === 'Custom / Other' ? prev.custom_clothing_type : '',
    }));
    if (errors.clothing_type) {
      setErrors((prev) => ({ ...prev, clothing_type: null }));
    }
  };

  const handleFabricSelect = (fabric) => {
    setFormData((prev) => ({ ...prev, preferred_fabric: fabric }));
  };

  const handleBudgetPresetSelect = (preset) => {
    setFormData((prev) => ({
      ...prev,
      budget_min: preset.min !== '' ? String(preset.min) : '',
      budget_max: preset.max !== '' ? String(preset.max) : '',
    }));
    if (errors.budget_max) {
      setErrors((prev) => ({ ...prev, budget_max: null }));
    }
  };

  const handleMeasurementChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      measurements: {
        ...prev.measurements,
        [field]: value,
      },
    }));
  };

  const handleMeasurementModeSelect = (mode) => {
    setFormData((prev) => ({ ...prev, measurement_mode: mode }));
  };

  const handleFilesChange = (updatedFiles) => {
    setFiles(updatedFiles);
    if (errors.images) {
      setErrors((prev) => ({ ...prev, images: null }));
    }
  };

  const handleClearProductContext = () => {
    setProductContext(null);
    setFormData((prev) => ({ ...prev, product_id: null }));
  };

  // Client-Side Step Validation
  const validateStep = (stepNumber) => {
    const newErrors = {};

    if (stepNumber === 1) {
      if (!formData.name || formData.name.trim().length < 2) {
        newErrors.name = 'Please enter your full name';
      }

      // Phone validation (10 digits or international)
      const cleanPhone = (formData.phone || '').replace(/\D/g, '');
      if (!formData.phone || cleanPhone.length < 10) {
        newErrors.phone = 'Please enter a valid 10-digit mobile number';
      }

      if (formData.email && formData.email.trim().length > 0) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email.trim())) {
          newErrors.email = 'Please enter a valid email address';
        }
      }

      const activeClothingType =
        formData.clothing_type === 'Custom / Other'
          ? formData.custom_clothing_type
          : formData.clothing_type;

      if (!activeClothingType || activeClothingType.trim().length === 0) {
        newErrors.clothing_type = 'Please select or specify an outfit type';
      }
    }

    if (stepNumber === 2) {
      const min = parseFloat(formData.budget_min);
      const max = parseFloat(formData.budget_max);
      if (!isNaN(min) && !isNaN(max) && min > max) {
        newErrors.budget_max = 'Maximum budget cannot be less than minimum budget';
      }
      if (formData.quantity < 1) {
        newErrors.quantity = 'Quantity must be at least 1';
      }
    }

    if (stepNumber === 3) {
      if (formData.required_delivery_date) {
        const targetDate = new Date(formData.required_delivery_date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (targetDate < today) {
          newErrors.required_delivery_date = 'Target delivery date cannot be in the past';
        }
      }
    }

    if (stepNumber === 4) {
      if (files.length > 3) {
        newErrors.images = 'Maximum 3 images are allowed.';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (validateStep(currentStep)) {
      setServerError(null);
      setCurrentStep((prev) => Math.min(prev + 1, 5));
      window.scrollTo({ top: 120, behavior: 'smooth' });
    }
  };

  const handlePrevStep = () => {
    setServerError(null);
    setCurrentStep((prev) => Math.max(prev - 1, 1));
    window.scrollTo({ top: 120, behavior: 'smooth' });
  };

  const handleGoToStep = (stepNumber) => {
    setServerError(null);
    setCurrentStep(stepNumber);
    window.scrollTo({ top: 120, behavior: 'smooth' });
  };

  // Submit Custom Request Handler
  const handleSubmit = async () => {
    if (!validateStep(1) || !validateStep(2) || !validateStep(3) || !validateStep(4)) {
      setCurrentStep(1);
      return;
    }

    setLoading(true);
    setServerError(null);

    try {
      const data = new FormData();

      // Resolved clothing type
      const finalClothingType =
        formData.clothing_type === 'Custom / Other' && formData.custom_clothing_type
          ? formData.custom_clothing_type.trim()
          : (formData.clothing_type || 'Custom Outfit').trim();

      data.append('name', formData.name.trim());
      data.append('phone', formData.phone.trim());
      if (formData.email) data.append('email', formData.email.trim());
      if (formData.city) data.append('city', formData.city.trim());
      if (formData.gender) data.append('gender', formData.gender);
      data.append('clothing_type', finalClothingType);
      if (formData.occasion) data.append('occasion', formData.occasion.trim());
      if (formData.preferred_fabric) data.append('preferred_fabric', formData.preferred_fabric.trim());
      if (formData.preferred_color) data.append('preferred_color', formData.preferred_color.trim());
      data.append('quantity', String(formData.quantity || 1));
      if (formData.budget_min) data.append('budget_min', String(formData.budget_min));
      if (formData.budget_max) data.append('budget_max', String(formData.budget_max));
      if (formData.delivery_location) data.append('delivery_location', formData.delivery_location.trim());
      if (formData.required_delivery_date) data.append('required_delivery_date', formData.required_delivery_date);
      if (formData.additional_requirements) data.append('additional_requirements', formData.additional_requirements.trim());
      if (formData.product_id) data.append('product_id', String(formData.product_id));

      // Measurements payload
      const measurementPayload = {
        mode: formData.measurement_mode,
        ...(formData.measurement_mode === 'enter_now' ? formData.measurements : {}),
      };
      data.append('measurements', JSON.stringify(measurementPayload));

      // Append files (field name 'images')
      files.forEach((file) => {
        data.append('images', file);
      });

      const response = await submitCustomRequest(data);
      const resData = response.data || response;

      setSubmissionResult(resData);
      setSubmitted(true);
      window.scrollTo({ top: 100, behavior: 'smooth' });
    } catch (err) {
      console.error('Custom request submission error:', err);
      setServerError({
        message: err.message || 'Something went wrong while submitting your request. Please try again.',
        errors: err.errors || [],
      });
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM_DATA);
    setFiles([]);
    setErrors({});
    setServerError(null);
    setSubmitted(false);
    setSubmissionResult(null);
    setCurrentStep(1);
    window.scrollTo({ top: 100, behavior: 'smooth' });
  };

  const handleDirectWhatsApp = () => {
    openWhatsApp({
      type: 'custom_design',
      data: {
        occasion: formData.occasion || 'Custom Tailoring Request',
        fabric: formData.preferred_fabric,
        budget: formData.budget_max ? `Up to ₹${formData.budget_max}` : 'To be discussed',
      },
    });
  };

  return (
    <div className="py-12 lg:py-20 bg-[#FDFBF7] min-h-[85vh]">
      <SEO
        title="Custom Design & Bespoke Tailoring Consultation | You Imagine It. We Stitch It."
        description="Commission a bespoke Indian outfit tailored to your measurements. Upload reference photos, choose fabric, specify details, and get a handcrafted creation from GreenBird Designers."
        canonical="/custom-design"
        schemaJson={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          'name': 'Bespoke Tailoring & Custom Indian Couture Consultation',
          'provider': {
            '@type': 'Organization',
            'name': 'GreenBird Designers',
            'url': 'https://greenbirddesigners.com'
          },
          'serviceType': 'Custom Tailoring and Fashion Design',
          'description': 'Handcrafted bridal lehengas, sherwanis, bandhgalas, and celebration wear tailored to customer specifications.'
        }}
      />
      <Container>
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest-900 text-gold text-xs font-sans tracking-wide shadow-xs">
            <Sparkles className="w-3.5 h-3.5" />
            <span className="uppercase tracking-[0.2em] font-semibold text-[10px]">
              Bespoke Atelier Consultation
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-forest-950 font-normal leading-tight">
            You Imagine It. We Stitch It.
          </h1>

          <p className="text-stone-600 font-sans text-xs sm:text-sm lg:text-base leading-relaxed max-w-2xl mx-auto">
            Share your sketches, mood boards, fabric desires, or upcoming event dates. Our master tailors and artisans craft every outfit to your exact measurements.
          </p>
        </div>

        {/* State: Submitted Success */}
        {submitted ? (
          <CustomRequestSuccess
            result={submissionResult}
            formData={formData}
            onReset={handleReset}
          />
        ) : (
          /* State: Multi-Step Request Experience */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Reassurance Guide & Fast WhatsApp Option */}
            <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-28 order-2 lg:order-1">
              {/* WhatsApp Fast Concierge Card */}
              <div className="p-6 rounded-2xl bg-forest-950 text-white border border-gold/30 shadow-lg space-y-4">
                <div className="flex items-center gap-2 text-gold text-xs font-semibold uppercase tracking-widest">
                  <MessageCircle className="w-4 h-4" />
                  <span>Prefer Direct Chat?</span>
                </div>
                <h3 className="font-serif text-xl text-cream font-normal leading-snug">
                  Chat with Our Master Designer on WhatsApp
                </h3>
                <p className="text-xs text-stone-300 font-sans leading-relaxed">
                  Send sketches, Pinterest mood boards, or voice notes directly to our styling concierge for instant guidance.
                </p>
                <Button
                  onClick={handleDirectWhatsApp}
                  variant="whatsapp"
                  size="md"
                  fullWidth
                  icon={MessageCircle}
                >
                  Chat on WhatsApp
                </Button>
              </div>

              {/* Atelier Promise Card */}
              <div className="p-6 rounded-2xl bg-[#FAF6EE] border border-stone-200/90 space-y-4">
                <h3 className="font-serif text-sm text-forest-950 font-semibold flex items-center gap-2 uppercase tracking-wider">
                  <Scissors className="w-4 h-4 text-forest-900" />
                  <span>The GreenBird Atelier Process</span>
                </h3>
                <ul className="space-y-3 text-xs text-stone-600 font-sans">
                  <li className="flex items-start gap-2.5">
                    <span className="text-gold-dark font-bold mt-0.5">✦</span>
                    <div>
                      <strong className="text-forest-950 block">Design Discussion:</strong>
                      We refine silhouettes, neckline cuts, and embroidery placements with you.
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-gold-dark font-bold mt-0.5">✦</span>
                    <div>
                      <strong className="text-forest-950 block">Pure Artisanal Fabrics:</strong>
                      Banarasi Katan, Pure Raw Silk, Velvet, Organza, or Georgette swatches.
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-gold-dark font-bold mt-0.5">✦</span>
                    <div>
                      <strong className="text-forest-950 block">Flawless Tailored Fit:</strong>
                      Guidance via WhatsApp video call or your exact custom measurements.
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Column: Multi-Step Interactive Form */}
            <div className="lg:col-span-8 bg-white p-6 sm:p-10 rounded-2xl border border-stone-200/90 shadow-sm order-1 lg:order-2">
              {/* Step Progress Tracker */}
              <CustomRequestProgress
                currentStep={currentStep}
                onStepClick={(step) => {
                  if (step < currentStep) handleGoToStep(step);
                }}
              />

              {/* Step 1: Idea & Contact */}
              {currentStep === 1 && (
                <CustomRequestStepIdea
                  formData={formData}
                  errors={errors}
                  onChange={handleChange}
                  onClothingTypeSelect={handleClothingTypeSelect}
                  productContext={productContext}
                  onClearProductContext={handleClearProductContext}
                />
              )}

              {/* Step 2: Style & Budget */}
              {currentStep === 2 && (
                <CustomRequestStepStyle
                  formData={formData}
                  errors={errors}
                  onChange={handleChange}
                  onFabricSelect={handleFabricSelect}
                  onBudgetPresetSelect={handleBudgetPresetSelect}
                />
              )}

              {/* Step 3: Measurements & Delivery */}
              {currentStep === 3 && (
                <CustomRequestStepMeasurements
                  formData={formData}
                  errors={errors}
                  onChange={handleChange}
                  onMeasurementChange={handleMeasurementChange}
                  onMeasurementModeSelect={handleMeasurementModeSelect}
                />
              )}

              {/* Step 4: Reference Images */}
              {currentStep === 4 && (
                <CustomRequestStepImages
                  files={files}
                  onFilesChange={handleFilesChange}
                  errors={errors}
                />
              )}

              {/* Step 5: Review & Submit */}
              {currentStep === 5 && (
                <CustomRequestReview
                  formData={formData}
                  files={files}
                  productContext={productContext}
                  onGoToStep={handleGoToStep}
                  onSubmit={handleSubmit}
                  loading={loading}
                  serverError={serverError}
                />
              )}

              {/* Navigation Actions for Steps 1 - 4 */}
              {currentStep < 5 && (
                <div className="pt-8 mt-8 border-t border-stone-200 flex items-center justify-between gap-4">
                  {currentStep > 1 ? (
                    <button
                      type="button"
                      onClick={handlePrevStep}
                      className="inline-flex items-center gap-1.5 text-xs text-stone-600 hover:text-forest-900 font-sans font-semibold py-2 px-3 rounded-lg hover:bg-stone-50 transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Previous Step</span>
                    </button>
                  ) : (
                    <div className="text-[11px] text-stone-400 font-sans">
                      ✦ Step 1 of 5
                    </div>
                  )}

                  <Button
                    type="button"
                    onClick={handleNextStep}
                    variant="primary"
                    size="md"
                    icon={ArrowRight}
                    iconPosition="right"
                    className="px-8 shadow-xs"
                  >
                    Continue to {currentStep === 1 ? 'Style' : currentStep === 2 ? 'Measurements' : currentStep === 3 ? 'References' : 'Review'}
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}
      </Container>
    </div>
  );
};

export default CustomDesignPage;
