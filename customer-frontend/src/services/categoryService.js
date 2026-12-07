import api from './api';

/**
 * Category Service
 * Connects directly to backend /api/categories endpoints.
 */

const normalizeCategory = (cat) => {
  if (!cat) return null;
  return {
    ...cat,
    id: cat.id,
    slug: cat.slug,
    name: cat.name,
    tagline: cat.description ? cat.description.split('.')[0] + '.' : `${cat.name} Bespoke Atelier`,
    description: cat.description || '',
    image: cat.image_url || 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1200&auto=format&fit=crop',
    itemCount: cat.slug === 'custom-designs' ? '100% Unique To You' : 'Bespoke Atelier',
    displayOrder: cat.display_order ?? 0,
    isActive: cat.is_active ?? true,
  };
};

/**
 * Fetch all active categories
 */
export const getCategories = async () => {
  try {
    const res = await api.get('/categories');
    const rawList = res.data || (Array.isArray(res) ? res : []);
    return rawList.map(normalizeCategory);
  } catch (err) {
    console.error('Error fetching categories from API:', err);
    throw err;
  }
};

/**
 * Fetch category by slug
 */
export const getCategoryBySlug = async (slug) => {
  try {
    const res = await api.get(`/categories/${slug}`);
    const rawData = res.data || res;
    return normalizeCategory(rawData);
  } catch (err) {
    console.error(`Error fetching category '${slug}' from API:`, err);
    throw err;
  }
};
