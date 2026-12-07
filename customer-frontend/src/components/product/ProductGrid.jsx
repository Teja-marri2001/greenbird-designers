import React from 'react';
import ProductCard from './ProductCard';
import Loading from '../common/Loading';
import EmptyState from '../common/EmptyState';

/**
 * Responsive Product / Design Grid
 */
const ProductGrid = ({
  designs = [],
  loading = false,
  emptyTitle,
  emptyDescription,
  columns = 3,
  className = '',
}) => {
  if (loading) {
    return <Loading text="Curating bespoke designs..." variant="full" />;
  }

  if (!designs || designs.length === 0) {
    return (
      <EmptyState
        title={emptyTitle}
        description={emptyDescription}
      />
    );
  }

  const columnClass = {
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
  }[columns] || 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <div className={`grid ${columnClass} gap-6 sm:gap-8 ${className}`}>
      {designs.map((design) => (
        <ProductCard key={design.id || design.slug} design={design} />
      ))}
    </div>
  );
};

export default ProductGrid;
