import { motion } from 'framer-motion';
import GalleryMasonry from '@/components/GalleryMasonry';

export default function Gallery() {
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
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Resort Gallery</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Explore the natural beauty and luxury amenities that make Serenity Nature Resort a truly special destination. From breathtaking landscapes to elegant accommodations, see what awaits you.
          </p>
        </motion.div>

        {/* Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <GalleryMasonry />
        </motion.div>

        {/* Visit CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 bg-white rounded-2xl shadow-lg p-8 md:p-12 text-center"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Experience It Yourself</h2>
          <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
            These photos capture just a glimpse of the magic that awaits you at Serenity Nature Resort. Book your stay today and create your own unforgettable memories.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-green-800 hover:bg-green-900 text-white px-8 py-3 rounded-2xl font-semibold transition-colors"
            >
              Book Your Stay
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border-2 border-green-800 text-green-800 hover:bg-green-800 hover:text-white px-8 py-3 rounded-2xl font-semibold transition-colors bg-transparent"
            >
              Take Virtual Tour
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}