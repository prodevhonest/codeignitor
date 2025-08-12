import { useQuery } from "@tanstack/react-query";
import { ProductCard } from "@/components/ProductCard";
import { Skeleton } from "@/components/ui/skeleton";

const fallbackProducts = [
  {
    id: '1',
    name: 'Premium Orange Juice',
    description: 'Fresh squeezed, 1L bottle',
    price: '3.49',
    imageUrl: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300',
    inStock: true
  },
  {
    id: '2',
    name: 'Artisan Sourdough',
    description: 'Fresh baked daily, 800g loaf',
    price: '2.95',
    imageUrl: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300',
    inStock: true
  },
  {
    id: '3',
    name: 'Aged Cheddar',
    description: '18-month aged, 200g block',
    price: '5.99',
    imageUrl: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300',
    inStock: true
  },
  {
    id: '4',
    name: 'Greek Yogurt',
    description: 'Natural, thick & creamy, 500g',
    price: '4.25',
    imageUrl: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300',
    inStock: true
  }
];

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

export function BestSellers() {
  const { data: products = [], isLoading, error } = useQuery({
    queryKey: ["/api/products", { bestsellers: "true" }],
    retry: 3,
  });

  // Use API products if available, otherwise fallback products
  const displayProducts = products.length > 0 ? products : fallbackProducts;

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
          Best Sellers
        </h2>
        
        {error && (
          <div className="text-center text-gray-600 mb-8">
            <p>Unable to load best sellers from server. Showing default products.</p>
          </div>
        )}
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {isLoading ? (
            // Show skeletons while loading
            Array.from({ length: 4 }).map((_, index) => (
              <ProductSkeleton key={index} />
            ))
          ) : (
            // Show products
            displayProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          )}
        </div>
      </div>
    </section>
  );
}
