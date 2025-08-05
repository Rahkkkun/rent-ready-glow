import { Star, Users, Fuel, Cog } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const cars = [
  {
    id: 1,
    name: "Tesla Model S",
    category: "Luxury",
    price: 89,
    rating: 4.9,
    reviews: 124,
    image: "https://images.unsplash.com/photo-1617886903355-9354bb57751f?auto=format&fit=crop&w=800&q=80",
    features: ["5 seats", "Electric", "Auto"],
    location: "Downtown"
  },
  {
    id: 2,
    name: "BMW X5",
    category: "SUV",
    price: 75,
    rating: 4.8,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80",
    features: ["7 seats", "Hybrid", "Auto"],
    location: "Airport"
  },
  {
    id: 3,
    name: "Mercedes C-Class",
    category: "Premium",
    price: 65,
    rating: 4.7,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80",
    features: ["4 seats", "Petrol", "Auto"],
    location: "City Center"
  },
  {
    id: 4,
    name: "Audi A4",
    category: "Business",
    price: 58,
    rating: 4.6,
    reviews: 98,
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=800&q=80",
    features: ["5 seats", "Petrol", "Auto"],
    location: "Suburbs"
  }
];

const FeaturedCars = () => {
  return (
    <section id="cars" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Featured Cars</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose from our premium collection of vehicles for your perfect journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cars.map((car) => (
            <Card key={car.id} className="group hover:shadow-glow transition-all duration-300 hover:bg-card-hover border-border">
              <CardHeader className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img 
                    src={car.image} 
                    alt={car.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">
                    {car.category}
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-lg">{car.name}</h3>
                  <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                    <Star className="h-4 w-4 fill-primary text-primary" />
                    <span>{car.rating}</span>
                    <span>({car.reviews})</span>
                  </div>
                </div>
                
                <p className="text-sm text-muted-foreground mb-3">{car.location}</p>
                
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                  <div className="flex items-center space-x-1">
                    <Users className="h-4 w-4" />
                    <span>{car.features[0]}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Fuel className="h-4 w-4" />
                    <span>{car.features[1]}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Cog className="h-4 w-4" />
                    <span>{car.features[2]}</span>
                  </div>
                </div>
              </CardContent>
              
              <CardFooter className="p-4 pt-0">
                <div className="flex items-center justify-between w-full">
                  <div>
                    <span className="text-2xl font-bold text-primary">${car.price}</span>
                    <span className="text-sm text-muted-foreground">/day</span>
                  </div>
                  <Button size="sm" className="bg-accent-gradient">
                    Book Now
                  </Button>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            View All Cars
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCars;