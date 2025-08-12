import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

const fallbackCategories = [
  {
    id: '1',
    name: 'Dairy Products',
    slug: 'dairy',
    description: 'Fresh milk, cheese, yogurt, and dairy essentials',
    imageUrl: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400'
  },
  {
    id: '2',
    name: 'Bakery & Bread',
    slug: 'bakery',
    description: 'Fresh bread, pastries, and baked goods',
    imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400'
  },
  {
    id: '3',
    name: 'Spirits & Whiskey',
    slug: 'spirits',
    description: 'Premium spirits, whiskey, and alcoholic beverages',
    imageUrl: 'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400'
  },
  {
    id: '4',
    name: 'Soft Drinks',
    slug: 'soft-drinks',
    description: 'Refreshing sodas, juices, and beverages',
    imageUrl: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400'
  }
];

function CategoryCard({ category }: { category: any }) {
  return (
    <Card className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <img
        src={category.imageUrl}
        alt={category.name}
        className="w-full h-48 object-cover"
        onError={(e) => {
          const target = e.target as HTMLImageElement;
          target.src = `https://via.placeholder.com/800x400/f3f4f6/6b7280?text=${encodeURIComponent(category.name)}`;
        }}
      />
      <CardContent className="p-6">
        <h3 className="text-xl font-semibold mb-2">{category.name}</h3>
        <p className="text-gray-600 mb-4">{category.description}</p>
        <Link href={`/products?category=${category.slug}`}>
          <Button className="bg-brand-red hover:bg-brand-red-dark text-white">
            Shop Now
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}

function CategorySkeleton() {
  return (
    <Card className="bg-white rounded-lg shadow-lg overflow-hidden">
      <Skeleton className="w-full h-48" />
      <CardContent className="p-6">
        <Skeleton className="h-6 w-3/4 mb-2" />
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-2/3 mb-4" />
        <Skeleton className="h-10 w-24" />
      </CardContent>
    </Card>
  );
}

export function FeaturedCategories() {
  const { data: categories = [], isLoading, error } = useQuery({
    queryKey: ["/api/categories"],
    retry: 3,
  });

  // Use first 4 categories from API, or fallback categories if API fails
  const displayCategories = categories.length > 0 
    ? categories.slice(0, 4) 
    : fallbackCategories;

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
          Featured Categories
        </h2>
        
        {error && (
          <div className="text-center text-gray-600 mb-8">
            <p>Unable to load categories from server. Showing default categories.</p>
          </div>
        )}
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {isLoading ? (
            // Show skeletons while loading
            Array.from({ length: 4 }).map((_, index) => (
              <CategorySkeleton key={index} />
            ))
          ) : (
            // Show categories
            displayCategories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))
          )}
        </div>
      </div>
    </section>
  );
}
