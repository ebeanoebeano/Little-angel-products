import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { ArrowLeft, CreditCard, Truck, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import UserLayout from '@/components/layouts/UserLayout';
import { toast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';
import { productApi, orderApi } from '@/services/api';
import { CreateCustomOrderDto, CustomOrderProductItem, OrderType, TransactionType } from '@/types';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { items: localCartItems, clearCart } = useCart();
  const [enrichedCartItems, setEnrichedCartItems] = useState<CustomOrderProductItem[]>([]);
  const [isLoadingCart, setIsLoadingCart] = useState(false);
  
  const [orderType, setOrderType] = useState<OrderType>(OrderType.DELIVERY);
  const [paymentMethod, setPaymentMethod] = useState<TransactionType>(TransactionType.GATEWAY);
  const [customerInfo, setCustomerInfo] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
  });
  
  const [bankTransferInfo, setBankTransferInfo] = useState({
    senderAcctName: '',
    senderAcctNumber: '',
    bankName: '',
  });

  // Fetch enriched cart data
  useEffect(() => {
    const fetchEnrichedCart = async () => {
      if (localCartItems.length === 0) {
        setEnrichedCartItems([]);
        return;
      }

      setIsLoadingCart(true);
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
        setIsLoadingCart(false);
      }
    };

    fetchEnrichedCart();
  }, [localCartItems]);

  const createOrderMutation = useMutation({
    mutationFn: (orderData: CreateCustomOrderDto) => orderApi.createOrder(orderData),
    onSuccess: (data) => {
      clearCart();
      
      if (paymentMethod === TransactionType.GATEWAY && data.transaction?.url) {
        // Redirect to payment gateway
        window.location.href = data.transaction.url;
      } else {
        // Manual payment - redirect to orders page
        navigate('/user/orders');
        toast({
          title: 'Order placed successfully!',
          description: 'Your order has been created and is being processed.',
        });
      }
    },
    onError: (error: any) => {
      toast({
        title: 'Error',
        description: error?.response?.data?.message || 'Failed to place order',
        variant: 'destructive',
      });
    },
  });

  const subtotal = enrichedCartItems.reduce((sum, item) => sum + item.subtotal, 0);
  const shipping = orderType === 'DELIVERY' ? 15.00 : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handlePlaceOrder = () => {
    if (!customerInfo.name || !customerInfo.email || !customerInfo.phone) {
      toast({
        title: 'Missing information',
        description: 'Please fill in all required fields',
        variant: 'destructive',
      });
      return;
    }

    if (orderType === OrderType.DELIVERY && !customerInfo.address) {
      toast({
        title: 'Missing address',
        description: 'Please provide a delivery address',
        variant: 'destructive',
      });
      return;
    }

    if (paymentMethod === TransactionType.MANUAL && (!bankTransferInfo.senderAcctName || !bankTransferInfo.senderAcctNumber || !bankTransferInfo.bankName)) {
      toast({
        title: 'Missing bank information',
        description: 'Please provide bank transfer details',
        variant: 'destructive',
      });
      return;
    }

    const orderData: CreateCustomOrderDto = {
      type: orderType,
      transactionType: paymentMethod,
      total,
      customerName: customerInfo.name,
      customerPhone: customerInfo.phone,
      customerEmail: customerInfo.email,
      ...(orderType === OrderType.DELIVERY && { deliveryAddress: customerInfo.address }),
      ...(paymentMethod === TransactionType.MANUAL && {
        senderAcctName: bankTransferInfo.senderAcctName,
        senderAcctNumber: bankTransferInfo.senderAcctNumber,
        bankName: bankTransferInfo.bankName,
      }),
      items: enrichedCartItems.map(item => ({
        productId: item.product.id,
        productName: item.product.attributes.name,
        quantity: item.quantity,
        price: item.price,
      })),
    };

    createOrderMutation.mutate(orderData);
  };

  if (localCartItems.length === 0) {
    return (
      <UserLayout>
        <div className="container mx-auto px-4 py-8">
          <div className="text-center py-12">
            <Package className="h-24 w-24 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-foreground mb-2">Your cart is empty</h2>
            <p className="text-muted-foreground mb-6">Add some products before checking out</p>
            <Button asChild>
              <Link to="/products">Continue Shopping</Link>
            </Button>
          </div>
        </div>
      </UserLayout>
    );
  }

  return (
    <UserLayout>
      <div className="container mx-auto px-4 py-8">
        <Button asChild variant="ghost" className="mb-6">
          <Link to="/cart">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Cart
          </Link>
        </Button>

        <h1 className="text-3xl font-bold text-foreground mb-8">Checkout</h1>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Checkout Form */}
          <div className="space-y-6">
            {/* Customer Information */}
            <Card>
              <CardHeader>
                <CardTitle>Customer Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      value={customerInfo.name}
                      onChange={(e) => setCustomerInfo(prev => ({ ...prev, name: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={customerInfo.phone}
                      onChange={(e) => setCustomerInfo(prev => ({ ...prev, phone: e.target.value }))}
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={customerInfo.email}
                    onChange={(e) => setCustomerInfo(prev => ({ ...prev, email: e.target.value }))}
                    required
                  />
                </div>
              </CardContent>
            </Card>

            {/* Order Type */}
            <Card>
              <CardHeader>
                <CardTitle>Order Type</CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup value={orderType} onValueChange={(value) => setOrderType(value as OrderType)}>
                  <div className="flex items-center space-x-2 p-4 border rounded-lg">
                    <RadioGroupItem value={OrderType.DELIVERY} id="delivery" />
                    <Label htmlFor="delivery" className="flex-1 cursor-pointer">
                      <div className="flex items-center gap-2">
                        <Truck className="h-5 w-5" />
                        <div>
                          <div className="font-semibold">Delivery</div>
                          <div className="text-sm text-muted-foreground">Get it delivered to your address</div>
                        </div>
                      </div>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 p-4 border rounded-lg">
                    <RadioGroupItem value={OrderType.PICKUP} id="pickup" />
                    <Label htmlFor="pickup" className="flex-1 cursor-pointer">
                      <div className="flex items-center gap-2">
                        <Package className="h-5 w-5" />
                        <div>
                          <div className="font-semibold">Pickup</div>
                          <div className="text-sm text-muted-foreground">Pick it up from our store</div>
                        </div>
                      </div>
                    </Label>
                  </div>
                </RadioGroup>

                {orderType === OrderType.DELIVERY && (
                  <div className="mt-4 space-y-2">
                    <Label htmlFor="address">Delivery Address *</Label>
                    <Textarea
                      id="address"
                      value={customerInfo.address}
                      onChange={(e) => setCustomerInfo(prev => ({ ...prev, address: e.target.value }))}
                      placeholder="Enter your full delivery address"
                      required
                    />
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card>
              <CardHeader>
                <CardTitle>Payment Method</CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup value={paymentMethod} onValueChange={(value) => setPaymentMethod(value as TransactionType)}>
                  <div className="flex items-center space-x-2 p-4 border rounded-lg">
                    <RadioGroupItem value={TransactionType.GATEWAY} id="gateway" />
                    <Label htmlFor="gateway" className="flex-1 cursor-pointer">
                      <div className="flex items-center gap-2">
                        <CreditCard className="h-5 w-5" />
                        <div>
                          <div className="font-semibold">Pay Online</div>
                          <div className="text-sm text-muted-foreground">Pay securely with card or bank</div>
                        </div>
                      </div>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 p-4 border rounded-lg">
                    <RadioGroupItem value={TransactionType.MANUAL} id="manual" />
                    <Label htmlFor="manual" className="flex-1 cursor-pointer">
                      <div className="flex items-center gap-2">
                        <Package className="h-5 w-5" />
                        <div>
                          <div className="font-semibold">Bank Transfer</div>
                          <div className="text-sm text-muted-foreground">Pay via bank transfer</div>
                        </div>
                      </div>
                    </Label>
                  </div>
                </RadioGroup>

                {paymentMethod === TransactionType.MANUAL && (
                  <div className="mt-4 space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="senderName">Sender Account Name *</Label>
                      <Input
                        id="senderName"
                        value={bankTransferInfo.senderAcctName}
                        onChange={(e) => setBankTransferInfo(prev => ({ ...prev, senderAcctName: e.target.value }))}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="senderAcct">Sender Account Number *</Label>
                      <Input
                        id="senderAcct"
                        value={bankTransferInfo.senderAcctNumber}
                        onChange={(e) => setBankTransferInfo(prev => ({ ...prev, senderAcctNumber: e.target.value }))}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="bankName">Bank Name *</Label>
                      <Input
                        id="bankName"
                        value={bankTransferInfo.bankName}
                        onChange={(e) => setBankTransferInfo(prev => ({ ...prev, bankName: e.target.value }))}
                        required
                      />
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div>
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {enrichedCartItems.map((item) => {
                    const imageUrl = item.product.attributes.images 
                      ? item.product.attributes.images.split(',')[0] 
                      : 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400';
                    
                    return (
                      <div key={item.product.id} className="flex gap-3">
                        <img
                          src={imageUrl}
                          alt={item.product.attributes.name}
                          className="w-16 h-16 rounded object-cover"
                        />
                        <div className="flex-1">
                          <div className="font-medium text-sm">{item.product.attributes.name}</div>
                          <div className="text-sm text-muted-foreground">
                            Qty: {item.quantity} × ${item.price.toFixed(2)}
                          </div>
                        </div>
                        <div className="font-semibold">${item.subtotal.toFixed(2)}</div>
                      </div>
                    );
                  })}
                </div>

                <Separator />

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>${shipping.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax (8%)</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                </div>

                <Separator />

                <div className="flex justify-between font-semibold text-lg">
                  <span>Total</span>
                  <span className="text-primary">${total.toFixed(2)}</span>
                </div>

                <Button
                  className="w-full"
                  size="lg"
                  onClick={handlePlaceOrder}
                  disabled={createOrderMutation.isPending || isLoadingCart}
                >
                  {createOrderMutation.isPending ? 'Processing...' : 'Place Order'}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </UserLayout>
  );
};

export default CheckoutPage;
