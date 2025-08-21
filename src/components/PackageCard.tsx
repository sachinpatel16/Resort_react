import { motion } from 'framer-motion';
import { Check, Users, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/lib/pricing';

interface Package {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: string;
  maxGuests: number;
  image: string;
  included: string[];
  highlights: string[];
}

interface PackageCardProps {
  package: Package;
  featured?: boolean;
  onSelect?: (packageId: string) => void;
}

export default function PackageCard({ package: pkg, featured = false, onSelect }: PackageCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className={`bg-white rounded-2xl shadow-lg overflow-hidden border hover:shadow-xl transition-all duration-300 ${
        featured ? 'border-green-500 ring-2 ring-green-500 ring-opacity-20' : 'border-gray-100'
      }`}
    >
      {featured && (
        <div className="bg-green-500 text-white text-center py-2 text-sm font-semibold">
          Most Popular
        </div>
      )}

      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={pkg.image}
          alt={pkg.name}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
        <div className="absolute top-4 right-4 bg-white/90 px-3 py-2 rounded-lg">
          <div className="text-2xl font-bold text-green-800">{formatCurrency(pkg.price)}</div>
          <div className="text-xs text-gray-600">per package</div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
        <p className="text-gray-600 mb-4">{pkg.description}</p>

        {/* Package Details */}
        <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
          <div className="flex items-center space-x-1">
            <Calendar className="h-4 w-4" />
            <span>{pkg.duration}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Users className="h-4 w-4" />
            <span>Up to {pkg.maxGuests} guests</span>
          </div>
        </div>

        {/* Highlights */}
        <div className="mb-4">
          <div className="flex flex-wrap gap-1">
            {pkg.highlights.map((highlight) => (
              <Badge key={highlight} variant="secondary" className="text-xs">
                {highlight}
              </Badge>
            ))}
          </div>
        </div>

        {/* Included Items */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-gray-900 mb-2">What's Included:</h4>
          <ul className="space-y-2">
            {pkg.included.map((item, index) => (
              <li key={index} className="flex items-start text-sm text-gray-600">
                <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Actions */}
        <div className="space-y-2">
          <Button 
            className={`w-full ${
              featured 
                ? 'bg-green-600 hover:bg-green-700' 
                : 'bg-green-800 hover:bg-green-900'
            }`}
            onClick={() => onSelect?.(pkg.id)}
          >
            Select Package
          </Button>
          <Button variant="outline" className="w-full">
            Learn More
          </Button>
        </div>
      </div>
    </motion.div>
  );
}