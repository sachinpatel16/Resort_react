import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import galleryData from '@/data/gallery.json';

interface GalleryImage {
  id: number;
  category: string;
  title: string;
  image: string;
  alt: string;
}

interface GalleryMasonryProps {
  showFilters?: boolean;
}

export default function GalleryMasonry({ showFilters = true }: GalleryMasonryProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxImage, setLightboxImage] = useState<GalleryImage | null>(null);
  const images: GalleryImage[] = galleryData;

  const categories = ['All', ...Array.from(new Set(images.map(img => img.category)))];

  const filteredImages = selectedCategory === 'All' 
    ? images 
    : images.filter(img => img.category === selectedCategory);

  const openLightbox = (image: GalleryImage) => {
    setLightboxImage(image);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxImage(null);
    document.body.style.overflow = 'auto';
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'Accommodations': 'bg-blue-100 text-blue-800',
      'Nature': 'bg-green-100 text-green-800',
      'Activities': 'bg-orange-100 text-orange-800',
      'Dining': 'bg-purple-100 text-purple-800',
      'Wellness': 'bg-pink-100 text-pink-800',
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  return (
    <>
      {/* Filters */}
      {showFilters && (
        <div className="flex flex-wrap items-center gap-2 mb-8">
          <Filter className="h-4 w-4 text-gray-500" />
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className={selectedCategory === category ? 'bg-green-600 hover:bg-green-700' : ''}
            >
              {category}
            </Button>
          ))}
        </div>
      )}

      {/* Masonry Grid */}
      <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
        {filteredImages.map((image, index) => (
          <motion.div
            key={`${image.id}-${selectedCategory}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="break-inside-avoid mb-4"
          >
            <div 
              className="relative group cursor-pointer overflow-hidden rounded-2xl bg-gray-100"
              onClick={() => openLightbox(image)}
            >
              <img
                src={image.image}
                alt={image.alt}
                className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <div className="p-4 text-white w-full">
                  <Badge className={`${getCategoryColor(image.category)} mb-2`}>
                    {image.category}
                  </Badge>
                  <h3 className="font-semibold text-lg">{image.title}</h3>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="relative max-w-4xl max-h-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={lightboxImage.image}
                alt={lightboxImage.alt}
                className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
              />
              
              <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white p-4 rounded-b-lg">
                <Badge className={`${getCategoryColor(lightboxImage.category)} mb-2`}>
                  {lightboxImage.category}
                </Badge>
                <h3 className="text-xl font-semibold">{lightboxImage.title}</h3>
              </div>

              <Button
                variant="outline"
                size="icon"
                className="absolute top-4 right-4 bg-white/10 border-white/20 text-white hover:bg-white/20"
                onClick={closeLightbox}
              >
                <X className="h-4 w-4" />
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}