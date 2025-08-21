// Mock API functions for demo purposes
export const contactAPI = {
  async submit(_data: any) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Mock success response
    return {
      success: true,
      message: 'Thank you for your message! We will get back to you within 24 hours.',
    };
  },
};

export const bookingAPI = {
  async submit(_data: any) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock success response
    return {
      success: true,
      bookingId: `SR${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      message: 'Your booking has been confirmed! You will receive a confirmation email shortly.',
    };
  },
  
  async checkAvailability() {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock availability response
    return {
      available: true,
      rooms: [
        { id: 'deluxe-forest', available: true, price: 299 },
        { id: 'premium-lakeside', available: true, price: 399 },
        { id: 'luxury-treehouse', available: false, price: 549 },
        { id: 'presidential-suite', available: true, price: 799 },
      ],
    };
  },
};