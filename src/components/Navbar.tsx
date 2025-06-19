
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, ShoppingCart, Menu, X, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCart } from '@/contexts/CartContext';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProductsDropdownOpen, setIsProductsDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const { getItemCount } = useCart();

  const navigationItems = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
    { name: 'Blog', path: '/blog' },
    { name: 'FAQ', path: '/faq' },
  ];

  const productCategories = [
    {
      name: 'Crop Production',
      subcategories: ['Seeds', 'Fungicides', 'Insecticides', 'Herbicides']
    },
    {
      name: 'Animal Health',
      subcategories: ['Nutritional Supplements', 'Mineral Supplements', 'Feed Premixes', 'Disinfectants', 'Antiseptics']
    },
    {
      name: 'Farm Tools & Equipment',
      subcategories: []
    }
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Navigate to products page with search query
      window.location.href = `/products?search=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      {/* Top promotional banner */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 text-white py-2 px-4 text-center text-sm">
        🌱 Free delivery on orders over $100 | Call us: +254-123-456-789
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-green-600 text-white p-2 rounded-lg">
              <span className="font-bold text-xl">🌾</span>
            </div>
            <span className="text-2xl font-bold text-green-800">Cherovet</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigationItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-gray-700 hover:text-green-600 transition-colors ${
                  location.pathname === item.path ? 'text-green-600 font-semibold' : ''
                }`}
              >
                {item.name}
              </Link>
            ))}

            {/* Products Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setIsProductsDropdownOpen(true)}
              onMouseLeave={() => setIsProductsDropdownOpen(false)}
            >
              <Link
                to="/products"
                className={`flex items-center text-gray-700 hover:text-green-600 transition-colors ${
                  location.pathname.startsWith('/products') ? 'text-green-600 font-semibold' : ''
                }`}
              >
                Products <ChevronDown className="ml-1 h-4 w-4" />
              </Link>
              
              {isProductsDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-80 bg-white rounded-lg shadow-xl border z-50">
                  <div className="p-4 grid gap-4">
                    {productCategories.map((category) => (
                      <div key={category.name}>
                        <Link
                          to={`/products/${category.name.toLowerCase().replace(' ', '-')}`}
                          className="font-semibold text-green-800 hover:text-green-600 block mb-2"
                        >
                          {category.name}
                        </Link>
                        {category.subcategories.length > 0 && (
                          <div className="ml-4 space-y-1">
                            {category.subcategories.map((sub) => (
                              <Link
                                key={sub}
                                to={`/products/${category.name.toLowerCase().replace(' ', '-')}/${sub.toLowerCase().replace(' ', '-')}`}
                                className="text-sm text-gray-600 hover:text-green-600 block"
                              >
                                {sub}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Search and Cart */}
          <div className="flex items-center space-x-4">
            {/* Search */}
            <form onSubmit={handleSearch} className="hidden md:flex items-center">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-64 pr-10"
                />
                <Button
                  type="submit"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3"
                  variant="ghost"
                >
                  <Search className="h-4 w-4" />
                </Button>
              </div>
            </form>

            {/* Cart */}
            <Link to="/cart" className="relative p-2 text-gray-700 hover:text-green-600">
              <ShoppingCart className="h-6 w-6" />
              {getItemCount() > 0 && (
                <span className="absolute -top-1 -right-1 bg-green-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {getItemCount()}
                </span>
              )}
            </Link>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="space-y-4">
              {/* Mobile Search */}
              <form onSubmit={handleSearch} className="flex">
                <Input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1"
                />
                <Button type="submit" size="sm" className="ml-2">
                  <Search className="h-4 w-4" />
                </Button>
              </form>

              {/* Navigation Links */}
              {navigationItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="block text-gray-700 hover:text-green-600 py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}

              {/* Mobile Products Categories */}
              <div className="space-y-2">
                <span className="font-semibold text-green-800">Products</span>
                {productCategories.map((category) => (
                  <div key={category.name} className="ml-4">
                    <Link
                      to={`/products/${category.name.toLowerCase().replace(' ', '-')}`}
                      className="block text-gray-700 hover:text-green-600 py-1"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {category.name}
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
