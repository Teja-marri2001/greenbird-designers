import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Container from '../components/common/Container';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import Image from '../components/common/Image';
import Loading from '../components/common/Loading';
import ProductGrid from '../components/product/ProductGrid';
import { getDesignBySlug, getRelatedDesigns } from '../services/productService';
import { openWhatsApp } from '../utils/whatsapp';
import SEO from '../components/common/SEO';
import {
  Scissors,
  Sparkles,
  MessageCircle,
  CheckCircle2,
  Clock,
  Ruler,
  Layers,
  ChevronRight,
  ArrowLeft,
  Share2,
  RefreshCw,
  Palette,
} from 'lucide-react';

const DesignDetailPage = () => {
  const { slug } = useParams();
  const [design, setDesign] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const loadDesign = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getDesignBySlug(slug);
      setDesign(data);
      if (data) {
        const relData = await getRelatedDesigns(data.slug, 3);
        setRelated(relData || []);
      }
      setActiveImageIndex(0);
    } catch (err) {
      setError(err.message || `Unable to load design details.`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDesign();
  }, [slug]);

  const handleCustomizeWhatsApp = () => {
    if (!design) return;
    openWhatsApp({
      type: 'design_enquiry',
      data: {
        title: design.title,
        code: design.code,
      },
    });
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  if (loading) {
    return (
      <div className="py-24 bg-[#FDFBF7]">
        <Loading text="Loading bespoke creation..." variant="full" />
      </div>
    );
  }

  if (error || !design) {
    return (
      <div className="py-24 text-center bg-[#FDFBF7]">
        <Container>
          <div className="max-w-md mx-auto bg-white p-8 rounded-2xl border border-stone-200 space-y-4">
            <h1 className="text-2xl font-serif text-forest-950">Design Not Found</h1>
            <p className="text-xs text-stone-600 font-sans leading-relaxed">
              {error || 'The requested design might have been updated or archived. You can always share any reference image with our tailor.'}
            </p>
            <div className="pt-2 flex items-center justify-center gap-3">
              <Button onClick={loadDesign} variant="secondary" size="sm" icon={RefreshCw}>
                Try Again
              </Button>
              <Button to="/collections" variant="primary" size="sm" icon={ArrowLeft}>
                Browse Collections
              </Button>
            </div>
          </div>
        </Container>
      </div>
    );
  }

  const images = design.images && design.images.length > 0
    ? design.images
    : ['https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1200&auto=format&fit=crop'];

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    'name': design.title || design.name,
    'description': design.description || design.short_description || `${design.title} bespoke custom tailoring at GreenBird Designers.`,
    'image': images,
    'sku': design.code,
    'brand': {
      '@type': 'Brand',
      'name': 'GreenBird Designers'
    },
    ...(design.startingPrice ? {
      'offers': {
        '@type': 'Offer',
        'priceCurrency': 'INR',
        'price': design.startingPrice,
        'availability': 'https://schema.org/InStock',
        'url': `https://greenbirddesigners.com/design/${design.slug}`
      }
    } : {})
  };

  return (
    <div className="py-8 lg:py-16 bg-[#FDFBF7]">
      <SEO
        title={`${design.title} | Luxury Bespoke Tailoring`}
        description={design.short_description || design.description || `Handcrafted ${design.title} custom made to your measurements by GreenBird Designers.`}
        canonical={`/design/${design.slug}`}
        image={images[0]}
        type="product"
        schemaJson={productSchema}
      />
      <Container>
        {/* Breadcrumb & Meta */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <nav className="flex items-center gap-2 text-xs text-stone-500 font-sans">
            <Link to="/" className="hover:text-forest-900 transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/collections" className="hover:text-forest-900 transition-colors">Collections</Link>
            {design.categorySlug && (
              <>
                <ChevronRight className="w-3.5 h-3.5" />
                <Link to={`/collections/${design.categorySlug}`} className="hover:text-forest-900 transition-colors">
                  {design.categoryName}
                </Link>
              </>
            )}
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-forest-950 font-semibold truncate max-w-[200px] sm:max-w-none">
              {design.title}
            </span>
          </nav>

          <button
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 text-xs text-stone-600 hover:text-forest-900 font-sans bg-white px-3 py-1.5 rounded-full border border-stone-200 shadow-2xs transition-colors"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{copied ? 'Link Copied!' : 'Share Design'}</span>
          </button>
        </div>

        {/* Main Product / Design View */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Image Gallery */}
          <div className="lg:col-span-7 space-y-4">
            {/* Primary Featured Image */}
            <div className="relative rounded-2xl overflow-hidden bg-stone-100 shadow-lg border border-stone-200/90 aspect-[4/5]">
              <Image
                src={images[activeImageIndex]}
                alt={design.title}
                aspectRatio="aspect-[4/5]"
                priority
              />

              {/* Floating Code Badge */}
              <div className="absolute top-4 left-4 z-10">
                <span className="text-xs font-mono font-semibold tracking-wider text-forest-950 bg-white/95 backdrop-blur-xs px-3 py-1 rounded shadow-xs border border-stone-200">
                  {design.code}
                </span>
              </div>
            </div>

            {/* Thumbnail Strip */}
            {images.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-20 h-24 rounded-lg overflow-hidden border-2 transition-all flex-shrink-0 ${
                      activeImageIndex === idx
                        ? 'border-forest-900 ring-2 ring-forest-900/20'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Specification & Bespoke Customization Details */}
          <div className="lg:col-span-5 space-y-6">
            {/* Header Badges */}
            <div className="flex flex-wrap items-center gap-2">
              {design.tag && <Badge variant="forest">{design.tag}</Badge>}
              {design.gender && (
                <span className="text-xs tracking-wider uppercase bg-forest-900 text-gold px-2.5 py-1 rounded font-sans font-semibold">
                  {design.gender === 'women' ? "Women's Collection" : design.gender === 'men' ? "Men's Collection" : "Unisex"}
                </span>
              )}
              <Badge variant="gold">Bespoke Custom Stitch</Badge>
              {design.isFeatured && <Badge variant="forestSoft">Featured Selection</Badge>}
            </div>

            {/* Title & Tagline */}
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif text-forest-950 font-normal leading-snug">
                {design.title}
              </h1>
              {design.tagline && (
                <p className="mt-2 text-sm text-[#8f6d08] font-serif italic">
                  {design.tagline}
                </p>
              )}
            </div>

            {/* Narrative Description */}
            <p className="text-xs sm:text-sm text-stone-600 font-sans leading-relaxed">
              {design.description}
            </p>

            {/* Price Note if startingPrice available */}
            {design.startingPrice && (
              <div className="p-4 bg-emerald-50/60 rounded-xl border border-emerald-200/80 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-sans font-semibold tracking-wider text-emerald-900 block">
                    Estimated Starting Price
                  </span>
                  <span className="text-xl font-serif font-bold text-forest-950">
                    ₹{design.startingPrice.toLocaleString('en-IN')}
                  </span>
                </div>
                <span className="text-[11px] text-stone-500 font-sans text-right max-w-[150px]">
                  *Varies by fabric choice & embroidery density
                </span>
              </div>
            )}

            {/* Key Atelier Specifications */}
            <div className="p-5 bg-[#FAF6EE] rounded-xl border border-stone-200 space-y-3 text-xs font-sans">
              {design.fabric && (
                <div className="flex items-start gap-3">
                  <Layers className="w-4 h-4 text-forest-900 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-forest-950 block">Fabric Specification:</span>
                    <span className="text-stone-600">{design.fabric}</span>
                  </div>
                </div>
              )}

              {design.colors && design.colors.length > 0 && (
                <div className="flex items-start gap-3 pt-2 border-t border-stone-200/80">
                  <Palette className="w-4 h-4 text-forest-900 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-forest-950 block">Sample Color Options:</span>
                    <span className="text-stone-600">{design.colors.join(', ')}</span>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-3 pt-2 border-t border-stone-200/80">
                <Clock className="w-4 h-4 text-forest-900 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-forest-950 block">Tailoring & Delivery Timeline:</span>
                  <span className="text-stone-600">{design.deliveryTime}</span>
                </div>
              </div>
            </div>

            {/* Customization Options */}
            {design.customizationOptions && design.customizationOptions.length > 0 && (
              <div className="space-y-2">
                <span className="text-xs font-sans font-bold uppercase tracking-wider text-forest-950 flex items-center gap-1.5">
                  <Ruler className="w-3.5 h-3.5 text-forest-900" />
                  <span>How We Can Customize This For You:</span>
                </span>
                <ul className="space-y-1.5 text-xs text-stone-600 font-sans">
                  {design.customizationOptions.map((opt, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{opt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Action CTA Buttons */}
            <div className="space-y-3 pt-4 border-t border-stone-200">
              <Button
                onClick={handleCustomizeWhatsApp}
                variant="whatsapp"
                size="lg"
                fullWidth
                icon={MessageCircle}
              >
                Discuss & Customize on WhatsApp
              </Button>

              <Button
                to={`/custom-design?productId=${design.id}&slug=${design.slug}&name=${encodeURIComponent(design.name || design.title || '')}`}
                variant="primary"
                size="lg"
                fullWidth
                icon={Sparkles}
                iconPosition="right"
              >
                Share Custom Measurements & Specs
              </Button>

              <p className="text-[11px] text-center text-stone-500 font-sans">
                ✦ 100% made to order. No payment required to discuss requirements.
              </p>
            </div>
          </div>
        </div>

        {/* Related Designs Section */}
        {related.length > 0 && (
          <div className="mt-24 pt-12 border-t border-stone-200">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-[#8f6d08] font-sans font-semibold">
                  Complementary Creations
                </span>
                <h2 className="text-2xl font-serif text-forest-950 mt-1">
                  You Might Also Like
                </h2>
              </div>
              {design.categorySlug && (
                <Link
                  to={`/collections/${design.categorySlug}`}
                  className="text-xs font-semibold text-forest-900 hover:text-gold-dark transition-colors"
                >
                  View all in {design.categoryName} →
                </Link>
              )}
            </div>

            <ProductGrid designs={related} columns={3} />
          </div>
        )}
      </Container>
    </div>
  );
};

export default DesignDetailPage;
