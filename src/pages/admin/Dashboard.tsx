import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, ShoppingBag, DollarSign, AlertCircle } from 'lucide-react';
import { orderApi, userApi, complaintApi } from '@/services/api';
import { CustomOrder, User, Complaint } from '@/types';
import AdminLayout from '@/components/layouts/AdminLayout';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const navigate = useNavigate();

  const { data: orders = [] } = useQuery({
    queryKey: ['admin-orders'],
    queryFn: () => orderApi.getOrders(),
  });

  const { data: users = [] } = useQuery({
    queryKey: ['admin-users'],
    queryFn: () => userApi.getAllUsers(),
  });

  const { data: complaints = [] } = useQuery({
    queryKey: ['admin-complaints'],
    queryFn: () => complaintApi.getComplaints(),
  });

  // Calculate dashboard stats
  const stats = React.useMemo(() => {
    if (!orders.length) return { totalRevenue: 0, completedOrders: [], pendingOrders: [], totalUsers: 0 };

    // Calculate stats from successful/completed orders
    const completedOrders = orders.filter((order: CustomOrder) => order.status === 'DELIVERED');
    const totalRevenue = completedOrders.reduce((sum: number, order: CustomOrder) => sum + order.total, 0);
    const pendingOrders = orders.filter((order: CustomOrder) => order.status === 'PENDING');
    const totalUsers = users.length;

    // Get top selling products from order items
    const productSales: Record<string, { productName: string; totalSold: number }> = {};
    orders.forEach((order: CustomOrder) => {
      order.orderItems?.forEach((item: any) => {
        if (productSales[item.productId]) {
          productSales[item.productId].totalSold += item.quantity;
        } else {
          productSales[item.productId] = {
            productName: item.productName || 'Unknown',
            totalSold: item.quantity
          };
        }
      });
    });

    const topProducts = Object.values(productSales)
      .sort((a, b) => b.totalSold - a.totalSold)
      .slice(0, 5);

    return {
      totalRevenue,
      completedOrders,
      pendingOrders,
      totalUsers,
      topProducts
    };
  }, [orders, users]);

  const recentOrders = orders.slice(0, 5);
  const pendingComplaints = complaints.filter((complaint: Complaint) => complaint.status === 'PENDING');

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
    <AdminLayout>
      <div className="space-y-6 backdrop-blur-sm bg-white/40 rounded-2xl p-8 shadow-xl">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Dashboard Overview</h1>
          <p className="text-muted-foreground">Welcome back! Here's what's happening with your store.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="backdrop-blur-md bg-white/80 border-primary/20 shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${stats.totalRevenue.toFixed(2)}</div>
              <p className="text-xs text-muted-foreground">
                From {stats.completedOrders.length} completed orders
              </p>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-md bg-white/80 border-primary/20 shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalUsers}</div>
              <p className="text-xs text-muted-foreground">
                Registered customers
              </p>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-md bg-white/80 border-primary/20 shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Orders</CardTitle>
              <ShoppingBag className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.pendingOrders.length}</div>
              <p className="text-xs text-muted-foreground">
                Awaiting processing
              </p>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-md bg-white/80 border-primary/20 shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Complaints</CardTitle>
              <AlertCircle className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{pendingComplaints.length}</div>
              <p className="text-xs text-muted-foreground">
                Need attention
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Orders */}
          <Card className="backdrop-blur-md bg-white/80 border-primary/20 shadow-lg">
            <CardHeader>
              <CardTitle className="text-primary">Recent Orders</CardTitle>
            </CardHeader>
            <CardContent>
               <div className="space-y-4">
                 {recentOrders.map((order) => (
                   <div 
                     key={order.id} 
                     className="flex items-center justify-between cursor-pointer hover:bg-muted/50 p-2 rounded"
                     onClick={() => navigate(`/admin/orders/${order.id}`)}
                   >
                     <div>
                       <p className="font-medium">{order.customerName}</p>
                       <p className="text-sm text-muted-foreground">Order #{order.id}</p>
                     </div>
                     <div className="text-right">
                       <p className="font-medium">${order.total.toFixed(2)}</p>
                       <Badge variant={getStatusVariant(order.status) as any} className="text-xs">
                         {order.status.toLowerCase()}
                       </Badge>
                     </div>
                   </div>
                 ))}
               </div>
            </CardContent>
          </Card>

          {/* Top Products */}
          <Card className="backdrop-blur-md bg-white/80 border-primary/20 shadow-lg">
            <CardHeader>
              <CardTitle className="text-primary">Top Selling Products</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {stats.topProducts?.map((item: any, index: number) => (
                  <div key={index} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{item.productName}</p>
                    </div>
                    <Badge variant="secondary">
                      {item.totalSold} sold
                    </Badge>
                  </div>
                ))}
                {(!stats.topProducts || stats.topProducts.length === 0) && (
                  <p className="text-muted-foreground text-sm">No sales data available</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;