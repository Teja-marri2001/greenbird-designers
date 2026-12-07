import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Container from '../components/common/Container';
import CategoryCard from '../components/product/CategoryCard';
import ProductGrid from '../components/product/ProductGrid';
import Button from '../components/common/Button';
import Loading from '../components/common/Loading';
import EmptyState from '../components/common/EmptyState';
import { getCategories } from '../services/categoryService';
import { getDesigns } from '../services/productService';
import { Sparkles, RefreshCw, Search, ArrowRight, ShieldCheck } from 'lucide-react';
import SEO from '../components/common/SEO';

const CollectionsPage = () => {
  const [categories, setCategories] = useState([]);
  const [designs, setDesigns] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [loadingDesigns, setLoadingDesigns] = useState(true);
  const [errorCategories, setErrorCategories] = useState(null);
  const [errorDesigns, setErrorDesigns] = useState(null);
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const fetchCategories = async () => {
    setLoadingCategories(true);
    setErrorCategories(null);
    try {
      const data = await getCategories();
      setCategories(data || []);
    } catch (err) {
      setErrorCategories('Unable to load categories.');
    } finally {
      setLoadingCategories(false);
    }
  };

  const fetchDesignsList = async () => {
    setLoadingDesigns(true);
    setErrorDesigns(null);
    try {
      const params = {};
      if (selectedFilter !== 'all') {
        params.category = selectedFilter;
      }
      if (searchQuery.trim()) {
        params.search = searchQuery.trim();
      }
      const res = await getDesigns(params);
      setDesigns(res.items || []);
    } catch (err) {
      setErrorDesigns('Unable to load designs catalogue.');
    } finally {
      setLoadingDesigns(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchDesignsList();
  }, [selectedFilter, searchQuery]);

  const filterTabs = [
    { id: 'all', label: 'All Creations' },
    ...categories.map((c) => ({
      id: c.slug,
      label: c.slug === 'womens' ? "Women's Collection" : c.slug === 'mens' ? "Men's Collection" : c.name
    })),
  ];

  return (
    <div className="py-12 lg:py-20 bg-[#FDFBF7]">
      <SEO
        title="Collections & Ateliers | Men's & Women's Bespoke Portfolios"
        description="Explore GreenBird Designers bespoke portfolios. Handcrafted bridal lehengas, pure silk cocktail sarees, regal sherwanis, and bespoke bandhgala suits made to measure."
        canonical="/collections"
        schemaJson={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': 'https://greenbirddesigners.com' },
            { '@type': 'ListItem', 'position': 2, 'name': 'Collections', 'item': 'https://greenbirddesigners.com/collections' }
          ]
        }}
      />
      <Container>
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-[0.25em] text-[#8f6d08] font-sans font-semibold">
            Bespoke Portfolios
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-forest-950 font-normal mt-2">
            The Collections & Ateliers
          </h1>
          <p className="mt-4 text-stone-600 font-sans text-sm sm:text-base leading-relaxed">
            Each collection represents our dedication to handcrafted Indian embroidery, fine pure fabrics, and made-to-measure tailoring.
          </p>
        </div>

        {/* Dedicated Collection Portals: Men's Atelier & Women's Atelier */}
        <div className="mb-20 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Women's Atelier Card */}
          <div className="relative overflow-hidden rounded-2xl bg-forest-950 text-white shadow-xl border border-stone-200/40 group flex flex-col justify-between min-h-[380px] p-8 sm:p-10">
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105 opacity-30"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=80')`
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/80 to-transparent" />

            <div className="relative z-10 space-y-3">
              <span className="inline-block px-3 py-1 rounded-full text-[11px] font-sans uppercase tracking-widest bg-forest-900/80 text-gold border border-gold/30">
                Women's Couture
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif text-cream">
                Women's Collection
              </h2>
              <p className="text-xs sm:text-sm text-stone-300 font-sans leading-relaxed max-w-md">
                Bespoke bridal lehengas, pure silk cocktail sarees, intricately embroidered anarkalis, festive shararas, and designer couture tailored to your exact measurements.
              </p>
            </div>

            <div className="relative z-10 pt-6">
              <Link
                to="/collections/womens"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gold hover:bg-[#b59240] text-forest-950 font-sans text-xs sm:text-sm font-semibold transition-all shadow-md"
              >
                <span>Enter Women's Atelier</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Men's Atelier Card */}
          <div className="relative overflow-hidden rounded-2xl bg-[#10271F] text-white shadow-xl border border-stone-200/40 group flex flex-col justify-between min-h-[380px] p-8 sm:p-10">
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105 opacity-30"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=1000&q=80')`
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#10271F] via-[#10271F]/80 to-transparent" />

            <div className="relative z-10 space-y-3">
              <span className="inline-block px-3 py-1 rounded-full text-[11px] font-sans uppercase tracking-widest bg-forest-900/80 text-gold border border-gold/30">
                Men's Bespoke Sartorial
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif text-cream">
                Men's Collection
              </h2>
              <p className="text-xs sm:text-sm text-stone-300 font-sans leading-relaxed max-w-md">
                Handcrafted royal sherwanis, bespoke bandhgalas, raw silk bundi sets, festive kurta pajamas, and Italian wool tuxedo suits crafted for groom & celebratory elegance.
              </p>
            </div>

            <div className="relative z-10 pt-6">
              <Link
                to="/collections/mens"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gold hover:bg-[#b59240] text-forest-950 font-sans text-xs sm:text-sm font-semibold transition-all shadow-md"
              >
                <span>Enter Men's Atelier</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Categories Section */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-8 pb-3 border-b border-stone-200">
            <h2 className="font-serif text-2xl text-forest-950">Explore By Category</h2>
            <span className="text-xs font-sans text-stone-500">
              {categories.length} Distinct Ateliers
            </span>
          </div>

          {loadingCategories ? (
            <Loading text="Loading categories..." variant="full" />
          ) : errorCategories ? (
            <div className="text-center py-8 bg-white rounded-xl border border-stone-200 p-6 max-w-md mx-auto space-y-3">
              <p className="text-xs text-stone-600 font-sans">{errorCategories}</p>
              <Button onClick={fetchCategories} variant="secondary" size="sm" icon={RefreshCw}>
                Try Again
              </Button>
            </div>
          ) : categories.length === 0 ? (
            <EmptyState
              title="No Categories Available"
              description="Categories are currently being set up."
            />
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {categories.slice(0, 3).map((cat) => (
                  <CategoryCard key={cat.id || cat.slug} category={cat} />
                ))}
              </div>

              {categories.length > 3 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8 mt-6 lg:mt-8">
                  {categories.slice(3, 5).map((cat) => (
                    <CategoryCard key={cat.id || cat.slug} category={cat} />
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        {/* Filterable Catalogue Section */}
        <div className="pt-8 border-t border-stone-200/80">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl text-forest-950">Design Catalogue</h2>
              <p className="text-xs sm:text-sm text-stone-600 font-sans mt-1">
                Customizable silhouettes ready to be tailored to your measurements
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              {/* Keyword Search */}
              <div className="relative">
                <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search designs..."
                  className="w-full sm:w-48 pl-9 pr-3 py-1.5 text-xs font-sans bg-white border border-stone-200 rounded-full focus:outline-none focus:ring-1 focus:ring-gold focus:border-gold placeholder:text-stone-400"
                />
              </div>

              {/* Filter Tabs */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
                {filterTabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setSelectedFilter(tab.id)}
                    className={`px-3.5 py-1.5 text-xs font-sans rounded-full whitespace-nowrap transition-all ${
                      selectedFilter === tab.id
                        ? 'bg-forest-900 text-cream font-semibold shadow-xs'
                        : 'bg-white text-stone-700 hover:bg-stone-100 border border-stone-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mb-6 flex items-center justify-between text-xs text-stone-500 font-sans">
            <span>
              Showing {designs.length} {designs.length === 1 ? 'creation' : 'creations'}
              {selectedFilter === 'womens' && " in Women's Collection (women's products only)"}
              {selectedFilter === 'mens' && " in Men's Collection (men's products only)"}
              {searchQuery && ` matching "${searchQuery}"`}
            </span>
          </div>

          {/* Product Grid / Loading / Error */}
          {loadingDesigns ? (
            <Loading text="Loading design catalogue..." variant="full" />
          ) : errorDesigns ? (
            <div className="text-center py-12 bg-white rounded-xl border border-stone-200 p-8 max-w-md mx-auto space-y-4">
              <p className="text-xs text-stone-600 font-sans">{errorDesigns}</p>
              <Button onClick={fetchDesignsList} variant="primary" size="sm" icon={RefreshCw}>
                Try Again
              </Button>
            </div>
          ) : (
            <ProductGrid
              designs={designs}
              loading={false}
              emptyTitle="No Designs Found in this Category"
              emptyDescription="We are constantly tailoring new creations. Share your custom idea with our team and we'll craft it for you."
            />
          )}
        </div>

        {/* Custom Design Call to Action Box */}
        <div className="mt-20 p-8 sm:p-12 rounded-2xl bg-forest-950 text-white text-center max-w-3xl mx-auto space-y-4 border border-gold/30 shadow-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest-900 text-gold text-xs font-sans">
            <Sparkles className="w-3.5 h-3.5" />
            <span>100% Bespoke Service</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-serif text-cream">
            Do not see exactly what you envisioned?
          </h3>
          <p className="text-xs sm:text-sm text-stone-300 font-sans max-w-lg mx-auto leading-relaxed">
            Our atelier specializes in bringing custom sketches, photos, and unique design requirements to life.
          </p>
          <div className="pt-2">
            <Button to="/custom-design" variant="gold" size="lg">
              Start Custom Requirement
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default CollectionsPage;
