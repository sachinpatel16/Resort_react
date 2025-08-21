import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/lib/pricing';

interface Activity {
  id: string;
  name: string;
  description: string;
  category: string;
  duration: string;
  difficulty: string;
  price: number;
  image: string;
  included: string[];
  schedule: string[];
}

interface ActivityCardProps {
  activity: Activity;
}

export default function ActivityCard({ activity }: ActivityCardProps) {
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Outdoor':
        return 'bg-green-100 text-green-800';
      case 'Wellness':
        return 'bg-blue-100 text-blue-800';
      case 'Indoor':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    if (difficulty.includes('Beginner')) return 'text-green-600';
    if (difficulty.includes('Advanced') || difficulty.includes('Expert')) return 'text-red-600';
    return 'text-yellow-600';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={activity.image}
          alt={activity.name}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
        <div className="absolute top-4 left-4 flex gap-2">
          <Badge className={getCategoryColor(activity.category)}>
            {activity.category}
          </Badge>
        </div>
        <div className="absolute top-4 right-4 bg-white/90 px-2 py-1 rounded-lg text-sm font-semibold text-green-800">
          {formatCurrency(activity.price)}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{activity.name}</h3>
        <p className="text-gray-600 mb-4 line-clamp-2">{activity.description}</p>

        {/* Activity Details */}
        <div className="space-y-2 mb-4 text-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-1 text-gray-500">
              <Clock className="h-4 w-4" />
              <span>{activity.duration}</span>
            </div>
            <span className={`font-medium ${getDifficultyColor(activity.difficulty)}`}>
              {activity.difficulty}
            </span>
          </div>
        </div>

        {/* Schedule */}
        <div className="mb-4">
          <h4 className="text-sm font-medium text-gray-700 mb-2">Available Times:</h4>
          <div className="flex flex-wrap gap-1">
            {activity.schedule.map((time) => (
              <Badge key={time} variant="outline" className="text-xs">
                {time}
              </Badge>
            ))}
          </div>
        </div>

        {/* Included Items */}
        <div className="mb-4">
          <h4 className="text-sm font-medium text-gray-700 mb-2">Included:</h4>
          <ul className="text-xs text-gray-600 space-y-1">
            {activity.included.slice(0, 3).map((item, index) => (
              <li key={index} className="flex items-start">
                <span className="text-green-500 mr-1">•</span>
                {item}
              </li>
            ))}
          </ul>
          {activity.included.length > 3 && (
            <p className="text-xs text-gray-500 mt-1">+{activity.included.length - 3} more included</p>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Button variant="outline" className="flex-1">
            Learn More
          </Button>
          <Button className="flex-1 bg-green-800 hover:bg-green-900">
            Book Activity
          </Button>
        </div>
      </div>
    </motion.div>
  );
}