
import { useState } from 'react';
import { Search, ChevronDown, ChevronUp } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const FAQ = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [openItems, setOpenItems] = useState<number[]>([]);

  const faqData = [
    {
      id: 1,
      category: 'Orders & Shipping',
      question: 'How long does delivery take?',
      answer: 'Standard delivery takes 3-5 business days across Kenya. Express delivery (1-2 days) is available in major cities. Free delivery is provided for orders over $100.',
    },
    {
      id: 2,
      category: 'Orders & Shipping',
      question: 'Do you deliver nationwide?',
      answer: 'Yes, we deliver to all counties in Kenya. Same-day delivery is available within Eldoret and surrounding areas.',
    },
    {
      id: 3,
      category: 'Orders & Shipping',
      question: 'What are the delivery charges?',
      answer: 'Standard delivery costs $5.99. Express delivery costs $12.99. Orders over $100 qualify for free standard delivery.',
    },
    {
      id: 4,
      category: 'Products',
      question: 'Are your seeds certified?',
      answer: 'Yes, all our seeds are certified by KEPHIS (Kenya Plant Health Inspectorate Service) and sourced from reputable international suppliers.',
    },
    {
      id: 5,
      category: 'Products',
      question: 'How do I choose the right fertilizer for my crops?',
      answer: 'Our agricultural experts can help you select the appropriate fertilizer based on your soil type, crop variety, and growing conditions. Contact us for personalized recommendations.',
    },
    {
      id: 6,
      category: 'Products',
      question: 'Do you provide product usage instructions?',
      answer: 'Yes, all products come with detailed usage instructions. We also provide consultation services and training on proper application techniques.',
    },
    {
      id: 7,
      category: 'Payment',
      question: 'What payment methods do you accept?',
      answer: 'We accept M-Pesa, credit/debit cards (Visa, Mastercard), PayPal, and bank transfers. M-Pesa is our most popular payment method.',
    },
    {
      id: 8,
      category: 'Payment',
      question: 'Is it safe to pay online?',
      answer: 'Yes, our website uses SSL encryption to protect your payment information. All transactions are processed securely through trusted payment gateways.',
    },
    {
      id: 9,
      category: 'Payment',
      question: 'Can I pay on delivery?',
      answer: 'Cash on delivery is available for orders within Eldoret and selected areas. A small convenience fee may apply.',
    },
    {
      id: 10,
      category: 'Account & Support',
      question: 'Do I need to create an account to place an order?',
      answer: 'No, you can checkout as a guest. However, creating an account allows you to track orders, save addresses, and access exclusive member benefits.',
    },
    {
      id: 11,
      category: 'Account & Support',
      question: 'How can I track my order?',
      answer: 'Once your order ships, you\'ll receive a tracking number via SMS and email. You can also track orders in your account dashboard.',
    },
    {
      id: 12,
      category: 'Account & Support',
      question: 'What if I have technical issues with your products?',
      answer: 'Our technical support team includes agricultural experts who can help with product application, troubleshooting, and best practices. Contact us for assistance.',
    },
    {
      id: 13,
      category: 'Returns & Refunds',
      question: 'What is your return policy?',
      answer: 'We accept returns within 30 days of purchase for unused products in original packaging. Perishable items and custom orders may have different policies.',
    },
    {
      id: 14,
      category: 'Returns & Refunds',
      question: 'How do I return a product?',
      answer: 'Contact our customer service team to initiate a return. We\'ll provide return instructions and a return authorization number.',
    },
    {
      id: 15,
      category: 'Returns & Refunds',
      question: 'When will I receive my refund?',
      answer: 'Refunds are processed within 5-7 business days after we receive and inspect the returned items. The amount will be credited to your original payment method.',
    },
    {
      id: 16,
      category: 'Business Services',
      question: 'Do you offer bulk pricing for large orders?',
      answer: 'Yes, we provide competitive bulk pricing for farmers, cooperatives, and agro-dealers. Contact our sales team for custom quotes.',
    },
    {
      id: 17,
      category: 'Business Services',
      question: 'Do you provide agricultural consultation services?',
      answer: 'Yes, our team of agricultural experts offers consultation services including farm planning, crop management, and productivity optimization.',
    },
    {
      id: 18,
      category: 'Business Services',
      question: 'Can you provide training for my farm workers?',
      answer: 'We offer training programs on proper product usage, safety protocols, and best agricultural practices. Both on-site and classroom training are available.',
    },
  ];

  const categories = ['all', 'Orders & Shipping', 'Products', 'Payment', 'Account & Support', 'Returns & Refunds', 'Business Services'];

  const filteredFAQs = faqData.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleItem = (id: number) => {
    setOpenItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      'Orders & Shipping': 'bg-blue-100 text-blue-800',
      'Products': 'bg-green-100 text-green-800',
      'Payment': 'bg-purple-100 text-purple-800',
      'Account & Support': 'bg-orange-100 text-orange-800',
      'Returns & Refunds': 'bg-red-100 text-red-800',
      'Business Services': 'bg-indigo-100 text-indigo-800',
    };
    return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-green-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Frequently Asked Questions</h1>
            <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto">
              Find answers to common questions about our products, services, and policies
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
                placeholder="Search FAQs..."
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

        {/* Quick Help Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Quick Help</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="bg-green-100 text-green-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📞</span>
                </div>
                <CardTitle>Call Us</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Speak directly with our agricultural experts for immediate assistance.
                </p>
                <p className="font-semibold text-green-600">+254-123-456-789</p>
                <p className="text-sm text-gray-500">Mon-Fri: 8AM-6PM</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="bg-blue-100 text-blue-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">💬</span>
                </div>
                <CardTitle>WhatsApp Support</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Get quick answers via WhatsApp for urgent questions.
                </p>
                <p className="font-semibold text-blue-600">+254-987-654-321</p>
                <p className="text-sm text-gray-500">Available 24/7</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="bg-purple-100 text-purple-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">✉️</span>
                </div>
                <CardTitle>Email Support</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Send detailed inquiries for comprehensive assistance.
                </p>
                <p className="font-semibold text-purple-600">support@cherovet.co.ke</p>
                <p className="text-sm text-gray-500">Response within 24 hours</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* FAQ List */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">
              {selectedCategory === 'all' ? 'All Questions' : selectedCategory}
            </h2>
            <p className="text-gray-600">
              {filteredFAQs.length} {filteredFAQs.length === 1 ? 'question' : 'questions'} found
            </p>
          </div>

          <div className="space-y-4">
            {filteredFAQs.map((faq) => (
              <Card key={faq.id} className="overflow-hidden">
                <CardHeader 
                  className="cursor-pointer hover:bg-gray-50 transition-colors"
                  onClick={() => toggleItem(faq.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Badge className={getCategoryColor(faq.category)}>
                          {faq.category}
                        </Badge>
                      </div>
                      <CardTitle className="text-lg">{faq.question}</CardTitle>
                    </div>
                    <div className="ml-4">
                      {openItems.includes(faq.id) ? (
                        <ChevronUp className="h-5 w-5 text-gray-500" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-gray-500" />
                      )}
                    </div>
                  </div>
                </CardHeader>
                {openItems.includes(faq.id) && (
                  <CardContent>
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>

          {/* No results */}
          {filteredFAQs.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Search className="h-16 w-16 mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No questions found</h3>
              <p className="text-gray-600 mb-4">
                Try adjusting your search or browse different categories.
              </p>
              <Button onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}>
                View All Questions
              </Button>
            </div>
          )}
        </section>

        {/* Still Need Help */}
        <section className="mt-16 bg-green-600 text-white rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Still Need Help?</h2>
          <p className="text-lg opacity-90 mb-6">
            Can't find the answer you're looking for? Our support team is here to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              className="bg-white text-green-600 hover:bg-gray-100"
              asChild
            >
              <a href="/contact">Contact Support</a>
            </Button>
            <Button 
              variant="outline" 
              className="border-white text-white hover:bg-white hover:text-green-600"
              asChild
            >
              <a href="tel:+254123456789">Call Now</a>
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default FAQ;
