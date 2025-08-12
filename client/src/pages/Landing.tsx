import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ShoppingCart, Users, Truck, Shield } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-brand-red to-red-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">
            <span className="text-white">united</span>
            <span className="text-red-100 text-2xl block mt-2">wholesale (scotland)</span>
          </h1>
          <p className="text-xl mb-8 text-red-100 max-w-2xl mx-auto">
            Scotland's premier wholesale food and beverage supplier. 
            Sign in to access exclusive trade prices and premium products.
          </p>
          <div className="flex justify-center space-x-4">
            <a href="/api/login">
              <Button size="lg" className="bg-white text-brand-red hover:bg-gray-100 font-semibold px-8 py-3">
                Sign In to Your Account
              </Button>
            </a>
            <a href="/api/login">
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white text-white hover:bg-white hover:text-brand-red font-semibold px-8 py-3"
              >
                Register for Trade Account
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            Why Choose United Wholesale?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-brand-red rounded-full flex items-center justify-center mx-auto mb-4">
                  <ShoppingCart className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Wholesale Pricing</h3>
                <p className="text-gray-600">
                  Exclusive trade prices and bulk discounts for registered customers.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-brand-red rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Trade Customers</h3>
                <p className="text-gray-600">
                  Serving retailers, restaurants, and businesses across Scotland.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-brand-red rounded-full flex items-center justify-center mx-auto mb-4">
                  <Truck className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
                <p className="text-gray-600">
                  Next-day delivery across Scotland with our dedicated fleet.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-brand-red rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Quality Assured</h3>
                <p className="text-gray-600">
                  Premium products from trusted brands with quality guarantee.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Product Categories Preview */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            Our Product Range
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {[
              "Dairy", "Bakery", "Spirits", "Soft Drinks",
              "Confectionery", "Crisps", "Chilled", "Frozen"
            ].map((category) => (
              <div key={category} className="text-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="w-12 h-12 bg-brand-red rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-white font-bold text-sm">{category[0]}</span>
                </div>
                <p className="text-sm font-medium text-gray-700">{category}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-brand-navy py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Start Trading?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied trade customers. Access wholesale prices, 
            exclusive products, and professional service.
          </p>
          <a href="/api/login">
            <Button size="lg" className="bg-brand-red hover:bg-red-700 text-white font-semibold px-8 py-3">
              Get Started Today
            </Button>
          </a>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Get in Touch</h3>
          <div className="flex justify-center space-x-8 text-gray-600">
            <div className="flex items-center">
              <i className="fas fa-phone mr-2 text-brand-red"></i>
              <span>0141 781 6608</span>
            </div>
            <div className="flex items-center">
              <i className="fas fa-envelope mr-2 text-brand-red"></i>
              <span>info@unitedwholesale.co.uk</span>
            </div>
            <div className="flex items-center">
              <i className="fas fa-map-marker-alt mr-2 text-brand-red"></i>
              <span>Glasgow, Scotland</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
