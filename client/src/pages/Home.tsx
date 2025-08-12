import { Header } from "@/components/Header";
import { Navigation } from "@/components/Navigation";
import { HeroBanner } from "@/components/HeroBanner";
import { FeaturedCategories } from "@/components/FeaturedCategories";
import { BestSellers } from "@/components/BestSellers";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Navigation />
      <HeroBanner />
      <FeaturedCategories />
      <BestSellers />
      
      {/* Promotional Banner */}
      <section className="bg-brand-red py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Wholesale Pricing for Trade Customers
          </h2>
          <p className="text-xl text-red-100 mb-8">
            Register for exclusive wholesale rates and bulk discounts
          </p>
          <div className="flex justify-center space-x-4">
            <Button className="bg-white text-brand-red px-8 py-3 rounded-lg font-semibold hover:bg-gray-100">
              Register Now
            </Button>
            <Button 
              variant="outline" 
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-brand-red"
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}
