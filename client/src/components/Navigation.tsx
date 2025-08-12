import { Link, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";

const navigationCategories = [
  { name: "Milk Drinks", slug: "milk-drinks" },
  { name: "Bakery", slug: "bakery" },
  { name: "Chilled", slug: "chilled" },
  { name: "Confectionery", slug: "confectionery" },
  { name: "Crisps", slug: "crisps" },
  { name: "Dairy", slug: "dairy" },
  { name: "Fruit & Veg", slug: "fruit-veg" },
  { name: "General Grocery", slug: "general-grocery" },
  { name: "Medicines", slug: "medicines" },
  { name: "Non-Food", slug: "non-food" },
  { name: "Spirits", slug: "spirits" },
  { name: "Pets", slug: "pets" },
  { name: "Seasonal", slug: "seasonal" },
  { name: "Soft Drinks", slug: "soft-drinks" },
  { name: "Stationery", slug: "stationery" },
  { name: "Tobacco", slug: "tobacco" },
];

export function Navigation() {
  const [location] = useLocation();
  
  // Fetch categories from API
  const { data: categories = [] } = useQuery({
    queryKey: ["/api/categories"],
    retry: 3,
  });

  // Use API categories if available, otherwise fallback to static list
  const displayCategories = categories.length > 0 
    ? categories.map((cat: any) => ({ name: cat.name, slug: cat.slug }))
    : navigationCategories;

  return (
    <nav className="bg-gray-50 border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex items-center space-x-8 py-3 overflow-x-auto">
          {displayCategories.map((category) => (
            <Link
              key={category.slug}
              href={`/products?category=${category.slug}`}
              className={`whitespace-nowrap font-medium transition-colors ${
                location.includes(`category=${category.slug}`)
                  ? "text-brand-red"
                  : "text-gray-700 hover:text-brand-red"
              }`}
            >
              {category.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
