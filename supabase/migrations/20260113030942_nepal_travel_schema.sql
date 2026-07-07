/*
  # Nepal Travel Consultant - Database Schema

  ## Overview
  Complete database structure for Nepal trekking, travel, and spiritual tour consultant
  website with booking system, package management, and user profiles.

  ## New Tables
  
  ### 1. destinations
  Major travel destinations in Nepal
  - `id` (uuid) - Primary key
  - `name` (text) - Destination name
  - `description` (text) - Destination details
  - `image_url` (text) - Destination image
  - `category` (text) - adventure, spiritual, nature, cultural
  - `best_time` (text) - Best time to visit
  - `highlights` (text[]) - Key attractions
  - `is_featured` (boolean) - Show on homepage
  - `created_at` (timestamptz)

  ### 2. trekking_packages
  Trekking tours and expeditions
  - `id` (uuid) - Primary key
  - `name` (text) - Trek name
  - `description` (text) - Trek details
  - `duration_days` (integer) - Trek duration
  - `difficulty` (text) - easy, moderate, challenging, difficult
  - `max_altitude` (integer) - Maximum altitude in meters
  - `region` (text) - Everest, Annapurna, Langtang, etc.
  - `price_usd` (decimal) - Price per person
  - `image_url` (text) - Trek image
  - `best_season` (text) - Best time for trek
  - `is_active` (boolean)
  - `created_at` (timestamptz)

  ### 3. tour_packages
  General tour packages (non-trekking)
  - `id` (uuid) - Primary key
  - `name` (text) - Package name
  - `description` (text) - Package details
  - `duration_days` (integer) - Tour duration
  - `category` (text) - spiritual, cultural, adventure, nature, wildlife
  - `price_usd` (decimal) - Price per person
  - `image_url` (text) - Package image
  - `includes` (text[]) - What's included
  - `destinations` (text[]) - Destinations covered
  - `is_active` (boolean)
  - `created_at` (timestamptz)

  ### 4. bookings
  User bookings for all packages
  - `id` (uuid) - Primary key
  - `user_id` (uuid, FK) - Who booked
  - `package_id` (uuid) - Package/Trek ID
  - `package_type` (text) - trekking, tour
  - `start_date` (date) - Preferred start date
  - `num_travelers` (integer) - Number of people
  - `status` (text) - pending, confirmed, cancelled, completed
  - `special_requests` (text) - Additional requests
  - `total_price` (decimal) - Total booking price
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 5. inquiries
  General inquiries and custom requests
  - `id` (uuid) - Primary key
  - `name` (text) - Inquirer name
  - `email` (text) - Contact email
  - `phone` (text) - Contact phone
  - `interest` (text) - Area of interest
  - `message` (text) - Inquiry message
  - `status` (text) - new, contacted, converted, closed
  - `created_at` (timestamptz)

  ## Security
  - Enable RLS on all tables
  - Public can view active packages and destinations
  - Authenticated users can create bookings
  - Anyone can submit inquiries
*/

-- Drop old tables from previous schema
DROP TABLE IF EXISTS retreat_registrations CASCADE;
DROP TABLE IF EXISTS retreats CASCADE;
DROP TABLE IF EXISTS bookings CASCADE;
DROP TABLE IF EXISTS services CASCADE;
DROP TABLE IF EXISTS testimonials CASCADE;

-- Create destinations table
CREATE TABLE IF NOT EXISTS destinations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  image_url text DEFAULT '',
  category text NOT NULL CHECK (category IN ('adventure', 'spiritual', 'nature', 'cultural')),
  best_time text DEFAULT 'Year-round',
  highlights text[] DEFAULT '{}',
  is_featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE destinations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view destinations"
  ON destinations FOR SELECT
  TO public
  USING (true);

-- Create trekking_packages table
CREATE TABLE IF NOT EXISTS trekking_packages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  duration_days integer NOT NULL,
  difficulty text NOT NULL CHECK (difficulty IN ('easy', 'moderate', 'challenging', 'difficult')),
  max_altitude integer NOT NULL,
  region text NOT NULL,
  price_usd decimal(10,2) NOT NULL,
  image_url text DEFAULT '',
  best_season text DEFAULT 'Spring & Autumn',
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE trekking_packages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active treks"
  ON trekking_packages FOR SELECT
  TO public
  USING (is_active = true);

