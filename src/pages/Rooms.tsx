import { motion } from 'framer-motion';
import RoomCard from '@/components/RoomCard';
import { useBookingStore } from '@/store/bookingStore';
import { useNavigate } from 'react-router-dom';
import roomsData from '@/data/rooms.json';

export default function Rooms() {
  const navigate = useNavigate();
  const { setSelectedRoom } = useBookingStore();

  const handleRoomSelect = (roomId: string) => {
    setSelectedRoom(roomId);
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
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Luxury Accommodations</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Choose from our carefully designed rooms and suites, each offering a unique way to experience the beauty of nature while enjoying premium comfort and amenities.
          </p>
        </motion.div>

        {/* Rooms Grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {roomsData.map((room, index) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <RoomCard room={room} onSelect={handleRoomSelect} />
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 bg-white rounded-2xl shadow-lg p-8 md:p-12"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">What's Included</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Complimentary Wi-Fi throughout the resort
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Daily housekeeping service
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Access to all hiking trails and facilities
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Complimentary parking
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  24/7 concierge service
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Welcome basket with local treats
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Resort Amenities</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Farm-to-table restaurant and bar
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Full-service spa and wellness center
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Outdoor swimming and natural pools
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Adventure equipment rental
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Library and game room
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Event spaces for special occasions
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}