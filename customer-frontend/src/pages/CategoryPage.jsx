import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Container from '../components/common/Container';
import ProductGrid from '../components/product/ProductGrid';
import Button from '../components/common/Button';
import Loading from '../components/common/Loading';
import { getCategoryBySlug, getCategories } from '../services/categoryService';
import { getDesigns } from '../services/productService';
import { ChevronRight, Sparkles, MessageCircle, ArrowLeft, RefreshCw, Search, ShieldCheck } from 'lucide-react';
import { openWhatsApp } from '../utils/whatsapp';
import SEO from '../components/common/SEO';

const CategoryPage = () => {
  const { category: categorySlug } = useParams();
  const [category, setCategory] = useState(null);
  const [categoriesList, setCategoriesList] = useState([]);
  const [designs, setDesigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Collection sub-filtering & search
  const [selectedSubCategory, setSelectedSubCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const isGenderCollection = categorySlug === 'womens' || categorySlug === 'mens';
  const targetGender = categorySlug === 'womens' ? 'women' : categorySlug === 'mens' ? 'men' : null;

  // Load category meta details and available categories for sub-filters
  useEffect(() => {
    let isMounted = true;
    const fetchCategoryMeta = async () => {
      try {
        const [catData, allCats] = await Promise.all([
          getCategoryBySlug(categorySlug),
          getCategories().catch(() => [])
        ]);
        if (isMounted) {
          setCategory(catData);
          setCategoriesList(allCats || []);
          setSelectedSubCategory('all');
          setSearchQuery('');
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || `Unable to locate the ${categorySlug} collection.`);
        }
      }
    };

    fetchCategoryMeta();
    return () => { isMounted = false; };
  }, [categorySlug]);

  // Load designs based on collection context, sub-category, and search
  const loadDesigns = async () => {
    setLoading(true);
    setError(null);
    try {
      const filters = {};

      if (isGenderCollection) {
        // Enforce strict collection separation
        filters.gender = targetGender;
        if (selectedSubCategory !== 'all') {
          filters.category = selectedSubCategory;
        }
      } else {
        // Specific garment category (e.g. traditional, contemporary)
        filters.category = categorySlug;
        if (selectedSubCategory !== 'all') {
          filters.gender = selectedSubCategory;
        }
      }

      if (searchQuery.trim()) {
        filters.search = searchQuery.trim();
      }

      const res = await getDesigns(filters);
      setDesigns(res.items || []);
    } catch (err) {
      setError(err.message || `Unable to load designs catalogue for ${categorySlug}.`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (category) {
      loadDesigns();
    }
  }, [category, categorySlug, selectedSubCategory, searchQuery]);

  const handleWhatsAppCategory = () => {
    const title = category?.name || (targetGender === 'women' ? "Women's" : "Men's");
    openWhatsApp({
      type: 'custom_design',
      data: {
        occasion: `${title} Collection Consultation`,
      },
      text: `Hello GreenBird Designers! ✨ I am exploring bespoke tailoring for the ${title} collection. Could you guide me on available customizations?`,
    });
  };

  if (error && !category) {
    return (
      <div className="py-24 bg-[#FDFBF7]">
        <Container>
          <div className="max-w-md mx-auto text-center bg-white p-8 rounded-2xl border border-stone-200 space-y-4">
            <h2 className="font-serif text-2xl text-forest-950">Collection Not Found</h2>
            <p className="text-xs text-stone-600 font-sans leading-relaxed">
              {error || `The collection '${categorySlug}' could not be located.`}
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button to="/collections" variant="primary" size="sm" icon={ArrowLeft}>
                All Collections
              </Button>
            </div>
          </div>
        </Container>
      </div>
    );
  }

  // Define sub-filter tabs
  // If viewing Men's or Women's collection: tabs are garment categories (Traditional, Contemporary, etc.)
  // If viewing a category like Traditional: tabs are Collection genders (All, Women's, Men's)
  const filterTabs = isGenderCollection
    ? [
        { id: 'all', label: `All ${category?.name || 'Designs'}` },
        ...categoriesList
          .filter((c) => c.slug !== 'womens' && c.slug !== 'mens' && c.slug !== 'custom-designs')
          .map((c) => ({ id: c.slug, label: c.name }))
      ]
    : [
        { id: 'all', label: 'All Collections' },
        { id: 'women', label: "Women's Only" },
        { id: 'men', label: "Men's Only" }
      ];

  const collectionTitle = category?.name
    ? category.name.includes('Collection')
      ? category.name
      : `${category.name} Collection`
    : 'Artisanal Collection';

  const pageTitle = isGenderCollection
    ? (targetGender === 'women' ? "Women's Bespoke Couture & Bridal Collection" : "Men's Bespoke Sartorial & Royal Wedding Collection")
    : `${collectionTitle} Atelier Collection`;

  const pageDescription = isGenderCollection
    ? (targetGender === 'women'
        ? "Explore handcrafted bridal lehengas, pure banarasi silk anarkalis, cocktail sarees, and wedding trousseau couture custom tailored to your exact measurements at GreenBird Designers."
        : "Discover bespoke royal sherwanis, Jodhpuri bandhgalas, raw silk bundi sets, and Italian wool tailored suits designed for groom & celebration elegance at GreenBird Designers.")
    : (category?.description || `Explore the exclusive ${collectionTitle} bespoke portfolio at GreenBird Designers.`);

  return (
    <div className="py-8 lg:py-16 bg-[#FDFBF7]">
      <SEO
        title={pageTitle}
        description={pageDescription}
        canonical={`/collections/${categorySlug}`}
        schemaJson={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': 'https://greenbirddesigners.com' },
            { '@type': 'ListItem', 'position': 2, 'name': 'Collections', 'item': 'https://greenbirddesigners.com/collections' },
            { '@type': 'ListItem', 'position': 3, 'name': collectionTitle, 'item': `https://greenbirddesigners.com/collections/${categorySlug}` }
          ]
        }}
      />
      <Container>
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs text-stone-500 font-sans mb-8">
          <Link to="/" className="hover:text-forest-900 transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/collections" className="hover:text-forest-900 transition-colors">Collections</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-forest-950 font-semibold">{collectionTitle}</span>
        </nav>

        {/* Editorial Hero Banner */}
        <div className="relative rounded-2xl overflow-hidden bg-forest-950 text-white mb-14 shadow-xl border border-forest-900">
          <div className="relative z-10 p-8 sm:p-12 lg:p-16 max-w-3xl space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase tracking-[0.25em] text-gold font-sans font-semibold">
                {isGenderCollection ? 'Curated Collection' : 'Atelier Portfolio'}
              </span>
              {isGenderCollection && (
                <span className="inline-flex items-center gap-1 text-[11px] bg-forest-900 text-gold px-2 py-0.5 rounded border border-gold/30">
                  <ShieldCheck className="w-3 h-3 text-gold" />
                  <span>Verified {targetGender === 'women' ? "Women's" : "Men's"} Isolation</span>
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-cream font-normal leading-tight">
              {collectionTitle}
            </h1>

            <p className="text-sm sm:text-base text-stone-300 font-sans leading-relaxed">
              {category?.description ||
                (targetGender === 'women'
                  ? 'Bespoke lehengas, bridal anarkalis, luxury cocktail sarees, and custom blouses stitched strictly to your measurements.'
                  : targetGender === 'men'
                  ? 'Hand-tailored bandhgalas, raw silk achkans, asymmetrical kurtas, and structured Nehru jackets crafted to precision.'
                  : 'Tailored to your exact measurements with premium fabrics and artisanal hand embroidery.')}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Button
                to="/custom-design"
                variant="gold"
                size="md"
                icon={Sparkles}
                iconPosition="right"
              >
                Custom Stitch Request
              </Button>

              <Button
                onClick={handleWhatsAppCategory}
                variant="whatsapp"
                size="md"
                icon={MessageCircle}
              >
                Discuss with Stylist
              </Button>
            </div>
          </div>

          {/* Background image tint */}
          {category?.image && (
            <div className="absolute inset-0 opacity-25 mix-blend-overlay pointer-events-none">
              <img
                src={category.image}
                alt={collectionTitle}
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>

        {/* Filter & Search Bar */}
        <div className="mb-10 pb-6 border-b border-stone-200">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Sub-filter tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
              {filterTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedSubCategory(tab.id)}
                  className={`px-3.5 py-1.5 text-xs font-sans rounded-full whitespace-nowrap transition-all ${
                    selectedSubCategory === tab.id
                      ? 'bg-forest-900 text-cream font-semibold shadow-xs'
                      : 'bg-white text-stone-700 hover:bg-stone-100 border border-stone-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Keyword Search */}
            <div className="relative max-w-xs w-full">
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search in ${category?.name || 'collection'}...`}
                className="w-full pl-9 pr-3 py-1.5 text-xs font-sans bg-white border border-stone-200 rounded-full focus:outline-none focus:ring-1 focus:ring-gold focus:border-gold placeholder:text-stone-400"
              />
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between text-xs text-stone-500 font-sans">
            <span>
              Showing {designs.length} {designs.length === 1 ? 'creation' : 'creations'}
              {isGenderCollection && ` in ${targetGender === 'women' ? "Women's" : "Men's"} Collection`}
              {selectedSubCategory !== 'all' && ` • Filtered by ${selectedSubCategory}`}
              {searchQuery && ` • Matching "${searchQuery}"`}
            </span>
            {isGenderCollection && (
              <span className="text-[11px] text-emerald-800 font-medium">
                ✓ {targetGender === 'women' ? "No men's items shown" : "No women's items shown"}
              </span>
            )}
          </div>
        </div>

        {/* Designs List */}
        <div>
          {loading ? (
            <Loading text={`Curating ${collectionTitle}...`} variant="full" />
          ) : (
            <ProductGrid
              designs={designs}
              loading={false}
              emptyTitle={`No Designs Found`}
              emptyDescription={
                searchQuery
                  ? `No creations in ${collectionTitle} matched "${searchQuery}". Try a different keyword or reset filters.`
                  : `We are crafting new designs for this atelier. You can share your personal reference photo or sketch for custom stitching.`
              }
            />
          )}
        </div>

        {/* Back Link */}
        <div className="mt-16 pt-8 border-t border-stone-200 flex items-center justify-between">
          <Link
            to="/collections"
            className="inline-flex items-center gap-2 text-xs font-semibold text-forest-900 hover:text-gold-dark transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Collections</span>
          </Link>
        </div>
      </Container>
    </div>
  );
};

export default CategoryPage;
