import { useEffect, useState } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Calendar, Clock, CheckCircle, XCircle, Loader, User } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

interface Booking {
  id: string;
  package_type: string;
  start_date: string;
  num_travelers: number;
  status: string;
  special_requests: string;
  total_price: number;
  package_name?: string;
}


interface Profile {
  full_name: string;
  phone: string | null;
}

interface DashboardProps {
  onNavigate: (page: string) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (!user) {
      onNavigate('login');
      return;
    }

    const fetchData = async () => {
      const [bookingsRes, profileRes] = await Promise.all([
        supabase
          .from('bookings')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false }),
        supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .maybeSingle()
      ]);

      if (bookingsRes.data) {
        const bookingsWithNames = await Promise.all(
          bookingsRes.data.map(async (booking) => {
            const table = booking.package_type === 'trekking' ? 'trekking_packages' : 'tour_packages';
            const { data } = await supabase
              .from(table)
              .select('name')
              .eq('id', booking.package_id)
              .maybeSingle();

            return {
              ...booking,
              package_name: data?.name || 'Package'
            };
          })
        );
        setBookings(bookingsWithNames);
      }

      if (profileRes.data) setProfile(profileRes.data);
      setLoading(false);
    };

    fetchData();
  }, [user, onNavigate]);

  const getStatusColor = (status: string) => {
    const colors = {
      pending: 'bg-amber-100 text-amber-800',
      confirmed: 'bg-emerald-100 text-emerald-800',
      cancelled: 'bg-red-100 text-red-800',
      completed: 'bg-blue-100 text-blue-800',
      registered: 'bg-amber-100 text-amber-800'
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const getStatusIcon = (status: string) => {
    if (status === 'confirmed' || status === 'completed') {
      return <CheckCircle className="w-4 h-4" />;
    }
    if (status === 'cancelled') {
      return <XCircle className="w-4 h-4" />;
    }
    return <Clock className="w-4 h-4" />;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white via-amber-50 to-emerald-50 pt-24 flex items-center justify-center">
        <Loader className="w-12 h-12 text-amber-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-amber-50 to-emerald-50 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-800 mb-2">
            Welcome, {profile?.full_name || 'Friend'}
          </h1>
          <p className="text-xl text-slate-600">
            Manage your bookings and track your journey
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <Card className="text-center">
            <Calendar className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <div className="text-3xl font-bold text-slate-800 mb-1">
              {bookings.length}
            </div>
            <div className="text-slate-600">Total Bookings</div>
          </Card>

          <Card className="text-center">
            <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
            <div className="text-3xl font-bold text-slate-800 mb-1">
              {bookings.filter(b => b.status === 'confirmed').length}
            </div>
            <div className="text-slate-600">Confirmed Bookings</div>
          </Card>

          <Card className="text-center">
            <User className="w-12 h-12 text-orange-600 mx-auto mb-4" />
            <div className="text-3xl font-bold text-slate-800 mb-1">
              {bookings.filter(b => b.status === 'pending').length}
            </div>
            <div className="text-slate-600">Pending Approval</div>
          </Card>
        </div>

        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-slate-800">
              My Bookings
            </h2>
            <div className="flex gap-2">
              <Button
                size="sm"
                onClick={() => onNavigate('trekking')}
              >
                Book Trek
              </Button>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => onNavigate('tours')}
              >
                Book Tour
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            {bookings.length === 0 ? (
              <Card className="text-center py-12">
                <Calendar className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-600 mb-4">No bookings yet</p>
                <div className="flex gap-3 justify-center">
                  <Button onClick={() => onNavigate('trekking')}>
                    Browse Treks
                  </Button>
                  <Button variant="secondary" onClick={() => onNavigate('tours')}>
                    Browse Tours
                  </Button>
                </div>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {bookings.map((booking) => (
                  <Card key={booking.id} hover>
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <span className="text-xs text-slate-500 uppercase">
                          {booking.package_type}
                        </span>
                        <h3 className="text-lg font-semibold text-slate-800">
                          {booking.package_name}
                        </h3>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${getStatusColor(booking.status)}`}>
                        {getStatusIcon(booking.status)}
                        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                      </span>
                    </div>
                    <div className="space-y-2 text-sm text-slate-600">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-2" />
                        Start: {formatDate(booking.start_date)}
                      </div>
                      <div className="flex items-center">
                        <User className="w-4 h-4 mr-2" />
                        {booking.num_travelers} Traveler{booking.num_travelers > 1 ? 's' : ''}
                      </div>
                      <div className="flex items-center font-semibold text-blue-700">
                        <span className="mr-1">$</span>
                        {booking.total_price}
                      </div>
                      {booking.special_requests && (
                        <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                          <p className="text-xs font-medium text-slate-700 mb-1">Special Requests:</p>
                          <p className="text-slate-600">{booking.special_requests}</p>
                        </div>
                      )}
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
