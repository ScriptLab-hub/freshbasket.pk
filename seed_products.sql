-- Seed Products (3 per category)

-- Helper function to get category ID by slug
-- We will use a DO block or just subqueries in the INSERT

INSERT INTO products (category_id, name, slug, description, price, stock_quantity, image_url, is_featured)
VALUES
-- Vegetables
((SELECT id FROM categories WHERE slug = 'vegetables'), 'Fresh Spinach', 'spinach', 'Organic fresh spinach leaves, perfect for salads and cooking.', 150, 50, 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=300&q=80', true),
((SELECT id FROM categories WHERE slug = 'vegetables'), 'Red Tomatoes', 'tomatoes', 'Juicy red tomatoes, locally grown.', 120, 100, 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=300&q=80', true),
((SELECT id FROM categories WHERE slug = 'vegetables'), 'Potatoes', 'potatoes', 'Versatile potatoes for all your cooking needs.', 80, 200, 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=300&q=80', false),

-- Fruits
((SELECT id FROM categories WHERE slug = 'fruits'), 'Bananas', 'bananas', 'Sweet and nutritious bananas.', 200, 100, 'https://images.unsplash.com/photo-1603833665858-e61d17a8622e?auto=format&fit=crop&w=300&q=80', true),
((SELECT id FROM categories WHERE slug = 'fruits'), 'Red Apples', 'apples', 'Crisp and sweet red apples.', 250, 80, 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=300&q=80', true),
((SELECT id FROM categories WHERE slug = 'fruits'), 'Oranges', 'oranges', 'Juicy oranges packed with Vitamin C.', 300, 60, 'https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=300&q=80', false),

-- Meat
((SELECT id FROM categories WHERE slug = 'meat'), 'Chicken Breast', 'chicken-breast', 'Boneless, skinless chicken breast.', 800, 30, 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=300&q=80', true),
((SELECT id FROM categories WHERE slug = 'meat'), 'Beef Mince', 'beef-mince', 'Premium quality beef mince.', 1200, 20, 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=300&q=80', false),
((SELECT id FROM categories WHERE slug = 'meat'), 'Mutton Chops', 'mutton-chops', 'Fresh mutton chops for grilling or curry.', 1600, 15, 'https://images.unsplash.com/photo-1603048297172-c92544798d5e?auto=format&fit=crop&w=300&q=80', false),

-- Dairy
((SELECT id FROM categories WHERE slug = 'dairy'), 'Fresh Milk', 'milk', 'Pure fresh milk, 1 liter.', 220, 50, 'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=300&q=80', true),
((SELECT id FROM categories WHERE slug = 'dairy'), 'Farm Eggs', 'eggs', 'Farm fresh eggs, dozen.', 300, 40, 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=300&q=80', true),
((SELECT id FROM categories WHERE slug = 'dairy'), 'Butter', 'butter', 'Creamy salted butter.', 450, 25, 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=300&q=80', false),

-- Snacks
((SELECT id FROM categories WHERE slug = 'snacks'), 'Potato Chips', 'chips', 'Crispy salted potato chips.', 50, 100, 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=300&q=80', true),
((SELECT id FROM categories WHERE slug = 'snacks'), 'Chocolate Bar', 'chocolate', 'Rich milk chocolate bar.', 100, 80, 'https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=300&q=80', false),
((SELECT id FROM categories WHERE slug = 'snacks'), 'Cola Drink', 'cola', 'Refreshing cola drink, 500ml.', 80, 100, 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=300&q=80', false),

-- Cleaning
((SELECT id FROM categories WHERE slug = 'cleaning'), 'Dish Soap', 'dish-soap', 'Lemon scented dishwashing liquid.', 250, 40, 'https://images.unsplash.com/photo-1585421514738-01798e348bb2?auto=format&fit=crop&w=300&q=80', true),
((SELECT id FROM categories WHERE slug = 'cleaning'), 'Laundry Detergent', 'detergent', 'Powerful laundry detergent powder.', 500, 30, 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?auto=format&fit=crop&w=300&q=80', false),
((SELECT id FROM categories WHERE slug = 'cleaning'), 'Surface Cleaner', 'cleaner', 'Multi-purpose surface cleaner.', 300, 35, 'https://images.unsplash.com/photo-1628102491629-778571d893a3?auto=format&fit=crop&w=300&q=80', false)

ON CONFLICT (slug) DO UPDATE SET
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  image_url = EXCLUDED.image_url,
  stock_quantity = EXCLUDED.stock_quantity;
