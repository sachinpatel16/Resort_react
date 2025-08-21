import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Home, TreePine, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center px-4">
      <div className="text-center max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <TreePine className="h-24 w-24 text-green-600 mx-auto mb-6" />
          <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
          <h2 className="text-3xl font-bold text-gray-700 mb-4">Lost in the Wilderness?</h2>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            It looks like you've wandered off the trail! The page you're looking for doesn't exist, 
            but don't worry – we'll help you find your way back to our beautiful resort.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-2xl shadow-lg p-8 mb-8"
        >
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Where would you like to go?</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <Link to="/" className="block">
              <Button className="w-full bg-green-800 hover:bg-green-900 text-white py-3 rounded-xl">
                <Home className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
            </Link>
            
            <Link to="/rooms" className="block">
              <Button variant="outline" className="w-full border-green-600 text-green-600 hover:bg-green-50 py-3 rounded-xl">
                View Our Rooms
              </Button>
            </Link>
            
            <Link to="/activities" className="block">
              <Button variant="outline" className="w-full border-green-600 text-green-600 hover:bg-green-50 py-3 rounded-xl">
                Explore Activities
              </Button>
            </Link>
            
            <Link to="/contact" className="block">
              <Button variant="outline" className="w-full border-green-600 text-green-600 hover:bg-green-50 py-3 rounded-xl">
                Contact Us
              </Button>
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-gray-500"
        >
          <p className="mb-4">Or use the navigation menu above to explore our resort</p>
          <Link 
            to="/" 
            className="inline-flex items-center text-green-600 hover:text-green-800 font-medium transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Take me back to safety
          </Link>
        </motion.div>
      </div>
    </div>
  );
}