-- Create tour_packages table
CREATE TABLE IF NOT EXISTS tour_packages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  duration_days integer NOT NULL,
  category text NOT NULL CHECK (category IN ('spiritual', 'cultural', 'adventure', 'nature', 'wildlife')),
  price_usd decimal(10,2) NOT NULL,
  image_url text DEFAULT '',
  includes text[] DEFAULT '{}',
  destinations text[] DEFAULT '{}',
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE tour_packages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active tours"
  ON tour_packages FOR SELECT
  TO public
  USING (is_active = true);

-- Create bookings table
CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  package_id uuid NOT NULL,
  package_type text NOT NULL CHECK (package_type IN ('trekking', 'tour')),
  start_date date NOT NULL,
  num_travelers integer NOT NULL DEFAULT 1,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed')),
  special_requests text DEFAULT '',
  total_price decimal(10,2) NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own bookings"
  ON bookings FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own bookings"
  ON bookings FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own bookings"
  ON bookings FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Create inquiries table
CREATE TABLE IF NOT EXISTS inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  interest text NOT NULL,
  message text NOT NULL,
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'converted', 'closed')),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can create inquiries"
  ON inquiries FOR INSERT
  TO public
  WITH CHECK (true);

-- Insert featured destinations
INSERT INTO destinations (name, description, image_url, category, best_time, highlights, is_featured) VALUES
  ('Everest Region', 'Home to the world''s highest peak, Mount Everest. Experience breathtaking Himalayan views, Sherpa culture, and legendary trekking routes.', 'https://images.pexels.com/photos/933054/pexels-photo-933054.jpeg', 'adventure', 'March-May, September-November', ARRAY['Mt. Everest Base Camp', 'Sherpa Villages', 'Khumbu Glacier', 'Tengboche Monastery'], true),
  ('Annapurna Region', 'Diverse landscapes from subtropical valleys to high alpine terrain. Popular for trekking with spectacular mountain panoramas.', 'https://images.pexels.com/photos/3601421/pexels-photo-3601421.jpeg', 'adventure', 'March-May, September-November', ARRAY['Annapurna Circuit', 'Poon Hill Sunrise', 'Hot Springs', 'Rhododendron Forests'], true),
  ('Pokhara', 'Lakeside paradise with stunning mountain views. Gateway to Annapurna region and adventure sports capital of Nepal.', 'https://images.pexels.com/photos/1365425/pexels-photo-1365425.jpeg', 'nature', 'Year-round', ARRAY['Phewa Lake', 'Peace Pagoda', 'Paragliding', 'Mountain Views'], true),
  ('Kathmandu Valley', 'Cultural heart of Nepal with ancient temples, palaces, and vibrant markets. UNESCO World Heritage Sites.', 'https://images.pexels.com/photos/3573382/pexels-photo-3573382.jpeg', 'cultural', 'Year-round', ARRAY['Durbar Squares', 'Swayambhunath Stupa', 'Boudhanath', 'Pashupatinath Temple'], true),
  ('Lumbini', 'Birthplace of Lord Buddha. Sacred pilgrimage site with monasteries, temples, and peaceful gardens.', 'https://images.pexels.com/photos/6140102/pexels-photo-6140102.jpeg', 'spiritual', 'Year-round', ARRAY['Maya Devi Temple', 'Ashoka Pillar', 'Monasteries', 'Sacred Garden'], true),
  ('Mustang', 'Ancient forbidden kingdom with Tibetan culture, dramatic landscapes, and mysterious caves.', 'https://images.pexels.com/photos/3601421/pexels-photo-3601421.jpeg', 'cultural', 'March-November', ARRAY['Lo Manthang', 'Cave Monasteries', 'Tibetan Culture', 'Desert Landscapes'], true)
ON CONFLICT DO NOTHING;

