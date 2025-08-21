import { motion } from 'framer-motion';
import PackageCard from '@/components/PackageCard';
import { useBookingStore } from '@/store/bookingStore';
import { useNavigate } from 'react-router-dom';
import packagesData from '@/data/packages.json';

export default function Packages() {
  const navigate = useNavigate();
  const { setSelectedPackage } = useBookingStore();

  const handlePackageSelect = (packageId: string) => {
    setSelectedPackage(packageId);
    navigate('/book');
  };

  return (
    <div className="min-h-screen py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Special Packages</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover our carefully curated packages designed to provide exceptional value and unforgettable experiences. Each package combines luxury accommodation with unique activities and amenities.
          </p>
        </motion.div>

        {/* Packages Grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mb-16">
          {packagesData.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <PackageCard 
                package={pkg} 
                featured={index === 1} 
                onSelect={handlePackageSelect} 
              />
            </motion.div>
          ))}
        </div>

        {/* Package Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-white rounded-2xl shadow-lg p-8 md:p-12 mb-8"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Why Choose Our Packages</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💰</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Best Value</h3>
              <p className="text-sm text-gray-600">Save up to 25% compared to booking individually</p>
            </div>

            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎯</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Curated Experience</h3>
              <p className="text-sm text-gray-600">Expertly designed combinations for maximum enjoyment</p>
            </div>

            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">⭐</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Premium Service</h3>
              <p className="text-sm text-gray-600">Priority booking and dedicated concierge assistance</p>
            </div>

            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔄</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Flexibility</h3>
              <p className="text-sm text-gray-600">Customizable options to match your preferences</p>
            </div>
          </div>
        </motion.div>

        {/* Custom Package CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="bg-green-800 text-white rounded-2xl shadow-lg p-8 md:p-12 text-center"
        >
          <h2 className="text-3xl font-bold mb-4">Need Something Different?</h2>
          <p className="text-xl text-green-100 mb-6 max-w-2xl mx-auto">
            Our team can create a custom package tailored specifically to your needs, preferences, and budget. Contact us to design your perfect nature retreat.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-yellow-500 hover:bg-yellow-600 text-green-900 px-8 py-3 rounded-2xl font-semibold transition-colors"
            >
              Request Custom Package
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border-2 border-white text-white hover:bg-white hover:text-green-800 px-8 py-3 rounded-2xl font-semibold transition-colors bg-transparent"
            >
              Contact Us
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}