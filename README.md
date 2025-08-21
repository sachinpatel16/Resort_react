# Serenity Nature Resort - Frontend Application

A modern, responsive resort website built with React, TypeScript, and Tailwind CSS. Features a complete booking system, interactive gallery, and beautiful animations.

## 🌟 Features

### Core Functionality
- **Multi-page Navigation** with React Router DOM
- **Interactive Booking System** with step-by-step wizard
- **Global State Management** using Zustand
- **Form Validation** with React Hook Form + Zod
- **Responsive Design** for all device sizes
- **Smooth Animations** powered by Framer Motion

### Pages & Components
- **Home Page** with hero, highlights, featured content
- **Rooms & Suites** with detailed modals and image carousels
- **Activities** with category filtering
- **Special Packages** with pricing cards
- **Interactive Gallery** with lightbox and masonry layout
- **Contact Form** with validation and mock API integration
- **Events & Dining** information pages
- **Complete Booking Flow** with mock payment processing

### UI/UX Features
- **Sticky Navigation** with transparent-to-solid scroll effect
- **Mobile-Friendly** drawer menu
- **Floating WhatsApp** button with booking context
- **Testimonials Carousel** with auto-play
- **FAQ Accordion** with smooth animations
- **Image Lightbox** for gallery viewing
- **Toast Notifications** for user feedback

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- pnpm, npm, or yarn

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd serenity-nature-resort

# Install dependencies
pnpm install
# or
npm install

# Start development server
pnpm dev
# or
npm run dev
```

The application will be available at `http://localhost:5173`

### Environment Variables
Create a `.env` file in the root directory (optional for this demo):

```env
VITE_RESORT_NAME="Serenity Nature Resort"
VITE_RESORT_PHONE="+1-555-123-4567"
VITE_RESORT_EMAIL="reservations@serenitynature.com"
VITE_WHATSAPP_NUMBER="+15551234567"
VITE_GOOGLE_MAPS_EMBED_URL="https://www.google.com/maps/embed?pb=..."
```

## 🏗️ Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── ui/              # shadcn/ui components
│   ├── Navbar.tsx       # Main navigation
│   ├── Footer.tsx       # Site footer
│   ├── Hero.tsx         # Hero section
│   ├── RoomCard.tsx     # Room display cards
│   ├── ActivityCard.tsx # Activity display cards
│   ├── PackageCard.tsx  # Package display cards
│   ├── TestimonialCarousel.tsx
│   ├── GalleryMasonry.tsx
│   ├── FAQ.tsx          # Accordion FAQ
│   ├── MapSection.tsx   # Google Maps integration
│   └── FloatingWhatsApp.tsx
├── pages/               # Page components
│   ├── Home.tsx         # Landing page
│   ├── Rooms.tsx        # Room listings
│   ├── Activities.tsx   # Activity listings
│   ├── Packages.tsx     # Package offerings
│   ├── Dining.tsx       # Restaurant information
│   ├── Gallery.tsx      # Photo gallery
│   ├── Events.tsx       # Wedding/corporate events
│   ├── Contact.tsx      # Contact form
│   ├── Book.tsx         # Booking wizard
│   └── NotFound.tsx     # 404 page
├── store/               # Global state management
│   └── bookingStore.ts  # Zustand booking store
├── data/                # JSON data files
│   ├── rooms.json       # Room data
│   ├── activities.json  # Activity data
│   ├── packages.json    # Package data
│   ├── testimonials.json
│   └── gallery.json
├── lib/                 # Utility functions
│   ├── utils.ts         # General utilities
│   ├── api.ts           # Mock API functions
│   ├── pricing.ts       # Pricing calculations
│   └── constants.ts     # App constants
├── App.tsx              # Main app component
├── main.tsx            # App entry point
└── routes.tsx          # Route configuration
```

## 🎨 Design System

### Colors
- **Primary Green**: `#0F4A3C` (Forest green)
- **Secondary**: `#F5F5DC` (Warm beige)
- **Background**: `#FAFAFA` (Off-white)
- **Accent**: `#D4AF37` (Golden)

### Typography
- **Headings**: Bold, ranging from text-xl to text-5xl
- **Body Text**: Regular weight with 150% line height
- **Maximum 3 font weights** for consistency

### Spacing
- **8px spacing system** for consistent layouts
- **Rounded-2xl** for card borders (16px)
- **Generous padding** for comfortable reading

## 🔧 Key Technologies

### Core Stack
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **shadcn/ui** for pre-built components

### State & Forms
- **Zustand** for global state management
- **React Hook Form** with Zod validation
- **React Router DOM** for navigation

### Animations & UI
- **Framer Motion** for smooth animations
- **Lucide React** for icons
- **Sonner** for toast notifications

### Development
- **ESLint** and **Prettier** for code quality
- **TypeScript** for type safety

## 🌐 Features Deep Dive

### Booking System
The booking flow is a multi-step wizard:
1. **Date & Guest Selection** with calendar picker
2. **Room/Package Selection** with detailed comparisons
3. **Guest Information** with validation
4. **Review & Confirmation** with price breakdown

### Gallery System
- **Masonry layout** for dynamic image sizes
- **Category filtering** (Accommodations, Nature, Activities, etc.)
- **Lightbox viewing** with navigation
- **Lazy loading** for performance

### Responsive Design
- **Mobile-first approach** with progressive enhancement
- **Flexible grid systems** using CSS Grid and Flexbox
- **Breakpoints**: Mobile (375px+), Tablet (768px+), Desktop (1024px+)

## 📱 Accessibility Features

- **Semantic HTML** structure
- **ARIA labels** for screen readers
- **Keyboard navigation** support
- **High contrast ratios** for readability
- **Alt text** for all images
- **Focus indicators** for interactive elements

## 🔮 Mock Data & APIs

All API calls are mocked for demonstration:
- **Contact form** submissions show success messages
- **Booking system** generates fake confirmation IDs
- **Availability checks** return mock data
- **Image assets** use Pexels stock photos

## 🚀 Deployment Ready

The application is production-ready with:
- **Optimized builds** with Vite
- **Code splitting** for better performance
- **SEO-friendly** meta tags and structured data
- **Error boundaries** and 404 handling
- **Environment variable** support

## 📄 License

This project is created for demonstration purposes. All images are from Pexels and are free to use. The resort name and details are fictional.

---

**Built with ❤️ for nature lovers and luxury seekers**