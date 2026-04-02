-- Supabase PostgreSQL Schema for AgriBridge Farm Solutions

-- Role ENUM
CREATE TYPE user_role AS ENUM ('admin', 'staff', 'farmer', 'buyer');

-- 1. Users Table (Extends Supabase Auth Auth.users)
CREATE TABLE public.users (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  full_name TEXT NOT NULL,
  role user_role DEFAULT 'farmer'::user_role NOT NULL,
  phone_number TEXT,
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Farmers Profile
CREATE TABLE public.farmers (
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE PRIMARY KEY,
  location_district TEXT NOT NULL,
  location_village TEXT NOT NULL,
  experience_years INT DEFAULT 0,
  cooperative_name TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Farms
CREATE TABLE public.farms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  farmer_id UUID REFERENCES public.farmers(user_id) ON DELETE CASCADE,
  size_acres DECIMAL NOT NULL,
  primary_crops TEXT[] NOT NULL, -- Array of crops
  gps_coordinates TEXT, -- Alternatively, you can use PostGIS for real geospatial data
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Farm Plans
CREATE TABLE public.farm_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  farm_id UUID REFERENCES public.farms(id) ON DELETE CASCADE,
  season_start DATE NOT NULL,
  season_end DATE NOT NULL,
  budget DECIMAL,
  expected_yield_kg DECIMAL,
  status TEXT DEFAULT 'planned' CHECK (status IN ('planned', 'active', 'completed', 'cancelled')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Assessments (Extension Services)
CREATE TABLE public.assessments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  farm_id UUID REFERENCES public.farms(id) ON DELETE CASCADE,
  staff_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  visit_date DATE NOT NULL,
  health_score INT CHECK (health_score >= 1 AND health_score <= 10),
  recommendations TEXT,
  images TEXT[], -- Array of image URLs
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Training Programs
CREATE TABLE public.training_programs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  date DATE NOT NULL,
  location TEXT,
  materials_url TEXT[], -- URLs for PDFs/videos
  created_by UUID REFERENCES public.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. Training Attendance
CREATE TABLE public.training_attendance (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  training_id UUID REFERENCES public.training_programs(id) ON DELETE CASCADE,
  farmer_id UUID REFERENCES public.farmers(user_id) ON DELETE CASCADE,
  attended BOOLEAN DEFAULT FALSE,
  feedback TEXT,
  UNIQUE(training_id, farmer_id)
);

-- 8. Buyers Profile
CREATE TABLE public.buyers (
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE PRIMARY KEY,
  company_name TEXT,
  preferred_crops TEXT[],
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. Products (Market Linkage)
CREATE TABLE public.products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  farmer_id UUID REFERENCES public.farmers(user_id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  quantity_available DECIMAL NOT NULL,
  unit TEXT DEFAULT 'kg',
  price_per_unit DECIMAL NOT NULL,
  images TEXT[],
  status TEXT DEFAULT 'available' CHECK (status IN ('available', 'sold_out', 'removed')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. Orders
CREATE TABLE public.orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  buyer_id UUID REFERENCES public.buyers(user_id) ON DELETE SET NULL,
  product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
  quantity DECIMAL NOT NULL,
  total_price DECIMAL NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 11. Reports (Value Addition & Processing)
CREATE TABLE public.reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  report_type TEXT CHECK (report_type IN ('processing', 'financial', 'operational', 'other')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 12. Notifications
CREATE TABLE public.notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS Settings (Row Level Security)
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.farmers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.farms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.farm_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.training_programs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.training_attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.buyers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- Sample Policies (Can restrict these further)
CREATE POLICY "Users can see their own profile" ON public.users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Farmers can see their own data" ON public.farmers FOR SELECT USING (user_id = auth.uid());
-- Admin has all access (Assuming we use a custom function or claim to check admin status)
-- We will implement proper policies based on JWT claims or join checks in real implementation.

-- Insert some static triggers for updated_at
CREATE OR REPLACE FUNCTION handle_updated_at()
RETURNS trigger AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON public.users FOR EACH ROW EXECUTE PROCEDURE handle_updated_at();
-- And add for other tables as needed...

