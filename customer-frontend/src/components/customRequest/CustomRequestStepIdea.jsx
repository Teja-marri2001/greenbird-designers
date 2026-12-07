import React from 'react';
import { Sparkles, X, User, Phone, Mail, MapPin, Tag } from 'lucide-react';

const CLOTHING_TYPES = [
  'Lehenga',
  'Saree Blouse',
  'Anarkali',
  'Salwar Suit',
  'Kurta Set',
  'Gown',
  'Sherwani',
  'Kurta',
  'Jacket',
  'Shirt',
  'Trousers',
  'Custom / Other',
];

const GENDERS = [
  { value: 'womens', label: "Women's Couture" },
  { value: 'mens', label: "Men's Sartorial" },
  { value: 'couple', label: "Couple Set" },
  { value: 'kids', label: "Kids Festive" },
];

const CustomRequestStepIdea = ({
  formData,
  errors,
  onChange,
  onClothingTypeSelect,
  productContext,
  onClearProductContext,
}) => {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Product Context Banner */}
      {productContext && (
        <div className="p-4 bg-forest-900 text-white rounded-xl border border-gold/40 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-forest-800 text-gold flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-widest text-gold font-sans font-semibold block">
                Customizing Selected Design
              </span>
              <h4 className="text-sm font-serif font-medium text-cream">
                {productContext.name}
              </h4>
            </div>
          </div>

          <button
            type="button"
            onClick={onClearProductContext}
            className="text-stone-400 hover:text-white p-1 rounded-full transition-colors"
            title="Clear product reference"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* 1. Contact Information */}
      <div>
        <div className="mb-4">
          <h3 className="font-serif text-lg text-forest-950 flex items-center gap-2">
            <User className="w-4 h-4 text-forest-900" />
            <span>1. Your Contact Details</span>
          </h3>
          <p className="text-xs text-stone-500 font-sans mt-0.5">
            We will connect with you on WhatsApp / Phone to discuss sketches and swatches.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Name */}
          <div>
            <label className="block text-xs font-sans font-semibold text-stone-700 mb-1.5">
              Full Name <span className="text-rose-600">*</span>
            </label>
            <div className="relative">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={onChange}
                placeholder="e.g. Radhika Sharma"
                className={`w-full px-3.5 py-2.5 text-xs font-sans border rounded-lg focus:ring-2 focus:ring-forest-900/20 focus:border-forest-900 transition-all ${
                  errors.name ? 'border-rose-500 bg-rose-50/20' : 'border-stone-300 bg-white'
                }`}
              />
            </div>
            {errors.name && <p className="text-[11px] text-rose-600 font-sans mt-1">{errors.name}</p>}
          </div>

          {/* WhatsApp Phone */}
          <div>
            <label className="block text-xs font-sans font-semibold text-stone-700 mb-1.5">
              WhatsApp / Mobile Number <span className="text-rose-600">*</span>
            </label>
            <div className="relative">
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={onChange}
                placeholder="+91 98765 43210"
                className={`w-full px-3.5 py-2.5 text-xs font-sans border rounded-lg focus:ring-2 focus:ring-forest-900/20 focus:border-forest-900 transition-all ${
                  errors.phone ? 'border-rose-500 bg-rose-50/20' : 'border-stone-300 bg-white'
                }`}
              />
            </div>
            {errors.phone && <p className="text-[11px] text-rose-600 font-sans mt-1">{errors.phone}</p>}
          </div>

          {/* Email */}
          <div>
            <label className="block text-xs font-sans font-semibold text-stone-700 mb-1.5">
              Email Address <span className="text-stone-400 font-normal">(Optional)</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={onChange}
              placeholder="radhika@example.com"
              className={`w-full px-3.5 py-2.5 text-xs font-sans border rounded-lg focus:ring-2 focus:ring-forest-900/20 focus:border-forest-900 transition-all ${
                errors.email ? 'border-rose-500 bg-rose-50/20' : 'border-stone-300 bg-white'
              }`}
            />
            {errors.email && <p className="text-[11px] text-rose-600 font-sans mt-1">{errors.email}</p>}
          </div>

          {/* City */}
          <div>
            <label className="block text-xs font-sans font-semibold text-stone-700 mb-1.5">
              City / Location <span className="text-stone-400 font-normal">(Optional)</span>
            </label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={onChange}
              placeholder="e.g. Hyderabad, Bengaluru, Mumbai, London"
              className="w-full px-3.5 py-2.5 text-xs font-sans border border-stone-300 rounded-lg focus:ring-2 focus:ring-forest-900/20 focus:border-forest-900 bg-white transition-all"
            />
          </div>
        </div>
      </div>

      {/* 2. Category & Garment Type */}
      <div className="pt-6 border-t border-stone-200">
        <div className="mb-4">
          <h3 className="font-serif text-lg text-forest-950 flex items-center gap-2">
            <Tag className="w-4 h-4 text-forest-900" />
            <span>2. What Type of Outfit Are You Imagining?</span>
          </h3>
          <p className="text-xs text-stone-500 font-sans mt-0.5">
            Select the category and silhouette that closest matches your requirement.
          </p>
        </div>

        {/* Gender / Category Selector */}
        <div className="mb-5">
          <label className="block text-xs font-sans font-semibold text-stone-700 mb-2">
            Couture Department
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {GENDERS.map((g) => (
              <button
                key={g.value}
                type="button"
                onClick={() => onChange({ target: { name: 'gender', value: g.value } })}
                className={`py-2.5 px-3 rounded-lg text-xs font-sans transition-all text-center border ${
                  formData.gender === g.value
                    ? 'border-forest-900 bg-forest-900 text-white font-semibold shadow-xs'
                    : 'border-stone-200 bg-stone-50/70 text-stone-700 hover:border-stone-400'
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>
        </div>

        {/* Clothing Type Chips */}
        <div>
          <label className="block text-xs font-sans font-semibold text-stone-700 mb-2">
            Clothing Type <span className="text-rose-600">*</span>
          </label>
          <div className="flex flex-wrap gap-2 mb-3">
            {CLOTHING_TYPES.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => onClothingTypeSelect(type)}
                className={`py-1.5 px-3.5 rounded-full text-xs font-sans transition-all border ${
                  formData.clothing_type === type
                    ? 'bg-forest-900 text-gold border-forest-900 font-semibold shadow-2xs'
                    : 'bg-white text-stone-700 border-stone-300 hover:border-forest-700'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Custom Clothing Type Input if Custom selected */}
          {formData.clothing_type === 'Custom / Other' && (
            <div className="mt-2 animate-fade-in">
              <input
                type="text"
                name="custom_clothing_type"
                value={formData.custom_clothing_type || ''}
                onChange={onChange}
                placeholder="Please describe your specific garment (e.g. Indo-Western Cape Set, Dhoti Saree...)"
                className="w-full px-3.5 py-2.5 text-xs font-sans border border-forest-900 rounded-lg focus:ring-2 focus:ring-forest-900/20 bg-white"
              />
            </div>
          )}

          {errors.clothing_type && (
            <p className="text-[11px] text-rose-600 font-sans mt-1">{errors.clothing_type}</p>
          )}
        </div>

        {/* Occasion / Event */}
        <div className="mt-5">
          <label className="block text-xs font-sans font-semibold text-stone-700 mb-1.5">
            Occasion / Event Name <span className="text-stone-400 font-normal">(Optional)</span>
          </label>
          <input
            type="text"
            name="occasion"
            value={formData.occasion}
            onChange={onChange}
            placeholder="e.g. Sister's Sangeet, Wedding Reception, Diwali Festive, Cocktail Party"
            className="w-full px-3.5 py-2.5 text-xs font-sans border border-stone-300 rounded-lg focus:ring-2 focus:ring-forest-900/20 focus:border-forest-900 bg-white transition-all"
          />
        </div>
      </div>
    </div>
  );
};

export default CustomRequestStepIdea;
