import { useEffect, useState } from 'react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Mountain, Sparkles, TreePine, Backpack, MapPin, Calendar, DollarSign, Star, Users, Award, Headphones, Globe } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface HomeProps {
  onNavigate: (page: string) => void;
}

interface Destination {
  id: string;
  name: string;
  description: string;
  image_url: string;
  category: string;
  is_featured: boolean;
}

interface Trek {
  id: string;
  name: string;
  duration_days: number;
  price_usd: number;
  difficulty: string;
  region: string;
}

interface Tour {
  id: string;
  name: string;
  duration_days: number;
  price_usd: number;
  category: string;
}

interface Testimonial {
  id: string;
  name: string;
  country: string;
  content: string;
  rating: number;
  package_name: string | null;
}

export function Home({ onNavigate }: HomeProps) {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [treks, setTreks] = useState<Trek[]>([]);
  const [tours, setTours] = useState<Tour[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      const [destRes, trekRes, tourRes, testRes] = await Promise.all([
        supabase.from('destinations').select('*').eq('is_featured', true).limit(6),
        supabase.from('trekking_packages').select('*').eq('is_active', true).limit(4),
        supabase.from('tour_packages').select('*').eq('is_active', true).limit(4),
        supabase.from('testimonials').select('*').eq('is_approved', true).eq('is_featured', true)
      ]);

      if (destRes.data) setDestinations(destRes.data);
      if (trekRes.data) setTreks(trekRes.data);
      if (tourRes.data) setTours(tourRes.data);
      if (testRes.data) setTestimonials(testRes.data);
    };

    fetchData();
  }, []);

  useEffect(() => {
    if (testimonials.length > 0) {
      const interval = setInterval(() => {
        setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [testimonials.length]);

  const handleWhatsApp = () => {
    window.open('https://wa.me/919703036403', '_blank');
  };

  const handleCustomItinerary = () => {
    onNavigate('contact');
  };

  const features = [
    { icon: Mountain, title: 'Trekking', desc: 'Epic Himalayan Adventures', color: 'from-blue-500 to-cyan-500', page: 'trekking' },
    { icon: Sparkles, title: 'Spiritual', desc: 'Sacred Pilgrimages', color: 'from-amber-500 to-orange-500', page: 'spiritual' },
    { icon: TreePine, title: 'Nature', desc: 'Pristine Landscapes', color: 'from-green-500 to-emerald-500', page: 'destinations' },
    { icon: Backpack, title: 'Tours', desc: 'Cultural Journeys', color: 'from-purple-500 to-pink-500', page: 'tours' }
  ];

  const whyChooseUs = [
    { icon: Award, title: 'Experience', desc: '10+ years organizing treks and tours in Nepal' },
    { icon: Users, title: 'Custom Tours', desc: 'Personalized itineraries tailored to your needs' },
    { icon: Globe, title: 'Local Experts', desc: 'Professional guides with deep local knowledge' },
    { icon: Headphones, title: '24/7 Support', desc: 'Round-the-clock assistance during your journey' }
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/933054/pexels-photo-933054.jpeg)',
            filter: 'brightness(0.6)'
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight animate-fade-in">
            Explore Nepal
          </h1>
          <p className="text-2xl md:text-4xl text-white/90 mb-4 font-light animate-fade-in-delayed">
            Adventure & Spirituality
          </p>
          <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto animate-fade-in-more-delayed">
            Discover the majestic Himalayas, ancient temples, and vibrant culture of Nepal with expert guides
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-more-delayed">
            <Button
              size="lg"
              onClick={handleWhatsApp}
              className="px-10 py-5 text-lg bg-green-500 hover:bg-green-600 border-0"
            >
              WhatsApp Now
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={handleCustomItinerary}
              className="px-10 py-5 text-lg bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white/20"
            >
              Get Custom Itinerary
            </Button>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white/50 rounded-full" />
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {features.map((feature, idx) => (
              <button
                key={idx}
                onClick={() => onNavigate(feature.page)}
                className="group"
              >
                <Card hover className="text-center h-full transition-all duration-300 group-hover:scale-105">
                  <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${feature.color} rounded-full mb-4`}>
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2">{feature.title}</h3>
                  <p className="text-slate-600">{feature.desc}</p>
                </Card>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
              Major Destinations
            </h2>
            <p className="text-xl text-slate-600">
              Explore the most spectacular locations in Nepal
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {destinations.map((dest) => (
              <Card key={dest.id} hover className="overflow-hidden p-0 group cursor-pointer">
                <div className="h-64 bg-gradient-to-br from-blue-400 to-cyan-500 overflow-hidden relative">
                  {dest.image_url ? (
                    <img
                      src={dest.image_url}
                      alt={dest.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  ) : (
                    <MapPin className="absolute inset-0 m-auto w-20 h-20 text-white opacity-50" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-2xl font-bold mb-2">{dest.name}</h3>
                    <p className="text-sm opacity-90 line-clamp-2">{dest.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" onClick={() => onNavigate('destinations')}>
              View All Destinations
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
              Popular Packages
            </h2>
            <p className="text-xl text-slate-600">
              Handpicked adventures for every traveler
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...treks.slice(0, 2), ...tours.slice(0, 2)].map((pkg) => (
              <Card key={pkg.id} hover className="flex flex-col">
                <div className="flex-grow">
                  <div className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-3 ${
                    'difficulty' in pkg
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-orange-100 text-orange-800'
                  }`}>
                    {'difficulty' in pkg ? pkg.region : pkg.category}
                  </div>
                  <h3 className="text-lg font-bold text-slate-800 mb-3 line-clamp-2">
                    {pkg.name}
                  </h3>
                  <div className="flex items-center text-sm text-slate-600 mb-2">
                    <Calendar className="w-4 h-4 mr-2" />
                    {pkg.duration_days} Days
                  </div>
                  <div className="flex items-center text-lg font-bold text-blue-700">
                    <DollarSign className="w-5 h-5" />
                    {pkg.price_usd}
                  </div>
                </div>
                <Button
                  onClick={() => onNavigate('difficulty' in pkg ? 'trekking' : 'tours')}
                  variant="outline"
                  className="w-full mt-4"
                >
                  Enquire Now
                </Button>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12 flex gap-4 justify-center">
            <Button size="lg" onClick={() => onNavigate('trekking')}>
              View Trekking Packages
            </Button>
            <Button size="lg" variant="secondary" onClick={() => onNavigate('tours')}>
              View Tour Packages
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
              Why Choose Us
            </h2>
            <p className="text-xl text-slate-600">
              Your trusted partner for Nepal adventures
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full mb-4">
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">{item.title}</h3>
                <p className="text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="py-20 px-4 bg-blue-50">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
                Testimonials
              </h2>
              <p className="text-xl text-slate-600">
                What our travelers say about us
              </p>
            </div>

            <Card className="text-center relative overflow-hidden">
              <div className="flex gap-1 justify-center mb-6">
                {[...Array(testimonials[currentTestimonial]?.rating || 5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 text-amber-500 fill-amber-500" />
                ))}
              </div>

              <p className="text-xl text-slate-700 leading-relaxed mb-6 italic">
                "{testimonials[currentTestimonial]?.content}"
              </p>

              <div>
                <p className="text-lg font-bold text-slate-800">
                  {testimonials[currentTestimonial]?.name}
                </p>
                <p className="text-slate-600">{testimonials[currentTestimonial]?.country}</p>
                {testimonials[currentTestimonial]?.package_name && (
                  <p className="text-sm text-blue-600 mt-1">
                    {testimonials[currentTestimonial].package_name}
                  </p>
                )}
              </div>

              <div className="flex justify-center gap-2 mt-8">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentTestimonial(idx)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      idx === currentTestimonial ? 'bg-blue-600 w-8' : 'bg-slate-300'
                    }`}
                  />
                ))}
              </div>
            </Card>
          </div>
        </section>
      )}

      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Plan Your Nepal Journey Today
          </h2>
          <p className="text-xl mb-10 opacity-95">
            Let us create the perfect itinerary for your dream adventure in the Himalayas
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => onNavigate('contact')}
              className="bg-white text-blue-700 hover:bg-blue-50 px-10 py-5 text-lg"
            >
              Contact Us
            </Button>
            <Button
              size="lg"
              onClick={handleWhatsApp}
              className="bg-green-500 hover:bg-green-600 border-0 px-10 py-5 text-lg"
            >
              WhatsApp Now
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
