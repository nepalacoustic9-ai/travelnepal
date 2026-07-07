import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Sparkles, Heart, Sun, Mountain } from 'lucide-react';

interface SpiritualProps {
  onNavigate: (page: string) => void;
}

export function Spiritual({ onNavigate }: SpiritualProps) {
  const destinations = [
    {
      name: 'Lumbini',
      description: 'Birthplace of Lord Buddha, a UNESCO World Heritage Site with sacred gardens, monasteries, and the Maya Devi Temple.',
      icon: Heart,
      color: 'from-amber-500 to-orange-500'
    },
    {
      name: 'Pashupatinath',
      description: 'One of the most sacred Hindu temples dedicated to Lord Shiva, located on the banks of the Bagmati River in Kathmandu.',
      icon: Sun,
      color: 'from-orange-500 to-red-500'
    },
    {
      name: 'Muktinath',
      description: 'Sacred pilgrimage site for both Hindus and Buddhists, located in the Mustang district at 3,800 meters altitude.',
      icon: Mountain,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      name: 'Boudhanath Stupa',
      description: 'One of the largest Buddhist stupas in the world, a center of Tibetan Buddhism with prayer wheels and monasteries.',
      icon: Sparkles,
      color: 'from-purple-500 to-pink-500'
    }
  ];

  const tourTypes = [
    {
      title: 'Hindu Pilgrimage Tours',
      description: 'Visit sacred temples including Pashupatinath, Muktinath, Janakpur Dham, and Gosainkunda Lake.',
      image: 'https://images.pexels.com/photos/3573382/pexels-photo-3573382.jpeg'
    },
    {
      title: 'Buddhist Pilgrimage Tours',
      description: 'Explore Lumbini, Boudhanath, Swayambhunath, and various Tibetan Buddhist monasteries.',
      image: 'https://images.pexels.com/photos/6140102/pexels-photo-6140102.jpeg'
    },
    {
      title: 'Yoga & Meditation Retreats',
      description: 'Experience inner peace with yoga sessions, meditation practices, and spiritual teachings in serene Himalayan settings.',
      image: 'https://images.pexels.com/photos/1051838/pexels-photo-1051838.jpeg'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-amber-50 to-orange-50 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full mb-6">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-slate-800 mb-6">
            Spiritual Nepal
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Experience peace, enlightenment, and spiritual awakening in the land of the Himalayas
          </p>
        </div>

        <Card className="max-w-4xl mx-auto mb-16 bg-gradient-to-br from-amber-50 to-orange-50">
          <h2 className="text-3xl font-bold text-slate-800 mb-4">
            Nepal: A Spiritual Haven
          </h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Nepal is a sacred land where spirituality and nature intertwine. Home to the birthplace
            of Buddha and countless ancient temples, monasteries, and pilgrimage sites, Nepal offers
            profound spiritual experiences. Whether you seek Hindu wisdom, Buddhist enlightenment,
            or peaceful meditation in the Himalayas, Nepal welcomes all seekers with open arms.
          </p>
        </Card>

        <div>
          <h2 className="text-3xl font-bold text-slate-800 text-center mb-12">
            Sacred Destinations
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {destinations.map((dest, idx) => (
              <Card key={idx} hover>
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${dest.color} rounded-full mb-6`}>
                  <dest.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-4">{dest.name}</h3>
                <p className="text-slate-600 leading-relaxed">{dest.description}</p>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-bold text-slate-800 text-center mb-12">
            Spiritual Tour Types
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {tourTypes.map((tour, idx) => (
              <Card key={idx} hover className="overflow-hidden p-0">
                <div className="h-48 bg-gradient-to-br from-amber-400 to-orange-500 overflow-hidden">
                  <img
                    src={tour.image}
                    alt={tour.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-800 mb-3">{tour.title}</h3>
                  <p className="text-slate-600">{tour.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <Card className="max-w-4xl mx-auto bg-gradient-to-r from-amber-600 to-orange-600 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">
            Begin Your Spiritual Journey
          </h2>
          <p className="text-lg opacity-95 mb-8 leading-relaxed">
            Whether you're seeking pilgrimage, meditation, or spiritual awakening,
            we'll create a meaningful journey tailored to your path.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => onNavigate('tours')}
              className="bg-white text-amber-700 hover:bg-amber-50"
            >
              View Spiritual Tours
            </Button>
            <Button
              onClick={() => onNavigate('contact')}
              variant="outline"
              className="border-white text-white hover:bg-white/10"
            >
              Contact Us
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
