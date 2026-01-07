import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShoppingBag, DollarSign, Package, AlertCircle, Plus, Eye } from 'lucide-react';
import { orderApi, complaintApi } from '@/services/api';
import { CustomOrder, Complaint } from '@/types';
import UserLayout from '@/components/layouts/UserLayout';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

const UserDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const { data: userOrders = [] } = useQuery({
    queryKey: ['user-orders', user?.id],
    queryFn: () => orderApi.getUserOrders(),
    enabled: !!user?.id,
  });

  const { data: userComplaints = [] } = useQuery({
    queryKey: ['user-complaints', user?.id],
    queryFn: () => user?.id ? complaintApi.getUserComplaints(user.id) : Promise.resolve([]),
    enabled: !!user?.id,
  });

  const stats = React.useMemo(() => {
    const totalSpent = userOrders.reduce((sum: number, order: CustomOrder) => sum + order.total, 0);
    const completedOrders = userOrders.filter((order: CustomOrder) => order.status === 'DELIVERED');
    const pendingOrders = userOrders.filter((order: CustomOrder) => order.status === 'PENDING');
    const activeComplaints = userComplaints.filter((complaint: Complaint) => complaint.status === 'PENDING');

    return {
      totalOrders: userOrders.length,
      totalSpent,
      completedOrders: completedOrders.length,
      pendingOrders: pendingOrders.length,
      activeComplaints: activeComplaints.length
    };
  }, [userOrders, userComplaints]);

  const recentOrders = userOrders.slice(0, 3);
  
  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'DELIVERED': return 'success';
      case 'PROCESSING': return 'default';
      case 'SHIPPED': return 'default';
      case 'PENDING': return 'secondary';
      case 'CANCELLED': return 'destructive';
      default: return 'default';
    }
  };

  return (
    <UserLayout>
      <div className="space-y-6 backdrop-blur-sm bg-white/40 rounded-2xl p-8 shadow-xl">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, {user?.name}! Here's your account overview.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="backdrop-blur-md bg-white/80 border-primary/20 shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
              <ShoppingBag className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalOrders}</div>
              <p className="text-xs text-muted-foreground">
                {stats.completedOrders} completed
              </p>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-md bg-white/80 border-primary/20 shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
              <DollarSign className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${stats.totalSpent.toFixed(2)}</div>
              <p className="text-xs text-muted-foreground">
                Across all orders
              </p>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-md bg-white/80 border-primary/20 shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Orders</CardTitle>
              <Package className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.pendingOrders}</div>
              <p className="text-xs text-muted-foreground">
                Awaiting processing
              </p>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-md bg-white/80 border-primary/20 shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Complaints</CardTitle>
              <AlertCircle className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeComplaints}</div>
              <p className="text-xs text-muted-foreground">
                Pending resolution
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Orders */}
          <Card className="backdrop-blur-md bg-white/80 border-primary/20 shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-primary">Recent Orders</CardTitle>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => navigate('/user/orders')}
              >
                <Eye className="h-4 w-4 mr-2" />
                View All
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentOrders.length > 0 ? (
                  recentOrders.map((order) => (
                    <div 
                      key={order.id} 
                      className="flex items-center justify-between cursor-pointer hover:bg-muted/50 p-2 rounded"
                      onClick={() => navigate('/user/orders')}
                    >
                      <div>
                        <p className="font-medium">Order #{order.id.slice(0, 8)}</p>
                        <p className="text-sm text-muted-foreground">{order.customerName}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-semibold">${order.total.toFixed(2)}</p>
                        <Badge variant={getStatusVariant(order.status) as any} className="text-xs">
                          {order.status.toLowerCase()}
                        </Badge>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-muted-foreground text-sm">No orders yet</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="backdrop-blur-md bg-white/80 border-primary/20 shadow-lg">
            <CardHeader>
              <CardTitle className="text-primary">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Button 
                  className="w-full justify-start" 
                  variant="outline"
                  onClick={() => navigate('/products')}
                >
                  <ShoppingBag className="h-4 w-4 mr-2" />
                  Browse Products
                </Button>
                
                <Button 
                  className="w-full justify-start" 
                  variant="outline"
                  onClick={() => navigate('/user/orders')}
                >
                  <Package className="h-4 w-4 mr-2" />
                  View My Orders
                </Button>
                
                <Button 
                  className="w-full justify-start" 
                  variant="outline"
                  onClick={() => navigate('/user/complaints')}
                >
                  <AlertCircle className="h-4 w-4 mr-2" />
                  My Complaints
                </Button>

                <Button 
                  className="w-full justify-start" 
                  variant="outline"
                  onClick={() => navigate('/user/complaints')}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Submit Complaint
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </UserLayout>
  );
};

export default UserDashboard;