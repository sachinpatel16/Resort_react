import { motion } from 'framer-motion';
import { Clock, Utensils, Leaf, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Dining() {
  const menuHighlights = [
    {
      category: 'Breakfast',
      time: '7:00 AM - 11:00 AM',
      items: [
        'Wild Berry Pancakes with Local Maple Syrup',
        'Farm Fresh Egg Benedict with Smoked Trout',
        'Quinoa Bowl with Seasonal Fruits and Nuts',
        'Artisan Pastries and Fresh-Baked Breads'
      ]
    },
    {
      category: 'Lunch',
      time: '12:00 PM - 3:00 PM',
      items: [
        'Grilled Rainbow Trout with Herb Butter',
        'Forest Mushroom Risotto with Truffle Oil',
        'Organic Garden Salad with Edible Flowers',
        'Grass-Fed Beef Burger with Sweet Potato Fries'
      ]
    },
    {
      category: 'Dinner',
      time: '6:00 PM - 10:00 PM',
      items: [
        'Pan-Seared Venison with Juniper Reduction',
        'Cedar Plank Salmon with Seasonal Vegetables',
        'Wild Mushroom Wellington (Vegetarian)',
        'Chocolate Tart with Lavender Ice Cream'
      ]
    }
  ];

  const diningSpaces = [
    {
      name: 'The Forest Table',
      description: 'Our main dining room features floor-to-ceiling windows overlooking the forest canopy. Perfect for both intimate dinners and group celebrations.',
      image: 'https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg',
      capacity: 'Up to 80 guests'
    },
    {
      name: 'Lakeside Terrace',
      description: 'Outdoor dining at its finest, with panoramic lake views and fresh mountain air. Open seasonally for breakfast and dinner service.',
      image: 'https://images.pexels.com/photos/1435904/pexels-photo-1435904.jpeg',
      capacity: 'Up to 40 guests'
    },
    {
      name: 'The Wine Cellar',
      description: 'An intimate underground space perfect for wine tastings and private dinners. Features our collection of regional and international wines.',
      image: 'https://images.pexels.com/photos/1267438/pexels-photo-1267438.jpeg',
      capacity: 'Up to 12 guests'
    }
  ];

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
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Farm-to-Table Dining</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Experience exceptional cuisine crafted from the freshest local ingredients. Our culinary team creates memorable dishes that celebrate the flavors of the region while respecting our pristine natural environment.
          </p>
        </motion.div>

        {/* Philosophy Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white rounded-2xl shadow-lg p-8 md:p-12 mb-12"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Culinary Philosophy</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                We believe that exceptional dining begins with exceptional ingredients. Our chefs work directly with local farmers, foragers, and artisans to source the finest seasonal produce, ensuring every dish reflects the natural bounty of our mountain region.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <Leaf className="h-5 w-5 text-green-600" />
                  <span className="text-sm text-gray-600">100% Organic</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Award className="h-5 w-5 text-green-600" />
                  <span className="text-sm text-gray-600">Award-Winning Chef</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Utensils className="h-5 w-5 text-green-600" />
                  <span className="text-sm text-gray-600">Seasonal Menus</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-5 w-5 text-green-600" />
                  <span className="text-sm text-gray-600">Fresh Daily</span>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/1435904/pexels-photo-1435904.jpeg"
                alt="Chef preparing fresh ingredients in the resort kitchen"
                className="w-full h-64 object-cover rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </motion.div>

        {/* Menu Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Menu Highlights</h2>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {menuHighlights.map((menu, index) => (
              <motion.div
                key={menu.category}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-900">{menu.category}</h3>
                  <span className="text-sm text-gray-500 flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {menu.time}
                  </span>
                </div>
                
                <ul className="space-y-3">
                  {menu.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="text-gray-600 text-sm leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Dining Spaces */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Dining Spaces</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {diningSpaces.map((space, index) => (
              <motion.div
                key={space.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden"
              >
                <img
                  src={space.image}
                  alt={space.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{space.name}</h3>
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed">{space.description}</p>
                  <span className="text-sm text-green-600 font-medium">{space.capacity}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Special Experiences */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-green-800 text-white rounded-2xl shadow-lg p-8 md:p-12 mb-12"
        >
          <h2 className="text-3xl font-bold mb-8 text-center">Special Dining Experiences</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-4">Chef's Table Experience</h3>
              <p className="text-green-100 mb-4">
                Join our executive chef for an intimate dining experience featuring a multi-course tasting menu paired with carefully selected wines. Limited to 8 guests per evening.
              </p>
              <p className="text-sm text-green-200">Available Tuesday - Saturday | $125 per person</p>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold mb-4">Foraging & Cooking Class</h3>
              <p className="text-green-100 mb-4">
                Learn to identify and harvest wild edibles with our expert guides, then prepare a delicious meal using your findings. Perfect for culinary enthusiasts.
              </p>
              <p className="text-sm text-green-200">Seasonal availability | $85 per person</p>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold mb-4">Private Lake Picnic</h3>
              <p className="text-green-100 mb-4">
                Enjoy a gourmet picnic basket prepared by our chefs at a scenic lakeside location. Transportation and setup included for a truly romantic experience.
              </p>
              <p className="text-sm text-green-200">Weather permitting | $95 per couple</p>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold mb-4">Wine Tasting Dinner</h3>
              <p className="text-green-100 mb-4">
                Explore regional wines paired with dishes crafted specifically to complement each vintage. Hosted by our sommelier with detailed tasting notes.
              </p>
              <p className="text-sm text-green-200">Monthly events | $110 per person</p>
            </div>
          </div>
          
          <div className="text-center mt-8">
            <Button className="bg-yellow-500 hover:bg-yellow-600 text-green-900 text-lg px-8 py-3 rounded-2xl font-semibold">
              Make Dining Reservation
            </Button>
          </div>
        </motion.div>

        {/* Dietary Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="bg-white rounded-2xl shadow-lg p-8 md:p-12 text-center"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Dietary Accommodations</h2>
          <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
            We're committed to ensuring every guest enjoys exceptional dining regardless of dietary needs. Our chefs are experienced in preparing delicious meals for various dietary requirements.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="text-center">
              <span className="text-2xl mb-2 block">🌱</span>
              <span className="text-sm font-medium text-gray-700">Vegetarian</span>
            </div>
            <div className="text-center">
              <span className="text-2xl mb-2 block">🥗</span>
              <span className="text-sm font-medium text-gray-700">Vegan</span>
            </div>
            <div className="text-center">
              <span className="text-2xl mb-2 block">🚫</span>
              <span className="text-sm font-medium text-gray-700">Gluten-Free</span>
            </div>
            <div className="text-center">
              <span className="text-2xl mb-2 block">🥛</span>
              <span className="text-sm font-medium text-gray-700">Dairy-Free</span>
            </div>
          </div>
          
          <p className="text-sm text-gray-500">
            Please inform us of any dietary restrictions when making your reservation so we can prepare accordingly.
          </p>
        </motion.div>
      </div>
    </div>
  );
}