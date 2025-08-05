import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const reviews = [
  {
    name: "Sarah Johnson",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b4cc?auto=format&fit=crop&w=100&q=80",
    rating: 5,
    review: "Absolutely fantastic experience! The Tesla Model S was in perfect condition and the booking process was seamless. Will definitely use RentFlow again.",
    location: "New York",
    car: "Tesla Model S"
  },
  {
    name: "Michael Chen",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80",
    rating: 5,
    review: "Great platform for listing my car. I've earned over $2000 this month just by renting out my BMW when I'm not using it. Highly recommended!",
    location: "San Francisco",
    car: "BMW X5"
  },
  {
    name: "Emily Rodriguez",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80",
    rating: 5,
    review: "The customer service is outstanding. When I had a minor issue with pickup, they resolved it within minutes. The car was immaculate and the pricing was fair.",
    location: "Los Angeles",
    car: "Mercedes C-Class"
  },
  {
    name: "David Thompson",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&q=80",
    rating: 5,
    review: "As a frequent business traveler, RentFlow has become my go-to for reliable, premium vehicles. The app is intuitive and the cars are always as described.",
    location: "Chicago",
    car: "Audi A4"
  },
  {
    name: "Lisa Park",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=100&q=80",
    rating: 5,
    review: "Perfect for weekend getaways! Booked a luxury SUV for our family trip and everything was smooth from start to finish. Kids loved the spacious interior.",
    location: "Miami",
    car: "BMW X5"
  },
  {
    name: "James Wilson",
    avatar: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?auto=format&fit=crop&w=100&q=80",
    rating: 5,
    review: "The contactless pickup was a game-changer. Got my keys from the lockbox and was on the road in minutes. The car performed beautifully on our road trip.",
    location: "Seattle",
    car: "Tesla Model S"
  }
];

const Reviews = () => {
  return (
    <section id="reviews" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">What Our Customers Say</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust RentFlow for their car rental needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <Card key={index} className="hover:shadow-glow transition-all duration-300 border-border">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4 mb-4">
                  <Avatar>
                    <AvatarImage src={review.avatar} alt={review.name} />
                    <AvatarFallback>{review.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-semibold">{review.name}</h4>
                    <p className="text-sm text-muted-foreground">{review.location}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-1 mb-3">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                
                <p className="text-muted-foreground mb-3">{review.review}</p>
                
                <div className="text-sm text-primary font-medium">
                  Rented: {review.car}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="flex items-center justify-center space-x-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary">4.9</div>
              <div className="text-sm text-muted-foreground">Average Rating</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary">10k+</div>
              <div className="text-sm text-muted-foreground">Reviews</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary">98%</div>
              <div className="text-sm text-muted-foreground">Would Recommend</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;