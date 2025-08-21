import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { RESORT_INFO } from '@/lib/constants';
import { useBookingStore } from '@/store/bookingStore';

export default function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = useState(false);
  const { checkIn, checkOut, adults, children, selectedRoom, selectedPackage, getNights } = useBookingStore();

  const generateWhatsAppMessage = () => {
    let message = `Hello! I'm interested in booking at ${RESORT_INFO.name}.`;
    
    if (checkIn && checkOut) {
      message += `\n\nDates: ${checkIn.toLocaleDateString()} to ${checkOut.toLocaleDateString()} (${getNights()} nights)`;
    }
    
    if (adults || children) {
      message += `\nGuests: ${adults} adults${children > 0 ? `, ${children} children` : ''}`;
    }
    
    if (selectedRoom) {
      message += `\nRoom preference: ${selectedRoom}`;
    }
    
    if (selectedPackage) {
      message += `\nPackage interest: ${selectedPackage}`;
    }
    
    message += '\n\nI would like more information and assistance with my booking. Thank you!';
    
    return encodeURIComponent(message);
  };

  const whatsappUrl = `https://wa.me/${RESORT_INFO.whatsapp.replace(/[^0-9]/g, '')}?text=${generateWhatsAppMessage()}`;

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="fixed bottom-24 right-4 z-40 bg-white rounded-2xl shadow-2xl border border-gray-200 p-4 max-w-sm"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                  <MessageCircle className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Chat with us!</h3>
                  <p className="text-xs text-gray-500">We're online now</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="text-sm text-gray-600 mb-4">
              Have questions about your stay? Our team is ready to help you plan the perfect nature retreat!
            </p>
            <Button
              asChild
              className="w-full bg-green-500 hover:bg-green-600 text-white"
            >
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4 mr-2" />
                Start Chat
              </a>
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-4 right-4 z-50 bg-green-500 hover:bg-green-600 text-white rounded-full p-3 shadow-lg transition-colors"
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </motion.button>
    </>
  );
}