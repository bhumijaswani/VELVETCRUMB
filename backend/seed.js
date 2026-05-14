const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const User = require('./models/User');
const Product = require('./models/Product');

const products = [
  { name: 'Dark Chocolate Truffle Cake', description: 'Indulgent layers of dark chocolate ganache and moist chocolate sponge. A chocoholic\'s dream.', price: 850, category: 'cakes', isFeatured: true, weight: '500g', servings: 6, tags: ['chocolate', 'bestseller'], image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400' },
  { name: 'Strawberry Chiffon Cake', description: 'Light, airy chiffon cake layered with fresh strawberries and cream. Perfect for celebrations.', price: 750, category: 'cakes', isFeatured: true, weight: '500g', servings: 6, tags: ['strawberry', 'light'], image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400' },
  { name: 'Belgian Chocolate Éclair', description: 'Classic French pastry filled with rich custard and topped with Belgian chocolate glaze.', price: 120, category: 'pastries', isFeatured: true, tags: ['french', 'chocolate'], image: 'https://images.unsplash.com/photo-1603532648955-039310d9ed75?w=400' },
  { name: 'Butter Croissant', description: 'Flaky, buttery layers baked to golden perfection. Made fresh every morning.', price: 80, category: 'pastries', tags: ['french', 'buttery'], image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400' },
  { name: 'Almond Biscotti', description: 'Twice-baked Italian cookies with whole almonds. Perfect with coffee.', price: 220, category: 'cookies', weight: '200g', tags: ['italian', 'almond'], image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400' },
  { name: 'Double Fudge Brownie', description: 'Dense, fudgy brownies packed with chocolate chips and walnuts. Sinfully good.', price: 180, category: 'brownies', isFeatured: true, weight: '200g', tags: ['fudgy', 'bestseller'], image: 'https://images.unsplash.com/photo-1607103058027-4e2db3b9f1c4?w=400' },
  { name: 'Artisan Sourdough', description: '72-hour fermented sourdough with a crispy crust and chewy crumb. Made with heritage wheat.', price: 320, category: 'breads', weight: '800g', tags: ['artisan', 'sourdough'], image: 'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=400' },
  { name: 'Mango Cheesecake', description: 'Creamy New York style cheesecake crowned with fresh Alphonso mango compote.', price: 680, category: 'cakes', isFeatured: true, weight: '400g', servings: 5, tags: ['mango', 'summer'], image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400' },
  { name: 'Hazelnut Latte', description: 'Smooth espresso with steamed milk and house-made hazelnut syrup.', price: 180, category: 'drinks', tags: ['coffee', 'hazelnut'], image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400' },
  { name: 'Red Velvet Cake', description: 'Velvety red layers with cream cheese frosting. An American classic reimagined.', price: 800, category: 'cakes', weight: '500g', servings: 6, tags: ['classic', 'cream cheese'], image: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=400' },
  { name: 'Pistachio Macaron Box', description: 'Six delicate French macarons filled with pistachio buttercream. A gift in itself.', price: 480, category: 'specials', tags: ['french', 'pistachio', 'gift'], image: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=400' },
  { name: 'Cinnamon Danish', description: 'Spiral pastry with cinnamon sugar filling and vanilla glaze. Fresh-baked daily.', price: 95, category: 'pastries', tags: ['cinnamon', 'danish'], image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400' },
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB');

  await User.deleteMany({});
  await Product.deleteMany({});

  // Create admin
  await User.create({
    name: 'Admin',
    email: 'admin@velvetcrumb.com',
    password: 'admin123',
    role: 'admin',
  });

  // Create sample customer
  await User.create({
    name: 'Jane Doe',
    email: 'jane@example.com',
    password: 'password123',
    role: 'customer',
    phone: '9876543210',
  });

  await Product.insertMany(products);

  console.log('✅ Seeded: 1 admin, 1 customer, 12 products');
  console.log('Admin login: admin@velvetcrumb.com / admin123');
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
