import { Card } from '../components/Card';
import { Mountain, Heart, Shield, Users, Award, Globe, TrendingUp, Star } from 'lucide-react';

export function About() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-blue-50 to-cyan-50 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full mb-6">
            <Mountain className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-slate-800 mb-6">
            About Nepal Explorer
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Your trusted partner for unforgettable adventures in the Himalayas.
            We bring Nepal's beauty, culture, and spirituality to life.
          </p>
        </div>

        <div className="mb-20">
          <Card className="max-w-4xl mx-auto bg-white">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">
              Our Mission
            </h2>
            <p className="text-lg text-slate-700 leading-relaxed mb-4">
              At Nepal Explorer, we're passionate about sharing the incredible beauty and rich
              culture of Nepal with travelers from around the world. For over a decade, we've been
              organizing authentic trekking expeditions, cultural tours, and spiritual journeys
              that create lifelong memories.
            </p>
            <p className="text-lg text-slate-700 leading-relaxed">
              We believe in responsible tourism that benefits local communities while providing
              our guests with safe, well-organized, and meaningful experiences. From the peaks
              of Everest to the birthplace of Buddha, we're here to guide you on your Himalayan
              adventure.
            </p>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <Card hover className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full mb-6">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-semibold text-slate-800 mb-4">
              Passion for Nepal
            </h3>
            <p className="text-slate-600 leading-relaxed">
              We're deeply connected to Nepal's mountains, culture, and people. Our love
              for this incredible country drives everything we do.
            </p>
          </Card>

          <Card hover className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-full mb-6">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-semibold text-slate-800 mb-4">
              Safety First
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Your safety is our top priority. All our guides are trained professionals,
              and we maintain the highest safety standards.
            </p>
          </Card>

          <Card hover className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full mb-6">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-semibold text-slate-800 mb-4">
              Community Focus
            </h3>
            <p className="text-slate-600 leading-relaxed">
              We work with local communities, ensuring tourism benefits the people
              who call the Himalayas home.
            </p>
          </Card>
        </div>

        <div className="max-w-4xl mx-auto mb-20">
          <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-200">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">
              Why Choose Nepal Explorer?
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="inline-flex items-center justify-center w-6 h-6 bg-blue-600 text-white rounded-full mr-3 mt-1 flex-shrink-0">
                  <Award className="w-4 h-4" />
                </span>
                <span className="text-lg text-slate-700">
                  <strong>10+ Years Experience:</strong> Over a decade organizing successful
                  treks and tours throughout Nepal
                </span>
              </li>
              <li className="flex items-start">
                <span className="inline-flex items-center justify-center w-6 h-6 bg-blue-600 text-white rounded-full mr-3 mt-1 flex-shrink-0">
                  <Globe className="w-4 h-4" />
                </span>
                <span className="text-lg text-slate-700">
                  <strong>Local Expertise:</strong> Our guides are born and raised in Nepal
                  with deep knowledge of local culture and terrain
                </span>
              </li>
              <li className="flex items-start">
                <span className="inline-flex items-center justify-center w-6 h-6 bg-blue-600 text-white rounded-full mr-3 mt-1 flex-shrink-0">
                  <TrendingUp className="w-4 h-4" />
                </span>
                <span className="text-lg text-slate-700">
                  <strong>Customizable Itineraries:</strong> We tailor each journey to your
                  fitness level, interests, and schedule
                </span>
              </li>
              <li className="flex items-start">
                <span className="inline-flex items-center justify-center w-6 h-6 bg-blue-600 text-white rounded-full mr-3 mt-1 flex-shrink-0">
                  <Star className="w-4 h-4" />
                </span>
                <span className="text-lg text-slate-700">
                  <strong>Excellent Reviews:</strong> Hundreds of satisfied travelers
                  from around the world recommend our services
                </span>
              </li>
              <li className="flex items-start">
                <span className="inline-flex items-center justify-center w-6 h-6 bg-blue-600 text-white rounded-full mr-3 mt-1 flex-shrink-0">
                  <Users className="w-4 h-4" />
                </span>
                <span className="text-lg text-slate-700">
                  <strong>Small Group Focus:</strong> We keep groups small for a more
                  personal and flexible experience
                </span>
              </li>
            </ul>
          </Card>
        </div>

        <div className="text-center">
          <Card className="max-w-3xl mx-auto bg-gradient-to-r from-blue-600 to-cyan-500 text-white">
            <h2 className="text-3xl font-bold mb-4">
              Ready to Start Your Adventure?
            </h2>
            <p className="text-lg opacity-95 mb-6">
              Let's plan your perfect Nepal journey together. Contact us today to discuss
              your dream trek, tour, or spiritual pilgrimage.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:nishrutesh@outlook.com"
                className="inline-block bg-white text-blue-700 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
              >
                Email Us
              </a>
              <a
                href="https://wa.me/919703036403"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                WhatsApp
              </a>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
