-- Sample data for AgriBridge Farm Solutions

-- Assuming you have some users initialized in auth.users, we can insert into public.users.
-- Since we can't easily insert auth.users from just SQL (needs Supabase Auth API), 
-- you'll need to create standard users through the Supabase UI/API first for real testing.
-- However, we can mock the generic tables:

-- Mock training programs
INSERT INTO public.training_programs (title, description, date, location, materials_url) VALUES 
('Modern Irrigation Techniques', 'Learn how to maximize yield using drip irrigation.', '2026-05-10', 'Kampala HQ', ARRAY['https://example.com/irrigation.pdf']),
('Post-Harvest Handling', 'Best practices for storing maize to prevent weevil infestation.', '2026-05-15', 'Jinja Extension Center', ARRAY['https://example.com/post-harvest.mp4']);

-- Note: To insert into farmers, farms, farm_plans, you must reference real auth.users UUIDs.
-- Replace 'MOCK_UUID' with an actual UUID created in Supabase Auth.
-- Example:

/*
INSERT INTO public.users (id, full_name, role, phone_number, email) VALUES 
('your-auth-uuid-here', 'John Doe', 'farmer', '+256700000000', 'john@example.com');

INSERT INTO public.farmers (user_id, location_district, location_village, experience_years) VALUES 
('your-auth-uuid-here', 'Wakiso', 'Nansana', 5);

INSERT INTO public.farms (farmer_id, size_acres, primary_crops) VALUES 
('your-auth-uuid-here', 10.5, ARRAY['Maize', 'Beans']);

INSERT INTO public.products (farmer_id, name, description, quantity_available, unit, price_per_unit) VALUES 
('your-auth-uuid-here', 'Premium Maize', 'High-quality dried maize grain', 500, 'kg', 1200),
('your-auth-uuid-here', 'Fresh Green Beans', 'Freshly harvested green beans', 150, 'kg', 2500);
*/
