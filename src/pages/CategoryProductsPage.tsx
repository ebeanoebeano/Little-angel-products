import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  Search,
  Filter,
  ArrowLeft,
  Package,
  ShoppingCart,
  Eye,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import UserLayout from "@/components/layouts/UserLayout";
import { dummyCategories, products } from "@/data/data";

const CategoryProductsPage = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  const currentCategory = dummyCategories.find((cat) => cat.id === categoryId);
  const categoryProducts = products.filter((p) => p.categoryId === categoryId);
  const filteredProducts = categoryProducts.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const isLoading = false;

  return (
    <UserLayout>
      <div className="min-h-screen bg-slate-50/50">
        {/* Simplified Hero Section */}
        <div className="bg-white border-b">
          <div className="container mx-auto px-4 py-8">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate(-1)}
              className="mb-4 -ml-2 text-muted-foreground hover:text-primary"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Categories
            </Button>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                  {currentCategory?.attributes.name || "Category Products"}
                </h1>
                <p className="text-slate-500 mt-1">
                  Showing {filteredProducts.length} items
                </p>
              </div>
              <div className="relative w-full md:w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                  placeholder="Search in this category..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 bg-slate-100/50 border-none focus-visible:ring-1"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20">
              <Package className="h-12 w-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-slate-900">
                No products found
              </h3>
              <p className="text-slate-500">Try adjusting your search terms.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {filteredProducts.map((product) => (
                <Card
                  key={product.id}
                  className="group overflow-hidden border-none shadow-sm hover:shadow-md transition-all duration-300 flex flex-col"
                >
                  {/* Image Container - Reduced Height */}
                  <div className="aspect-square overflow-hidden relative bg-slate-100">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Overlaid Badges to save vertical space */}
                    <div className="absolute top-2 left-2 flex flex-col gap-1">
                      {product.bestSeller && (
                        <Badge className="bg-amber-500 hover:bg-amber-500 border-none text-[10px] h-5 px-1.5">
                          Best Seller
                        </Badge>
                      )}
                      <Badge className="bg-white/90 backdrop-blur-sm text-slate-900 border-none text-[10px] h-5 px-1.5">
                        {currentCategory?.attributes.name || "Skincare"}
                      </Badge>
                    </div>

                    {/* Quick Action Overlay */}
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Button
                        size="sm"
                        variant="secondary"
                        className="h-8 text-xs shadow-xl"
                        asChild
                      >
                        <Link to={`/products/${product.id}`}>
                          <Eye className="w-3 h-3 mr-1" /> Quick View
                        </Link>
                      </Button>
                    </div>
                  </div>

                  <CardContent className="p-3 flex flex-col flex-1">
                    <h3 className="font-semibold text-sm text-slate-800 line-clamp-1 mb-1">
                      {product.name}
                    </h3>

                    <p className="text-xs text-slate-500 line-clamp-2 mb-3 leading-relaxed flex-1">
                      Premium whitening and skin-brightening formula.
                    </p>

                    <div className="flex items-center justify-between mt-auto pt-2 border-t border-slate-50">
                      <span className="font-bold text-base text-primary">
                        ₦{product.price.toLocaleString()}
                      </span>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8 rounded-full text-primary hover:bg-primary/10"
                        asChild
                      >
                        <Link to={`/products/${product.id}`}>
                          <ShoppingCart className="h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </UserLayout>
  );
};

export default CategoryProductsPage;
