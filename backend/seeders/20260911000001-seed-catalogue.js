'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // 1. Insert Categories
    const categoriesData = [
      {
        id: 1,
        name: "Women's",
        slug: 'womens',
        description: 'Bespoke lehengas, anarkalis, structured jackets, kurtas, and blouse designs crafted with artisanal hand embroidery and luxurious drapes.',
        image_url: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1200&auto=format&fit=crop',
        is_active: true,
        display_order: 1,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 2,
        name: "Men's",
        slug: 'mens',
        description: 'Impeccably tailored bandhgalas, raw silk achkans, asymmetrical kurtas, sherwanis, and handcrafted Nehru jackets tailored to precision.',
        image_url: 'https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?q=80&w=1200&auto=format&fit=crop',
        is_active: true,
        display_order: 2,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 3,
        name: 'Traditional',
        slug: 'traditional',
        description: 'Authentic royal silhouettes featuring intricate zari embroidery, gota patti work, Banarasi brocades, and traditional cutwork.',
        image_url: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1200&auto=format&fit=crop',
        is_active: true,
        display_order: 3,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 4,
        name: 'Contemporary',
        slug: 'contemporary',
        description: 'Modern drape sarees, pant-suit coordinates, cape lehengas, and fusion cocktail silhouettes tailored for the contemporary connoisseur.',
        image_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop',
        is_active: true,
        display_order: 4,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 5,
        name: 'Custom Designs',
        slug: 'custom-designs',
        description: 'Bring your Pinterest boards, designer references, or personal sketches. Our master artisans and pattern-makers stitch your custom creation from scratch.',
        image_url: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1200&auto=format&fit=crop',
        is_active: true,
        display_order: 5,
        created_at: new Date(),
        updated_at: new Date()
      }
    ];

    await queryInterface.bulkInsert('categories', categoriesData, {});

    // 2. Insert Products
    const productsData = [
      {
        id: 1,
        category_id: 1, // Women's
        name: 'Emerald Raw Silk Heritage Lehenga',
        slug: 'emerald-raw-silk-heritage-lehenga',
        short_description: 'Deep forest green raw silk ensemble with antique gold zardozi and floral jaal work.',
        description: 'Meticulously handcrafted over 180 artisan hours, this bridal lehenga features hand-cut kalis in rich emerald raw silk, layered with hand-worked zardozi, sequin highlights, and a sheer organza dupatta with scalloped borders.',
        fabric: 'Pure Raw Silk with Sheer Organza Dupatta',
        colors: JSON.stringify(['Emerald Green', 'Wine Red', 'Midnight Navy', 'Ivory']),
        customization_options: JSON.stringify([
          'Customizable color palette (Deep Emerald, Wine, Midnight Navy, Ivory)',
          'Custom neckline and sleeve length',
          'Custom can-can volume and flare diameter',
          'Customized blouse back pattern and latkan charms'
        ]),
        starting_price: 38000.00,
        estimated_stitching_days: 25,
        is_available: true,
        is_featured: true,
        is_published: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 2,
        category_id: 2, // Men's
        name: 'Ivory & Gold Royal Jodhpuri Bandhgala',
        slug: 'ivory-gold-royal-jodhpuri-bandhgala',
        short_description: 'Hand-structured Italian blend tailored bandhgala with carved brass monogram buttons.',
        description: 'Designed for discerning grooms and celebratory galas, this crisp bandhgala features chest canvas structuring, razor-sharp shoulder pad alignment, and intricate tone-on-tone thread embroidery across the mandarin collar and cuffs.',
        fabric: 'Wool-Silk Structured Suiting Fabric with Silk Lining',
        colors: JSON.stringify(['Ivory & Gold', 'Obsidian Black', 'Royal Navy', 'Forest Green']),
        customization_options: JSON.stringify([
          'Available in Ivory, Obsidian Black, Royal Navy, and Forest Green',
          'Tailored to chest, biceps, shoulder-slope and posture profile',
          'Personalized monogram embroidery inside inner pocket'
        ]),
        starting_price: 24000.00,
        estimated_stitching_days: 18,
        is_available: true,
        is_featured: true,
        is_published: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 3,
        category_id: 4, // Contemporary
        name: 'Midnight Velvet & Zari Draped Cocktail Saree',
        slug: 'midnight-velvet-zari-draped-saree',
        short_description: 'Pre-stitched modern drape saree with an architectural corseted bodice.',
        description: 'An effortless synthesis of classical Indian drapery and Western corsetry. Pre-pleated for zero-hassle wear, paired with an intricately boned corset blouse studded with micro crystals and dabka needlework.',
        fabric: 'Fluid Micro Velvet with Georgette Pleats',
        colors: JSON.stringify(['Midnight Emerald', 'Wine', 'Obsidian', 'Plum']),
        customization_options: JSON.stringify([
          'Pre-stitched waist height and pallu drape angle customized to height',
          'Corset boning density and back tie style tailored to preference',
          'Available in Wine, Midnight Emerald, Obsidian, and Plum'
        ]),
        starting_price: 22500.00,
        estimated_stitching_days: 16,
        is_available: true,
        is_featured: true,
        is_published: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 4,
        category_id: 3, // Traditional
        name: 'Rose Gold Banarasi Silk Floor-Length Anarkali',
        slug: 'rose-gold-banarasi-silk-anarkali',
        short_description: '48-kali flared anarkali woven with pure gold zari brocade motifs.',
        description: 'An ode to Indian royal courts. Features 48 hand-stitched flared panels that twirl with majestic grace, finished with a heavy zardozi yoke and a tissue silk dupatta.',
        fabric: 'Pure Handloom Banarasi Katan Silk with Tissue Silk Dupatta',
        colors: JSON.stringify(['Rose Gold', 'Crimson Red', 'Royal Purple', 'Mustard Gold']),
        customization_options: JSON.stringify([
          'Length and flare customized to heel height',
          'Choice of sleeve styling (Churidar sleeves or elbow cut)',
          'Custom latkans and tassel accents'
        ]),
        starting_price: 28000.00,
        estimated_stitching_days: 21,
        is_available: true,
        is_featured: true,
        is_published: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 5,
        category_id: 2, // Men's
        name: 'Asymmetrical Raw Silk Kurta & Bundi Set',
        slug: 'asymmetrical-raw-silk-kurta-bundi-set',
        short_description: 'Layered asymmetrical hem kurta paired with a geometric quilted waistcoat.',
        description: 'A contemporary festive ensemble featuring clean architectural cuts, overlapping angled placket, and a lightweight textured bundi waistcoat designed for sangeet and engagement ceremonies.',
        fabric: 'Matka Raw Silk with Cotton Silk Kurta',
        colors: JSON.stringify(['Sage Green & Cream', 'Dusty Rose', 'Midnight Blue', 'Ochre']),
        customization_options: JSON.stringify([
          'Choice of collar cut (Bandhgala, Mandarin, or Soft Mandarin)',
          'Color coordination according to couple theme',
          'Monogram pocket square detailing'
        ]),
        starting_price: 16500.00,
        estimated_stitching_days: 12,
        is_available: true,
        is_featured: false,
        is_published: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 6,
        category_id: 5, // Custom Designs
        name: 'Custom Concept: Hand-Embroidered Cape & Sharara Set',
        slug: 'custom-hand-embroidered-cape-sharara',
        short_description: 'Created from a customer’s sketch — sheer pearl-encrusted cape over high-waisted sharara pants.',
        description: 'An example of our bespoke custom process: the client brought in a mood board of pearl embroidery and botanical vines. Our studio sourced Italian tulle and mulberry silk, drafted custom patterns, and completed two fitting trials before final delivery.',
        fabric: 'Italian Net, Pure Georgette & Crepe Silk Lining',
        colors: JSON.stringify(['Pearl White', 'Blush Pink', 'Powder Blue', 'Champagne']),
        customization_options: JSON.stringify([
          'Completely bespoke from scratch based on your vision',
          'Fabric, color palette, embroidery weight, and silhouette designed for you'
        ]),
        starting_price: 32000.00,
        estimated_stitching_days: 20,
        is_available: true,
        is_featured: true,
        is_published: true,
        created_at: new Date(),
        updated_at: new Date()
      }
    ];

    await queryInterface.bulkInsert('products', productsData, {});

    // 3. Insert Product Images
    const productImagesData = [
      // Product 1 Images (Lehenga)
      {
        product_id: 1,
        image_url: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1200&auto=format&fit=crop',
        alt_text: 'Emerald Raw Silk Heritage Lehenga - Front Full View',
        display_order: 1,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        product_id: 1,
        image_url: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1200&auto=format&fit=crop',
        alt_text: 'Emerald Raw Silk Heritage Lehenga - Embroidery Details',
        display_order: 2,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        product_id: 1,
        image_url: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1200&auto=format&fit=crop',
        alt_text: 'Emerald Raw Silk Heritage Lehenga - Dupatta Border Craft',
        display_order: 3,
        created_at: new Date(),
        updated_at: new Date()
      },

      // Product 2 Images (Bandhgala)
      {
        product_id: 2,
        image_url: 'https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?q=80&w=1200&auto=format&fit=crop',
        alt_text: 'Ivory & Gold Royal Jodhpuri Bandhgala - Editorial Look',
        display_order: 1,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        product_id: 2,
        image_url: 'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?q=80&w=1200&auto=format&fit=crop',
        alt_text: 'Ivory & Gold Royal Jodhpuri Bandhgala - Collar & Button Detail',
        display_order: 2,
        created_at: new Date(),
        updated_at: new Date()
      },

      // Product 3 Images (Cocktail Saree)
      {
        product_id: 3,
        image_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop',
        alt_text: 'Midnight Velvet & Zari Draped Cocktail Saree - Front Silhouette',
        display_order: 1,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        product_id: 3,
        image_url: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1200&auto=format&fit=crop',
        alt_text: 'Midnight Velvet & Zari Draped Cocktail Saree - Pleat Detailing',
        display_order: 2,
        created_at: new Date(),
        updated_at: new Date()
      },

      // Product 4 Images (Anarkali)
      {
        product_id: 4,
        image_url: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1200&auto=format&fit=crop',
        alt_text: 'Rose Gold Banarasi Silk Anarkali - Full Flair Twirl',
        display_order: 1,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        product_id: 4,
        image_url: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1200&auto=format&fit=crop',
        alt_text: 'Rose Gold Banarasi Silk Anarkali - Brocade Yoke Close Up',
        display_order: 2,
        created_at: new Date(),
        updated_at: new Date()
      },

      // Product 5 Images (Kurta Bundi)
      {
        product_id: 5,
        image_url: 'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?q=80&w=1200&auto=format&fit=crop',
        alt_text: 'Asymmetrical Raw Silk Kurta & Bundi Set - Waistcoat View',
        display_order: 1,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        product_id: 5,
        image_url: 'https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?q=80&w=1200&auto=format&fit=crop',
        alt_text: 'Asymmetrical Raw Silk Kurta & Bundi Set - Placket Cut',
        display_order: 2,
        created_at: new Date(),
        updated_at: new Date()
      },

      // Product 6 Images (Custom Cape Sharara)
      {
        product_id: 6,
        image_url: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1200&auto=format&fit=crop',
        alt_text: 'Custom Cape & Sharara Set - Pearl Embroidery View',
        display_order: 1,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        product_id: 6,
        image_url: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1200&auto=format&fit=crop',
        alt_text: 'Custom Cape & Sharara Set - Cape Flow Silhouette',
        display_order: 2,
        created_at: new Date(),
        updated_at: new Date()
      }
    ];

    await queryInterface.bulkInsert('product_images', productImagesData, {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('product_images', null, {});
    await queryInterface.bulkDelete('products', null, {});
    await queryInterface.bulkDelete('categories', null, {});
  }
};
