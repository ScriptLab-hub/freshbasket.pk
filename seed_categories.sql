-- Insert categories to match the local images and Home.jsx mapping
INSERT INTO categories (name, slug) VALUES
('Fresh Vegetables', 'vegetables'),
('Fresh Fruits', 'fruits'),
('Meat & Poultry', 'meat'),
('Dairy & Eggs', 'dairy'),
('Snacks & Beverages', 'snacks'),
('Household & Cleaning', 'cleaning')
ON CONFLICT (slug) DO UPDATE SET
  name = EXCLUDED.name;

-- Optional: You can also update the image_url if you upload images to Supabase Storage later
-- For now, the frontend handles the image mapping based on the slug.
