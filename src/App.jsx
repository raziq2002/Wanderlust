import React, { useState } from 'react';
import { MapPin, Star, Search, Menu, X, Calendar, Users, TrendingUp } from 'lucide-react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const destinations = [
    {
      id: 1,
      name: "Bali, Indonesia",
      image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&auto=format&fit=crop",
      description: "Experience tropical paradise with stunning beaches, ancient temples, and vibrant culture.",
      price: "$899",
      rating: 4.8,
      category: "Beach"
    },
    {
      id: 2,
      name: "Paris, France",
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&auto=format&fit=crop",
      description: "Romance and history await in the City of Light with iconic landmarks and world-class cuisine.",
      price: "$1299",
      rating: 4.9,
      category: "City"
    },
    {
      id: 3,
      name: "Santorini, Greece",
      image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&auto=format&fit=crop",
      description: "Whitewashed buildings, blue domes, and breathtaking sunsets over the Aegean Sea.",
      price: "$1099",
      rating: 4.7,
      category: "Island"
    },
    {
      id: 4,
      name: "Tokyo, Japan",
      image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&auto=format&fit=crop",
      description: "A perfect blend of ancient tradition and cutting-edge modernity in Japan's vibrant capital.",
      price: "$1199",
      rating: 4.8,
      category: "City"
    },
    {
      id: 5,
      name: "Maldives",
      image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&auto=format&fit=crop",
      description: "Luxury overwater villas, crystal-clear waters, and pristine coral reefs.",
      price: "$2199",
      rating: 4.9,
      category: "Beach"
    },
    {
      id: 6,
      name: "Dubai, UAE",
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&auto=format&fit=crop",
      description: "Modern marvels, desert adventures, and luxury shopping in this futuristic oasis.",
      price: "$1499",
      rating: 4.6,
      category: "City"
    }
  ];

  const topDestinations = [
    {
      name: "Swiss Alps",
      image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&auto=format&fit=crop",
      tours: "24+ tours"
    },
    {
      name: "Rome, Italy",
      image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&auto=format&fit=crop",
      tours: "18+ tours"
    },
    {
      name: "Barcelona",
      image: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=800&auto=format&fit=crop",
      tours: "15+ tours"
    },
    {
      name: "Machu Picchu",
      image: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=800&auto=format&fit=crop",
      tours: "12+ tours"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      location: "New York, USA",
      text: "Best travel experience ever! The destinations were breathtaking and everything was perfectly organized.",
      rating: 5,
      avatar: "SJ"
    },
    {
      name: "Michael Chen",
      location: "Singapore",
      text: "Professional service and amazing destinations. Made our honeymoon absolutely unforgettable!",
      rating: 5,
      avatar: "MC"
    }
  ];

  return (
    <div className="min-h-screen bg-amber-50">
      {/* Header */}
      <header className="bg-amber-900 text-white sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <MapPin className="w-8 h-8 text-amber-400" />
              <span className="text-2xl font-bold">Wanderlust</span>
            </div>
            
            {/* Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a href="#home" className="hover:text-amber-400 transition">Home</a>
              <a href="#destinations" className="hover:text-amber-400 transition">Destinations</a>
              <a href="#tours" className="hover:text-amber-400 transition">Tours</a>
              <a href="#contact" className="hover:text-amber-400 transition">Contact Us</a>
            </nav>

            {/* Menu Button */}
            <button 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 space-y-3">
              <a href="#home" className="block hover:text-amber-400 transition">Home</a>
              <a href="#destinations" className="block hover:text-amber-400 transition">Destinations</a>
              <a href="#tours" className="block hover:text-amber-400 transition">Tours</a>
              <a href="#contact" className="block hover:text-amber-400 transition">Contact</a>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center bg-[url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1600&auto=format&fit=crop')]">
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative z-10 text-center text-white px-4 max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            Leave the office behind<br />and unwind.
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200">
            Discover amazing destinations around the world with our curated travel experiences
          </p>
          
          {/* Search Bar */}
          <div className="bg-white rounded-lg shadow-2xl p-6 max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="flex items-center border-b md:border-b-0 md:border-r border-gray-300 pb-4 md:pb-0 md:pr-4">
                <MapPin className="w-5 h-5 text-amber-600 mr-2" />
                <input 
                  type="text" 
                  placeholder="Where to?" 
                  className="w-full outline-none text-gray-800"
                />
              </div>
              <div className="flex items-center border-b md:border-b-0 md:border-r border-gray-300 pb-4 md:pb-0 md:pr-4">
                <Calendar className="w-5 h-5 text-amber-600 mr-2" />
                <input 
                  type="text" 
                  placeholder="Check in - Check out" 
                  className="w-full outline-none text-gray-800"
                />
              </div>
              <div className="flex items-center border-b md:border-b-0 md:border-r border-gray-300 pb-4 md:pb-0 md:pr-4">
                <Users className="w-5 h-5 text-amber-600 mr-2" />
                <input 
                  type="text" 
                  placeholder="Guests" 
                  className="w-full outline-none text-gray-800"
                />
              </div>
              <button className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-lg flex items-center justify-center transition">
                <Search className="w-5 h-5 mr-2" />
                Search
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section id="destinations" className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-amber-900 mb-4">Popular Destinations</h2>
            <p className="text-gray-600 text-lg">Explore the world's most sought-after travel experiences</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {destinations.map((dest) => (
              <div 
                key={dest.id} 
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={dest.image} 
                    alt={dest.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-amber-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {dest.category}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-2xl font-bold text-amber-900">{dest.name}</h3>
                    <div className="flex items-center">
                      <Star className="w-5 h-5 text-yellow-500 fill-current" />
                      <span className="ml-1 text-gray-700 font-semibold">{dest.rating}</span>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4">{dest.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-amber-700">{dest.price}</span>
                    <button className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-2 rounded-lg transition">
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Destinations Grid */}
      <section id="tours" className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-amber-900 mb-4">Top Destinations</h2>
            <p className="text-gray-600 text-lg">Most visited places by travelers worldwide</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {topDestinations.map((dest, idx) => (
              <div 
                key={idx}
                className="relative h-64 rounded-xl overflow-hidden group cursor-pointer"
              >
                <img 
                  src={dest.image} 
                  alt={dest.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-60"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-xl font-bold mb-1">{dest.name}</h3>
                  <p className="text-sm text-gray-200">{dest.tours}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 px-4 bg-amber-100">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-amber-900 mb-4">Why Choose Us</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-amber-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-amber-900 mb-2">Best Locations</h3>
              <p className="text-gray-600">Handpicked destinations across the globe</p>
            </div>
            <div className="text-center">
              <div className="bg-amber-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-amber-900 mb-2">5-Star Service</h3>
              <p className="text-gray-600">Exceptional customer care throughout your journey</p>
            </div>
            <div className="text-center">
              <div className="bg-amber-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-amber-900 mb-2">Best Value</h3>
              <p className="text-gray-600">Competitive prices for premium experiences</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-amber-900 mb-4">What People Say About Us</h2>
            <p className="text-gray-600 text-lg">Real experiences from real travelers</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((test, idx) => (
              <div key={idx} className="bg-amber-50 p-8 rounded-xl shadow-lg">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-amber-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
                    {test.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-amber-900">{test.name}</h4>
                    <p className="text-sm text-gray-600">{test.location}</p>
                  </div>
                </div>
                <div className="flex mb-3">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 italic">"{test.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-amber-950 text-white py-12 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <MapPin className="w-6 h-6 text-amber-400" />
                <span className="text-xl font-bold">Wanderlust</span>
              </div>
              <p className="text-gray-400">Your gateway to unforgettable travel experiences around the world.</p>
            </div>
            <div>
              <h3 className="font-bold mb-4 text-lg">Quick Links</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#home" className="hover:text-amber-400 transition">Home</a></li>
                <li><a href="#destinations" className="hover:text-amber-400 transition">Destinations</a></li>
                <li><a href="#tours" className="hover:text-amber-400 transition">Tours</a></li>
                <li><a href="#about" className="hover:text-amber-400 transition">About Us</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4 text-lg">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-amber-400 transition">FAQs</a></li>
                <li><a href="#" className="hover:text-amber-400 transition">Contact Us</a></li>
                <li><a href="#" className="hover:text-amber-400 transition">Terms & Conditions</a></li>
                <li><a href="#" className="hover:text-amber-400 transition">Privacy Policy</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4 text-lg">Contact Info</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Email: info@wanderlust.com</li>
                <li>Phone: +1 (555) 123-4567</li>
                <li>Address: 123 Travel St, Adventure City</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-amber-900 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Wanderlust Travel. All rights reserved. Made with ❤️ for travelers.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}