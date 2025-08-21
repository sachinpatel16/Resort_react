import { useState } from 'react';
import { motion } from 'framer-motion';
import { Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ActivityCard from '@/components/ActivityCard';
import activitiesData from '@/data/activities.json';

export default function Activities() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  const categories = ['All', ...Array.from(new Set(activitiesData.map(activity => activity.category)))];
  
  const filteredActivities = selectedCategory === 'All' 
    ? activitiesData 
    : activitiesData.filter(activity => activity.category === selectedCategory);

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
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Activities & Experiences</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover a world of adventure and wellness in the heart of nature. From thrilling outdoor activities to peaceful wellness experiences, there's something for everyone.
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap items-center justify-center gap-2 mb-12"
        >
          <Filter className="h-4 w-4 text-gray-500 mr-2" />
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category)}
              className={selectedCategory === category ? 'bg-green-600 hover:bg-green-700' : ''}
            >
              {category}
            </Button>
          ))}
        </motion.div>

        {/* Activities Grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mb-16">
          {filteredActivities.map((activity, index) => (
            <motion.div
              key={`${activity.id}-${selectedCategory}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <ActivityCard activity={activity} />
            </motion.div>
          ))}
        </div>

        {/* Additional Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-white rounded-2xl shadow-lg p-8 md:p-12"
        >
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Safety First</h3>
              <p className="text-gray-600 mb-4">
                All activities are led by certified professionals with extensive safety training. We provide all necessary equipment and conduct safety briefings before each activity.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Certified professional guides</li>
                <li>• High-quality safety equipment</li>
                <li>• Comprehensive insurance coverage</li>
                <li>• Weather contingency plans</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Booking & Cancellation</h3>
              <p className="text-gray-600 mb-4">
                Activities can be booked in advance or during your stay based on availability. We recommend booking popular activities early to secure your preferred times.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Book online or at the concierge</li>
                <li>• Free cancellation 24 hours prior</li>
                <li>• Group discounts available</li>
                <li>• Private sessions can be arranged</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">What to Bring</h3>
              <p className="text-gray-600 mb-4">
                We provide most equipment, but bringing comfortable clothing and personal items will enhance your experience. Detailed packing lists are provided upon booking.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Comfortable, weather-appropriate clothing</li>
                <li>• Sturdy hiking or athletic shoes</li>
                <li>• Personal water bottle</li>
                <li>• Sunscreen and insect repellent</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}