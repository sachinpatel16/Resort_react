export interface BookingCalculation {
  subtotal: number;
  taxes: number;
  discount: number;
  total: number;
}

export const calculateBookingTotal = (
  roomPrice: number,
  nights: number,
  addOns: number[] = [],
  couponDiscount: number = 0
): BookingCalculation => {
  const subtotal = roomPrice * nights + addOns.reduce((sum, addon) => sum + addon, 0);
  const discount = subtotal * (couponDiscount / 100);
  const taxableAmount = subtotal - discount;
  const taxes = taxableAmount * 0.12; // 12% tax rate
  const total = taxableAmount + taxes;
  
  return {
    subtotal,
    taxes,
    discount,
    total,
  };
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};