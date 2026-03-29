require('dotenv').config();
const express = require('express');
const path = require('path');
const { supabaseAdmin } = require('./supabase');
const STATIC_PRODUCTS = require('./data/products');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// GET /api/products - fetch all products, optional ?category= filter
app.get('/api/products', async (req, res) => {
  const { category } = req.query;

  const staticProducts = () => {
    const products = category
      ? STATIC_PRODUCTS.filter(p => p.category === category)
      : STATIC_PRODUCTS;
    return res.json(products);
  };

  if (!supabaseAdmin) return staticProducts();

  try {
    let query = supabaseAdmin.from('products').select('*');
    if (category) query = query.eq('category', category);

    const { data, error } = await query;

    if (error || !Array.isArray(data) || data.length === 0) {
      console.warn('Supabase fallback:', error?.message || 'empty result');
      return staticProducts();
    }
    res.json(data);
  } catch (err) {
    console.warn('Supabase exception:', err.message);
    staticProducts();
  }
});

// POST /api/prescriptions - save a prescription
app.post('/api/prescriptions', async (req, res) => {
  if (!supabaseAdmin) return res.status(503).json({ error: 'Database not configured' });

  const { data, error } = await supabaseAdmin
    .from('prescriptions')
    .insert([req.body])
    .select();

  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json(data[0]);
});

// GET /api/analytics - total orders, revenue, orders by category
app.get('/api/analytics', async (req, res) => {
  if (!supabaseAdmin) return res.json({ totalOrders: 0, totalRevenue: 0, byCategory: {} });

  const { data: orders, error } = await supabaseAdmin
    .from('orders')
    .select('total_price, product_category');

  if (error) return res.status(500).json({ error: error.message });

  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((sum, o) => sum + (o.total_price || 0), 0);
  const byCategory = orders.reduce((acc, o) => {
    const cat = o.product_category || 'uncategorized';
    acc[cat] = (acc[cat] || 0) + 1;
    return acc;
  }, {});

  res.json({ totalOrders, totalRevenue, byCategory });
});

// Local dev
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`OptiVue server running on port ${PORT}`);
  });
}

// Vercel serverless export
module.exports = app;
