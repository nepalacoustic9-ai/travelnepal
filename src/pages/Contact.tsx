import { useState, FormEvent } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Mail, Phone, MessageCircle, MapPin, Clock, Send } from 'lucide-react';
import { supabase } from '../lib/supabase';

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleWhatsApp = () => {
    window.open('https://wa.me/919703036403', '_blank');
  };

  const handleEmail = () => {
    window.location.href = 'mailto:nishrutesh@outlook.com';
  };

  const handleCall = () => {
    window.location.href = 'tel:+919703036403';
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase
      .from('inquiries')
      .insert({
        name,
        email,
        phone,
        interest,
        message,
        status: 'new'
      });

    setLoading(false);

    if (!error) {
      setSuccess(true);
      setName('');
      setEmail('');
      setPhone('');
      setInterest('');
      setMessage('');
      setTimeout(() => setSuccess(false), 5000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-blue-50 to-cyan-50 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-slate-800 mb-6">
            Contact Us
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Ready to start your Nepal adventure? Get in touch and let's plan your perfect journey
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <Card className="bg-white">
            <h2 className="text-3xl font-bold text-slate-800 mb-8">
              Send Us a Message
            </h2>

            {success && (
              <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-6">
                Thank you! We've received your inquiry and will get back to you soon.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Phone *
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="+91 9703036403"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Interest *
                </label>
                <select
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select your interest</option>
                  <option value="Trekking">Trekking</option>
                  <option value="Cultural Tours">Cultural Tours</option>
                  <option value="Spiritual Journey">Spiritual Journey</option>
                  <option value="Wildlife Safari">Wildlife Safari</option>
                  <option value="Custom Itinerary">Custom Itinerary</option>
                  <option value="General Inquiry">General Inquiry</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Message *
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  rows={5}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  placeholder="Tell us about your travel plans, preferences, and any questions you have..."
                />
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={loading}
                className="w-full flex items-center justify-center"
              >
                <Send className="w-5 h-5 mr-2" />
                {loading ? 'Sending...' : 'Send Message'}
              </Button>
            </form>
          </Card>

          <div className="space-y-6">
            <Card className="bg-gradient-to-br from-blue-50 to-cyan-50">
              <h2 className="text-3xl font-bold text-slate-800 mb-8">
                Contact Information
              </h2>

              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="flex items-center justify-center w-12 h-12 bg-blue-600 rounded-full mr-4 flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800 mb-1">Email</h3>
                    <a
                      href="mailto:nishrutesh@outlook.com"
                      className="text-slate-600 hover:text-blue-600 transition-colors"
                    >
                      nishrutesh@outlook.com
                    </a>
                    <p className="text-sm text-slate-500 mt-1">
                      We respond within 24 hours
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex items-center justify-center w-12 h-12 bg-orange-600 rounded-full mr-4 flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800 mb-1">Phone</h3>
                    <a
                      href="tel:+919703036403"
                      className="text-slate-600 hover:text-orange-600 transition-colors"
                    >
                      +91 97030 36403
                    </a>
                    <p className="text-sm text-slate-500 mt-1">
                      Mon-Sat, 9 AM - 7 PM IST
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex items-center justify-center w-12 h-12 bg-green-500 rounded-full mr-4 flex-shrink-0">
                    <MessageCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800 mb-1">WhatsApp</h3>
                    <p className="text-slate-600">Quick response via WhatsApp</p>
                    <Button
                      size="sm"
                      onClick={handleWhatsApp}
                      className="mt-2 bg-green-500 hover:bg-green-600"
                    >
                      Chat on WhatsApp
                    </Button>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex items-center justify-center w-12 h-12 bg-purple-600 rounded-full mr-4 flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800 mb-1">Location</h3>
                    <p className="text-slate-600">Nepal</p>
                    <p className="text-sm text-slate-500 mt-1">
                      Serving travelers worldwide
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="bg-white">
              <div className="flex items-center mb-4">
                <Clock className="w-6 h-6 text-blue-600 mr-3" />
                <h3 className="font-semibold text-slate-800">Office Hours</h3>
              </div>
              <div className="space-y-2 text-slate-600">
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span className="font-medium">9:00 AM - 7:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span className="font-medium">9:00 AM - 5:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="font-medium">By Appointment</span>
                </div>
              </div>
            </Card>

            <Card className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white">
              <h3 className="text-xl font-bold mb-2">
                Need Immediate Assistance?
              </h3>
              <p className="mb-4 opacity-95">
                For urgent inquiries or last-minute bookings, contact us directly via phone or WhatsApp
              </p>
              <div className="flex gap-3">
                <button
                  onClick={handleCall}
                  className="flex-1 bg-white/20 hover:bg-white/30 backdrop-blur-sm px-4 py-3 rounded-lg font-semibold transition-colors"
                >
                  Call Now
                </button>
                <button
                  onClick={handleWhatsApp}
                  className="flex-1 bg-white text-blue-700 hover:bg-blue-50 px-4 py-3 rounded-lg font-semibold transition-colors"
                >
                  WhatsApp
                </button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
