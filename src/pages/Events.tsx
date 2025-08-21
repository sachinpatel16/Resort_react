import { motion } from 'framer-motion';
import { Users, Calendar, MapPin, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Events() {
  const eventTypes = [
    {
      title: 'Intimate Weddings',
      description: 'Exchange vows surrounded by pristine nature in our breathtaking outdoor ceremony spaces. From lakeside ceremonies to forest clearings, create the perfect backdrop for your special day.',
      capacity: 'Up to 100 guests',
      image: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg',
      features: [
        'Multiple ceremony locations',
        'Bridal suite preparation areas',
        'Professional wedding coordination',
        'Customized catering menus',
        'Photography-friendly settings',
        'Accommodation packages for guests'
      ]
    },
    {
      title: 'Corporate Retreats',
      description: 'Inspire your team in a natural setting that promotes creativity and collaboration. Our versatile meeting spaces and team-building activities create productive and memorable corporate experiences.',
      capacity: 'Up to 50 participants',
      image: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg',
      features: [
        'State-of-the-art AV equipment',
        'Flexible meeting room configurations',
        'Team-building outdoor activities',
        'Dedicated event coordination',
        'High-speed Wi-Fi throughout',
        'Catered meals and breaks'
      ]
    },
    {
      title: 'Family Reunions',
      description: 'Bring multiple generations together in a setting where everyone can find their perfect activity. Our spacious accommodations and diverse amenities make family gatherings effortless.',
      capacity: 'Up to 75 family members',
      image: 'https://images.pexels.com/photos/1454806/pexels-photo-1454806.jpeg',
      features: [
        'Group accommodation packages',
        'Multi-generational activity options',
        'Private dining arrangements',
        'Childcare services available',
        'Flexible meal planning',
        'Memory-making photo opportunities'
      ]
    },
    {
      title: 'Wellness Retreats',
      description: 'Host transformative wellness experiences in our peaceful natural environment. Perfect for yoga retreats, meditation workshops, and holistic health programs.',
      capacity: 'Up to 30 participants',
      image: 'https://images.pexels.com/photos/1051838/pexels-photo-1051838.jpeg',
      features: [
        'Dedicated yoga and meditation spaces',
        'Healthy, organic meal options',
        'Spa services integration',
        'Quiet zones for reflection',
        'Nature-based activities',
        'Wellness-focused accommodations'
      ]
    }
  ];

  const venues = [
    {
      name: 'Lakeside Pavilion',
      description: 'Our signature outdoor venue with panoramic lake views and mountain backdrop.',
      capacity: 'Up to 100 guests',
      features: ['Weather protection', 'Built-in sound system', 'Bridal suite access', 'Scenic photo locations']
    },
    {
      name: 'Forest Chapel',
      description: 'An intimate setting among towering pines, perfect for smaller ceremonies.',
      capacity: 'Up to 40 guests',
      features: ['Natural acoustics', 'Rustic wooden seating', 'Fairy light installations', 'Photography lighting']
    },
    {
      name: 'Great Room',
      description: 'Indoor venue with floor-to-ceiling windows and stone fireplace.',
      capacity: 'Up to 80 guests',
      features: ['Climate controlled', 'Full AV capabilities', 'Dance floor space', 'Adjacent cocktail terrace']
    },
    {
      name: 'Meadow Clearing',
      description: 'Open-air space surrounded by wildflowers with mountain views.',
      capacity: 'Up to 120 guests',
      features: ['360-degree views', 'Sunset ceremonies', 'Tent installation options', 'Natural altar space']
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
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Events & Celebrations</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Create unforgettable memories in our stunning natural setting. From intimate weddings to corporate retreats, our dedicated events team ensures every detail is perfect.
          </p>
        </motion.div>

        {/* Event Types */}
        <div className="mb-16">
          {eventTypes.map((event, index) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`bg-white rounded-2xl shadow-lg overflow-hidden mb-8 ${
                index % 2 === 0 ? '' : ''
              }`}
            >
              <div className={`grid lg:grid-cols-2 gap-0 ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={`relative h-64 lg:h-auto ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 px-3 py-2 rounded-lg text-sm font-medium text-green-800">
                    {event.capacity}
                  </div>
                </div>
                
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">{event.title}</h2>
                  <p className="text-gray-600 mb-6 leading-relaxed">{event.description}</p>
                  
                  <div className="grid grid-cols-2 gap-2 mb-6">
                    {event.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start text-sm text-gray-600">
                        <Star className="h-3 w-3 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>
                  
                  <Button className="bg-green-800 hover:bg-green-900 text-white self-start">
                    Learn More
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Venues Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">Event Venues</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {venues.map((venue, index) => (
              <motion.div
                key={venue.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg p-8"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-900">{venue.name}</h3>
                  <div className="flex items-center text-sm text-gray-500">
                    <Users className="h-4 w-4 mr-1" />
                    {venue.capacity}
                  </div>
                </div>
                
                <p className="text-gray-600 mb-4">{venue.description}</p>
                
                <div className="grid grid-cols-2 gap-2">
                  {venue.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start text-sm text-gray-600">
                      <span className="text-green-500 mr-2">•</span>
                      {feature}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Planning Process */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-white rounded-2xl shadow-lg p-8 md:p-12 mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Our Planning Process</h2>
          
          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                step: '1',
                title: 'Initial Consultation',
                description: 'We discuss your vision, requirements, and budget to understand your perfect event.'
              },
              {
                step: '2',
                title: 'Venue Selection',
                description: 'Choose from our beautiful venues and customize the space to match your style.'
              },
              {
                step: '3',
                title: 'Detailed Planning',
                description: 'Work with our team to finalize all details from catering to entertainment.'
              },
              {
                step: '4',
                title: 'Flawless Execution',
                description: 'Relax and enjoy while we handle every aspect of your special day.'
              }
            ].map((process, index) => (
              <div key={`${process.step}-${index}`} className="text-center">
                <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-green-800 font-bold">{process.step}</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{process.title}</h3>
                <p className="text-sm text-gray-600">{process.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="bg-green-800 text-white rounded-2xl shadow-lg p-8 md:p-12 text-center"
        >
          <h2 className="text-4xl font-bold mb-6">Ready to Plan Your Event?</h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Let our experienced events team help you create an unforgettable celebration in our stunning natural setting. Contact us today to start planning your perfect event.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-yellow-500 hover:bg-yellow-600 text-green-900 text-lg px-8 py-3 rounded-2xl font-semibold">
              <Calendar className="h-4 w-4 mr-2" />
              Schedule Consultation
            </Button>
            <Button 
              variant="outline" 
              className="border-white text-white hover:bg-white hover:text-green-800 text-lg px-8 py-3 rounded-2xl font-semibold bg-transparent"
            >
              <MapPin className="h-4 w-4 mr-2" />
              Visit Our Venues
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}