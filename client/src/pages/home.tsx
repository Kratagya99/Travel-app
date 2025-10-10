import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Plane, MapPin, Calendar, Sparkles, Clock, DollarSign, Star } from "lucide-react";
import heroImage from "@assets/stock_images/beautiful_tropical_b_35d8f875.jpg";
import parisImage from "@assets/stock_images/paris_eiffel_tower_s_1cf3c245.jpg";
import tokyoImage from "@assets/stock_images/tokyo_japan_city_str_2a2736df.jpg";
import nyImage from "@assets/stock_images/new_york_city_skylin_51f063fe.jpg";
import santoriniImage from "@assets/stock_images/santorini_greece_whi_b56d2524.jpg";
import icelandImage from "@assets/stock_images/iceland_mountains_la_ddc11d9d.jpg";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30" />
        
        <div className="relative z-10 max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            Plan Your Perfect Trip <br />in Minutes
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto">
            AI-powered itineraries with flights, hotels, attractions, and dining. 
            Save hours of research.
          </p>
          
          <Link href="/plan">
            <Button 
              size="lg" 
              className="text-lg px-8 h-14 bg-primary hover:bg-primary/90"
              data-testid="button-start-planning"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Start Planning
            </Button>
          </Link>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            How It Works
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 text-center hover-elevate">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <MapPin className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">1. Enter Details</h3>
              <p className="text-muted-foreground">
                Tell us your destination, dates, budget, and travel preferences
              </p>
            </Card>

            <Card className="p-8 text-center hover-elevate">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Sparkles className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">2. Get AI Plans</h3>
              <p className="text-muted-foreground">
                Our AI generates 3 optimized itineraries tailored to your needs
              </p>
            </Card>

            <Card className="p-8 text-center hover-elevate">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Plane className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">3. Customize & Book</h3>
              <p className="text-muted-foreground">
                Fine-tune your itinerary and book directly through our partners
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-24 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Popular Destinations
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Paris, France", image: parisImage, from: "$899" },
              { name: "Tokyo, Japan", image: tokyoImage, from: "$1,299" },
              { name: "New York, USA", image: nyImage, from: "$749" },
              { name: "Santorini, Greece", image: santoriniImage, from: "$1,099" },
              { name: "Iceland", image: icelandImage, from: "$1,499" },
              { name: "Bali, Indonesia", image: heroImage, from: "$699" },
            ].map((dest, i) => (
              <div
                key={i}
                className="group relative overflow-hidden rounded-lg aspect-[4/3] cursor-pointer hover-elevate"
                data-testid={`card-destination-${i}`}
              >
                <img 
                  src={dest.image} 
                  alt={dest.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-2xl font-semibold mb-1">{dest.name}</h3>
                  <p className="text-white/80">From {dest.from}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div>
              <div className="text-5xl font-bold text-primary mb-2">10,000+</div>
              <div className="text-xl text-muted-foreground">Trips Planned</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-primary mb-2 flex items-center justify-center gap-2">
                4.8
                <Star className="w-10 h-10 fill-primary text-primary" />
              </div>
              <div className="text-xl text-muted-foreground">Average Rating</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-primary mb-2">50+</div>
              <div className="text-xl text-muted-foreground">Countries</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Start Your Adventure?
          </h2>
          <p className="text-xl mb-8 text-primary-foreground/90">
            Join thousands of travelers who've discovered the easiest way to plan trips
          </p>
          <Link href="/plan">
            <Button 
              size="lg" 
              variant="secondary"
              className="text-lg px-8 h-14"
              data-testid="button-cta-plan"
            >
              Create Your Itinerary
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
