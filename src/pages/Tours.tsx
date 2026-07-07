import { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Calendar, MapPin, DollarSign, Check } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

interface Tour {
  id: string;
  name: string;
  description: string;
  duration_days: number;
  category: string;
  price_usd: number;
  image_url: string;
  includes: string[];
  destinations: string[];
}

interface ToursProps {
  onNavigate: (page: string) => void;
}

export function Tours({ onNavigate }: ToursProps) {
  const [tours, setTours] = useState<Tour[]>([]);
  const [filteredTours, setFilteredTours] = useState<Tour[]>([]);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [selectedTour, setSelectedTour] = useState<Tour | null>(null);
  const [startDate, setStartDate] = useState('');
  const [numTravelers, setNumTravelers] = useState(1);
  const [specialRequests, setSpecialRequests] = useState('');
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    const fetchTours = async () => {
      const { data } = await supabase
        .from('tour_packages')
        .select('*')
        .eq('is_active', true)
        .order('duration_days');

      if (data) {
        setTours(data);
        setFilteredTours(data);
      }
    };

    fetchTours();
  }, []);

  useEffect(() => {
    if (categoryFilter === 'all') {
      setFilteredTours(tours);
    } else {
      setFilteredTours(tours.filter(t => t.category === categoryFilter));
    }
  }, [categoryFilter, tours]);

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user) {
      onNavigate('login');
      return;
    }

    if (!selectedTour) return;

    setLoading(true);

    const { error } = await supabase
      .from('bookings')
      .insert({
        user_id: user.id,
        package_id: selectedTour.id,
        package_type: 'tour',
        start_date: startDate,
        num_travelers: numTravelers,
        special_requests: specialRequests,
        total_price: selectedTour.price_usd * numTravelers,
        status: 'pending'
      });

    setLoading(false);

    if (!error) {
      alert('Booking request submitted! We will contact you soon.');
      setSelectedTour(null);
      onNavigate('dashboard');
    }
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      spiritual: 'from-amber-500 to-orange-500',
      cultural: 'from-purple-500 to-pink-500',
      adventure: 'from-blue-500 to-cyan-500',
      nature: 'from-green-500 to-emerald-500',
      wildlife: 'from-teal-500 to-green-600'
    };
    return colors[category as keyof typeof colors] || 'from-gray-500 to-gray-600';
  };

  const minDate = new Date().toISOString().split('T')[0];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-orange-50 to-red-50 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-slate-800 mb-6">
            Nepal Tour Packages
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Explore Nepal's rich culture, wildlife, and natural beauty with our curated tours
          </p>
        </div>

        <Card className="mb-8 bg-white">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Filter by Category</h3>
          <div className="flex flex-wrap gap-3">
            {['all', 'cultural', 'spiritual', 'adventure', 'nature', 'wildlife'].map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  categoryFilter === cat
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredTours.map((tour) => (
            <Card key={tour.id} hover>
              <div className={`w-full h-2 bg-gradient-to-r ${getCategoryColor(tour.category)} rounded-t-2xl -mt-6 -mx-6 mb-6`}></div>

              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium">
                  {tour.category.charAt(0).toUpperCase() + tour.category.slice(1)}
                </span>
                <span className="flex items-center text-lg font-bold text-blue-700">
                  <DollarSign className="w-5 h-5" />
                  {tour.price_usd}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-slate-800 mb-3">{tour.name}</h3>

              <p className="text-slate-600 mb-4">{tour.description}</p>

              <div className="flex items-center text-slate-600 mb-4">
                <Calendar className="w-4 h-4 mr-2" />
                <span>{tour.duration_days} Days</span>
                <MapPin className="w-4 h-4 ml-4 mr-2" />
                <span>{tour.destinations.slice(0, 2).join(', ')}</span>
              </div>

              <div className="mb-6">
                <p className="text-sm font-semibold text-slate-700 mb-2">Includes:</p>
                <div className="grid grid-cols-2 gap-2">
                  {tour.includes.slice(0, 4).map((item, idx) => (
                    <div key={idx} className="flex items-center text-sm text-slate-600">
                      <Check className="w-4 h-4 mr-2 text-green-600" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Button
                onClick={() => setSelectedTour(tour)}
                variant="primary"
                className="w-full"
              >
                Book This Tour
              </Button>
            </Card>
          ))}
        </div>

        {selectedTour && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <h2 className="text-3xl font-bold text-slate-800 mb-2">
                Book: {selectedTour.name}
              </h2>
              <p className="text-slate-600 mb-6">
                ${selectedTour.price_usd} USD per person × {selectedTour.duration_days} days
              </p>

              <form onSubmit={handleBooking} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Preferred Start Date
                  </label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    min={minDate}
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Number of Travelers
                  </label>
                  <input
                    type="number"
                    value={numTravelers}
                    onChange={(e) => setNumTravelers(parseInt(e.target.value))}
                    min={1}
                    max={15}
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                  <p className="text-sm text-slate-500 mt-1">
                    Total: ${selectedTour.price_usd * numTravelers} USD
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Special Requests (Optional)
                  </label>
                  <textarea
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    rows={4}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 resize-none"
                    placeholder="Any special requirements..."
                  />
                </div>

                <div className="flex gap-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setSelectedTour(null)}
                    className="flex-1"
                    disabled={loading}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="primary"
                    className="flex-1"
                    disabled={loading}
                  >
                    {loading ? 'Booking...' : 'Confirm Booking'}
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
