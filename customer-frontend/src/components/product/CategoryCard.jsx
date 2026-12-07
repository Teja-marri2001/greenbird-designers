import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import Image from '../common/Image';

/**
 * Editorial Category Card
 * Displays category with dark gradient overlays, gold accent text and smooth hover scale.
 */
const CategoryCard = ({ category, variant = 'standard', className = '' }) => {
  if (!category) return null;

  const isCustomDesign = category.slug === 'custom-designs';
  const targetLink = isCustomDesign ? '/custom-design' : `/collections/${category.slug}`;

  return (
    <Link
      to={targetLink}
      className={`group relative block overflow-hidden rounded-xl bg-forest-950 shadow-md hover:shadow-2xl transition-all duration-500 editorial-card ${className}`}
    >
      {/* Background Image */}
      <div className="relative aspect-[3/4] sm:aspect-[4/5] overflow-hidden">
        <Image
          src={category.image}
          alt={category.name}
          aspectRatio="aspect-full h-full"
          className="group-hover:scale-108 transition-transform duration-700 ease-out brightness-[0.88] group-hover:brightness-95"
        />

        {/* Multi-layered Editorial Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/40 to-black/20 group-hover:via-forest-950/30 transition-all duration-500" />
      </div>

      {/* Content Container */}
      <div className="absolute inset-0 p-6 sm:p-7 flex flex-col justify-between text-white z-10">
        {/* Top Tag */}
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-gold font-sans font-semibold bg-forest-950/70 backdrop-blur-xs px-2.5 py-1 rounded-sm border border-gold/30">
            {isCustomDesign && <Sparkles className="w-3 h-3 text-gold" />}
            {category.itemCount || 'Bespoke Atelier'}
          </span>
        </div>

        {/* Bottom Details */}
        <div className="space-y-2 transform translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
          <h3 className="font-serif text-2xl sm:text-3xl font-normal text-cream group-hover:text-gold-light transition-colors">
            {category.name}
          </h3>

          <p className="text-xs sm:text-sm text-stone-300 line-clamp-2 font-sans font-normal leading-relaxed opacity-90 group-hover:opacity-100 transition-opacity">
            {category.tagline || category.description}
          </p>

          <div className="pt-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold group-hover:text-white transition-colors">
            <span>{isCustomDesign ? 'Start Custom Project' : 'Explore Designs'}</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform duration-300" />
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CategoryCard;
