import React, { useState, useEffect, useCallback } from 'react';
import adminProductService from '../services/adminProductService';
import {
  ShoppingBag,
  Plus,
  Search,
  Check,
  X,
  Edit2,
  Trash2,
  Star,
  Eye,
  EyeOff,
  Layers,
  RefreshCw,
  Image as ImageIcon,
  LayoutGrid,
  List,
  Upload,
  ExternalLink,
  Scissors,
  Tag,
  Sparkles,
  ShieldAlert
} from 'lucide-react';

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1200&auto=format&fit=crop';

export const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  // View Mode: 'grid' (visual fashion cards) or 'table' (dense list)
  const [viewMode, setViewMode] = useState('grid');

  // Filters & Pagination
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [genderFilter, setGenderFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [publishedFilter, setPublishedFilter] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [collectionCounts, setCollectionCounts] = useState({ men: 0, women: 0, total: 0 });

  // Modals
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [viewingProduct, setViewingProduct] = useState(null);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [deleteConfirmProduct, setDeleteConfirmProduct] = useState(null);

  // Form State
  const initialForm = {
    name: '',
    category_id: '',
    gender: 'women',
    starting_price: '',
    description: '',
    short_description: '',
    fabric: '',
    estimated_stitching_days: '14',
    colors: '',
    customization_options: '',
    images: [],
    primary_image: '',
    is_published: true,
    is_featured: false,
    seo_title: '',
    meta_description: '',
    alt_text: ''
  };
  const [formData, setFormData] = useState(initialForm);

  // Notification helper
  const showNotification = (msg) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(null), 4000);
  };

  // Load Categories
  const fetchCategories = async () => {
    try {
      const res = await adminProductService.getCategories();
      const catList = res?.data || (Array.isArray(res) ? res : []);
      setCategories(catList);
    } catch (err) {
      console.error('Failed to load categories:', err);
    }
  };

  // Load Products
  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const params = {
        page,
        limit: 12,
        gender: genderFilter || undefined,
        category_id: categoryFilter || undefined,
        is_published: publishedFilter !== '' ? publishedFilter : undefined,
        search: searchTerm.trim() || undefined
      };

      const res = await adminProductService.getProducts(params);
      const payload = res?.data || res || {};
      const productList = payload.products || payload.items || (Array.isArray(payload) ? payload : []);
      const pagination = payload.pagination || {};
      const counts = payload.counts || {};

      setProducts(productList);
      setTotalPages(pagination.totalPages || 1);
      setTotalCount(pagination.total !== undefined ? pagination.total : productList.length);
      if (counts.total !== undefined) {
        setCollectionCounts({
          men: counts.men || 0,
          women: counts.women || 0,
          total: counts.total || 0
        });
      }
    } catch (err) {
      console.error('Error loading products:', err);
      setError(err.message || 'Error fetching products from server.');
    } finally {
      setLoading(false);
    }
  }, [page, genderFilter, categoryFilter, publishedFilter, searchTerm]);

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Toggle Publish
  const handleTogglePublish = async (id) => {
    try {
      setActionLoading(true);
      const res = await adminProductService.togglePublish(id);
      showNotification(res?.message || 'Publish status updated');
      fetchProducts();
    } catch (err) {
      alert(err.message || 'Failed to toggle publish status');
    } finally {
      setActionLoading(false);
    }
  };

  // Toggle Featured
  const handleToggleFeatured = async (id) => {
    try {
      setActionLoading(true);
      const res = await adminProductService.toggleFeatured(id);
      showNotification(res?.message || 'Featured status updated');
      fetchProducts();
    } catch (err) {
      alert(err.message || 'Failed to toggle featured status');
    } finally {
      setActionLoading(false);
    }
  };

  // Handle Image File Upload
  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploadingImage(true);
      const uploadData = new FormData();
      uploadData.append('image', file);

      const res = await adminProductService.uploadImage(uploadData);
      const uploadedUrl = res?.data?.image_url;
      if (uploadedUrl) {
        setFormData(prev => ({
          ...prev,
          primary_image: uploadedUrl,
          images: prev.images.includes(uploadedUrl) ? prev.images : [uploadedUrl, ...prev.images]
        }));
        showNotification('Product photo uploaded successfully!');
      } else {
        throw new Error('Upload succeeded but no URL was returned.');
      }
    } catch (err) {
      alert(err.message || 'Failed to upload image file');
    } finally {
      setUploadingImage(false);
      e.target.value = '';
    }
  };

  // Add Image URL to Gallery
  const handleAddImageUrl = (url) => {
    const cleanUrl = url.trim();
    if (!cleanUrl) return;
    setFormData(prev => {
      const exists = prev.images.includes(cleanUrl);
      const newImages = exists ? prev.images : [...prev.images, cleanUrl];
      return {
        ...prev,
        primary_image: prev.primary_image || cleanUrl,
        images: newImages
      };
    });
  };

  // Remove Image from Gallery
  const handleRemoveImage = (imgUrl) => {
    setFormData(prev => {
      const updated = prev.images.filter(img => img !== imgUrl);
      return {
        ...prev,
        images: updated,
        primary_image: prev.primary_image === imgUrl ? (updated[0] || '') : prev.primary_image
      };
    });
  };

  // Open Create Modal
  const handleOpenCreate = () => {
    setEditingProduct(null);
    setFormData({
      ...initialForm,
      category_id: categories.length > 0 ? categories[0].id : '',
      gender: genderFilter && ['men', 'women'].includes(genderFilter) ? genderFilter : 'women'
    });
    setShowProductModal(true);
  };

  // Open Edit Modal
  const handleOpenEdit = (p) => {
    setEditingProduct(p);
    const existingImages = (p.images && p.images.length > 0)
      ? p.images.map(img => typeof img === 'string' ? img : img.image_url)
      : (p.image_url ? [p.image_url] : []);

    const primaryImg = existingImages[0] || p.image_url || '';

    setFormData({
      name: p.name || p.title || '',
      category_id: p.category_id || '',
      gender: p.gender || 'women',
      starting_price: p.starting_price !== null && p.starting_price !== undefined ? p.starting_price : (p.price || ''),
      description: p.description || '',
      short_description: p.short_description || '',
      fabric: p.fabric || '',
      estimated_stitching_days: p.estimated_stitching_days ? String(p.estimated_stitching_days) : (p.stitching_time || '14'),
      colors: Array.isArray(p.colors) ? p.colors.join(', ') : (p.colors || ''),
      customization_options: Array.isArray(p.customization_options) ? p.customization_options.join('\n') : (p.customization_options || ''),
      images: existingImages,
      primary_image: primaryImg,
      is_published: p.is_published !== undefined ? !!p.is_published : true,
      is_featured: !!p.is_featured,
      seo_title: `${p.name || ''} | Luxury Bespoke Tailoring | GreenBird Designers`,
      meta_description: p.short_description || p.description || '',
      alt_text: `${p.name || ''} - GreenBird Designers Bespoke Collection`
    });
    setShowProductModal(true);
  };

  // Save Product (Create or Update)
  const handleSaveProduct = async (e) => {
    e.preventDefault();
    try {
      setActionLoading(true);
      const colorsArr = formData.colors
        ? formData.colors.split(',').map(s => s.trim()).filter(Boolean)
        : [];

      const customizationsArr = formData.customization_options
        ? formData.customization_options.split('\n').map(s => s.trim()).filter(Boolean)
        : [];

      // Consolidate images
      let allImages = [...formData.images];
      if (formData.primary_image && !allImages.includes(formData.primary_image)) {
        allImages.unshift(formData.primary_image);
      }
      if (formData.primary_image && allImages[0] !== formData.primary_image) {
        allImages = [formData.primary_image, ...allImages.filter(img => img !== formData.primary_image)];
      }

      const formattedImages = allImages.map((imgUrl, idx) => ({
        image_url: imgUrl,
        alt_text: formData.alt_text || `${formData.name} - View ${idx + 1}`,
        display_order: idx + 1
      }));

      const payload = {
        name: formData.name.trim(),
        category_id: parseInt(formData.category_id, 10),
        gender: formData.gender,
        starting_price: formData.starting_price ? parseFloat(formData.starting_price) : null,
        description: formData.description.trim(),
        short_description: formData.short_description.trim(),
        fabric: formData.fabric.trim(),
        estimated_stitching_days: parseInt(formData.estimated_stitching_days, 10) || 14,
        colors: colorsArr,
        customization_options: customizationsArr,
        images: formattedImages,
        is_published: formData.is_published,
        is_featured: formData.is_featured
      };

      if (editingProduct) {
        await adminProductService.updateProduct(editingProduct.id, payload);
        showNotification(`Garment "${payload.name}" updated successfully.`);
      } else {
        await adminProductService.createProduct(payload);
        showNotification(`Garment "${payload.name}" created and published.`);
      }

      setShowProductModal(false);
      fetchProducts();
    } catch (err) {
      alert(err.message || 'Error saving product');
    } finally {
      setActionLoading(false);
    }
  };

  // Delete Product
  const handleDeleteProduct = async (id) => {
    try {
      setActionLoading(true);
      const res = await adminProductService.deleteProduct(id);
      showNotification(res?.message || 'Product removed safely.');
      setDeleteConfirmProduct(null);
      fetchProducts();
    } catch (err) {
      alert(err.message || 'Failed to delete product');
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Success Notification Banner */}
      {successMsg && (
        <div className="bg-[#C5A04A]/20 border border-[#C5A04A] text-[#F8F6F0] px-4 py-3 rounded-2xl flex items-center justify-between shadow-lg animate-fadeIn">
          <div className="flex items-center gap-2 text-xs font-semibold">
            <Check className="w-4 h-4 text-[#C5A04A]" />
            <span>{successMsg}</span>
          </div>
          <button onClick={() => setSuccessMsg(null)} className="text-[#DCE6DD] hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Top Banner & Header */}
      <div className="bg-gradient-to-r from-[#15372B] via-[#10271F] to-[#15372B] p-6 sm:p-8 rounded-3xl border border-[#282B28] shadow-2xl relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#C5A04A]/10 via-transparent to-transparent pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-widest uppercase bg-[#C5A04A]/20 text-[#C5A04A] border border-[#C5A04A]/30">
                Atelier Catalog
              </span>
              <span className="text-xs text-[#77786F]">|</span>
              <span className="text-xs text-[#DCE6DD]">Bespoke Fashion & Haute Couture</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-serif">
              Garments & Fashion Portfolio
            </h1>
            <p className="text-xs text-[#DCE6DD]/80 max-w-xl">
              Curate the GreenBird Designers collection. Manage high-resolution bespoke photography, fabric specifications, Men's and Women's collection assignments, and live customer showcase states.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setShowCategoryModal(true)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#10271F] hover:bg-[#282B28] text-[#DCE6DD] hover:text-white border border-[#282B28] text-xs font-medium transition-all"
            >
              <Layers className="w-4 h-4 text-[#C5A04A]" />
              <span>Categories ({categories.length})</span>
            </button>

            <button
              onClick={handleOpenCreate}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C5A04A] hover:bg-[#b59240] text-[#10271F] font-bold text-xs shadow-lg shadow-[#C5A04A]/20 transition-all transform active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Garment</span>
            </button>
          </div>
        </div>

        {/* Quick Collection KPI Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-white/10 text-xs">
          <div className="bg-white/10 backdrop-blur-xs p-3 rounded-2xl border border-white/15">
            <p className="text-[10px] text-[#DCE6DD] uppercase tracking-wider font-mono">Total Garments</p>
            <p className="text-xl font-bold text-white mt-0.5">{totalCount}</p>
          </div>
          <div className="bg-white/10 backdrop-blur-xs p-3 rounded-2xl border border-white/15">
            <p className="text-[10px] text-blue-300 uppercase tracking-wider font-mono">Men's Collection</p>
            <p className="text-xl font-bold text-white mt-0.5">{collectionCounts.men || products.filter(p => p.gender === 'men').length}</p>
          </div>
          <div className="bg-white/10 backdrop-blur-xs p-3 rounded-2xl border border-white/15">
            <p className="text-[10px] text-rose-300 uppercase tracking-wider font-mono">Women's Collection</p>
            <p className="text-xl font-bold text-white mt-0.5">{collectionCounts.women || products.filter(p => p.gender === 'women').length}</p>
          </div>
          <div className="bg-white/10 backdrop-blur-xs p-3 rounded-2xl border border-white/15">
            <p className="text-[10px] text-[#C5A04A] uppercase tracking-wider font-mono">Published Live</p>
            <p className="text-xl font-bold text-white mt-0.5">{products.filter(p => p.is_published).length}</p>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-[#DCE6DD] flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 shadow-xs">
        <div className="flex flex-1 flex-col sm:flex-row items-stretch sm:items-center gap-3">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#77786F] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setPage(1);
              }}
              placeholder="Search by garment title, fabric, or SKU..."
              className="w-full bg-[#F8F6F0] border border-[#DCE6DD] text-[#15372B] pl-9 pr-3 py-2 rounded-xl text-xs focus:outline-none focus:border-[#C5A04A] focus:bg-white placeholder-[#77786F]"
            />
          </div>

          {/* Gender / Collection Filter */}
          <select
            value={genderFilter}
            onChange={(e) => {
              setGenderFilter(e.target.value);
              setPage(1);
            }}
            className="bg-[#F8F6F0] border border-[#DCE6DD] text-[#15372B] px-3 py-2 rounded-xl text-xs focus:outline-none focus:border-[#C5A04A] focus:bg-white"
          >
            <option value="">All Collections (Men & Women)</option>
            <option value="men">Men's Collection Only</option>
            <option value="women">Women's Collection Only</option>
            <option value="unisex">Unisex Collection Only</option>
          </select>

          {/* Category Filter */}
          <select
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value);
              setPage(1);
            }}
            className="bg-[#F8F6F0] border border-[#DCE6DD] text-[#15372B] px-3 py-2 rounded-xl text-xs focus:outline-none focus:border-[#C5A04A] focus:bg-white"
          >
            <option value="">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>

          {/* Status Filter */}
          <select
            value={publishedFilter}
            onChange={(e) => {
              setPublishedFilter(e.target.value);
              setPage(1);
            }}
            className="bg-[#F8F6F0] border border-[#DCE6DD] text-[#15372B] px-3 py-2 rounded-xl text-xs focus:outline-none focus:border-[#C5A04A] focus:bg-white"
          >
            <option value="">All Statuses</option>
            <option value="true">Published</option>
            <option value="false">Draft / Unpublished</option>
          </select>
        </div>

        {/* View Mode & Refresh */}
        <div className="flex items-center gap-2 self-end md:self-auto">
          <div className="flex items-center bg-[#F8F6F0] p-1 rounded-xl border border-[#DCE6DD]">
            <button
              onClick={() => setViewMode('grid')}
              title="Fashion Card Grid View"
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${viewMode === 'grid' ? 'bg-[#15372B] text-white shadow-xs' : 'text-[#77786F] hover:text-[#15372B]'}`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              title="Dense Table View"
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${viewMode === 'table' ? 'bg-[#15372B] text-white shadow-xs' : 'text-[#77786F] hover:text-[#15372B]'}`}
            >
              <List className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            onClick={fetchProducts}
            title="Refresh List"
            className="p-2 rounded-xl bg-[#F8F6F0] text-[#15372B] hover:text-[#C5A04A] border border-[#DCE6DD] transition-colors cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      {loading ? (
        <div className="py-24 text-center space-y-3 bg-white rounded-3xl border border-[#DCE6DD] shadow-xs">
          <RefreshCw className="w-8 h-8 mx-auto text-[#15372B] animate-spin" />
          <p className="text-xs text-[#15372B] font-semibold">Loading GreenBird atelier catalog...</p>
        </div>
      ) : error ? (
        <div className="py-20 text-center text-rose-600 space-y-3 bg-white rounded-3xl border border-[#DCE6DD] shadow-xs">
          <ShieldAlert className="w-8 h-8 mx-auto text-rose-500" />
          <p className="text-sm font-semibold">{error}</p>
          <button
            onClick={fetchProducts}
            className="px-4 py-2 rounded-xl bg-[#F8F6F0] border border-rose-200 text-rose-700 text-xs hover:bg-rose-50 transition-colors font-medium cursor-pointer"
          >
            Retry Connection
          </button>
        </div>
      ) : products.length === 0 ? (
        <div className="py-24 text-center space-y-3 bg-white rounded-3xl border border-[#DCE6DD] shadow-xs">
          <ShoppingBag className="w-10 h-10 mx-auto opacity-30 text-[#15372B]" />
          <p className="text-sm font-semibold text-[#15372B]">No garments found matching criteria</p>
          <p className="text-xs text-gray-500">Try clearing filters or add a new garment to the catalog.</p>
          <button
            onClick={handleOpenCreate}
            className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#15372B] hover:bg-[#10271F] text-white font-bold text-xs shadow-md transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Add First Garment
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        /* ============================================================ */
        /* SECTION 3: VISUAL FASHION CARD GRID                           */
        /* ============================================================ */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((p) => {
            const displayName = p.name || p.title || 'Untitled Garment';
            const sku = `GB-${String(p.id).padStart(3, '0')}`;
            const firstImg = (p.images && p.images[0]?.image_url) || p.image_url || FALLBACK_IMAGE;
            const price = p.starting_price !== null && p.starting_price !== undefined ? p.starting_price : p.price;
            const isMen = p.gender === 'men';
            const isWomen = p.gender === 'women';

            return (
              <div
                key={p.id}
                className="bg-white rounded-3xl border border-[#DCE6DD] overflow-hidden shadow-xs hover:border-[#15372B]/40 hover:shadow-xl transition-all duration-300 flex flex-col group"
              >
                {/* Visual Image Showcase Container (Aspect 3:4 fashion portrait) */}
                <div className="relative aspect-[3/4] bg-[#F8F6F0] overflow-hidden">
                  <img
                    src={firstImg}
                    alt={displayName}
                    loading="lazy"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = FALLBACK_IMAGE;
                    }}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Gradient Overlay for badges */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

                  {/* Top Badges: Collection & Featured */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-10">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase backdrop-blur-md border shadow-md ${
                        isMen
                          ? 'bg-blue-950/80 text-blue-200 border-blue-600/40'
                          : isWomen
                          ? 'bg-rose-950/80 text-rose-200 border-rose-600/40'
                          : 'bg-purple-950/80 text-purple-200 border-purple-600/40'
                      }`}
                    >
                      {isMen ? "Men's Collection" : isWomen ? "Women's Collection" : 'Unisex'}
                    </span>

                    <button
                      onClick={() => handleToggleFeatured(p.id)}
                      disabled={actionLoading}
                      title={p.is_featured ? 'Featured spotlight active' : 'Click to spotlight'}
                      className={`p-1.5 rounded-full backdrop-blur-md border transition-all cursor-pointer ${
                        p.is_featured
                          ? 'bg-amber-500/90 text-[#10271F] border-amber-300 shadow-lg'
                          : 'bg-black/40 text-white/70 border-white/20 hover:text-amber-400'
                      }`}
                    >
                      <Star className={`w-3.5 h-3.5 ${p.is_featured ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  {/* Quick Action Overlay Bar on Hover */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 z-10">
                    <div className="text-white">
                      <p className="text-[10px] font-mono text-[#C5A04A] tracking-wider uppercase font-semibold">{sku}</p>
                      <p className="text-sm font-bold font-mono">
                        {price ? `₹${Number(price).toLocaleString('en-IN')}` : 'Bespoke Quote'}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => setViewingProduct(p)}
                        title="View details"
                        className="p-2 rounded-xl bg-black/60 backdrop-blur-md text-[#DCE6DD] hover:text-white border border-white/20 transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => handleOpenEdit(p)}
                        title="Edit garment"
                        className="p-2 rounded-xl bg-black/60 backdrop-blur-md text-[#C5A04A] hover:bg-[#C5A04A] hover:text-[#10271F] border border-[#C5A04A]/40 transition-colors cursor-pointer"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => setDeleteConfirmProduct(p)}
                        title="Delete garment"
                        className="p-2 rounded-xl bg-black/60 backdrop-blur-md text-rose-400 hover:bg-rose-600 hover:text-white border border-rose-500/30 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Card Content Footer */}
                <div className="p-4 space-y-2.5 flex-1 flex flex-col justify-between bg-white">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#15372B]/60 font-semibold">
                        {p.category?.name || 'Artisanal Garment'}
                      </span>
                      <span className="text-[10px] text-[#15372B]/80 flex items-center gap-1 font-medium">
                        <Scissors className="w-3 h-3 text-[#C5A04A]" />
                        {p.estimated_stitching_days || 14}d craft
                      </span>
                    </div>

                    <h3 className="font-semibold text-[#15372B] text-sm line-clamp-1 group-hover:text-[#C5A04A] transition-colors mt-1 font-serif">
                      {displayName}
                    </h3>

                    {p.fabric && (
                      <p className="text-[11px] text-gray-500 line-clamp-1 mt-0.5">
                        {p.fabric}
                      </p>
                    )}
                  </div>

                  {/* Publication Toggle Footer */}
                  <div className="pt-2 border-t border-[#DCE6DD] flex items-center justify-between text-xs">
                    <button
                      onClick={() => handleTogglePublish(p.id)}
                      disabled={actionLoading}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold transition-all border cursor-pointer ${
                        p.is_published
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                          : 'bg-[#F8F6F0] text-gray-500 border-[#DCE6DD]'
                      }`}
                    >
                      {p.is_published ? (
                        <>
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          Published
                        </>
                      ) : (
                        <>
                          <EyeOff className="w-3 h-3" />
                          Draft (Hidden)
                        </>
                      )}
                    </button>

                    <a
                      href={`http://localhost:5173/designs/${p.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="View on Storefront"
                      className="text-[11px] text-[#15372B] hover:text-[#C5A04A] flex items-center gap-1 font-semibold transition-colors"
                    >
                      <span>Store</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* ============================================================ */
        /* TABLE VIEW (ALTERNATIVE DENSE PRESENTATION)                  */
        /* ============================================================ */
        <div className="bg-white border border-[#DCE6DD] rounded-3xl overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#DCE6DD] text-[#15372B]/70 uppercase tracking-wider font-mono text-[10px] bg-[#F8F6F0]">
                  <th className="py-3 px-4 font-bold">Garment</th>
                  <th className="py-3 px-3 font-bold">Collection</th>
                  <th className="py-3 px-3 font-bold">Category</th>
                  <th className="py-3 px-3 font-bold">Fabric</th>
                  <th className="py-3 px-3 font-bold text-right">Starting Price</th>
                  <th className="py-3 px-3 font-bold text-center">Status</th>
                  <th className="py-3 px-3 font-bold text-center">Featured</th>
                  <th className="py-3 px-4 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE6DD]/60">
                {products.map((p) => {
                  const displayName = p.name || p.title || 'Untitled Garment';
                  const sku = `GB-${String(p.id).padStart(3, '0')}`;
                  const img = (p.images && p.images[0]?.image_url) || p.image_url || FALLBACK_IMAGE;
                  const price = p.starting_price !== null && p.starting_price !== undefined ? p.starting_price : p.price;

                  return (
                    <tr key={p.id} className="hover:bg-[#F8F6F0]/60 transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={img}
                            alt={displayName}
                            onError={(e) => { e.target.src = FALLBACK_IMAGE; }}
                            className="w-12 h-14 rounded-lg object-cover border border-[#DCE6DD]"
                          />
                          <div>
                            <p className="font-semibold text-[#15372B] font-serif">{displayName}</p>
                            <p className="text-[10px] text-gray-500 font-mono">{sku}</p>
                          </div>
                        </div>
                      </td>

                      <td className="py-3 px-3">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                            p.gender === 'men'
                              ? 'bg-blue-50 text-blue-700 border-blue-200'
                              : 'bg-rose-50 text-rose-700 border-rose-200'
                          }`}
                        >
                          {p.gender === 'men' ? "Men's" : "Women's"}
                        </span>
                      </td>

                      <td className="py-3 px-3 text-[#15372B] font-medium">
                        {p.category?.name || 'Bespoke'}
                      </td>

                      <td className="py-3 px-3 text-gray-600">
                        {p.fabric || 'Pure Artisanal Silk'}
                      </td>

                      <td className="py-3 px-3 text-right font-mono text-[#15372B] font-bold">
                        {price ? `₹${Number(price).toLocaleString('en-IN')}` : 'Bespoke'}
                      </td>

                      <td className="py-3 px-3 text-center">
                        <button
                          onClick={() => handleTogglePublish(p.id)}
                          className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border cursor-pointer ${
                            p.is_published
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                              : 'bg-gray-100 text-gray-500 border-gray-200'
                          }`}
                        >
                          {p.is_published ? 'Live' : 'Draft'}
                        </button>
                      </td>

                      <td className="py-3 px-3 text-center">
                        <button
                          onClick={() => handleToggleFeatured(p.id)}
                          className={`p-1.5 rounded-lg border cursor-pointer ${
                            p.is_featured
                              ? 'bg-amber-50 text-amber-600 border-amber-300'
                              : 'text-gray-400 border-transparent hover:text-amber-500'
                          }`}
                        >
                          <Star className={`w-3.5 h-3.5 ${p.is_featured ? 'fill-current' : ''}`} />
                        </button>
                      </td>

                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => setViewingProduct(p)}
                            title="View"
                            className="p-1.5 rounded-lg bg-[#F8F6F0] text-[#15372B] hover:bg-[#DCE6DD] border border-[#DCE6DD] cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleOpenEdit(p)}
                            title="Edit"
                            className="p-1.5 rounded-lg bg-[#F8F6F0] text-[#C5A04A] hover:bg-[#C5A04A] hover:text-[#10271F] border border-[#DCE6DD] cursor-pointer"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setDeleteConfirmProduct(p)}
                            title="Delete"
                            className="p-1.5 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 border border-rose-200 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Pagination Bar */}
      {totalPages > 1 && (
        <div className="p-4 bg-white border border-[#DCE6DD] rounded-2xl flex items-center justify-between text-xs text-[#15372B] shadow-xs">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-4 py-2 rounded-xl bg-[#F8F6F0] border border-[#DCE6DD] disabled:opacity-40 hover:border-[#15372B] text-[#15372B] transition-colors cursor-pointer"
          >
            Previous
          </button>
          <span className="font-semibold">Page {page} of {totalPages}</span>
          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="px-4 py-2 rounded-xl bg-[#F8F6F0] border border-[#DCE6DD] disabled:opacity-40 hover:border-[#15372B] text-[#15372B] transition-colors cursor-pointer"
          >
            Next
          </button>
        </div>
      )}

      {/* ============================================================ */}
      {/* SECTION 6: PRODUCT UPLOAD / EDIT WORKFLOW MODAL             */}
      {/* ============================================================ */}
      {showProductModal && (
        <div className="fixed inset-0 md:left-64 z-40 bg-black/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-hidden">
          <div className="bg-white border border-[#DCE6DD] w-full h-full max-w-6xl max-h-[95vh] rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-fadeIn">
            {/* Sticky Header */}
            <div className="sticky top-0 z-20 px-6 sm:px-8 py-5 bg-white border-b border-[#DCE6DD] flex items-center justify-between shrink-0">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#15372B] font-serif">
                  {editingProduct ? 'Edit Atelier Garment' : 'Upload New Design Creation'}
                </h2>
                <p className="text-xs text-[#C5A04A] font-semibold mt-0.5">
                  Configure photography, collection assignment, fabric specifications & atelier details
                </p>
              </div>
              <button
                onClick={() => setShowProductModal(false)}
                className="p-2 rounded-xl bg-[#F8F6F0] text-[#15372B] hover:bg-[#DCE6DD] border border-[#DCE6DD] transition-colors cursor-pointer"
                title="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Independent Scrollable Form Body */}
            <form onSubmit={handleSaveProduct} className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6 overscroll-contain text-xs">
              {/* Collection Assignment (Critical Separation) */}
              <div className="bg-[#F8F6F0] p-5 rounded-2xl border border-[#DCE6DD] space-y-3">
                <label className="text-[#15372B] font-bold uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#C5A04A]" />
                  Collection Assignment * (Determines Customer Storefront Placement)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <label
                    className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      formData.gender === 'men'
                        ? 'bg-white border-[#15372B] shadow-sm'
                        : 'bg-white/60 border-[#DCE6DD] text-gray-500 hover:border-[#15372B]/50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="collection"
                      value="men"
                      checked={formData.gender === 'men'}
                      onChange={() => setFormData({ ...formData, gender: 'men' })}
                      className="accent-[#15372B] w-4 h-4"
                    />
                    <div>
                      <p className="font-bold text-xs text-[#15372B]">Men's Atelier</p>
                      <p className="text-[10px] text-gray-500">Sherwanis, Bandhgalas, Kurtas, Suits</p>
                    </div>
                  </label>

                  <label
                    className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      formData.gender === 'women'
                        ? 'bg-white border-[#15372B] shadow-sm'
                        : 'bg-white/60 border-[#DCE6DD] text-gray-500 hover:border-[#15372B]/50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="collection"
                      value="women"
                      checked={formData.gender === 'women'}
                      onChange={() => setFormData({ ...formData, gender: 'women' })}
                      className="accent-[#15372B] w-4 h-4"
                    />
                    <div>
                      <p className="font-bold text-xs text-[#15372B]">Women's Atelier</p>
                      <p className="text-[10px] text-gray-500">Lehengas, Sarees, Anarkalis, Gowns</p>
                    </div>
                  </label>
                </div>
              </div>

              {/* Basic Garment Info Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="sm:col-span-2 lg:col-span-3 space-y-1">
                  <label className="text-[#15372B] font-bold">Garment Title / Creation Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Royal Emerald Handcrafted Raw Silk Sherwani"
                    className="w-full bg-[#F8F6F0] border border-[#DCE6DD] text-[#15372B] px-3.5 py-2.5 rounded-xl focus:outline-none focus:border-[#C5A04A] focus:bg-white text-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[#15372B] font-bold">Category *</label>
                  <select
                    required
                    value={formData.category_id}
                    onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
                    className="w-full bg-[#F8F6F0] border border-[#DCE6DD] text-[#15372B] px-3.5 py-2.5 rounded-xl focus:outline-none focus:border-[#C5A04A] focus:bg-white text-xs"
                  >
                    <option value="">Select Category</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[#15372B] font-bold">Starting Price (₹) *</label>
                  <input
                    type="number"
                    min="0"
                    step="100"
                    required
                    value={formData.starting_price}
                    onChange={(e) => setFormData({ ...formData, starting_price: e.target.value })}
                    placeholder="e.g. 32000"
                    className="w-full bg-[#F8F6F0] border border-[#DCE6DD] text-[#15372B] px-3.5 py-2.5 rounded-xl focus:outline-none focus:border-[#C5A04A] focus:bg-white text-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[#15372B] font-bold">Artisanal Fabric</label>
                  <input
                    type="text"
                    value={formData.fabric}
                    onChange={(e) => setFormData({ ...formData, fabric: e.target.value })}
                    placeholder="e.g. Pure Banarasi Katan Silk with Zari"
                    className="w-full bg-[#F8F6F0] border border-[#DCE6DD] text-[#15372B] px-3.5 py-2.5 rounded-xl focus:outline-none focus:border-[#C5A04A] focus:bg-white text-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[#15372B] font-bold">Estimated Stitching Duration (Days)</label>
                  <input
                    type="number"
                    min="1"
                    value={formData.estimated_stitching_days}
                    onChange={(e) => setFormData({ ...formData, estimated_stitching_days: e.target.value })}
                    placeholder="e.g. 14"
                    className="w-full bg-[#F8F6F0] border border-[#DCE6DD] text-[#15372B] px-3.5 py-2.5 rounded-xl focus:outline-none focus:border-[#C5A04A] focus:bg-white text-xs"
                  />
                </div>

                <div className="sm:col-span-2 space-y-1">
                  <label className="text-[#15372B] font-bold">Available Color Palette (comma-separated)</label>
                  <input
                    type="text"
                    value={formData.colors}
                    onChange={(e) => setFormData({ ...formData, colors: e.target.value })}
                    placeholder="e.g. Emerald Green, Vintage Gold, Royal Wine, Ivory"
                    className="w-full bg-[#F8F6F0] border border-[#DCE6DD] text-[#15372B] px-3.5 py-2.5 rounded-xl focus:outline-none focus:border-[#C5A04A] focus:bg-white text-xs"
                  />
                </div>

                <div className="sm:col-span-2 lg:col-span-3 space-y-1">
                  <label className="text-[#15372B] font-bold">Short Tagline / Summary</label>
                  <input
                    type="text"
                    value={formData.short_description}
                    onChange={(e) => setFormData({ ...formData, short_description: e.target.value })}
                    placeholder="e.g. Hand-embroidered regal silhouette tailored for wedding celebrations"
                    className="w-full bg-[#F8F6F0] border border-[#DCE6DD] text-[#15372B] px-3.5 py-2.5 rounded-xl focus:outline-none focus:border-[#C5A04A] focus:bg-white text-xs"
                  />
                </div>

                <div className="sm:col-span-2 lg:col-span-3 space-y-1">
                  <label className="text-[#15372B] font-bold">Design & Craftsmanship Details</label>
                  <textarea
                    rows={4}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Elaborate on the embroidery, silhouette cuts, inner lining, and bespoke measurement options..."
                    className="w-full bg-[#F8F6F0] border border-[#DCE6DD] text-[#15372B] px-3.5 py-2.5 rounded-xl focus:outline-none focus:border-[#C5A04A] focus:bg-white text-xs leading-relaxed"
                  />
                </div>
              </div>

              {/* Product Photography & Gallery (Section 3 & 6) */}
              <div className="bg-[#F8F6F0] p-5 rounded-2xl border border-[#DCE6DD] space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <label className="text-[#15372B] font-bold text-xs flex items-center gap-1.5">
                    <ImageIcon className="w-4 h-4 text-[#C5A04A]" />
                    Fashion Photography Gallery
                  </label>
                  <span className="text-[10px] text-gray-500">Upload direct local file or paste external high-res URL</span>
                </div>

                {/* Upload or Add URL Controls */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="flex items-center justify-center gap-2 p-3.5 rounded-xl border-2 border-dashed border-[#C5A04A] bg-white text-[#15372B] hover:bg-[#C5A04A]/10 cursor-pointer transition-colors shadow-xs">
                    <Upload className="w-4 h-4 text-[#C5A04A]" />
                    <span className="font-bold text-xs">{uploadingImage ? 'Uploading photo...' : 'Upload Image File (JPG/PNG/WebP)'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      disabled={uploadingImage}
                      className="hidden"
                    />
                  </label>

                  <div className="flex gap-2">
                    <input
                      type="url"
                      id="image_url_input"
                      placeholder="Or paste image URL (https://...)"
                      className="flex-1 bg-white border border-[#DCE6DD] text-[#15372B] px-3 py-2 rounded-xl text-xs focus:outline-none focus:border-[#C5A04A]"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAddImageUrl(e.target.value);
                          e.target.value = '';
                        }
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const input = document.getElementById('image_url_input');
                        if (input && input.value) {
                          handleAddImageUrl(input.value);
                          input.value = '';
                        }
                      }}
                      className="px-4 py-2 bg-[#15372B] hover:bg-[#10271F] text-white rounded-xl font-bold transition-colors cursor-pointer"
                    >
                      Add
                    </button>
                  </div>
                </div>

                {/* Images Preview Strip */}
                {formData.images.length > 0 ? (
                  <div className="space-y-2 pt-2">
                    <p className="text-[10px] text-[#15372B]/70 uppercase tracking-wider font-mono font-bold">
                      Image Gallery ({formData.images.length} photos) — First image is primary cover:
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {formData.images.map((imgUrl, idx) => (
                        <div key={idx} className="relative group w-24 h-28 rounded-xl overflow-hidden border border-[#DCE6DD] bg-white shadow-xs">
                          <img
                            src={imgUrl}
                            alt={`Preview ${idx + 1}`}
                            onError={(e) => { e.target.src = FALLBACK_IMAGE; }}
                            className="w-full h-full object-cover"
                          />
                          {idx === 0 && (
                            <span className="absolute top-1 left-1 px-1.5 py-0.5 rounded text-[8px] font-bold bg-[#C5A04A] text-[#10271F] shadow-xs">
                              Cover
                            </span>
                          )}
                          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-1.5 transition-opacity">
                            {idx !== 0 && (
                              <button
                                type="button"
                                onClick={() => setFormData(prev => ({
                                  ...prev,
                                  primary_image: imgUrl,
                                  images: [imgUrl, ...prev.images.filter(i => i !== imgUrl)]
                                }))}
                                title="Set as Cover"
                                className="p-1.5 rounded-lg bg-[#C5A04A] text-[#10271F] hover:bg-[#b59240] transition-colors"
                              >
                                <Star className="w-3.5 h-3.5 fill-current" />
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => handleRemoveImage(imgUrl)}
                              title="Remove"
                              className="p-1.5 rounded-lg bg-rose-600 text-white hover:bg-rose-700 transition-colors"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <p className="text-[11px] text-gray-500 italic">
                    No images added yet. Upload a photograph or add an image URL to showcase this garment.
                  </p>
                )}
              </div>

              {/* Visibility & Spotlight Toggles */}
              <div className="flex flex-wrap items-center gap-6 pt-2 bg-[#F8F6F0] p-4 rounded-2xl border border-[#DCE6DD]">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.is_published}
                    onChange={(e) => setFormData({ ...formData, is_published: e.target.checked })}
                    className="w-4 h-4 rounded accent-[#15372B]"
                  />
                  <span className="text-[#15372B] font-bold text-xs">Publish Immediately to Customer Storefront</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.is_featured}
                    onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
                    className="w-4 h-4 rounded accent-[#C5A04A]"
                  />
                  <span className="text-[#15372B] font-bold text-xs">Spotlight on Featured Collections</span>
                </label>
              </div>

              {/* Modal Sticky Footer */}
              <div className="sticky bottom-0 z-20 -mx-6 sm:-mx-8 -mb-6 sm:-mb-8 px-6 sm:px-8 py-4 bg-[#F8F6F0] border-t border-[#DCE6DD] flex items-center justify-end gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowProductModal(false)}
                  className="px-5 py-2.5 rounded-xl bg-white text-[#15372B] hover:bg-gray-100 border border-[#DCE6DD] font-semibold transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={actionLoading || uploadingImage}
                  className="px-6 py-2.5 rounded-xl bg-[#15372B] hover:bg-[#10271F] text-white font-bold shadow-md transition-all disabled:opacity-50 cursor-pointer"
                >
                  {actionLoading ? 'Saving...' : editingProduct ? 'Update Garment' : 'Create & Publish Garment'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* QUICK VIEW MODAL (FASHION DETAIL PREVIEW)                     */}
      {/* ============================================================ */}
      {viewingProduct && (
        <div className="fixed inset-0 md:left-64 z-40 bg-black/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-hidden">
          <div className="bg-white border border-[#DCE6DD] w-full h-full max-w-5xl max-h-[90vh] rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-fadeIn">
            {/* Sticky Header */}
            <div className="sticky top-0 z-20 px-6 py-4 bg-white border-b border-[#DCE6DD] flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-[#C5A04A] font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-[#C5A04A]/10 border border-[#C5A04A]/20">
                  GB-{String(viewingProduct.id).padStart(3, '0')}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-[#15372B] font-serif truncate max-w-md">
                  {viewingProduct.name || viewingProduct.title}
                </h3>
              </div>
              <button
                onClick={() => setViewingProduct(null)}
                className="p-2 rounded-xl bg-[#F8F6F0] text-[#15372B] hover:bg-[#DCE6DD] border border-[#DCE6DD] transition-colors cursor-pointer"
                title="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Split Content Body */}
            <div className="flex-1 overflow-y-auto p-6 flex flex-col md:flex-row gap-6">
              {/* Photo Showcase (Left) */}
              <div className="md:w-1/2 flex flex-col gap-3">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-[#F8F6F0] border border-[#DCE6DD] shadow-inner relative">
                  <img
                    src={(viewingProduct.images && viewingProduct.images[0]?.image_url) || viewingProduct.image_url || FALLBACK_IMAGE}
                    alt={viewingProduct.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                {viewingProduct.images && viewingProduct.images.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto pb-1">
                    {viewingProduct.images.map((img, i) => (
                      <div key={i} className="w-16 h-20 rounded-lg overflow-hidden border border-[#DCE6DD] shrink-0">
                        <img src={img.image_url || img} alt="" className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Details & Specifications (Right) */}
              <div className="md:w-1/2 flex flex-col justify-between space-y-4">
                <div className="space-y-4">
                  <div>
                    <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase mb-2 ${
                      viewingProduct.gender === 'men' ? 'bg-blue-50 text-blue-700 border border-blue-200' : 'bg-rose-50 text-rose-700 border border-rose-200'
                    }`}>
                      {viewingProduct.gender === 'men' ? "Men's Haute Couture" : "Women's Haute Couture"}
                    </span>
                    <h2 className="text-2xl font-bold text-[#15372B] font-serif">{viewingProduct.name || viewingProduct.title}</h2>
                    <p className="text-2xl font-bold font-mono text-[#15372B] mt-1">
                      ₹{Number(viewingProduct.starting_price || viewingProduct.price || 0).toLocaleString('en-IN')}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 p-4 bg-[#F8F6F0] rounded-2xl border border-[#DCE6DD] text-xs">
                    <div>
                      <p className="text-gray-500 text-[10px] uppercase font-mono">Category</p>
                      <p className="font-bold text-[#15372B]">{viewingProduct.category?.name || 'Bespoke Atelier'}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-[10px] uppercase font-mono">Fabric</p>
                      <p className="font-bold text-[#15372B]">{viewingProduct.fabric || 'Pure Artisanal Silk'}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-[10px] uppercase font-mono">Craft Duration</p>
                      <p className="font-bold text-[#15372B]">{viewingProduct.estimated_stitching_days || 14} days</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-[10px] uppercase font-mono">Colors</p>
                      <p className="font-bold text-[#15372B]">{viewingProduct.colors || 'Customizable'}</p>
                    </div>
                  </div>

                  {viewingProduct.short_description && (
                    <div>
                      <h4 className="text-xs font-bold text-[#15372B] uppercase tracking-wider mb-1">Tagline</h4>
                      <p className="text-xs text-gray-600 italic">{viewingProduct.short_description}</p>
                    </div>
                  )}

                  {viewingProduct.description && (
                    <div className="pt-2 border-t border-[#DCE6DD]">
                      <h4 className="text-xs font-bold text-[#15372B] uppercase tracking-wider mb-1">Artisanal Details</h4>
                      <p className="text-xs text-gray-700 leading-relaxed whitespace-pre-line">
                        {viewingProduct.description}
                      </p>
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-[#DCE6DD] flex items-center justify-between">
                  <a
                    href={`http://localhost:5173/designs/${viewingProduct.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-[#15372B] hover:text-[#C5A04A] font-semibold transition-colors"
                  >
                    <span>Open on Customer Website</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    onClick={() => {
                      const p = viewingProduct;
                      setViewingProduct(null);
                      handleOpenEdit(p);
                    }}
                    className="px-5 py-2.5 rounded-xl bg-[#15372B] hover:bg-[#10271F] text-white font-bold text-xs shadow-md transition-colors cursor-pointer"
                  >
                    Edit Garment
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* DELETE CONFIRMATION MODAL                                    */}
      {/* ============================================================ */}
      {deleteConfirmProduct && (
        <div className="fixed inset-0 md:left-64 z-40 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-[#DCE6DD] w-full max-w-sm rounded-3xl p-6 text-center space-y-4 shadow-2xl animate-fadeIn">
            <Trash2 className="w-10 h-10 mx-auto text-rose-500" />
            <h3 className="text-base font-bold text-[#15372B] font-serif">Remove this Garment?</h3>
            <p className="text-xs text-gray-600">
              "{deleteConfirmProduct.name || deleteConfirmProduct.title}" will be safely unlisted from the catalog and customer collections.
            </p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={() => setDeleteConfirmProduct(null)}
                className="px-4 py-2 rounded-xl bg-[#F8F6F0] text-[#15372B] text-xs hover:bg-[#DCE6DD] font-semibold transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDeleteProduct(deleteConfirmProduct.id)}
                disabled={actionLoading}
                className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-md transition-colors cursor-pointer"
              >
                {actionLoading ? 'Deleting...' : 'Confirm Remove'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Category Management Modal */}
      {showCategoryModal && (
        <CategoryModal
          categories={categories}
          onClose={() => setShowCategoryModal(false)}
          onRefresh={() => {
            fetchCategories();
            fetchProducts();
          }}
        />
      )}
    </div>
  );
};

// Sub-component for Category Management
const CategoryModal = ({ categories, onClose, onRefresh }) => {
  const [cats, setCats] = useState(categories);
  const [editingCat, setEditingCat] = useState(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const resetForm = () => {
    setEditingCat(null);
    setName('');
    setDescription('');
  };

  const handleEdit = (c) => {
    setEditingCat(c);
    setName(c.name);
    setDescription(c.description || '');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      if (editingCat) {
        await adminProductService.updateCategory(editingCat.id, { name, description });
      } else {
        await adminProductService.createCategory({ name, description });
      }
      resetForm();
      onRefresh();
    } catch (err) {
      alert(err.message || 'Error saving category');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this category? Products assigned to it must be reassigned first.')) return;
    try {
      setLoading(true);
      await adminProductService.deleteCategory(id);
      onRefresh();
    } catch (err) {
      alert(err.message || 'Failed to delete category');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 md:left-64 z-40 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border border-[#DCE6DD] w-full max-w-lg rounded-3xl p-6 space-y-4 shadow-2xl animate-fadeIn">
        <div className="flex items-center justify-between border-b border-[#DCE6DD] pb-3">
          <h3 className="text-base font-bold text-[#15372B] font-serif">Category Management</h3>
          <button onClick={onClose} className="p-1 rounded-lg text-gray-400 hover:text-[#15372B] cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 text-xs bg-[#F8F6F0] p-4 rounded-2xl border border-[#DCE6DD]">
          <h4 className="font-bold text-[#15372B]">{editingCat ? 'Edit Category' : 'Create New Category'}</h4>
          <div>
            <label className="text-gray-700 font-semibold">Category Name *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Bandhgala Suits"
              className="w-full mt-1 bg-white border border-[#DCE6DD] text-[#15372B] px-3 py-2 rounded-xl focus:outline-none focus:border-[#C5A04A]"
            />
          </div>
          <div>
            <label className="text-gray-700 font-semibold">Description (Optional)</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Traditional royal tailored jackets"
              className="w-full mt-1 bg-white border border-[#DCE6DD] text-[#15372B] px-3 py-2 rounded-xl focus:outline-none focus:border-[#C5A04A]"
            />
          </div>
          <div className="flex items-center justify-end gap-2 pt-1">
            {editingCat && (
              <button
                type="button"
                onClick={resetForm}
                className="px-3 py-1.5 rounded-lg bg-white border border-[#DCE6DD] text-gray-600 text-xs cursor-pointer"
              >
                Cancel
              </button>
            )}
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-1.5 rounded-lg bg-[#15372B] hover:bg-[#10271F] text-white text-xs font-bold transition-colors cursor-pointer"
            >
              {loading ? 'Saving...' : editingCat ? 'Update' : 'Create'}
            </button>
          </div>
        </form>

        <div className="space-y-2 max-h-56 overflow-y-auto">
          <p className="text-[10px] text-gray-500 uppercase font-mono font-bold">Existing Categories ({categories.length})</p>
          {categories.map((c) => (
            <div key={c.id} className="flex items-center justify-between p-3 rounded-xl bg-[#F8F6F0] border border-[#DCE6DD] text-xs">
              <div>
                <p className="font-bold text-[#15372B]">{c.name}</p>
                {c.description && <p className="text-[10px] text-gray-500">{c.description}</p>}
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => handleEdit(c)}
                  className="p-1.5 text-[#C5A04A] hover:bg-[#C5A04A]/10 rounded-lg transition-colors cursor-pointer"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleDelete(c.id)}
                  className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;