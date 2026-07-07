import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string;
          phone: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name: string;
          phone?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          full_name?: string;
          phone?: string | null;
          updated_at?: string;
        };
      };
      destinations: {
        Row: {
          id: string;
          name: string;
          description: string;
          image_url: string;
          category: 'adventure' | 'spiritual' | 'nature' | 'cultural';
          best_time: string;
          highlights: string[];
          is_featured: boolean;
          created_at: string;
        };
      };
      trekking_packages: {
        Row: {
          id: string;
          name: string;
          description: string;
          duration_days: number;
          difficulty: 'easy' | 'moderate' | 'challenging' | 'difficult';
          max_altitude: number;
          region: string;
          price_usd: number;
          image_url: string;
          best_season: string;
          is_active: boolean;
          created_at: string;
        };
      };
      tour_packages: {
        Row: {
          id: string;
          name: string;
          description: string;
          duration_days: number;
          category: 'spiritual' | 'cultural' | 'adventure' | 'nature' | 'wildlife';
          price_usd: number;
          image_url: string;
          includes: string[];
          destinations: string[];
          is_active: boolean;
          created_at: string;
        };
      };
      bookings: {
        Row: {
          id: string;
          user_id: string;
          package_id: string;
          package_type: 'trekking' | 'tour';
          start_date: string;
          num_travelers: number;
          status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
          special_requests: string;
          total_price: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          package_id: string;
          package_type: 'trekking' | 'tour';
          start_date: string;
          num_travelers?: number;
          status?: 'pending' | 'confirmed' | 'cancelled' | 'completed';
          special_requests?: string;
          total_price: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          start_date?: string;
          num_travelers?: number;
          status?: 'pending' | 'confirmed' | 'cancelled' | 'completed';
          special_requests?: string;
          updated_at?: string;
        };
      };
      inquiries: {
        Row: {
          id: string;
          name: string;
          email: string;
          phone: string;
          interest: string;
          message: string;
          status: 'new' | 'contacted' | 'converted' | 'closed';
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          email: string;
          phone: string;
          interest: string;
          message: string;
          status?: 'new' | 'contacted' | 'converted' | 'closed';
          created_at?: string;
        };
      };
      testimonials: {
        Row: {
          id: string;
          user_id: string | null;
          name: string;
          country: string;
          content: string;
          rating: number;
          package_name: string | null;
          is_approved: boolean;
          is_featured: boolean;
          created_at: string;
        };
      };
    };
  };
};
