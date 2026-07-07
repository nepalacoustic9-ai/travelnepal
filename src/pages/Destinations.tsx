import { useEffect, useState } from 'react';
import { Card } from '../components/Card';
import { MapPin, Clock, Star } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface Destination {
  id: string;
  name: string;
  description: string;
  image_url: string;
  category: string;
  best_time: string;
  highlights: string[];
}

export function Destinations() {
  const [destinations, setDestinations] = useState<Destination[]>([]);

  useEffect(() => {
    const fetchDestinations = async () => {
      const { data } = await supabase
        .from('destinations')
        .select('*')
        .order('name');

      if (data) {
        setDestinations(data);
      }
    };

    fetchDestinations();
  }, []);

  const getCategoryIcon = (category: string) => {
    return category.charAt(0).toUpperCase() + category.slice(1);
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      adventure: 'from-blue-500 to-cyan-500',
      spiritual: 'from-amber-500 to-orange-500',
      nature: 'from-green-500 to-emerald-500',
      cultural: 'from-purple-500 to-pink-500'
    };
    return colors[category as keyof typeof colors] || 'from-gray-500 to-gray-600';
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-green-50 to-emerald-50 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-slate-800 mb-6">
            Explore Nepal
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            From the highest peaks to ancient temples, discover the wonders of Nepal
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((dest) => (
            <Card key={dest.id} hover className="overflow-hidden p-0">
              <div className={`h-56 bg-gradient-to-br ${getCategoryColor(dest.category)} flex items-center justify-center overflow-hidden relative`}>
                {dest.image_url ? (
                  <img src={dest.image_url} alt={dest.name} className="w-full h-full object-cover" />
                ) : (
                  <MapPin className="w-20 h-20 text-white opacity-80" />
                )}
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-slate-800 rounded-full text-sm font-medium">
                    {getCategoryIcon(dest.category)}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-slate-800 mb-3">{dest.name}</h3>

                <p className="text-slate-600 mb-4 line-clamp-3">{dest.description}</p>

                <div className="flex items-center text-sm text-slate-600 mb-4">
                  <Clock className="w-4 h-4 mr-2" />
                  <span>Best Time: {dest.best_time}</span>
                </div>

                <div>
                  <p className="text-sm font-semibold text-slate-700 mb-2">Highlights:</p>
                  <div className="space-y-1">
                    {dest.highlights.slice(0, 3).map((highlight, idx) => (
                      <div key={idx} className="flex items-center text-sm text-slate-600">
                        <Star className="w-3 h-3 mr-2 text-amber-500 fill-amber-500" />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-16">
          <Card className="max-w-4xl mx-auto bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-center">
            <h2 className="text-3xl font-bold mb-4">
              Ready to Explore Nepal?
            </h2>
            <p className="text-lg opacity-95 mb-6">
              Contact us to create a customized itinerary based on your interests and schedule
            </p>
            <a
              href="https://wa.me/919703036403"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white text-blue-700 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              Get Custom Itinerary
            </a>
          </Card>
        </div>
      </div>
    </div>
  );
}
