import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Header } from "@/components/Header";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";

function ProductSkeleton() {
  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
      <Skeleton className="w-full h-48" />
      <div className="p-4">
        <Skeleton className="h-5 w-3/4 mb-2" />
        <Skeleton className="h-4 w-full mb-3" />
        <div className="flex justify-between items-center">
          <Skeleton className="h-6 w-16" />
          <Skeleton className="h-8 w-20" />
        </div>
      </div>
    </div>
  );
}

export default function Products() {
  const [location] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [localSearch, setLocalSearch] = useState("");

  // Parse URL parameters
  const urlParams = new URLSearchParams(window.location.search);
  const categoryParam = urlParams.get('category');
  const searchParam = urlParams.get('search');

  // Update local search when URL search changes
  useEffect(() => {
    if (searchParam) {
      setLocalSearch(searchParam);
      setSearchQuery(searchParam);
    }
  }, [searchParam]);

  // Build query parameters for API
  const queryParams = new URLSearchParams();
  if (categoryParam) queryParams.set('category', categoryParam);
  if (searchParam) queryParams.set('search', searchParam);

  const { data: products = [], isLoading, error } = useQuery({
    queryKey: ["/api/products", Object.fromEntries(queryParams)],
    retry: 3,
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(searchQuery.trim())}`;
    } else if (searchParam) {
      // Clear search if query is empty
      window.location.href = '/products';
    }
  };

  const getPageTitle = () => {
    if (searchParam) return `Search Results for "${searchParam}"`;
    if (categoryParam) return categoryParam.split('-').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    return 'All Products';
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">{getPageTitle()}</h1>
          
          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex gap-2 max-w-md">
            <Input
              type="text"
              placeholder="Search products..."
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              className="flex-1"
            />
            <Button type="submit" className="bg-brand-red hover:bg-brand-red-dark">
              <Search className="w-4 h-4" />
            </Button>
          </form>
        </div>

        {/* Error State */}
        {error && (
          <div className="text-center py-12">
            <div className="text-gray-500 mb-4">
              <i className="fas fa-exclamation-triangle text-4xl mb-4"></i>
              <p className="text-lg">Unable to load products</p>
              <p className="text-sm">Please try again later or contact support.</p>
            </div>
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {Array.from({ length: 12 }).map((_, index) => (
              <ProductSkeleton key={index} />
            ))}
          </div>
        )}

        {/* Products Grid */}
        {!isLoading && !error && (
          <>
            {products.length > 0 ? (
              <>
                <p className="text-gray-600 mb-6">
                  Showing {products.length} product{products.length !== 1 ? 's' : ''}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-12">
                <div className="text-gray-500 mb-4">
                  <i className="fas fa-search text-4xl mb-4"></i>
                  <p className="text-lg">No products found</p>
                  <p className="text-sm">
                    {searchParam 
                      ? `Try searching for something else or browse our categories.`
                      : 'Try browsing different categories or check back later.'
                    }
                  </p>
                </div>
                {searchParam && (
                  <Button 
                    onClick={() => window.location.href = '/products'}
                    className="mt-4 bg-brand-red hover:bg-brand-red-dark"
                  >
                    View All Products
                  </Button>
                )}
              </div>
            )}
          </>
        )}
      </div>
      
      <Footer />
    </div>
  );
}
