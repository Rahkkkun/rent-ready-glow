import { Search, Calendar, Key, Star } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";

const steps = [
  {
    icon: Search,
    title: "Find Your Perfect Car",
    description: "Browse our extensive collection of premium vehicles and filter by location, price, and features."
  },
  {
    icon: Calendar,
    title: "Book Instantly",
    description: "Select your dates, review the details, and book your car in just a few clicks with instant confirmation."
  },
  {
    icon: Key,
    title: "Pick Up & Drive",
    description: "Collect your keys and start your journey. Our contactless pickup makes it quick and convenient."
  },
  {
    icon: Star,
    title: "Enjoy & Return",
    description: "Have an amazing trip and return the car at your convenience. Rate your experience to help others."
  }
];

const faqs = [
  {
    question: "How do I rent a car?",
    answer: "Simply search for available cars in your area, select your dates, and book instantly. You'll receive confirmation with pickup details immediately."
  },
  {
    question: "What documents do I need?",
    answer: "You'll need a valid driver's license and a credit card. For international visitors, an International Driving Permit may be required."
  },
  {
    question: "Can I cancel my booking?",
    answer: "Yes, you can cancel your booking up to 24 hours before pickup for a full refund. Some premium vehicles may have different cancellation policies."
  },
  {
    question: "How do I list my car for rent?",
    answer: "Click 'List Your Car', provide vehicle details and photos, set your pricing, and start earning. We handle insurance and payment processing."
  },
  {
    question: "Is insurance included?",
    answer: "Yes, all rentals include comprehensive insurance coverage. Additional coverage options are available for extra peace of mind."
  }
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Getting started is simple. Follow these easy steps to rent your perfect car.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {steps.map((step, index) => (
            <Card key={index} className="text-center p-6 hover:shadow-glow transition-all duration-300 border-border">
              <CardContent className="pt-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-accent-gradient rounded-full mb-4">
                  <step.icon className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold text-center mb-8">Frequently Asked Questions</h3>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-border">
                <AccordionTrigger className="text-left hover:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;