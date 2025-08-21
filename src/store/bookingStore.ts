import { create } from 'zustand';

export interface BookingState {
  // Dates
  checkIn: Date | null;
  checkOut: Date | null;
  
  // Guests
  adults: number;
  children: number;
  
  // Selection
  selectedRoom: string | null;
  selectedPackage: string | null;
  
  // Add-ons
  addOns: string[];
  
  // Pricing
  couponCode: string;
  couponDiscount: number;
  
  // Actions
  setDates: (checkIn: Date | null, checkOut: Date | null) => void;
  setGuests: (adults: number, children: number) => void;
  setSelectedRoom: (roomId: string | null) => void;
  setSelectedPackage: (packageId: string | null) => void;
  toggleAddOn: (addOnId: string) => void;
  setCoupon: (code: string, discount: number) => void;
  clearBooking: () => void;
  
  // Computed
  getNights: () => number;
  getTotalGuests: () => number;
}

export const useBookingStore = create<BookingState>((set, get) => ({
  // Initial state
  checkIn: null,
  checkOut: null,
  adults: 2,
  children: 0,
  selectedRoom: null,
  selectedPackage: null,
  addOns: [],
  couponCode: '',
  couponDiscount: 0,
  
  // Actions
  setDates: (checkIn, checkOut) => set({ checkIn, checkOut }),
  setGuests: (adults, children) => set({ adults, children }),
  setSelectedRoom: (roomId) => set({ selectedRoom: roomId, selectedPackage: null }),
  setSelectedPackage: (packageId) => set({ selectedPackage: packageId, selectedRoom: null }),
  toggleAddOn: (addOnId) => set((state) => ({
    addOns: state.addOns.includes(addOnId)
      ? state.addOns.filter(id => id !== addOnId)
      : [...state.addOns, addOnId]
  })),
  setCoupon: (code, discount) => set({ couponCode: code, couponDiscount: discount }),
  clearBooking: () => set({
    checkIn: null,
    checkOut: null,
    adults: 2,
    children: 0,
    selectedRoom: null,
    selectedPackage: null,
    addOns: [],
    couponCode: '',
    couponDiscount: 0,
  }),
  
  // Computed
  getNights: () => {
    const { checkIn, checkOut } = get();
    if (!checkIn || !checkOut) return 0;
    const diffTime = Math.abs(checkOut.getTime() - checkIn.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  },
  getTotalGuests: () => {
    const { adults, children } = get();
    return adults + children;
  },
}));