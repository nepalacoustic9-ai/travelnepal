import { Mail, Phone, Mountain, Heart, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-slate-50 to-blue-50 border-t border-blue-100 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Mountain className="w-6 h-6 text-blue-600" />
              <h3 className="text-xl font-bold text-slate-800">
                Nepal Explorer
              </h3>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Your trusted partner for unforgettable adventures in Nepal. Trekking,
              cultural tours, and spiritual journeys in the Himalayas.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-slate-800 mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-slate-600 hover:text-blue-600 transition-colors">
                  Trekking Packages
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-600 hover:text-blue-600 transition-colors">
                  Tour Packages
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-600 hover:text-blue-600 transition-colors">
                  Destinations
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-600 hover:text-blue-600 transition-colors">
                  About Us
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-slate-800 mb-4">Contact Us</h4>
            <div className="space-y-3">
              <a
                href="mailto:nishrutesh@outlook.com"
                className="flex items-center space-x-3 text-slate-600 hover:text-blue-600 transition-colors group"
              >
                <Mail className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span>nishrutesh@outlook.com</span>
              </a>
              <a
                href="tel:+919703036403"
                className="flex items-center space-x-3 text-slate-600 hover:text-blue-600 transition-colors group"
              >
                <Phone className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span>+91 97030 36403</span>
              </a>
              <div className="flex items-center space-x-3 text-slate-600">
                <MapPin className="w-5 h-5" />
                <span>Nepal</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-blue-200 mt-12 pt-8 text-center">
          <p className="text-slate-600 flex items-center justify-center gap-2">
            Made with <Heart className="w-4 h-4 text-rose-500 fill-rose-500" /> for adventure seekers
          </p>
          <p className="text-sm text-slate-500 mt-2">
            © {new Date().getFullYear()} Nepal Explorer. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
