require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const { createClient } = require('@supabase/supabase-js');
const PRODUCTS = require('../data/products');

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SECRET_KEY
);

async function seed() {
  console.log('OptiVue seeder starting…\n');

  // Strip the id field so Supabase auto-assigns serial IDs
  const rows = PRODUCTS.map(({ id, ...rest }) => rest);

  // Clear dependent tables first, then products
  await supabase.from('orders').delete().neq('id', 0);
  await supabase.from('prescriptions').delete().neq('id', 0);
  const { error: delError } = await supabase.from('products').delete().neq('id', 0);
  if (delError) {
    console.error('❌ Could not clear products table:', delError.message);
    console.log('\n👉 Make sure you have run scripts/migrate.sql in the Supabase SQL Editor first.');
    process.exit(1);
  }

  // Insert all products
  const { data, error } = await supabase.from('products').insert(rows).select();
  if (error) {
    console.error('❌ Insert failed:', error.message);
    process.exit(1);
  }

  console.log(`✅ Inserted ${data.length} products:\n`);
  ['Prescription Frames', 'Sunglasses', 'Contact Lenses'].forEach(cat => {
    const count = data.filter(p => p.category === cat).length;
    console.log(`   ${count}x ${cat}`);
  });
  console.log('\n✨ Done! Your Supabase products table is ready.');
}

seed();
