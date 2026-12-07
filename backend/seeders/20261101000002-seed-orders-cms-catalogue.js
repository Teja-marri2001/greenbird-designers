'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const now = new Date();

    // 1. Update Men's Category Hero Image to an authentic regal Men's tailoring portrait
    await queryInterface.bulkUpdate(
      'categories',
      {
        image_url: 'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?q=80&w=1200&auto=format&fit=crop',
        updated_at: now
      },
      { slug: 'mens' }
    );

    // 2. Add authentic Men's & Women's Products
    const additionalProducts = [
      {
        id: 7,
        category_id: 2, // Men's
        gender: 'men',
        name: 'Royal Raw Silk Embroidered Sherwani',
        slug: 'royal-raw-silk-embroidered-sherwani',
        short_description: 'Regal cream & gold raw silk wedding sherwani with intricate zardozi thread embroidery.',
        description: 'Bespoke celebratory sherwani designed for high-profile weddings and galas. Tailored in pure Benarasi raw silk with tonal antique gold threadwork, structured shoulder pads, and customized churidar trousers.',
        fabric: 'Pure Raw Silk with Satin Lining',
        colors: JSON.stringify(['Ivory Gold', 'Champagne', 'Imperial Navy', 'Forest Green']),
        customization_options: JSON.stringify([
          'Custom embroidery density across chest placket and collar',
          'Tailored to chest, biceps, and shoulder-slope measurements',
          'Choice of buttons (carved brass monogram or pearl)'
        ]),
        starting_price: 42000.00,
        estimated_stitching_days: 28,
        is_available: true,
        is_featured: true,
        is_published: true,
        created_at: now,
        updated_at: now
      },
      {
        id: 8,
        category_id: 2, // Men's
        gender: 'men',
        name: 'Handcrafted Tussar Silk Nehru Jacket & Kurta',
        slug: 'handcrafted-tussar-silk-nehru-jacket',
        short_description: 'Pure textured tussar silk tailored sleeveless waistcoat paired with chanderi kurta.',
        description: 'Elegantly structured festive ensemble featuring handwoven tussar silk waistcoat, welt pocket with silk pocket square, and relaxed-fit cotton-silk kurta designed for receptions and sangeet.',
        fabric: 'Handwoven Tussar Silk with Mulberry Silk Trims',
        colors: JSON.stringify(['Mustard Gold', 'Rust Ochre', 'Slate Grey', 'Wine']),
        customization_options: JSON.stringify([
          'Choice of collar style (Mandarin, Rounded, or High-Stand)',
          'Fabric thickness selection for summer vs winter wear',
          'Personalized inner lining monogram'
        ]),
        starting_price: 18500.00,
        estimated_stitching_days: 14,
        is_available: true,
        is_featured: false,
        is_published: true,
        created_at: now,
        updated_at: now
      },
      {
        id: 9,
        category_id: 2, // Men's
        gender: 'men',
        name: 'Classic Tailored Linen Kurta & Churidar',
        slug: 'classic-tailored-linen-kurta-churidar',
        short_description: 'Airy pure handwoven Irish linen festive kurta with Mother of Pearl buttons.',
        description: 'Impeccably cut daily festive and ceremonial kurta crafted in breathable 60-lea linen, complete with side slit bar-tack reinforcements and concealed seam craftsmanship.',
        fabric: '100% Pure Organic Linen',
        colors: JSON.stringify(['White Pearl', 'Natural Beige', 'Sky Blue', 'Charcoal']),
        customization_options: JSON.stringify([
          'Full-sleeve or cuff-sleeve design options',
          'Hemline length customized to patron height',
          'Choice of trousers (Churidar, Aligarhi, or Straight Pajama)'
        ]),
        starting_price: 12000.00,
        estimated_stitching_days: 10,
        is_available: true,
        is_featured: false,
        is_published: true,
        created_at: now,
        updated_at: now
      },
      {
        id: 10,
        category_id: 2, // Men's
        gender: 'men',
        name: 'Bespoke Italian Wool Tuxedo Bandhgala Suit',
        slug: 'bespoke-italian-wool-tuxedo-bandhgala',
        short_description: 'Super 120s wool structured bandhgala cocktail suit with silk satin lapel trims.',
        description: 'A contemporary black-tie silhouette marrying European tailoring with Indian royal heritage. Precision chest canvas, Italian horsehair interlining, and satin trimmed collar and button details.',
        fabric: 'Super 120s Merino Wool with Silk Satin Accents',
        colors: JSON.stringify(['Obsidian Black', 'Midnight Navy', 'Deep Emerald']),
        customization_options: JSON.stringify([
          'Two in-person or video fitting sessions included',
          'Lapel trim and pocket welt customization',
          'Monogram embroidery inside breast pocket'
        ]),
        starting_price: 34500.00,
        estimated_stitching_days: 21,
        is_available: true,
        is_featured: true,
        is_published: true,
        created_at: now,
        updated_at: now
      },
      {
        id: 11,
        category_id: 1, // Women's
        gender: 'women',
        name: 'Royal Chanderi Silk Kurti & Palazzo Ensemble',
        slug: 'royal-chanderi-silk-kurti-palazzo',
        short_description: 'Hand-embroidered gota patti yoke paired with flared tiered palazzos.',
        description: 'Handwoven Chanderi silk straight kurta adorned with delicate dabka and mukaish needlework, paired with a crinkled tissue palazzo and scalloped chiffon dupatta.',
        fabric: 'Pure Chanderi Silk with Tissue Cotton Lining',
        colors: JSON.stringify(['Dusty Rose', 'Mint Green', 'Powder Yellow', 'Ivory']),
        customization_options: JSON.stringify([
          'Custom neckline depth and sleeve length',
          'Flare volume customization for palazzo',
          'Choice of gota border density'
        ]),
        starting_price: 19500.00,
        estimated_stitching_days: 15,
        is_available: true,
        is_featured: false,
        is_published: true,
        created_at: now,
        updated_at: now
      },
      {
        id: 12,
        category_id: 1, // Women's
        gender: 'women',
        name: 'Peach Blossom Organza Floral Drape Saree',
        slug: 'peach-blossom-organza-floral-saree',
        short_description: 'Scalloped zardozi borders with French-knot botanical embroidery on pastel organza.',
        description: 'Sheer translucent organza saree with hand-painted botanical motifs, finished with resham threadwork, sequin edging, and an unstitched heavy brocade blouse piece customized to measurements.',
        fabric: 'Pure Sheer Silk Organza with Tissue Silk Blouse',
        colors: JSON.stringify(['Peach Blossom', 'Lilac Frost', 'Aqua Pearl', 'Champagne']),
        customization_options: JSON.stringify([
          'Pre-stitched pleats option for effortless wear',
          'Blouse cut and sleeve styling tailored to patron choice',
          'Custom fall and pico edging included'
        ]),
        starting_price: 26000.00,
        estimated_stitching_days: 18,
        is_available: true,
        is_featured: true,
        is_published: true,
        created_at: now,
        updated_at: now
      }
    ];

    await queryInterface.bulkInsert('products', additionalProducts, {});

    // 3. Add Product Images for Additional Products
    const additionalImages = [
      {
        product_id: 7,
        image_url: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1200&auto=format&fit=crop',
        alt_text: 'Royal Raw Silk Embroidered Sherwani - Front View',
        display_order: 1,
        created_at: now,
        updated_at: now
      },
      {
        product_id: 8,
        image_url: 'https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?q=80&w=1200&auto=format&fit=crop',
        alt_text: 'Tussar Silk Nehru Jacket - Editorial Pose',
        display_order: 1,
        created_at: now,
        updated_at: now
      },
      {
        product_id: 9,
        image_url: 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?q=80&w=1200&auto=format&fit=crop',
        alt_text: 'Tailored Linen Kurta - Master Cut View',
        display_order: 1,
        created_at: now,
        updated_at: now
      },
      {
        product_id: 10,
        image_url: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200&auto=format&fit=crop',
        alt_text: 'Bespoke Bandhgala Tuxedo - Full Suit Structure',
        display_order: 1,
        created_at: now,
        updated_at: now
      },
      {
        product_id: 11,
        image_url: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1200&auto=format&fit=crop',
        alt_text: 'Chanderi Kurti & Palazzo - Front Flair',
        display_order: 1,
        created_at: now,
        updated_at: now
      },
      {
        product_id: 12,
        image_url: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1200&auto=format&fit=crop',
        alt_text: 'Organza Floral Saree - Drape Elegance',
        display_order: 1,
        created_at: now,
        updated_at: now
      }
    ];

    await queryInterface.bulkInsert('product_images', additionalImages, {});

    // 4. Seed Business Settings
    const initialSettings = [
      { key: 'site_name', value: 'GreenBird Designers', group: 'general', is_public: true, created_at: now, updated_at: now },
      { key: 'tagline', value: 'You Imagine It. We Stitch It.', group: 'general', is_public: true, created_at: now, updated_at: now },
      { key: 'tagline_sub', value: 'Custom Clothing. Made Specifically for You.', group: 'general', is_public: true, created_at: now, updated_at: now },
      { key: 'contact_email', value: 'concierge@greenbirddesigners.com', group: 'contact', is_public: true, created_at: now, updated_at: now },
      { key: 'contact_phone', value: '+91 98765 43210', group: 'contact', is_public: true, created_at: now, updated_at: now },
      { key: 'contact_phone_raw', value: '+919876543210', group: 'contact', is_public: true, created_at: now, updated_at: now },
      { key: 'whatsapp_number', value: '919876543210', group: 'contact', is_public: true, created_at: now, updated_at: now },
      { key: 'address_line1', value: 'GreenBird Design Studio & Atelier', group: 'contact', is_public: true, created_at: now, updated_at: now },
      { key: 'address_line2', value: '14/B, Heritage Fashion Enclave, Road No. 36', group: 'contact', is_public: true, created_at: now, updated_at: now },
      { key: 'city', value: 'Hyderabad', group: 'contact', is_public: true, created_at: now, updated_at: now },
      { key: 'state', value: 'Telangana', group: 'contact', is_public: true, created_at: now, updated_at: now },
      { key: 'pincode', value: '500033', group: 'contact', is_public: true, created_at: now, updated_at: now },
      { key: 'business_hours', value: 'Monday – Saturday: 10:00 AM – 8:00 PM | Sunday: By Appointment', group: 'contact', is_public: true, created_at: now, updated_at: now },
      { key: 'announcement_bar', value: 'Handcrafted with Passion • Bespoke Tailoring & Made-to-Measure Couture', group: 'cms', is_public: true, created_at: now, updated_at: now },
      { key: 'instagram', value: 'https://instagram.com/greenbirddesigners', group: 'social', is_public: true, created_at: now, updated_at: now },
      { key: 'facebook', value: 'https://facebook.com/greenbirddesigners', group: 'social', is_public: true, created_at: now, updated_at: now }
    ];

    await queryInterface.bulkInsert('settings', initialSettings, {});

    // 5. Seed CMS Content
    const initialCms = [
      {
        section: 'homepage_hero',
        title: 'Bespoke Indian Tailoring & Made-to-Measure Couture',
        subtitle: 'Bring your sketches, photos, or dream silhouettes. Our master karigars craft every piece strictly to your posture, height, and personal measurements.',
        content: 'Experience couture tailoring with hand-curated pure silks, authentic zardozi needlework, and doorstep delivery.',
        image_url: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1200&auto=format&fit=crop',
        metadata: JSON.stringify({ ctaText: 'Start Your Design', badgeText: '100% Custom Tailored' }),
        is_active: true,
        created_at: now,
        updated_at: now
      },
      {
        section: 'homepage_banner',
        title: 'Have A Custom Sketch Or Picture?',
        subtitle: 'Bring any design idea to life with our master karigars. Upload your Pinterest photos, celebrity references, or personal sketches.',
        content: 'We take care of fabric curation, pattern drafting, embroidery, and doorstep delivery.',
        image_url: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1200&auto=format&fit=crop',
        metadata: JSON.stringify({ ctaText: 'Start Bespoke Project' }),
        is_active: true,
        created_at: now,
        updated_at: now
      },
      {
        section: 'about_content',
        title: 'The GreenBird Atelier Heritage',
        subtitle: 'Founded on the timeless philosophy that clothing should be drafted for the individual, never mass produced.',
        content: 'From royal banarasi brocades to contemporary draped corsets, our atelier houses master pattern-makers, karigars, and personal stylists working together to bring your imagination to life.',
        image_url: 'https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?q=80&w=1200&auto=format&fit=crop',
        metadata: JSON.stringify({ established: '2024', artisansCount: '45+ Master Karigars' }),
        is_active: true,
        created_at: now,
        updated_at: now
      }
    ];

    await queryInterface.bulkInsert('cms_contents', initialCms, {});

    // 6. Seed Sample Orders with Realistic Stitching Stages
    const initialOrders = [
      {
        id: 1,
        order_number: 'GB-ORD-2026-001',
        customer_id: 1,
        customer_name: 'Priya Sharma',
        customer_email: 'priya.sharma@example.com',
        customer_phone: '+919876543211',
        shipping_address: 'Flat 402, Royal Palms, Jubilee Hills',
        city: 'Hyderabad',
        state: 'Telangana',
        pincode: '500033',
        total_amount: 38000.00,
        payment_status: 'Paid',
        payment_method: 'UPI / Razorpay',
        status: 'Stitching',
        stitching_stage: 'Hand Embroidery & Zari Work',
        stitching_notes: 'Artisan allocated: Master Rafiq. 6 kalis embroidered, dupatta border currently in zardozi frame.',
        tracking_number: null,
        delivery_date: '2026-11-20',
        created_at: now,
        updated_at: now
      },
      {
        id: 2,
        order_number: 'GB-ORD-2026-002',
        customer_id: 1,
        customer_name: 'Rajesh Verma',
        customer_email: 'rajesh.verma@example.com',
        customer_phone: '+919876543212',
        shipping_address: 'Bungalow 18, Banjara Hills Road No. 12',
        city: 'Hyderabad',
        state: 'Telangana',
        pincode: '500034',
        total_amount: 24000.00,
        payment_status: 'Paid',
        payment_method: 'Credit Card',
        status: 'Cutting',
        stitching_stage: 'Master Pattern Drafting & Canvas Cutting',
        stitching_notes: 'Postural slope profile adjusted +0.5 inch left shoulder. Wool-silk canvas cut complete.',
        tracking_number: null,
        delivery_date: '2026-11-18',
        created_at: now,
        updated_at: now
      },
      {
        id: 3,
        order_number: 'GB-ORD-2026-003',
        customer_id: 1,
        customer_name: 'Ananya Patel',
        customer_email: 'ananya.p@example.com',
        customer_phone: '+919876543213',
        shipping_address: 'Penthouse 9, Lodha Bellezza',
        city: 'Hyderabad',
        state: 'Telangana',
        pincode: '500072',
        total_amount: 28000.00,
        payment_status: 'Paid',
        payment_method: 'Net Banking',
        status: 'Quality Check',
        stitching_stage: 'Finishing & Trial Fitting Assessment',
        stitching_notes: 'All 48 panels checked for twirl drape alignment. Latkans attached to back neckline.',
        tracking_number: null,
        delivery_date: '2026-11-12',
        created_at: now,
        updated_at: now
      },
      {
        id: 4,
        order_number: 'GB-ORD-2026-004',
        customer_id: 1,
        customer_name: 'Vikramaditya Singh',
        customer_email: 'vikram.singh@example.com',
        customer_phone: '+919876543214',
        shipping_address: 'Heritage Villa, Sector 54, Golf Course Road',
        city: 'Gurugram',
        state: 'Haryana',
        pincode: '122002',
        total_amount: 42000.00,
        payment_status: 'Paid',
        payment_method: 'UPI / Direct Bank',
        status: 'Ready to Ship',
        stitching_stage: 'Steam Pressing & Royal Garment Bag Packing',
        stitching_notes: 'Dispatched via Blue Dart Air priority shipping with signature requirement.',
        tracking_number: 'BD-EXP-7729104',
        tracking_url: 'https://bluedart.com/tracking?num=BD-EXP-7729104',
        delivery_date: '2026-11-08',
        created_at: now,
        updated_at: now
      }
    ];

    await queryInterface.bulkInsert('orders', initialOrders, {});

    // 7. Seed Order Items
    const initialOrderItems = [
      {
        order_id: 1,
        product_id: 1,
        product_name: 'Emerald Raw Silk Heritage Lehenga',
        product_slug: 'emerald-raw-silk-heritage-lehenga',
        gender: 'women',
        image_url: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1200&auto=format&fit=crop',
        quantity: 1,
        unit_price: 38000.00,
        total_price: 38000.00,
        measurements: JSON.stringify({ waist: '32 in', bust: '36 in', lehenga_length: '42 in' }),
        customization_notes: 'Extra can-can volume, scalloped organza dupatta border',
        created_at: now,
        updated_at: now
      },
      {
        order_id: 2,
        product_id: 2,
        product_name: 'Ivory & Gold Royal Jodhpuri Bandhgala',
        product_slug: 'ivory-gold-royal-jodhpuri-bandhgala',
        gender: 'men',
        image_url: 'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?q=80&w=1200&auto=format&fit=crop',
        quantity: 1,
        unit_price: 24000.00,
        total_price: 24000.00,
        measurements: JSON.stringify({ chest: '40 in', shoulder: '18.5 in', jacket_length: '30 in' }),
        customization_notes: 'Monogram R.V. embroidered inside right chest pocket',
        created_at: now,
        updated_at: now
      },
      {
        order_id: 3,
        product_id: 4,
        product_name: 'Rose Gold Banarasi Silk Floor-Length Anarkali',
        product_slug: 'rose-gold-banarasi-silk-anarkali',
        gender: 'women',
        image_url: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1200&auto=format&fit=crop',
        quantity: 1,
        unit_price: 28000.00,
        total_price: 28000.00,
        measurements: JSON.stringify({ bust: '34 in', waist: '28 in', length: '54 in' }),
        customization_notes: 'Heavy zardozi yoke with churidar sleeves',
        created_at: now,
        updated_at: now
      },
      {
        order_id: 4,
        product_id: 7,
        product_name: 'Royal Raw Silk Embroidered Sherwani',
        product_slug: 'royal-raw-silk-embroidered-sherwani',
        gender: 'men',
        image_url: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1200&auto=format&fit=crop',
        quantity: 1,
        unit_price: 42000.00,
        total_price: 42000.00,
        measurements: JSON.stringify({ chest: '42 in', shoulder: '19 in', sherwani_length: '44 in' }),
        customization_notes: 'Groom wedding ensemble, matching safe dupatta in tissue silk',
        created_at: now,
        updated_at: now
      }
    ];

    await queryInterface.bulkInsert('order_items', initialOrderItems, {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('order_items', null, {});
    await queryInterface.bulkDelete('orders', null, {});
    await queryInterface.bulkDelete('cms_contents', null, {});
    await queryInterface.bulkDelete('settings', null, {});
    await queryInterface.bulkDelete('product_images', { product_id: [7, 8, 9, 10, 11, 12] }, {});
    await queryInterface.bulkDelete('products', { id: [7, 8, 9, 10, 11, 12] }, {});
  }
};

