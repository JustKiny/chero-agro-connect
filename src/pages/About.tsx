
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const About = () => {
  const teamMembers = [
    {
      name: 'Dr. Sarah Kipchoge',
      role: 'Founder & CEO',
      image: 'https://images.unsplash.com/photo-1472396961693-142e6e269027?w=300',
      bio: 'Veterinarian with 15+ years experience in animal health and agriculture.'
    },
    {
      name: 'John Mwangi',
      role: 'Head of Operations',
      image: 'https://images.unsplash.com/photo-1466721591366-2d5fba72006d?w=300',
      bio: 'Agricultural engineer specializing in crop production and farm management.'
    },
    {
      name: 'Mary Wanjiku',
      role: 'Customer Relations Manager',
      image: 'https://images.unsplash.com/photo-1493962853295-0fd70327578a?w=300',
      bio: 'Dedicated to providing exceptional customer service and support.'
    }
  ];

  const milestones = [
    { year: '2015', event: 'Cherovet founded in Eldoret' },
    { year: '2017', event: 'Expanded to serve 5 counties' },
    { year: '2019', event: 'Launched online platform' },
    { year: '2021', event: 'Reached 10,000+ satisfied customers' },
    { year: '2023', event: 'Opened second distribution center' },
    { year: '2024', event: 'Launched mobile app and delivery service' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-green-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About Cherovet</h1>
            <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto">
              Empowering farmers and veterinarians across Kenya with quality agricultural 
              and veterinary supplies since 2015.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <Card className="border-l-4 border-l-green-600">
              <CardHeader>
                <CardTitle className="text-2xl text-green-600">Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">
                  To provide farmers and veterinarians with access to high-quality, 
                  affordable agricultural and veterinary supplies while offering expert 
                  guidance and exceptional customer service. We are committed to supporting 
                  sustainable farming practices and improving animal health across Kenya.
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-blue-600">
              <CardHeader>
                <CardTitle className="text-2xl text-blue-600">Our Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">
                  To be the leading provider of agricultural and veterinary solutions in 
                  East Africa, fostering innovation and sustainability in farming practices 
                  while contributing to food security and economic growth in rural communities.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Cherovet was founded in 2015 by Dr. Sarah Kipchoge, a veterinarian who 
                  recognized the challenges faced by farmers in accessing quality agricultural 
                  and veterinary supplies in rural Kenya. Starting with a small shop in 
                  Eldoret, our mission was simple: provide farmers with the tools and 
                  knowledge they need to succeed.
                </p>
                <p>
                  Over the years, we have grown from a single storefront to a comprehensive 
                  agricultural supply company serving customers across multiple counties. 
                  Our success is built on trust, quality products, and our commitment to 
                  the farming community.
                </p>
                <p>
                  Today, Cherovet continues to evolve, embracing technology and innovation 
                  to better serve our customers while maintaining our core values of 
                  integrity, quality, and customer satisfaction.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1465379944081-7f47de8d74ac?w=300"
                alt="Farming equipment"
                className="rounded-lg shadow-lg"
              />
              <img
                src="https://images.unsplash.com/photo-1485833077593-4278bba3f11f?w=300"
                alt="Crops in field"
                className="rounded-lg shadow-lg mt-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These core values guide everything we do and shape our relationships 
              with customers, partners, and the community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-green-100 text-green-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🌱</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Quality First</h3>
              <p className="text-gray-600">
                We source only the highest quality products from trusted manufacturers 
                and conduct rigorous quality checks on all our inventory.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-blue-100 text-blue-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🤝</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Customer Focus</h3>
              <p className="text-gray-600">
                Our customers are at the heart of everything we do. We listen to their 
                needs and provide personalized solutions and expert advice.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-yellow-100 text-yellow-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔬</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Innovation</h3>
              <p className="text-gray-600">
                We embrace new technologies and innovative solutions to improve 
                agricultural practices and enhance customer experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-lg text-gray-600">
              Our experienced team is dedicated to serving the agricultural community
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <Card key={member.name} className="text-center">
                <CardContent className="p-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                  <p className="text-green-600 font-medium mb-3">{member.role}</p>
                  <p className="text-gray-600 text-sm">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Journey</h2>
            <p className="text-lg text-gray-600">
              Key milestones in our company's growth and development
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-green-200"></div>
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={milestone.year} className={`flex items-center ${
                  index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                }`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8'}`}>
                    <Card>
                      <CardContent className="p-4">
                        <h3 className="text-lg font-semibold text-green-600">{milestone.year}</h3>
                        <p className="text-gray-600">{milestone.event}</p>
                      </CardContent>
                    </Card>
                  </div>
                  <div className="relative z-10">
                    <div className="w-4 h-4 bg-green-600 rounded-full border-4 border-white"></div>
                  </div>
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-green-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Join the Cherovet Family</h2>
          <p className="text-xl mb-8 opacity-90">
            Experience the difference that quality products and expert service can make
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/products"
              className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Shop Now
            </a>
            <a
              href="/contact"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-600 transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
