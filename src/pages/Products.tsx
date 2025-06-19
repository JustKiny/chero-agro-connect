
import { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { Search, Filter, Grid, List, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useCart } from '@/contexts/CartContext';
import { Link } from 'react-router-dom';

const Products = () => {
  const { category } = useParams();
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('name');
  const [filterCategory, setFilterCategory] = useState('all');
  const [localSearchQuery, setLocalSearchQuery] = useState(searchQuery);
  const { addToCart } = useCart();

  // Mock products data
  const allProducts = [
    {
      id: '1',
      name: 'Premium Maize Seeds (Hybrid)',
      price: 45.99,
      image: 'https://images.unsplash.com/photo-1472396961693-142e6e269027?w=400',
      category: 'crop-production',
      subcategory: 'seeds',
      description: 'High-yield hybrid maize seeds suitable for diverse climatic conditions.',
      rating: 4.8,
      reviews: 156,
      inStock: true,
    },
    {
      id: '2',
      name: 'Cattle Nutritional Supplement',
      price: 89.99,
      image: 'https://images.unsplash.com/photo-1466721591366-2d5fba72006d?w=400',
      category: 'animal-health',
      subcategory: 'nutritional-supplements',
      description: 'Complete nutritional supplement for improved cattle health and milk production.',
      rating: 4.9,
      reviews: 203,
      inStock: true,
    },
    {
      id: '3',
      name: 'Advanced Fungicide Spray',
      price: 34.99,
      image: 'https://images.unsplash.com/photo-1493962853295-0fd70327578a?w=400',
      category: 'crop-production',
      subcategory: 'fungicides',
      description: 'Effective fungicide for protecting crops from various fungal diseases.',
      rating: 4.7,
      reviews: 89,
      inStock: true,
    },
    {
      id: '4',
      name: 'Professional Farm Tool Set',
      price: 199.99,
      image: 'https://images.unsplash.com/photo-1465379944081-7f47de8d74ac?w=400',
      category: 'farm-tools-equipment',
      subcategory: 'tools',
      description: 'Complete set of essential farm tools for modern agriculture.',
      rating: 4.6,
      reviews: 67,
      inStock: true,
    },
    {
      id: '5',
      name: 'Organic Fertilizer (25kg)',
      price: 28.99,
      image: 'https://images.unsplash.com/photo-1485833077593-4278bba3f11f?w=400',
      category: 'crop-production',
      subcategory: 'fertilizers',
      description: 'Organic fertilizer to improve soil health and crop productivity.',
      rating: 4.5,
      reviews: 134,
      inStock: true,
    },
    {
      id: '6',
      name: 'Livestock Mineral Supplement',
      price: 67.50,
      image: 'https://images.unsplash.com/photo-1469041797191-50ace28483c3?w=400',
      category: 'animal-health',
      subcategory: 'mineral-supplements',
      description: 'Essential mineral supplement for optimal livestock health.',
      rating: 4.8,
      reviews: 92,
      inStock: false,
    },
  ];

  // Filter products based on category, search query, etc.
  const filteredProducts = allProducts.filter(product => {
    const matchesCategory = !category || product.category === category || filterCategory === 'all';
    const matchesSearch = !localSearchQuery || 
      product.name.toLowerCase().includes(localSearchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(localSearchQuery.toLowerCase());
    const matchesFilter = filterCategory === 'all' || product.category === filterCategory;
    
    return matchesCategory && matchesSearch && matchesFilter;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'name':
      default:
        return a.name.localeCompare(b.name);
    }
  });

  const handleAddToCart = (product: any) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
    });
  };

  const getCategoryTitle = () => {
    if (category) {
      return category.split('-').map(word => 
        word.charAt(0).toUpperCase() + word.slice(1)
      ).join(' ');
    }
    return 'All Products';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <section className="bg-green-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">{getCategoryTitle()}</h1>
            <p className="text-xl opacity-90">
              Discover quality agricultural and veterinary products for your needs
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters and Search */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  type="text"
                  placeholder="Search products..."
                  value={localSearchQuery}
                  onChange={(e) => setLocalSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Filters */}
            <div className="flex items-center gap-4">
              <Select value={filterCategory} onValueChange={setFilterCategory}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="crop-production">Crop Production</SelectItem>
                  <SelectItem value="animal-health">Animal Health</SelectItem>
                  <SelectItem value="farm-tools-equipment">Farm Equipment</SelectItem>
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="name">Name A-Z</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                </SelectContent>
              </Select>

              {/* View Mode Toggle */}
              <div className="flex rounded-lg border">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="rounded-r-none"
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className="rounded-l-none"
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Results count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {sortedProducts.length} of {allProducts.length} products
            {category && ` in ${getCategoryTitle()}`}
          </p>
        </div>

        {/* Products Grid/List */}
        <div className={`grid gap-6 ${
          viewMode === 'grid' 
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
            : 'grid-cols-1'
        }`}>
          {sortedProducts.map((product) => (
            <Card key={product.id} className={`group hover:shadow-lg transition-shadow duration-300 ${
              viewMode === 'list' ? 'flex flex-row' : ''
            }`}>
              <div className={`relative ${viewMode === 'list' ? 'w-48 flex-shrink-0' : ''}`}>
                <img
                  src={product.image}
                  alt={product.name}
                  className={`object-cover group-hover:scale-105 transition-transform duration-300 ${
                    viewMode === 'list' ? 'w-full h-full' : 'w-full h-48'
                  }`}
                />
                {!product.inStock && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <Badge variant="destructive">Out of Stock</Badge>
                  </div>
                )}
              </div>
              
              <div className="flex-1">
                <CardHeader className={viewMode === 'list' ? 'pb-2' : ''}>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary" className="capitalize">
                      {product.category.replace('-', ' ')}
                    </Badge>
                    <div className="flex items-center text-yellow-500">
                      <Star className="h-4 w-4 fill-current" />
                      <span className="ml-1 text-sm text-gray-600">
                        {product.rating} ({product.reviews})
                      </span>
                    </div>
                  </div>
                  <CardTitle className={viewMode === 'list' ? 'text-xl' : 'text-lg'}>
                    {product.name}
                  </CardTitle>
                  {viewMode === 'list' && (
                    <p className="text-gray-600 mt-2">{product.description}</p>
                  )}
                </CardHeader>
                
                <CardContent>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold text-green-600">
                      ${product.price}
                    </span>
                  </div>
                  
                  <div className="flex gap-2">
                    <Link to={`/product/${product.id}`} className="flex-1">
                      <Button variant="outline" className="w-full">
                        View Details
                      </Button>
                    </Link>
                    <Button
                      onClick={() => handleAddToCart(product)}
                      disabled={!product.inStock}
                      className="flex-1 bg-green-600 hover:bg-green-700"
                    >
                      {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                    </Button>
                  </div>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>

        {/* No products found */}
        {sortedProducts.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No products found</h3>
            <p className="text-gray-600 mb-4">
              Try adjusting your search criteria or browse our categories.
            </p>
            <Link to="/products">
              <Button>View All Products</Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