-- Insert trekking packages
INSERT INTO trekking_packages (name, description, duration_days, difficulty, max_altitude, region, price_usd, best_season) VALUES
  ('Everest Base Camp Trek', 'Classic trek to the base of the world''s highest mountain. Experience Sherpa culture, stunning views, and the thrill of reaching Everest Base Camp at 5,364m.', 14, 'challenging', 5364, 'Everest', 1299, 'Spring & Autumn'),
  ('Annapurna Circuit Trek', 'One of the world''s best treks, circling the Annapurna massif. Cross Thorong La Pass and experience diverse landscapes and cultures.', 15, 'challenging', 5416, 'Annapurna', 1199, 'Spring & Autumn'),
  ('Poon Hill Trek', 'Short and scenic trek perfect for beginners. Witness spectacular sunrise over Annapurna and Dhaulagiri ranges from Poon Hill.', 5, 'easy', 3210, 'Annapurna', 499, 'Year-round'),
  ('Langtang Valley Trek', 'Beautiful trek through Tamang villages and bamboo forests. Close to Kathmandu with stunning mountain views.', 8, 'moderate', 3870, 'Langtang', 699, 'Spring & Autumn'),
  ('Manaslu Circuit Trek', 'Off-the-beaten-path adventure around the world''s 8th highest peak. Remote villages and pristine mountain scenery.', 16, 'difficult', 5160, 'Manaslu', 1399, 'Spring & Autumn'),
  ('Upper Mustang Trek', 'Journey to the forbidden kingdom with Tibetan Buddhist culture, ancient caves, and dramatic desert landscapes.', 12, 'moderate', 3840, 'Mustang', 1599, 'Spring & Autumn')
ON CONFLICT DO NOTHING;

-- Insert tour packages
INSERT INTO tour_packages (name, description, duration_days, category, price_usd, includes, destinations) VALUES
  ('Kathmandu Valley Cultural Tour', 'Explore the cultural treasures of Kathmandu Valley. Visit UNESCO World Heritage Sites including Durbar Squares, ancient temples, and stupas.', 3, 'cultural', 299, ARRAY['Accommodation', 'Guide', 'Transport', 'Entrance Fees'], ARRAY['Kathmandu', 'Patan', 'Bhaktapur']),
  ('Spiritual Nepal Journey', 'Pilgrimage tour covering Hindu and Buddhist sacred sites. Visit Pashupatinath, Lumbini, Muktinath, and monasteries.', 7, 'spiritual', 899, ARRAY['Accommodation', 'All Meals', 'Guide', 'Transport', 'Permits'], ARRAY['Kathmandu', 'Lumbini', 'Pokhara', 'Muktinath']),
  ('Chitwan Wildlife Safari', 'Experience Nepal''s wildlife in Chitwan National Park. Elephant safari, jungle walks, and bird watching in this UNESCO site.', 3, 'wildlife', 399, ARRAY['Accommodation', 'All Meals', 'Safari Activities', 'Guide'], ARRAY['Chitwan']),
  ('Pokhara Adventure Package', 'Action-packed adventure in Pokhara. Paragliding, zip-lining, boating, and mountain views from the lakeside city.', 4, 'adventure', 599, ARRAY['Accommodation', 'Breakfast', 'Adventure Activities', 'Guide'], ARRAY['Pokhara']),
  ('Nepal Highlights Tour', 'Comprehensive tour covering major highlights of Nepal. Perfect introduction to the country''s culture, nature, and adventure.', 10, 'cultural', 1299, ARRAY['Accommodation', 'Most Meals', 'Guide', 'Transport', 'Activities'], ARRAY['Kathmandu', 'Pokhara', 'Chitwan', 'Nagarkot'])
ON CONFLICT DO NOTHING;

-- Recreate testimonials table for travel context
CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE SET NULL,
  name text NOT NULL,
  country text NOT NULL,
  content text NOT NULL,
  rating integer NOT NULL DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
  package_name text,
  is_approved boolean DEFAULT false,
  is_featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view approved testimonials"
  ON testimonials FOR SELECT
  TO public
  USING (is_approved = true);

CREATE POLICY "Authenticated users can create testimonials"
  ON testimonials FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Insert sample testimonials
INSERT INTO testimonials (name, country, content, rating, package_name, is_approved, is_featured) VALUES
  ('Sarah Johnson', 'USA', 'The Everest Base Camp trek was the adventure of a lifetime! Our guide was knowledgeable and the entire experience was well-organized. Highly recommend!', 5, 'Everest Base Camp Trek', true, true),
  ('David Chen', 'Singapore', 'Amazing cultural tour of Kathmandu Valley. The guide explained the history beautifully and we visited incredible temples and monuments.', 5, 'Kathmandu Valley Cultural Tour', true, true),
  ('Emma Williams', 'UK', 'Perfect introduction to Nepal! The team was professional, friendly, and took care of every detail. The mountain views were breathtaking!', 5, 'Annapurna Circuit Trek', true, true)
ON CONFLICT DO NOTHING;