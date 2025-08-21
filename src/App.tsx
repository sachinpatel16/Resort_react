import { Outlet } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import { useEffect } from 'react';

function App() {
  useEffect(() => {
    // Set page title
    document.title = 'Serenity Nature Resort - Luxury Forest Retreat';
    
    // Set meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Escape to Serenity Nature Resort - a luxury forest retreat offering premium accommodations, outdoor activities, and world-class dining in pristine natural surroundings.');
    }
  }, []);

  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <Toaster />
    </div>
  );
}

export default App;