import React from 'react';
import { Link } from 'react-router-dom';
import { Scissors, Sparkles, MessageCircle, ArrowRight } from 'lucide-react';
import Image from '../common/Image';
import Badge from '../common/Badge';
import { openWhatsApp } from '../../utils/whatsapp';

/**
 * Editorial Design / Product Card
 * Emphasizes custom tailoring, fabric specifications, and bespoke request actions.
 */
const ProductCard = ({ design, className = '' }) => {
  if (!design) return null;

  const handleWhatsAppEnquiry = (e) => {
    e.preventDefault();
    e.stopPropagation();
    openWhatsApp({
      type: 'design_enquiry',
      data: {
        title: design.title,
        code: design.code,
      },
    });
  };

  const primaryImage = design.images?.[0] || 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800&auto=format&fit=crop';

  return (
    <div className={`group bg-white rounded-lg border border-stone-200/80 overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col ${className}`}>
      {/* Image Container with Link */}
      <Link to={`/design/${design.slug}`} className="relative block overflow-hidden bg-stone-100">
        <Image
          src={primaryImage}
          alt={design.title}
          aspectRatio="aspect-[4/5]"
          className="group-hover:scale-105 transition-transform duration-700 ease-out"
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {design.tag && (
            <Badge variant="forest" size="xs">
              {design.tag}
            </Badge>
          )}
          {design.categoryName && (
            <span className="text-[10px] tracking-wider uppercase bg-white/90 backdrop-blur-xs text-stone-700 px-2 py-0.5 rounded font-sans font-medium">
              {design.categoryName}
            </span>
          )}
          {design.gender && (
            <span className="text-[10px] tracking-wider uppercase bg-forest-950/80 backdrop-blur-xs text-gold px-2 py-0.5 rounded font-sans font-semibold">
              {design.gender === 'women' ? "Women's" : design.gender === 'men' ? "Men's" : "Unisex"}
            </span>
          )}
        </div>

        {/* Code Watermark */}
        {design.code && (
          <div className="absolute bottom-3 right-3 z-10">
            <span className="text-[10px] font-mono tracking-widest text-white/90 bg-black/40 backdrop-blur-xs px-2 py-0.5 rounded">
              {design.code}
            </span>
          </div>
        )}

        {/* Dark subtle gradient bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      </Link>

      {/* Content Section */}
      <div className="p-5 flex flex-col flex-grow justify-between bg-white">
        <div>
          <div className="flex items-center justify-between text-[11px] text-[#8f6d08] font-sans font-semibold tracking-wider uppercase mb-1">
            <span>Bespoke Tailoring</span>
            {design.deliveryTime && <span>{design.deliveryTime.split(' ')[0]} {design.deliveryTime.split(' ')[1]}</span>}
          </div>

          <h3 className="font-serif text-lg font-normal text-forest-950 group-hover:text-forest-800 transition-colors line-clamp-1">
            <Link to={`/design/${design.slug}`}>
              {design.title}
            </Link>
          </h3>

          <p className="mt-1.5 text-xs text-stone-600 font-sans line-clamp-2 leading-relaxed">
            {design.tagline || design.description}
          </p>

          {/* Fabric Highlight */}
          {design.fabric && (
            <div className="mt-3 pt-2.5 border-t border-stone-100 flex items-center gap-1.5 text-[11px] text-stone-500">
              <span className="font-medium text-stone-700">Fabric:</span>
              <span className="truncate">{design.fabric}</span>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="mt-5 pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
          <Link
            to={`/design/${design.slug}`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-forest-900 hover:text-gold-dark transition-colors"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <button
            onClick={handleWhatsAppEnquiry}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-sm bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-medium border border-emerald-200/70 transition-colors"
            title="Inquire about customizing this outfit on WhatsApp"
          >
            <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
            <span>Customize</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
