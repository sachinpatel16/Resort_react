import { Link } from 'react-router-dom';
import { TreePine, Phone, Mail, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';
import { RESORT_INFO } from '@/lib/constants';

export default function Footer() {
  const quickLinks = [
    { name: 'Rooms & Suites', href: '/rooms' },
    { name: 'Activities', href: '/activities' },
    { name: 'Packages', href: '/packages' },
    { name: 'Gallery', href: '/gallery' },
  ];

  const services = [
    { name: 'Dining', href: '/dining' },
    { name: 'Events & Weddings', href: '/events' },
    { name: 'Spa & Wellness', href: '/activities' },
    { name: 'Contact Us', href: '/contact' },
  ];

  return (
    <footer className="bg-green-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand & Contact */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <TreePine className="h-8 w-8" />
              <span className="text-xl font-bold">{RESORT_INFO.name}</span>
            </div>
            <p className="text-green-100 text-sm leading-relaxed">
              {RESORT_INFO.tagline}. Experience luxury accommodations and outdoor adventures in pristine natural surroundings.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm">
                <Phone className="h-4 w-4" />
                <span>{RESORT_INFO.phone}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Mail className="h-4 w-4" />
                <span>{RESORT_INFO.email}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <MapPin className="h-4 w-4" />
                <span>{RESORT_INFO.address}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <div className="space-y-2">
              {quickLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="block text-sm text-green-100 hover:text-yellow-400 transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <div className="space-y-2">
              {services.map((service) => (
                <Link
                  key={service.name}
                  to={service.href}
                  className="block text-sm text-green-100 hover:text-yellow-400 transition-colors"
                >
                  {service.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Social & Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Connect With Us</h3>
            <div className="flex space-x-4 mb-4">
              <a
                href={RESORT_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-100 hover:text-yellow-400 transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={RESORT_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-100 hover:text-yellow-400 transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href={RESORT_INFO.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-100 hover:text-yellow-400 transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
            <p className="text-sm text-green-100">
              Follow us for latest updates and exclusive offers from your favorite nature retreat.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-green-800 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-sm text-green-100">
            © 2024 {RESORT_INFO.name}. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <Link to="/privacy" className="text-sm text-green-100 hover:text-yellow-400 transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-sm text-green-100 hover:text-yellow-400 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}