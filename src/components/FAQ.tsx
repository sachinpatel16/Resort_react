import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqs = [
  {
    question: 'What is your cancellation policy?',
    answer: 'We offer flexible cancellation up to 48 hours before your check-in date for a full refund. Cancellations within 48 hours will be charged one night\'s stay. We understand plans can change and strive to accommodate our guests whenever possible.'
  },
  {
    question: 'Are pets allowed at the resort?',
    answer: 'We welcome well-behaved pets in select accommodations with prior arrangement. A pet fee of $50 per night applies, and pets must be supervised at all times. Please inform us during booking if you plan to bring your furry companion.'
  },
  {
    question: 'What outdoor activities are included with my stay?',
    answer: 'All guests have complimentary access to our hiking trails, swimming areas, and basic equipment for activities like fishing and nature walks. Guided tours, adventure activities, and specialized equipment rental are available for an additional fee.'
  },
  {
    question: 'Is Wi-Fi available throughout the resort?',
    answer: 'Yes, complimentary high-speed Wi-Fi is available in all accommodations and common areas. While we encourage guests to disconnect and enjoy nature, we understand the need to stay connected when necessary.'
  },
  {
    question: 'What dining options are available?',
    answer: 'Our resort features a farm-to-table restaurant serving breakfast, lunch, and dinner with locally-sourced ingredients. We also offer private dining experiences, cooking classes, and can accommodate special dietary requirements with advance notice.'
  },
  {
    question: 'How far is the resort from the nearest airport?',
    answer: 'We\'re approximately 90 minutes from the regional airport via scenic mountain roads. We can arrange private transportation or provide detailed driving directions. The journey itself is part of the experience, offering beautiful mountain vistas.'
  },
  {
    question: 'What should I pack for my stay?',
    answer: 'We recommend comfortable hiking shoes, weather-appropriate clothing, sunscreen, and a camera. All linens, towels, and basic amenities are provided. For specific activities, we can provide a detailed packing list upon booking.'
  },
  {
    question: 'Are there activities suitable for children?',
    answer: 'Absolutely! We offer supervised nature programs for children, family-friendly hiking trails, educational workshops about local wildlife, and safe swimming areas. Our staff can recommend age-appropriate activities for the whole family.'
  },
  {
    question: 'Can I host events or weddings at the resort?',
    answer: 'Yes, we specialize in intimate weddings and corporate retreats. Our events team can help plan everything from small celebrations to multi-day corporate programs. Contact us directly to discuss your specific needs and availability.'
  },
  {
    question: 'What makes your resort eco-friendly?',
    answer: 'We\'re committed to sustainable tourism through solar power, water conservation, locally-sourced food, minimal-impact construction, and partnerships with local conservation organizations. We believe luxury and environmental responsibility go hand in hand.'
  }
];

export default function FAQ() {
  return (
    <section className="py-16 bg-green-50">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <p className="text-xl text-gray-600">
            Everything you need to know about your stay at Serenity Nature Resort
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 px-6"
            >
              <AccordionTrigger className="text-left font-semibold text-gray-900 hover:text-green-800 py-6">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 pb-6 leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}