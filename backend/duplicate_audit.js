'use strict';
const { Product, ProductImage, sequelize } = require('./models');

async function checkDuplicates() {
  await sequelize.authenticate();
  const products = await Product.findAll({
    include: [{ model: ProductImage, as: 'images' }],
    paranoid: false
  });
  
  console.log('=== DUPLICATE AUDIT REPORT ===');
  console.log('Total products in database (including soft-deleted):', products.length);
  
  const nameMap = {};
  const slugMap = {};
  const imageMap = {};
  
  products.forEach(p => {
    const n = p.name.trim().toLowerCase();
    nameMap[n] = nameMap[n] || [];
    nameMap[n].push(p.id);
    
    const s = p.slug.trim().toLowerCase();
    slugMap[s] = slugMap[s] || [];
    slugMap[s].push(p.id);
    
    if (p.images && p.images.length > 0) {
      p.images.forEach(img => {
        const u = img.image_url;
        imageMap[u] = imageMap[u] || [];
        imageMap[u].push({ productId: p.id, productName: p.name });
      });
    }
  });
  
  console.log('\n--- Name Duplicates ---');
  let nameDups = 0;
  for (const [name, ids] of Object.entries(nameMap)) {
    if (ids.length > 1) {
      console.log(`Duplicate Name: "${name}" -> Product IDs: ${ids.join(', ')}`);
      nameDups++;
    }
  }
  if (nameDups === 0) console.log('None. All product names are unique.');
  
  console.log('\n--- Slug Duplicates ---');
  let slugDups = 0;
  for (const [slug, ids] of Object.entries(slugMap)) {
    if (ids.length > 1) {
      console.log(`Duplicate Slug: "${slug}" -> Product IDs: ${ids.join(', ')}`);
      slugDups++;
    }
  }
  if (slugDups === 0) console.log('None. All product slugs are unique.');

  console.log('\n--- Image URL Reuse Across Products ---');
  let imgReused = 0;
  for (const [url, prods] of Object.entries(imageMap)) {
    if (prods.length > 1) {
      console.log(`Shared Image URL: ${url}`);
      prods.forEach(p => console.log(`  -> Product ID ${p.productId}: ${p.productName}`));
      imgReused++;
    }
  }
  if (imgReused === 0) console.log('None. All products have dedicated images.');
  
  await sequelize.close();
}

checkDuplicates().catch(err => {
  console.error(err);
  process.exit(1);
});

