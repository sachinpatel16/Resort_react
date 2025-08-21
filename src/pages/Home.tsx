import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, TreePine, Waves, Mountain, Utensils } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Hero from '@/components/Hero';
import RoomCard from '@/components/RoomCard';
import ActivityCard from '@/components/ActivityCard';
import PackageCard from '@/components/PackageCard';
import TestimonialCarousel from '@/components/TestimonialCarousel';
import GalleryMasonry from '@/components/GalleryMasonry';
import FAQ from '@/components/FAQ';
import MapSection from '@/components/MapSection';

// Import data
import roomsData from '@/data/rooms.json';
import activitiesData from '@/data/activities.json';
import packagesData from '@/data/packages.json';

export default function Home() {
  const featuredRooms = roomsData.slice(0, 3);
  const featuredActivities = activitiesData.slice(0, 3);
  const featuredPackages = packagesData.slice(0, 3);

  const highlights = [
    {
      icon: TreePine,
      title: 'Pristine Nature',
      description: 'Surrounded by ancient forests and crystal-clear lakes'
    },
    {
      icon: Mountain,
      title: 'Adventure Activities',
      description: 'Hiking, kayaking, rock climbing, and wellness experiences'
    },
    {
      icon: Waves,
      title: 'Luxury Accommodations',
      description: 'From forest rooms to treehouse villas and lakeside suites'
    },
    {
      icon: Utensils,
      title: 'Farm-to-Table Dining',
      description: 'Gourmet cuisine featuring locally-sourced ingredients'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero />

      {/* Highlights Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Serenity Nature Resort</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience the perfect blend of luxury and nature in our carefully crafted wilderness retreat
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {highlights.map((highlight, index) => (
              <motion.div
                key={highlight.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="bg-green-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <highlight.icon className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{highlight.title}</h3>
                <p className="text-gray-600">{highlight.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Rooms Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Luxury Accommodations</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From cozy forest views to elevated treehouses, find your perfect retreat
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            {featuredRooms.map((room, index) => (
              <motion.div
                key={room.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <RoomCard room={room} />
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/rooms">
              <Button size="lg" variant="outline" className="rounded-2xl">
                View All Rooms
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Activities Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Adventure Awaits</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover thrilling outdoor activities and peaceful wellness experiences
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            {featuredActivities.map((activity, index) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <ActivityCard activity={activity} />
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/activities">
              <Button size="lg" variant="outline" className="rounded-2xl">
                View All Activities
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Packages Section */}
      <section className="py-16 bg-green-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Special Packages</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Carefully curated experiences for every type of traveler
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            {featuredPackages.map((pkg, index) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <PackageCard package={pkg} featured={index === 0} />
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/packages">
              <Button size="lg" variant="outline" className="rounded-2xl">
                View All Packages
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Guest Experiences</h2>
            <p className="text-xl text-gray-600">
              Hear from our guests about their unforgettable stays
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <TestimonialCarousel />
          </motion.div>
        </div>
      </section>

      {/* Gallery Preview Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Gallery Highlights</h2>
            <p className="text-xl text-gray-600">
              A glimpse into the beauty that awaits you
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <GalleryMasonry showFilters={false} />
          </motion.div>

          <div className="text-center mt-8">
            <Link to="/gallery">
              <Button size="lg" variant="outline" className="rounded-2xl">
                View Full Gallery
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQ />

      {/* Map Section */}
      <MapSection />

      {/* CTA Section */}
      <section className="py-20 bg-green-800 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready for Your Nature Escape?</h2>
            <p className="text-xl mb-8 text-green-100">
              Book your unforgettable stay at Serenity Nature Resort and reconnect with the wilderness in luxury and comfort.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/book">
                <Button size="lg" className="bg-yellow-500 hover:bg-yellow-600 text-green-900 text-lg px-8 py-3 rounded-2xl font-semibold">
                  Book Your Stay
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-white text-white hover:bg-white hover:text-green-900 text-lg px-8 py-3 rounded-2xl font-semibold bg-transparent"
                >
                  Contact Us
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}