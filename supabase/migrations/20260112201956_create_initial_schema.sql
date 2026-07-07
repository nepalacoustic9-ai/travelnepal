/*
  # Inner Journey Counselling - Initial Database Schema

  ## Overview
  Creates the core database structure for a counselling website with booking system,
  retreat management, user profiles, and testimonials.

  ## New Tables
  
  ### 1. profiles
  Extends auth.users with additional user information
  - `id` (uuid, FK to auth.users) - Primary key
  - `full_name` (text) - User's full name
  - `phone` (text) - Contact number
  - `created_at` (timestamptz) - Account creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### 2. services
  Available counselling services and their details
  - `id` (uuid) - Primary key
  - `title` (text) - Service name
  - `description` (text) - Service description
  - `duration_minutes` (integer) - Session duration
  - `price` (decimal) - Service price
  - `category` (text) - Service category (counselling, meditation, astrology)
  - `is_active` (boolean) - Whether service is currently offered
  - `created_at` (timestamptz) - Creation timestamp

  ### 3. bookings
  User appointment bookings
  - `id` (uuid) - Primary key
  - `user_id` (uuid, FK to profiles) - Who booked
  - `service_id` (uuid, FK to services) - What service
  - `booking_date` (date) - Appointment date
  - `booking_time` (time) - Appointment time
  - `status` (text) - pending, confirmed, cancelled, completed
  - `notes` (text) - Additional notes from user
  - `created_at` (timestamptz) - Booking creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### 4. retreats
  Spiritual retreats and events
  - `id` (uuid) - Primary key
  - `title` (text) - Retreat name
  - `description` (text) - Retreat details
  - `start_date` (date) - Retreat start date
  - `end_date` (date) - Retreat end date
  - `location` (text) - Venue location
  - `max_participants` (integer) - Maximum capacity
  - `price` (decimal) - Retreat price
  - `image_url` (text) - Retreat image
  - `is_active` (boolean) - Whether retreat is open for registration
  - `created_at` (timestamptz) - Creation timestamp

  ### 5. retreat_registrations
  User registrations for retreats
  - `id` (uuid) - Primary key
  - `user_id` (uuid, FK to profiles) - Registered user
  - `retreat_id` (uuid, FK to retreats) - Which retreat
  - `status` (text) - registered, confirmed, cancelled
  - `created_at` (timestamptz) - Registration timestamp

  ### 6. testimonials
  Client testimonials and reviews
  - `id` (uuid) - Primary key
  - `user_id` (uuid, FK to profiles, nullable) - User who gave testimonial
  - `name` (text) - Display name for testimonial
  - `content` (text) - Testimonial text
  - `rating` (integer) - Rating 1-5
  - `is_approved` (boolean) - Admin approval status
  - `is_featured` (boolean) - Show on homepage
  - `created_at` (timestamptz) - Creation timestamp

  ## Security
  - Enable RLS on all tables
  - Authenticated users can read their own data
  - Authenticated users can create bookings and registrations
  - Public can view active services, retreats, and approved testimonials
  - Users can only modify their own bookings and data
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL,
  phone text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Create services table
CREATE TABLE IF NOT EXISTS services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  duration_minutes integer NOT NULL DEFAULT 60,
  price decimal(10,2) NOT NULL DEFAULT 0,
  category text NOT NULL CHECK (category IN ('counselling', 'meditation', 'astrology', 'healing')),
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE services ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active services"
  ON services FOR SELECT
  TO public
  USING (is_active = true);

-- Create bookings table
CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  service_id uuid NOT NULL REFERENCES services(id) ON DELETE CASCADE,
  booking_date date NOT NULL,
  booking_time time NOT NULL,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed')),
  notes text DEFAULT '',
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

-- Create retreats table
CREATE TABLE IF NOT EXISTS retreats (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  start_date date NOT NULL,
  end_date date NOT NULL,
  location text NOT NULL,
  max_participants integer NOT NULL DEFAULT 20,
  price decimal(10,2) NOT NULL DEFAULT 0,
  image_url text DEFAULT '',
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE retreats ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active retreats"
  ON retreats FOR SELECT
  TO public
  USING (is_active = true);

-- Create retreat_registrations table
CREATE TABLE IF NOT EXISTS retreat_registrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  retreat_id uuid NOT NULL REFERENCES retreats(id) ON DELETE CASCADE,
  status text NOT NULL DEFAULT 'registered' CHECK (status IN ('registered', 'confirmed', 'cancelled')),
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, retreat_id)
);

ALTER TABLE retreat_registrations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own registrations"
  ON retreat_registrations FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own registrations"
  ON retreat_registrations FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own registrations"
  ON retreat_registrations FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Create testimonials table
CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE SET NULL,
  name text NOT NULL,
  content text NOT NULL,
  rating integer NOT NULL DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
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

-- Insert initial services
INSERT INTO services (title, description, duration_minutes, price, category) VALUES
  ('Personal Counselling Session', 'One-on-one counselling for emotional healing, stress relief, and personal growth. A safe space to explore your inner world.', 60, 2000, 'counselling'),
  ('Meditation Guidance', 'Learn powerful meditation techniques for inner peace, mindfulness, and spiritual awakening. Suitable for beginners and experienced practitioners.', 45, 1500, 'meditation'),
  ('Vedic Astrology Consultation', 'Discover your life path, purpose, and potential through ancient Vedic astrology. Gain clarity on relationships, career, and spiritual journey.', 90, 3000, 'astrology'),
  ('Life Path & Healing Session', 'Comprehensive session combining counselling, meditation, and spiritual guidance for deep transformation and clarity.', 120, 4500, 'healing')
ON CONFLICT DO NOTHING;

-- Insert sample retreat
INSERT INTO retreats (title, description, start_date, end_date, location, max_participants, price, is_active) VALUES
  ('Inner Awakening Retreat', 'A 3-day transformative retreat in the serene mountains. Experience deep meditation, Vedic wisdom teachings, yoga, and profound inner healing in nature''s embrace.', CURRENT_DATE + INTERVAL '30 days', CURRENT_DATE + INTERVAL '33 days', 'Rishikesh, Uttarakhand', 20, 15000, true)
ON CONFLICT DO NOTHING;

-- Insert sample testimonials
INSERT INTO testimonials (name, content, rating, is_approved, is_featured) VALUES
  ('Priya Sharma', 'The counselling sessions helped me find peace during the most difficult time of my life. The guidance was compassionate and truly transformative.', 5, true, true),
  ('Rajesh Kumar', 'Vedic astrology consultation gave me incredible clarity about my life purpose. The insights were accurate and deeply meaningful.', 5, true, true),
  ('Ananya Reddy', 'Meditation guidance changed my life. I feel calmer, more centered, and connected to my inner self. Highly recommended!', 5, true, false)
ON CONFLICT DO NOTHING;