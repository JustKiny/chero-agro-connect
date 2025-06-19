
import { Link } from 'react-router-dom';
import { Mail, Facebook, Youtube } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const Footer = () => {
  return (
    <footer className="bg-green-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Newsletter Signup */}
        <div className="border-b border-green-800 py-8">
          <div className="max-w-md mx-auto text-center">
            <h3 className="text-xl font-semibold mb-2">Stay Updated</h3>
            <p className="text-green-200 mb-4">Subscribe to our newsletter for farming tips and exclusive offers</p>
            <div className="flex space-x-2">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-white text-gray-900"
              />
              <Button className="bg-green-600 hover:bg-green-700">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-green-600 text-white p-2 rounded-lg">
                <span className="font-bold text-xl">🌾</span>
              </div>
              <span className="text-2xl font-bold">Cherovet</span>
            </div>
            <p className="text-green-200 mb-4 max-w-md">
              Your trusted partner in agriculture and veterinary supplies. We provide quality products 
              to help farmers and veterinarians achieve excellence in their work.
            </p>
            <div className="flex space-x-4">
              <Button size="sm" variant="ghost" className="text-green-200 hover:text-white hover:bg-green-800">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button size="sm" variant="ghost" className="text-green-200 hover:text-white hover:bg-green-800">
                <Youtube className="h-5 w-5" />
              </Button>
              <Button size="sm" variant="ghost" className="text-green-200 hover:text-white hover:bg-green-800">
                <Mail className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              <Link to="/about" className="block text-green-200 hover:text-white transition-colors">
                About Us
              </Link>
              <Link to="/products" className="block text-green-200 hover:text-white transition-colors">
                Products
              </Link>
              <Link to="/blog" className="block text-green-200 hover:text-white transition-colors">
                Blog
              </Link>
              <Link to="/faq" className="block text-green-200 hover:text-white transition-colors">
                FAQ
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contact Info</h4>
            <div className="space-y-2 text-green-200">
              <p>📍 Eldoret, Kenya</p>
              <p>📞 +254-123-456-789</p>
              <p>✉️ info@cherovet.co.ke</p>
              <p>🕒 Mon-Fri: 8AM-6PM</p>
              <p>🕒 Sat: 8AM-4PM</p>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-green-800 py-6 text-center text-green-200">
          <p>&copy; 2024 Cherovet. All rights reserved. | Designed for modern agriculture</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
