import { useState } from "react";
import { Link } from "wouter";
import { Search, Heart, ShoppingCart, User, ChevronDown, Phone } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useQuery } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";

export function Header() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isAccountDropdownOpen, setIsAccountDropdownOpen] = useState(false);
  const { isAuthenticated, user } = useAuth();
  const { toast } = useToast();

  // Fetch cart items for authenticated users
  const { data: cartItems = [] } = useQuery({
    queryKey: ["/api/cart"],
    enabled: isAuthenticated,
    retry: (failureCount, error) => {
      if (isUnauthorizedError(error as Error)) {
        return false;
      }
      return failureCount < 3;
    },
    meta: {
      onError: (error: Error) => {
        if (isUnauthorizedError(error)) {
          toast({
            title: "Session Expired",
            description: "Please log in again to view your cart.",
            variant: "destructive",
          });
        }
      },
    },
  });

  const cartTotal = cartItems.reduce((total: number, item: any) => {
    return total + (parseFloat(item.product.price) * item.quantity);
  }, 0);

  const cartItemCount = cartItems.reduce((count: number, item: any) => count + item.quantity, 0);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  return (
    <>
      {/* Top Banner */}
      <div className="bg-brand-navy text-white text-sm py-2">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center">
              <i className="fas fa-truck mr-2"></i>
              Introducing Boxed Express! Get your must-haves delivered in a flash — zero fees, zero hassle.
            </span>
            <a href="#" className="underline hover:no-underline">Learn More</a>
          </div>
          <div className="flex items-center space-x-4">
            <span className="flex items-center">
              <Phone className="w-4 h-4 mr-2" />
              0141 781 6608
            </span>
            <div className="flex space-x-2">
              <a href="#" className="hover:text-gray-300">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="hover:text-gray-300">
                <i className="fab fa-facebook"></i>
              </a>
              <a href="#" className="hover:text-gray-300">
                <i className="fas fa-rss"></i>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <h1 className="text-2xl font-bold">
                <span className="text-brand-red">united</span>
                <span className="text-gray-700 text-sm block">wholesale (scotland)</span>
              </h1>
            </Link>

            {/* Search Bar */}
            <div className="flex-1 max-w-md mx-8">
              <form onSubmit={handleSearch} className="relative">
                <Input
                  type="text"
                  placeholder="Search Products"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pr-12 border-gray-300 focus:ring-brand-red focus:border-brand-red"
                />
                <Button
                  type="submit"
                  className="absolute right-0 top-0 bg-brand-red hover:bg-brand-red-dark h-full px-4 rounded-l-none"
                >
                  <Search className="w-4 h-4" />
                </Button>
              </form>
            </div>

            {/* Right Section */}
            <div className="flex items-center space-x-6">
              {/* Wishlist */}
              <Link href="/wishlist" className="text-gray-600 hover:text-brand-red">
                <Heart className="w-6 h-6" />
              </Link>

              {/* Cart */}
              <div className="flex items-center space-x-2">
                <Link href="/cart" className="text-gray-600 hover:text-brand-red">
                  <div className="relative">
                    <ShoppingCart className="w-6 h-6" />
                    {cartItemCount > 0 && (
                      <span className="absolute -top-2 -right-2 bg-brand-red text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                        {cartItemCount}
                      </span>
                    )}
                  </div>
                </Link>
                <span className="text-brand-red font-semibold">
                  £{cartTotal.toFixed(2)}
                </span>
              </div>

              {/* Account */}
              <div className="relative">
                <button
                  className="flex items-center space-x-1 text-gray-600 hover:text-brand-red"
                  onClick={() => setIsAccountDropdownOpen(!isAccountDropdownOpen)}
                >
                  <User className="w-4 h-4" />
                  <span>Account</span>
                  <ChevronDown className="w-3 h-3" />
                </button>
                
                {isAccountDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-50">
                    <div className="py-1">
                      {isAuthenticated ? (
                        <>
                          <div className="px-4 py-2 text-sm text-gray-700 border-b">
                            {user?.firstName && user?.lastName 
                              ? `${user.firstName} ${user.lastName}`
                              : user?.email}
                          </div>
                          <Link href="/account" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                            My Account
                          </Link>
                          <Link href="/orders" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                            Orders
                          </Link>
                          <Link href="/wishlist" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                            Wishlist
                          </Link>
                          <hr className="my-1" />
                          <a href="/api/logout" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                            Sign Out
                          </a>
                        </>
                      ) : (
                        <>
                          <a href="/api/login" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                            Sign In
                          </a>
                          <a href="/api/login" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                            Register
                          </a>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
