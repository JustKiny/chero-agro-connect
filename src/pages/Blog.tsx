
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ArrowDown, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const Blog = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const blogPosts = [
    {
      id: 1,
      title: 'Maximizing Maize Yield: Best Practices for Kenyan Farmers',
      excerpt: 'Learn the essential techniques for growing high-yield maize crops adapted to Kenyan climate conditions.',
      content: 'Comprehensive guide covering soil preparation, seed selection, fertilization, and pest management...',
      image: 'https://images.unsplash.com/photo-1472396961693-142e6e269027?w=600',
      category: 'Crop Production',
      author: 'Dr. Sarah Kipchoge',
      date: '2024-01-15',
      readTime: '8 min read',
      tags: ['maize', 'farming', 'yield optimization']
    },
    {
      id: 2,
      title: 'Cattle Nutrition: Essential Supplements for Healthy Livestock',
      excerpt: 'Understanding the nutritional needs of cattle and how proper supplementation can improve milk production and overall health.',
      content: 'Detailed analysis of cattle dietary requirements, supplement timing, and health monitoring...',
      image: 'https://images.unsplash.com/photo-1466721591366-2d5fba72006d?w=600',
      category: 'Animal Health',
      author: 'John Mwangi',
      date: '2024-01-12',
      readTime: '6 min read',
      tags: ['cattle', 'nutrition', 'supplements']
    },
    {
      id: 3,
      title: 'Organic Farming: Sustainable Practices for Small-Scale Farmers',
      excerpt: 'Explore eco-friendly farming methods that can increase productivity while preserving soil health.',
      content: 'Complete guide to organic farming techniques, natural pest control, and certification processes...',
      image: 'https://images.unsplash.com/photo-1485833077593-4278bba3f11f?w=600',
      category: 'Sustainable Agriculture',
      author: 'Mary Wanjiku',
      date: '2024-01-10',
      readTime: '10 min read',
      tags: ['organic', 'sustainability', 'soil health']
    },
    {
      id: 4,
      title: 'Pest Management: Integrated Approaches for Crop Protection',
      excerpt: 'Learn about modern integrated pest management strategies that combine chemical and biological control methods.',
      content: 'Comprehensive overview of IPM strategies, pest identification, and treatment timing...',
      image: 'https://images.unsplash.com/photo-1493962853295-0fd70327578a?w=600',
      category: 'Crop Protection',
      author: 'Dr. Sarah Kipchoge',
      date: '2024-01-08',
      readTime: '7 min read',
      tags: ['pest control', 'IPM', 'crop protection']
    },
    {
      id: 5,
      title: 'Farm Equipment Maintenance: Extending Tool Lifespan',
      excerpt: 'Essential maintenance tips to keep your farm equipment in optimal condition and reduce replacement costs.',
      content: 'Detailed maintenance schedules, troubleshooting guides, and storage best practices...',
      image: 'https://images.unsplash.com/photo-1465379944081-7f47de8d74ac?w=600',
      category: 'Equipment',
      author: 'John Mwangi',
      date: '2024-01-05',
      readTime: '5 min read',
      tags: ['equipment', 'maintenance', 'tools']
    },
    {
      id: 6,
      title: 'Seasonal Planting Guide for Kenyan Climate Zones',
      excerpt: 'Optimize your planting schedule based on rainfall patterns and temperature variations across Kenya.',
      content: 'Region-specific planting calendars, crop rotation strategies, and climate adaptation techniques...',
      image: 'https://images.unsplash.com/photo-1469041797191-50ace28483c3?w=600',
      category: 'Crop Production',
      author: 'Mary Wanjiku',
      date: '2024-01-03',
      readTime: '9 min read',
      tags: ['planting', 'seasons', 'climate']
    }
  ];

  const categories = ['all', 'Crop Production', 'Animal Health', 'Sustainable Agriculture', 'Crop Protection', 'Equipment'];

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-green-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Cherovet Blog</h1>
            <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto">
              Expert insights, farming tips, and agricultural knowledge to help your farm thrive
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search and Filter */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className={selectedCategory === category ? 'bg-green-600 hover:bg-green-700' : ''}
                >
                  {category === 'all' ? 'All Categories' : category}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Featured Article */}
        {filteredPosts.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Featured Article</h2>
            <Card className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="md:flex">
                <div className="md:w-1/2">
                  <img
                    src={filteredPosts[0].image}
                    alt={filteredPosts[0].title}
                    className="w-full h-64 md:h-full object-cover"
                  />
                </div>
                <div className="md:w-1/2 p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant="secondary">{filteredPosts[0].category}</Badge>
                    <span className="text-sm text-gray-500">{filteredPosts[0].readTime}</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{filteredPosts[0].title}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">{filteredPosts[0].excerpt}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Calendar className="h-4 w-4" />
                      <span>{filteredPosts[0].author}</span>
                      <span>•</span>
                      <span>{new Date(filteredPosts[0].date).toLocaleDateString()}</span>
                    </div>
                    <Button className="bg-green-600 hover:bg-green-700">
                      Read More
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.slice(1).map((post) => (
            <Card key={post.id} className="group hover:shadow-lg transition-shadow duration-300 overflow-hidden">
              <div className="relative">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <Badge className="absolute top-3 left-3" variant="secondary">
                  {post.category}
                </Badge>
              </div>
              <CardHeader>
                <div className="flex items-center justify-between text-sm text-gray-500 mb-2">
                  <span>{post.readTime}</span>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    <span>{new Date(post.date).toLocaleDateString()}</span>
                  </div>
                </div>
                <CardTitle className="text-lg line-clamp-2 group-hover:text-green-600 transition-colors">
                  {post.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm line-clamp-3 mb-4">{post.excerpt}</p>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {post.tags.slice(0, 3).map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                
                {/* Author and Read More */}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">By {post.author}</span>
                  <Button size="sm" variant="outline" className="hover:bg-green-50 hover:border-green-600">
                    Read More
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No results */}
        {filteredPosts.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No articles found</h3>
            <p className="text-gray-600 mb-4">
              Try adjusting your search criteria or browse different categories.
            </p>
            <Button onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}>
              View All Articles
            </Button>
          </div>
        )}

        {/* Newsletter Signup */}
        <section className="mt-16 bg-green-600 text-white rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Stay Updated with Agricultural Insights</h2>
          <p className="text-lg opacity-90 mb-6">
            Get the latest farming tips, product updates, and expert advice delivered to your inbox weekly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              className="bg-white text-gray-900 flex-1"
            />
            <Button className="bg-white text-green-600 hover:bg-gray-100">
              Subscribe
            </Button>
          </div>
          <p className="text-sm opacity-80 mt-4">
            Join 5,000+ farmers already receiving our newsletter. Unsubscribe anytime.
          </p>
        </section>
      </div>
    </div>
  );
};

export default Blog;
