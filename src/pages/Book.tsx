import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Calendar, CreditCard, CheckCircle, ArrowRight, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import { useBookingStore } from '@/store/bookingStore';
import { formatCurrency, calculateBookingTotal } from '@/lib/pricing';
import { bookingAPI } from '@/lib/api';
import { format } from 'date-fns';

// Import data
import roomsData from '@/data/rooms.json';
import packagesData from '@/data/packages.json';

const bookingSchema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().min(10, 'Valid phone number is required'),
  specialRequests: z.string().optional(),
});

type BookingForm = z.infer<typeof bookingSchema>;

const STEPS = ['Dates & Guests', 'Select Room/Package', 'Guest Details', 'Review & Confirm'];

export default function Book() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [confirmationId, setConfirmationId] = useState('');

  const bookingStore = useBookingStore();
  const {
    checkIn,
    checkOut,
    adults,
    children,
    selectedRoom,
    selectedPackage,
    addOns,
    couponCode,
    couponDiscount,
    setDates,
    setGuests,
    setSelectedRoom,
    setSelectedPackage,
    toggleAddOn,
    getNights,
    getTotalGuests,
  } = bookingStore;

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<BookingForm>({
    resolver: zodResolver(bookingSchema),
  });

  const addOnOptions = [
    { id: 'early-checkin', name: 'Early Check-in (12 PM)', price: 50 },
    { id: 'late-checkout', name: 'Late Check-out (2 PM)', price: 50 },
    { id: 'airport-transfer', name: 'Airport Transfer (Round-trip)', price: 150 },
    { id: 'spa-credit', name: '$100 Spa Credit', price: 100 },
    { id: 'wine-package', name: 'Welcome Wine Package', price: 75 },
    { id: 'hiking-gear', name: 'Premium Hiking Gear Rental', price: 40 },
  ];

  const selectedRoomData = roomsData.find(room => room.id === selectedRoom);
  const selectedPackageData = packagesData.find(pkg => pkg.id === selectedPackage);
  
  const basePrice = selectedRoomData?.price || selectedPackageData?.price || 0;
  const nights = getNights();
  const addOnPrices = addOns.map(id => addOnOptions.find(addon => addon.id === id)?.price || 0);
  
  const calculation = calculateBookingTotal(basePrice, nights, addOnPrices, couponDiscount);

  const nextStep = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const canProceedToNextStep = () => {
    switch (currentStep) {
      case 0:
        return checkIn && checkOut && adults > 0;
      case 1:
        return selectedRoom || selectedPackage;
      case 2:
        return true; // Guest details are optional for progression
      case 3:
        return true;
      default:
        return false;
    }
  };

  const onSubmit = async (data: BookingForm) => {
    setIsSubmitting(true);
    
    try {
      const bookingData = {
        ...data,
        checkIn,
        checkOut,
        adults,
        children,
        selectedRoom,
        selectedPackage,
        addOns,
        couponCode,
        total: calculation.total,
      };

      const response = await bookingAPI.submit(bookingData);
      
      if (response.success) {
        setConfirmationId(response.bookingId);
        setBookingConfirmed(true);
        toast.success(response.message);
        reset();
      }
    } catch (error) {
      toast.error('Booking failed. Please try again or contact us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (bookingConfirmed) {
    return (
      <div className="min-h-screen py-20 bg-gray-50 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl shadow-lg p-12 text-center max-w-2xl mx-4"
        >
          <CheckCircle className="h-20 w-20 text-green-600 mx-auto mb-6" />
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Booking Confirmed!</h1>
          <p className="text-xl text-gray-600 mb-6">
            Your reservation at Serenity Nature Resort has been confirmed.
          </p>
          
          <div className="bg-green-50 rounded-xl p-6 mb-8 border border-green-200">
            <h3 className="text-lg font-semibold text-green-900 mb-2">Confirmation Details</h3>
            <p className="text-green-800">
              <strong>Booking ID:</strong> {confirmationId}
            </p>
            <p className="text-green-800 mt-2">
              A confirmation email with all details has been sent to your email address.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-green-800 hover:bg-green-900">
              View Booking Details
            </Button>
            <Button variant="outline" onClick={() => window.location.href = '/'}>
              Return to Home
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Book Your Stay</h1>
          <p className="text-lg text-gray-600">
            Complete your reservation in just a few simple steps
          </p>
        </motion.div>

        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex justify-between items-center">
            {STEPS.map((step, index) => (
              <div key={step} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors ${
                  index <= currentStep
                    ? 'border-green-600 bg-green-600 text-white'
                    : 'border-gray-300 bg-white text-gray-400'
                }`}>
                  {index < currentStep ? (
                    <CheckCircle className="h-5 w-5" />
                  ) : (
                    <span className="text-sm font-medium">{index + 1}</span>
                  )}
                </div>
                <span className={`ml-3 text-sm font-medium ${
                  index <= currentStep ? 'text-green-600' : 'text-gray-400'
                } hidden sm:inline`}>
                  {step}
                </span>
                {index < STEPS.length - 1 && (
                  <div className={`w-full h-0.5 mx-4 ${
                    index < currentStep ? 'bg-green-600' : 'bg-gray-300'
                  } hidden sm:block`} />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-2xl shadow-lg p-8"
              >
                {/* Step 0: Dates & Guests */}
                {currentStep === 0 && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Select Dates & Guests</h2>
                    
                    {/* Date Selection */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label>Check-in Date</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button variant="outline" className="w-full justify-start text-left font-normal mt-1">
                              <Calendar className="mr-2 h-4 w-4" />
                              {checkIn ? format(checkIn, 'PPP') : 'Select check-in date'}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <CalendarComponent
                              mode="single"
                              selected={checkIn || undefined}
                              onSelect={(date) => setDates(date || null, checkOut)}
                              disabled={{ before: new Date() }}
                              initialFocus
                            />
                          </PopoverContent>
                        </Popover>
                      </div>

                      <div>
                        <Label>Check-out Date</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button variant="outline" className="w-full justify-start text-left font-normal mt-1">
                              <Calendar className="mr-2 h-4 w-4" />
                              {checkOut ? format(checkOut, 'PPP') : 'Select check-out date'}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <CalendarComponent
                              mode="single"
                              selected={checkOut || undefined}
                              onSelect={(date) => setDates(checkIn, date || null)}
                              disabled={{ 
                                before: checkIn ? new Date(checkIn.getTime() + 24 * 60 * 60 * 1000) : new Date() 
                              }}
                              initialFocus
                            />
                          </PopoverContent>
                        </Popover>
                      </div>
                    </div>

                    {/* Guest Selection */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="adults">Adults</Label>
                        <Select value={adults.toString()} onValueChange={(value) => setGuests(parseInt(value), children)}>
                          <SelectTrigger className="mt-1">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {[1, 2, 3, 4, 5, 6].map((num) => (
                              <SelectItem key={num} value={num.toString()}>
                                {num} Adult{num > 1 ? 's' : ''}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="children">Children</Label>
                        <Select value={children.toString()} onValueChange={(value) => setGuests(adults, parseInt(value))}>
                          <SelectTrigger className="mt-1">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {[0, 1, 2, 3, 4].map((num) => (
                              <SelectItem key={num} value={num.toString()}>
                                {num} {num === 1 ? 'Child' : 'Children'}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {checkIn && checkOut && (
                      <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                        <p className="text-green-800">
                          <strong>{nights} night{nights > 1 ? 's' : ''}</strong> • <strong>{getTotalGuests()} guest{getTotalGuests() > 1 ? 's' : ''}</strong>
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* Step 1: Room/Package Selection */}
                {currentStep === 1 && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Choose Your Accommodation</h2>
                    
                    {/* Room Options */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Rooms & Suites</h3>
                      <div className="grid gap-4">
                        {roomsData.map((room) => (
                          <div
                            key={room.id}
                            className={`border rounded-xl p-4 cursor-pointer transition-all ${
                              selectedRoom === room.id
                                ? 'border-green-500 bg-green-50'
                                : 'border-gray-200 hover:border-gray-300'
                            }`}
                            onClick={() => setSelectedRoom(room.id)}
                          >
                            <div className="flex justify-between items-start">
                              <div className="flex-1">
                                <h4 className="font-semibold text-gray-900">{room.name}</h4>
                                <p className="text-sm text-gray-600 mt-1">{room.description}</p>
                                <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                                  <span>Max {room.maxGuests} guests</span>
                                  <span>{room.size}</span>
                                  <span>{room.bedType}</span>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="font-semibold text-green-600">{formatCurrency(room.price)}</div>
                                <div className="text-xs text-gray-500">per night</div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Separator />

                    {/* Package Options */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Special Packages</h3>
                      <div className="grid gap-4">
                        {packagesData.map((pkg) => (
                          <div
                            key={pkg.id}
                            className={`border rounded-xl p-4 cursor-pointer transition-all ${
                              selectedPackage === pkg.id
                                ? 'border-green-500 bg-green-50'
                                : 'border-gray-200 hover:border-gray-300'
                            }`}
                            onClick={() => setSelectedPackage(pkg.id)}
                          >
                            <div className="flex justify-between items-start">
                              <div className="flex-1">
                                <h4 className="font-semibold text-gray-900">{pkg.name}</h4>
                                <p className="text-sm text-gray-600 mt-1">{pkg.description}</p>
                                <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                                  <span>{pkg.duration}</span>
                                  <span>Up to {pkg.maxGuests} guests</span>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="font-semibold text-green-600">{formatCurrency(pkg.price)}</div>
                                <div className="text-xs text-gray-500">total package</div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2: Guest Details */}
                {currentStep === 2 && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Guest Information</h2>
                    
                    <form className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="firstName">First Name *</Label>
                          <Input
                            id="firstName"
                            {...register('firstName')}
                            className="mt-1"
                            placeholder="Your first name"
                          />
                          {errors.firstName && (
                            <p className="text-red-600 text-sm mt-1">{errors.firstName.message}</p>
                          )}
                        </div>
                        
                        <div>
                          <Label htmlFor="lastName">Last Name *</Label>
                          <Input
                            id="lastName"
                            {...register('lastName')}
                            className="mt-1"
                            placeholder="Your last name"
                          />
                          {errors.lastName && (
                            <p className="text-red-600 text-sm mt-1">{errors.lastName.message}</p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="email">Email Address *</Label>
                          <Input
                            id="email"
                            type="email"
                            {...register('email')}
                            className="mt-1"
                            placeholder="your@email.com"
                          />
                          {errors.email && (
                            <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>
                          )}
                        </div>
                        
                        <div>
                          <Label htmlFor="phone">Phone Number *</Label>
                          <Input
                            id="phone"
                            type="tel"
                            {...register('phone')}
                            className="mt-1"
                            placeholder="(555) 123-4567"
                          />
                          {errors.phone && (
                            <p className="text-red-600 text-sm mt-1">{errors.phone.message}</p>
                          )}
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="specialRequests">Special Requests (Optional)</Label>
                        <textarea
                          id="specialRequests"
                          {...register('specialRequests')}
                          className="w-full mt-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                          rows={3}
                          placeholder="Any special requests or dietary requirements..."
                        />
                      </div>
                    </form>

                    {/* Add-ons */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Enhance Your Stay</h3>
                      <div className="space-y-3">
                        {addOnOptions.map((addon) => (
                          <div key={addon.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                            <div className="flex items-center space-x-3">
                              <Checkbox
                                id={addon.id}
                                checked={addOns.includes(addon.id)}
                                onCheckedChange={() => toggleAddOn(addon.id)}
                              />
                              <label htmlFor={addon.id} className="text-sm font-medium text-gray-700">
                                {addon.name}
                              </label>
                            </div>
                            <span className="text-sm font-semibold text-green-600">
                              +{formatCurrency(addon.price)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3: Review & Confirm */}
                {currentStep === 3 && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Review Your Booking</h2>
                    
                    {/* Booking Summary */}
                    <div className="bg-gray-50 rounded-xl p-6">
                      <h3 className="font-semibold text-gray-900 mb-4">Booking Summary</h3>
                      
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Dates:</span>
                          <span>
                            {checkIn && checkOut && 
                              `${format(checkIn, 'MMM dd')} - ${format(checkOut, 'MMM dd, yyyy')}`
                            }
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Duration:</span>
                          <span>{nights} night{nights > 1 ? 's' : ''}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Guests:</span>
                          <span>{adults} adults{children > 0 && `, ${children} children`}</span>
                        </div>
                        {selectedRoomData && (
                          <div className="flex justify-between">
                            <span>Room:</span>
                            <span>{selectedRoomData.name}</span>
                          </div>
                        )}
                        {selectedPackageData && (
                          <div className="flex justify-between">
                            <span>Package:</span>
                            <span>{selectedPackageData.name}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Payment Method */}
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-4">Payment Method</h3>
                      <div className="p-4 border border-gray-200 rounded-lg bg-blue-50">
                        <div className="flex items-center space-x-2">
                          <CreditCard className="h-5 w-5 text-blue-600" />
                          <span className="text-blue-800 font-medium">Secure Payment Processing</span>
                        </div>
                        <p className="text-sm text-blue-700 mt-2">
                          Payment will be processed securely. You will be charged {formatCurrency(calculation.total)} upon confirmation.
                        </p>
                      </div>
                    </div>

                    {/* Terms Agreement */}
                    <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
                      <p className="text-sm text-yellow-800">
                        By confirming this booking, you agree to our Terms & Conditions and Cancellation Policy. 
                        Free cancellation up to 48 hours before check-in.
                      </p>
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
                  <Button
                    variant="outline"
                    onClick={prevStep}
                    disabled={currentStep === 0}
                    className="flex items-center"
                  >
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Previous
                  </Button>

                  {currentStep < STEPS.length - 1 ? (
                    <Button
                      onClick={nextStep}
                      disabled={!canProceedToNextStep()}
                      className="bg-green-800 hover:bg-green-900 flex items-center"
                    >
                      Next
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  ) : (
                    <Button
                      onClick={handleSubmit(onSubmit)}
                      disabled={isSubmitting || !canProceedToNextStep()}
                      className="bg-green-800 hover:bg-green-900"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin h-4 w-4 mr-2 border-2 border-white border-t-transparent rounded-full" />
                          Confirming...
                        </>
                      ) : (
                        <>
                          Confirm Booking
                          <CheckCircle className="h-4 w-4 ml-2" />
                        </>
                      )}
                    </Button>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Booking Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Booking Summary</h3>
              
              {(selectedRoomData || selectedPackageData) && checkIn && checkOut ? (
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-900">
                      {selectedRoomData?.name || selectedPackageData?.name}
                    </h4>
                    <p className="text-sm text-gray-600 mt-1">
                      {checkIn && checkOut && 
                        `${format(checkIn, 'MMM dd')} - ${format(checkOut, 'MMM dd')}`
                      } • {nights} night{nights > 1 ? 's' : ''}
                    </p>
                    <p className="text-sm text-gray-600">
                      {adults} adults{children > 0 && `, ${children} children`}
                    </p>
                  </div>

                  <Separator />

                  {/* Price Breakdown */}
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Room/Package ({nights} night{nights > 1 ? 's' : ''})</span>
                      <span>{formatCurrency(basePrice * nights)}</span>
                    </div>
                    
                    {addOns.length > 0 && (
                      <>
                        {addOns.map(addOnId => {
                          const addon = addOnOptions.find(a => a.id === addOnId);
                          return addon ? (
                            <div key={addOnId} className="flex justify-between text-gray-600">
                              <span>{addon.name}</span>
                              <span>{formatCurrency(addon.price)}</span>
                            </div>
                          ) : null;
                        })}
                      </>
                    )}

                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>{formatCurrency(calculation.subtotal)}</span>
                    </div>

                    {calculation.discount > 0 && (
                      <div className="flex justify-between text-green-600">
                        <span>Discount ({couponDiscount}%)</span>
                        <span>-{formatCurrency(calculation.discount)}</span>
                      </div>
                    )}

                    <div className="flex justify-between text-gray-600">
                      <span>Taxes & Fees</span>
                      <span>{formatCurrency(calculation.taxes)}</span>
                    </div>
                  </div>

                  <Separator />

                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total</span>
                    <span className="text-green-600">{formatCurrency(calculation.total)}</span>
                  </div>
                </div>
              ) : (
                <div className="text-center text-gray-500 py-8">
                  <Calendar className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p>Select your dates and accommodation to see pricing details</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}