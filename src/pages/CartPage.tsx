import React, { useEffect, useState } from 'react';
import { productApi } from '@/services/api';
import { CustomOrderProductItem } from '@/types';
import { Trash2, Plus, Minus, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import UserLayout from '@/components/layouts/UserLayout';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';
import { toast } from '@/hooks/use-toast';

const CartPage = () => {
  const { isAuthenticated } = useAuth();
  const { items: localCartItems, updateQuantity, removeFromCart } = useCart();
  const [enrichedCartItems, setEnrichedCartItems] = useState<CustomOrderProductItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Fetch enriched cart data from API
  useEffect(() => {
    const fetchEnrichedCart = async () => {
      if (localCartItems.length === 0) {
        setEnrichedCartItems([]);
        return;
      }

      setIsLoading(true);
      try {
        const cartPayload = localCartItems.map(item => ({
          productId: item.productId,
          quantity: item.quantity,
          price: item.price || 0,
        }));
        
        const enriched = await productApi.getCartDetails(cartPayload);
        setEnrichedCartItems(enriched);
      } catch (error) {
        console.error('Failed to fetch cart details:', error);
        toast({
          title: 'Error',
          description: 'Failed to load cart details',
          variant: 'destructive',
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchEnrichedCart();
  }, [localCartItems]);

  const handleQuantityChange = (productId: number, quantity: number) => {
    if (quantity < 1) return;
    updateQuantity(productId, quantity);
  };

  const handleRemoveItem = (productId: number) => {
    removeFromCart(productId);
  };

  const subtotal = enrichedCartItems.reduce((sum, item) => sum + item.subtotal, 0);
  const shipping = subtotal > 0 ? 9.99 : 0;
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + shipping + tax;

  if (!isAuthenticated) {
    return (
      <UserLayout>
        <div className="container mx-auto px-4 py-8">
          <div className="text-center py-12">
            <ShoppingCart className="h-24 w-24 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-foreground mb-2">Please login to view your cart</h2>
            <p className="text-muted-foreground mb-6">You need to be logged in to manage your shopping cart</p>
            <Button asChild>
              <Link to="/auth/login">Login</Link>
            </Button>
          </div>
        </div>
      </UserLayout>
    );
  }

  return (
    <UserLayout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-foreground mb-8">Shopping Cart</h1>

        {enrichedCartItems.length === 0 && !isLoading ? (
          <div className="text-center py-12">
            <ShoppingCart className="h-24 w-24 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-foreground mb-2">Your cart is empty</h2>
            <p className="text-muted-foreground mb-6">Add some products to get started</p>
            <Button asChild>
              <Link to="/products">Continue Shopping</Link>
            </Button>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {isLoading ? (
                // Loading skeletons
                Array.from({ length: 3 }).map((_, index) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <Skeleton className="w-24 h-24 rounded-lg" />
                        <div className="flex-1 space-y-2">
                          <Skeleton className="h-5 w-3/4" />
                          <Skeleton className="h-4 w-1/2" />
                        </div>
                        <div className="flex items-center gap-2">
                          <Skeleton className="h-10 w-10" />
                          <Skeleton className="h-6 w-12" />
                          <Skeleton className="h-10 w-10" />
                        </div>
                        <Skeleton className="h-6 w-20" />
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                enrichedCartItems.map((item) => (
                  <Card key={item.product.id}>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="w-24 h-24 overflow-hidden rounded-lg">
                          <img
                            src={item.product.attributes.images || 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400'}
                            alt={item.product.attributes.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        
                        <div className="flex-1">
                          <Link 
                            to={`/products/${item.product.id}`}
                            className="font-semibold text-foreground hover:text-primary transition-colors"
                          >
                            {item.product.attributes.name}
                          </Link>
                          <p className="text-muted-foreground mt-1">
                            ${item.price.toFixed(2)} each
                          </p>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <Button 
                            variant="outline" 
                            size="icon"
                            onClick={() => handleQuantityChange(item.product.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="w-12 text-center font-medium">
                            {item.quantity}
                          </span>
                          <Button 
                            variant="outline" 
                            size="icon"
                            onClick={() => handleQuantityChange(item.product.id, item.quantity + 1)}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                        
                        <div className="text-right min-w-[100px]">
                          <div className="font-semibold text-foreground">
                            ${item.subtotal.toFixed(2)}
                          </div>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="text-destructive hover:text-destructive"
                            onClick={() => handleRemoveItem(item.product.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-4">
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span>Subtotal ({enrichedCartItems.length} items)</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>${shipping.toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span>Tax</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  
                  <Separator />
                  
                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total</span>
                    <span className="text-primary">${total.toFixed(2)}</span>
                  </div>
                  
                  <Button asChild className="w-full" size="lg">
                    <Link to="/checkout">
                      Proceed to Checkout
                    </Link>
                  </Button>
                  
                  <Button asChild variant="outline" className="w-full">
                    <Link to="/products">
                      Continue Shopping
                    </Link>
                  </Button>
                  
                  <div className="text-center">
                    <Badge variant="secondary" className="text-xs">
                      Free returns within 30 days
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </UserLayout>
  );
};

export default CartPage;