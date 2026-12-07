'use strict';

const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });
const app = require('./app');

async function runTests() {
  const http = require('http');
  const server = http.createServer(app);

  await new Promise((resolve) => server.listen(0, resolve));
  const port = server.address().port;
  const baseUrl = `http://127.0.0.1:${port}/api`;

  console.log(`\n======================================================`);
  console.log(`🧪 GREENBIRD DESIGNERS — INTEGRATED TEST SUITE`);
  console.log(`Server listening on internal test port: ${port}`);
  console.log(`======================================================\n`);

  let passed = 0;
  let failed = 0;

  async function req(url, options = {}) {
    const res = await fetch(url, options);
    const data = await res.json().catch(() => null);
    return { status: res.status, data, headers: res.headers };
  }

  function assert(condition, testName, detail = '') {
    if (condition) {
      console.log(`✅ PASS: ${testName} ${detail}`);
      passed++;
    } else {
      console.error(`❌ FAIL: ${testName} ${detail}`);
      failed++;
    }
  }

  try {
    // 1. Health check
    const health = await req(`${baseUrl}/health`);
    assert(health.status === 200 && health.data?.success, 'GET /api/health');

    // 2. Public categories
    const categories = await req(`${baseUrl}/categories`);
    assert(categories.status === 200 && Array.isArray(categories.data?.data), 'GET /api/categories', `(Found ${categories.data?.data?.length} categories)`);

    // 3. Featured products
    const featured = await req(`${baseUrl}/products/featured?limit=6`);
    const featuredItems = Array.isArray(featured.data?.data) ? featured.data.data : [];
    assert(featured.status === 200 && featuredItems.length > 0, 'GET /api/products/featured?limit=6', `(Found ${featuredItems.length} featured products)`);

    // 4. CRITICAL: Men's Collection Filter
    const mens = await req(`${baseUrl}/products?gender=men`);
    const mensProducts = mens.data?.data?.items || [];
    const hasAnyNonMen = mensProducts.some(p => p.gender !== 'men');
    assert(
      mens.status === 200 && mensProducts.length > 0 && !hasAnyNonMen,
      'TASK TWO: /api/products?gender=men (Strict Men Isolation)',
      `(${mensProducts.length} men items, 0 women items)`
    );

    // 5. CRITICAL: Women's Collection Filter
    const womens = await req(`${baseUrl}/products?gender=women`);
    const womensProducts = womens.data?.data?.items || [];
    const hasAnyNonWomen = womensProducts.some(p => p.gender !== 'women');
    assert(
      womens.status === 200 && womensProducts.length > 0 && !hasAnyNonWomen,
      'TASK TWO: /api/products?gender=women (Strict Women Isolation)',
      `(${womensProducts.length} women items, 0 men items)`
    );

    // 6. Category URL /category/mens
    const catMens = await req(`${baseUrl}/products/category/mens`);
    const catMensProducts = catMens.data?.data?.items || [];
    const catMensWrong = catMensProducts.some(p => p.gender !== 'men');
    assert(
      catMens.status === 200 && catMensProducts.length > 0 && !catMensWrong,
      'TASK TWO: /api/products/category/mens (Category Endpoint Strict Men)',
      `(${catMensProducts.length} items, all men)`
    );

    // 7. Category URL /category/womens
    const catWomens = await req(`${baseUrl}/products/category/womens`);
    const catWomensProducts = catWomens.data?.data?.items || [];
    const catWomensWrong = catWomensProducts.some(p => p.gender !== 'women');
    assert(
      catWomens.status === 200 && catWomensProducts.length > 0 && !catWomensWrong,
      'TASK TWO: /api/products/category/womens (Category Endpoint Strict Women)',
      `(${catWomensProducts.length} items, all women)`
    );

    // 8. Public CMS Settings
    const cmsSettings = await req(`${baseUrl}/cms/settings`);
    assert(
      cmsSettings.status === 200 && cmsSettings.data?.data?.whatsapp_number,
      'GET /api/cms/settings (Public Settings)',
      `(WhatsApp: ${cmsSettings.data?.data?.whatsapp_number})`
    );

    // 9. Public CMS Content
    const cmsContent = await req(`${baseUrl}/cms/content`);
    assert(
      cmsContent.status === 200 && cmsContent.data?.data?.homepage_hero,
      'GET /api/cms/content (Public CMS Sections)',
      `(Found sections: ${Object.keys(cmsContent.data?.data || {}).join(', ')})`
    );

    // 10. Admin Authentication (extract Set-Cookie header)
    const loginRes = await req(`${baseUrl}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'superadmin@greenbirddesigners.com',
        password: process.env.SUPER_ADMIN_PASSWORD || 'GreenBird@Admin2026'
      })
    });

    const setCookieHeader = loginRes.headers.get('set-cookie');
    let cookieVal = '';
    if (setCookieHeader) {
      const match = setCookieHeader.match(/gb_admin_token=([^;]+)/);
      if (match) {
        cookieVal = `gb_admin_token=${match[1]}`;
      }
    }

    assert(
      loginRes.status === 200 && loginRes.data?.user && !!cookieVal,
      'POST /api/auth/login (Super Admin Auth & HttpOnly Cookie)',
      `(User: ${loginRes.data?.user?.name}, Role: ${loginRes.data?.user?.role})`
    );

    const authHeaders = {
      'Content-Type': 'application/json',
      'Cookie': cookieVal
    };

    // 11. Admin Dashboard Overview
    const adminDash = await req(`${baseUrl}/admin/dashboard`, { headers: authHeaders });
    assert(
      adminDash.status === 200 && adminDash.data?.data?.summary?.orders,
      'GET /api/admin/dashboard (Summary with Orders & Requests)',
      `(Products: ${adminDash.data?.data?.summary?.products?.total}, Orders: ${adminDash.data?.data?.summary?.orders?.total})`
    );

    // 12. Admin Products Module
    const adminProducts = await req(`${baseUrl}/admin/products?limit=5`, { headers: authHeaders });
    assert(
      adminProducts.status === 200 && Array.isArray(adminProducts.data?.data?.products),
      'GET /api/admin/products (Module 1: Products & Catalog)',
      `(${adminProducts.data?.data?.pagination?.total} total garments)`
    );

    // 13. Admin Custom Requests Module
    const adminCustom = await req(`${baseUrl}/admin/custom-requests?limit=5`, { headers: authHeaders });
    assert(
      adminCustom.status === 200 && Array.isArray(adminCustom.data?.data?.requests),
      'GET /api/admin/custom-requests (Module 2: Custom Requests Pipeline)',
      `(${adminCustom.data?.data?.pagination?.total} total requests)`
    );

    // 14. Admin Orders Module
    const adminOrders = await req(`${baseUrl}/admin/orders?limit=5`, { headers: authHeaders });
    assert(
      adminOrders.status === 200 && Array.isArray(adminOrders.data?.data?.orders),
      'GET /api/admin/orders (Module 3: Orders & Stitching)',
      `(${adminOrders.data?.data?.pagination?.total} total orders)`
    );

    // 15. Admin Settings Module
    const adminSettings = await req(`${baseUrl}/admin/settings`, { headers: authHeaders });
    assert(
      adminSettings.status === 200 && adminSettings.data?.data?.settings,
      'GET /api/admin/settings (Module 4: CMS & Settings)',
      `(Settings keys loaded: ${Object.keys(adminSettings.data?.data?.settings || {}).length})`
    );

  } catch (err) {
    console.error('Test suite error:', err);
    failed++;
  } finally {
    server.close();
    console.log(`\n======================================================`);
    console.log(`📊 TEST RESULTS: ${passed} PASSED, ${failed} FAILED`);
    console.log(`======================================================\n`);
    process.exit(failed > 0 ? 1 : 0);
  }
}

runTests();
