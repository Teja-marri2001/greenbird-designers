import api from './api';

/**
 * Normalizes raw backend Product models into clean frontend entity objects
 */
export const normalizeProduct = (p) => {
  if (!p) return null;

  let parsedColors = [];
  try {
    parsedColors = Array.isArray(p.colors) ? p.colors : JSON.parse(p.colors || '[]');
  } catch (e) {
    parsedColors = [];
  }

  let parsedCustomizations = [];
  try {
    parsedCustomizations = Array.isArray(p.customization_options)
      ? p.customization_options
      : JSON.parse(p.customization_options || '[]');
  } catch (e) {
    parsedCustomizations = [];
  }

  const imageList = p.images && p.images.length > 0
    ? p.images.map((img) => (typeof img === 'string' ? img : img.image_url))
    : ['https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1200&auto=format&fit=crop'];

  return {
    ...p,
    id: p.id,
    name: p.name,
    title: p.name,
    slug: p.slug,
    code: `GB-${String(p.id).padStart(3, '0')}`,
    categorySlug: p.category?.slug || '',
    categoryName: p.category?.name || 'Bespoke Atelier',
    category: p.category || null,
    tag: p.is_featured ? 'Featured Creation' : 'Master Tailored',
    tagline: p.short_description || p.description || '',
    description: p.description || p.short_description || '',
    fabric: p.fabric || 'Pure Artisanal Fabric',
    colors: parsedColors,
    customizationOptions: parsedCustomizations.length > 0
      ? parsedCustomizations
      : [
          'Color palette customizable to your preference',
          'Tailored to your exact measurements',
          'Choice of neckline, sleeve and flare styling',
        ],
    startingPrice: p.starting_price ? parseFloat(p.starting_price) : null,
    estimatedStitchingDays: p.estimated_stitching_days,
    deliveryTime: p.estimated_stitching_days
      ? `${p.estimated_stitching_days} Days for Custom Stitching`
      : '2 – 3 Weeks for Bespoke Fitting',
    gender: p.gender || null,
    isFeatured: Boolean(p.is_featured),
    isAvailable: Boolean(p.is_available),
    images: imageList,
    rawImages: p.images || [],
  };
};

/**
 * Fetch published products with filters & pagination
 */
export const getDesigns = async (filters = {}) => {
  try {
    const params = {};
    if (filters.category && filters.category !== 'all') {
      params.category = filters.category;
    }
    if (filters.gender && filters.gender !== 'all') {
      params.gender = filters.gender;
    }
    if (filters.featured !== undefined && filters.featured !== null) {
      params.featured = filters.featured;
    }
    if (filters.search) {
      params.search = filters.search;
    }
    if (filters.page) {
      params.page = filters.page;
    }
    if (filters.limit) {
      params.limit = filters.limit;
    }

    const res = await api.get('/products', { params });
    const data = res.data || res;

    const items = data.items || (Array.isArray(data) ? data : []);
    const normalizedItems = items.map(normalizeProduct);

    return {
      items: normalizedItems,
      pagination: data.pagination || {
        page: 1,
        limit: normalizedItems.length,
        total: normalizedItems.length,
        totalPages: 1,
      },
    };
  } catch (err) {
    console.error('Error fetching designs from API:', err);
    throw err;
  }
};

/**
 * Fetch featured products for homepage
 */
export const getFeaturedDesigns = async (limit = 6, gender = null) => {
  try {
    const params = { limit };
    if (gender && gender !== 'all') {
      params.gender = gender;
    }
    const res = await api.get('/products/featured', { params });
    const data = res.data || (Array.isArray(res) ? res : []);
    return (Array.isArray(data) ? data : []).map(normalizeProduct);
  } catch (err) {
    console.error('Error fetching featured designs from API:', err);
    throw err;
  }
};

/**
 * Fetch products for a specific category slug
 */
export const getDesignsByCategory = async (categorySlug, options = {}) => {
  try {
    const res = await api.get(`/products/category/${categorySlug}`, { params: options });
    const data = res.data || res;
    const items = data.items || (Array.isArray(data) ? data : []);
    return {
      category: data.category || null,
      items: items.map(normalizeProduct),
      pagination: data.pagination || {
        page: 1,
        limit: items.length,
        total: items.length,
        totalPages: 1,
      },
    };
  } catch (err) {
    console.error(`Error fetching designs for category '${categorySlug}' from API:`, err);
    throw err;
  }
};

/**
 * Fetch single product details by slug
 */
export const getDesignBySlug = async (slug) => {
  try {
    const res = await api.get(`/products/${slug}`);
    const rawData = res.data || res;
    return normalizeProduct(rawData);
  } catch (err) {
    console.error(`Error fetching design '${slug}' from API:`, err);
    throw err;
  }
};

/**
 * Fetch related products
 */
export const getRelatedDesigns = async (slug, limit = 3) => {
  try {
    const res = await api.get(`/products/related/${slug}`, { params: { limit } });
    const data = res.data || (Array.isArray(res) ? res : []);
    return (Array.isArray(data) ? data : []).map(normalizeProduct);
  } catch (err) {
    console.error(`Error fetching related designs for '${slug}' from API:`, err);
    return [];
  }
};
