import React, { useState, useEffect } from 'react';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import ProductCard from '../product/ProductCard';
import ProductGrid from '../product/ProductGrid';
import Button from '../common/Button';
import Loading from '../common/Loading';
import EmptyState from '../common/EmptyState';
import { getFeaturedDesigns } from '../../services/productService';
import { ArrowRight, Sparkles, RefreshCw } from 'lucide-react';

const FeaturedDesigns = () => {
  const [designs, setDesigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchFeatured = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getFeaturedDesigns(6);
      setDesigns(data || []);
    } catch (err) {
      setError('Unable to load featured designs right now.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeatured();
  }, []);

  return (
    <section className="py-20 lg:py-28 bg-[#FDFBF7] border-b border-stone-200/80">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <SectionHeading
            overline="Signature Creations"
            title="Featured Tailoring & Couture"
            subtitle="Handcrafted designs created for our patrons. Each ensemble can be customized in your preferred colorway, fabric, and silhouette."
            align="left"
            className="md:max-w-2xl"
          />

          <div className="flex items-center gap-3">
            <Button to="/collections" variant="outline" size="md" icon={ArrowRight} iconPosition="right">
              View All Designs
            </Button>
          </div>
        </div>

        {/* Content State Handling */}
        {loading ? (
          <Loading text="Loading signature creations..." variant="full" />
        ) : error ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-stone-200 p-8 max-w-md mx-auto space-y-4">
            <p className="text-xs text-stone-600 font-sans">{error}</p>
            <Button onClick={fetchFeatured} variant="primary" size="sm" icon={RefreshCw}>
              Try Again
            </Button>
          </div>
        ) : designs.length === 0 ? (
          <EmptyState
            title="No Featured Designs Yet"
            description="Our master tailors are crafting new signature pieces. Share your custom sketch with us today."
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {designs.map((design) => (
              <ProductCard key={design.id || design.slug} design={design} />
            ))}
          </div>
        )}

        {/* Editorial Bespoke Banner Callout */}
        <div className="mt-14 p-8 sm:p-10 rounded-2xl bg-gradient-to-r from-forest-950 via-forest-900 to-forest-950 text-white flex flex-col md:flex-row items-center justify-between gap-6 border border-gold/30 shadow-xl">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-[11px] uppercase tracking-[0.25em] text-gold font-sans font-semibold">
              Have A Custom Sketch Or Picture?
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif font-normal text-cream">
              Bring any design idea to life with our master karigars.
            </h3>
            <p className="text-xs sm:text-sm text-stone-300 font-sans max-w-xl">
              Upload your Pinterest photos, celebrity references, or personal sketches. We take care of fabric curation, pattern drafting, embroidery, and doorstep delivery.
            </p>
          </div>

          <Button
            to="/custom-design"
            variant="gold"
            size="lg"
            icon={Sparkles}
            iconPosition="right"
            className="shrink-0"
          >
            Start Bespoke Project
          </Button>
        </div>
      </Container>
    </section>
  );
};

export default FeaturedDesigns;
