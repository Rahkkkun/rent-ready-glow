import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";

const Newsletter = () => {
  return (
    <section className="py-20 bg-secondary/20">
      <div className="container mx-auto px-4">
        <Card className="max-w-4xl mx-auto bg-hero-gradient border-border shadow-glow">
          <CardContent className="p-12 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/20 rounded-full mb-6">
              <Mail className="h-8 w-8 text-primary" />
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Stay in the Driver's Seat
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Get exclusive deals, new car notifications, and insider tips delivered to your inbox. 
              Be the first to know about our latest premium vehicles.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 bg-background/50 border-border"
              />
              <Button className="bg-accent-gradient hover:opacity-90 transition-opacity">
                Subscribe
              </Button>
            </div>

            <p className="text-sm text-muted-foreground mt-4">
              No spam, unsubscribe anytime. We respect your privacy.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12 pt-8 border-t border-border/50">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">Weekly</div>
                <div className="text-sm text-muted-foreground">New Cars</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">20%</div>
                <div className="text-sm text-muted-foreground">Exclusive Discounts</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">24h</div>
                <div className="text-sm text-muted-foreground">Early Access</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">VIP</div>
                <div className="text-sm text-muted-foreground">Member Benefits</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Newsletter;