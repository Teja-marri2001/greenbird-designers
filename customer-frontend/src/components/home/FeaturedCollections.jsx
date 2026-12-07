import React, { useState, useEffect } from 'react';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import CategoryCard from '../product/CategoryCard';
import Loading from '../common/Loading';
import EmptyState from '../common/EmptyState';
import Button from '../common/Button';
import { getCategories } from '../../services/categoryService';
import { RefreshCw } from 'lucide-react';

const FeaturedCollections = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCategories = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getCategories();
      setCategories(data || []);
    } catch (err) {
      setError('Unable to load our ateliers right now.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <section className="py-20 lg:py-28 bg-[#FAF6EE] border-b border-stone-200/80">
      <Container>
        <SectionHeading
          overline="Artisanal Categories"
          title="Curated Collections & Custom Silhouettes"
          subtitle="Explore our signature ateliers or bring your own dream design. Every piece is drafted, cut, and stitched strictly to your measurements."
          className="mb-14"
        />

        {loading ? (
          <Loading text="Loading artisanal ateliers..." variant="full" />
        ) : error ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-stone-200 p-8 max-w-md mx-auto space-y-4">
            <p className="text-xs text-stone-600 font-sans">{error}</p>
            <Button onClick={fetchCategories} variant="primary" size="sm" icon={RefreshCw}>
              Try Again
            </Button>
          </div>
        ) : categories.length === 0 ? (
          <EmptyState
            title="No Collections Found"
            description="Our ateliers are being prepared. You can still consult directly with our master tailors."
          />
        ) : (
          <>
            {/* Top Row: Primary Collections */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {categories.slice(0, 3).map((cat) => (
                <CategoryCard key={cat.id || cat.slug} category={cat} />
              ))}
            </div>

            {/* Bottom Row: Additional Collections */}
            {categories.length > 3 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8 mt-6 lg:mt-8">
                {categories.slice(3, 5).map((cat) => (
                  <CategoryCard key={cat.id || cat.slug} category={cat} className="sm:aspect-[16/9]" />
                ))}
              </div>
            )}
          </>
        )}
      </Container>
    </section>
  );
};

export default FeaturedCollections;
