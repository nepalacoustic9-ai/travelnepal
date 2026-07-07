import { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Mountain, Calendar, TrendingUp, MapPin, DollarSign } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

interface Trek {
  id: string;
  name: string;
  description: string;
  duration_days: number;
  difficulty: string;
  max_altitude: number;
  region: string;
  price_usd: number;
  image_url: string;
  best_season: string;
}

interface TrekkingProps {
  onNavigate: (page: string) => void;
}

export function Trekking({ onNavigate }: TrekkingProps) {
  const [treks, setTreks] = useState<Trek[]>([]);
  const [filteredTreks, setFilteredTreks] = useState<Trek[]>([]);
  const [difficultyFilter, setDifficultyFilter] = useState('all');
  const [regionFilter, setRegionFilter] = useState('all');
  const [selectedTrek, setSelectedTrek] = useState<Trek | null>(null);
  const [startDate, setStartDate] = useState('');
  const [numTravelers, setNumTravelers] = useState(1);
  const [specialRequests, setSpecialRequests] = useState('');
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    const fetchTreks = async () => {
      const { data } = await supabase
        .from('trekking_packages')
        .select('*')
        .eq('is_active', true)
        .order('duration_days');

      if (data) {
        setTreks(data);
        setFilteredTreks(data);
      }
    };

    fetchTreks();
  }, []);

  useEffect(() => {
    let filtered = treks;

    if (difficultyFilter !== 'all') {
      filtered = filtered.filter(t => t.difficulty === difficultyFilter);
    }

    if (regionFilter !== 'all') {
      filtered = filtered.filter(t => t.region === regionFilter);
    }

    setFilteredTreks(filtered);
  }, [difficultyFilter, regionFilter, treks]);

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user) {
      onNavigate('login');
      return;
    }

    if (!selectedTrek) return;

    setLoading(true);

    const { error } = await supabase
      .from('bookings')
      .insert({
        user_id: user.id,
        package_id: selectedTrek.id,
        package_type: 'trekking',
        start_date: startDate,
        num_travelers: numTravelers,
        special_requests: specialRequests,
        total_price: selectedTrek.price_usd * numTravelers,
        status: 'pending'
      });

    setLoading(false);

    if (!error) {
      alert('Booking request submitted! We will contact you soon.');
      setSelectedTrek(null);
      onNavigate('dashboard');
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    const colors = {
      easy: 'bg-green-100 text-green-800',
      moderate: 'bg-blue-100 text-blue-800',
      challenging: 'bg-orange-100 text-orange-800',
      difficult: 'bg-red-100 text-red-800'
    };
    return colors[difficulty as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const minDate = new Date().toISOString().split('T')[0];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-blue-50 to-cyan-50 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-slate-800 mb-6">
            Trekking in Nepal
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Discover the majestic Himalayas with our expertly guided trekking packages
          </p>
        </div>

        <Card className="mb-8 bg-white">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Filter Treks</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Difficulty Level
              </label>
              <select
                value={difficultyFilter}
                onChange={(e) => setDifficultyFilter(e.target.value)}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Levels</option>
                <option value="easy">Easy</option>
                <option value="moderate">Moderate</option>
                <option value="challenging">Challenging</option>
                <option value="difficult">Difficult</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Region
              </label>
              <select
                value={regionFilter}
                onChange={(e) => setRegionFilter(e.target.value)}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Regions</option>
                <option value="Everest">Everest</option>
                <option value="Annapurna">Annapurna</option>
                <option value="Langtang">Langtang</option>
                <option value="Manaslu">Manaslu</option>
                <option value="Mustang">Mustang</option>
              </select>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTreks.map((trek) => (
            <Card key={trek.id} hover className="flex flex-col">
              <div className="h-48 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-t-xl -mt-6 -mx-6 mb-4 flex items-center justify-center overflow-hidden">
                {trek.image_url ? (
                  <img src={trek.image_url} alt={trek.name} className="w-full h-full object-cover" />
                ) : (
                  <Mountain className="w-16 h-16 text-white opacity-80" />
                )}
              </div>

              <h3 className="text-xl font-bold text-slate-800 mb-3">{trek.name}</h3>

              <p className="text-slate-600 text-sm mb-4 flex-grow line-clamp-3">{trek.description}</p>

              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center text-slate-600">
                    <Calendar className="w-4 h-4 mr-2" />
                    {trek.duration_days} Days
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(trek.difficulty)}`}>
                    {trek.difficulty}
                  </span>
                </div>

                <div className="flex items-center text-sm text-slate-600">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Max Altitude: {trek.max_altitude}m
                </div>

                <div className="flex items-center text-sm text-slate-600">
                  <MapPin className="w-4 h-4 mr-2" />
                  {trek.region} Region
                </div>

                <div className="flex items-center text-lg font-bold text-blue-700">
                  <DollarSign className="w-5 h-5" />
                  {trek.price_usd} USD
                </div>
              </div>

              <Button
                onClick={() => setSelectedTrek(trek)}
                variant="primary"
                className="w-full"
              >
                Book This Trek
              </Button>
            </Card>
          ))}
        </div>

        {selectedTrek && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <h2 className="text-3xl font-bold text-slate-800 mb-2">
                Book: {selectedTrek.name}
              </h2>
              <p className="text-slate-600 mb-6">
                ${selectedTrek.price_usd} USD per person × {selectedTrek.duration_days} days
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
                    Total: ${selectedTrek.price_usd * numTravelers} USD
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
                    placeholder="Dietary requirements, fitness level, etc."
                  />
                </div>

                <div className="flex gap-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setSelectedTrek(null)}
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
