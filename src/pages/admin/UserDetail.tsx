import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, Trash2, Eye, User, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AdminLayout from '@/components/layouts/AdminLayout';
import { toast } from '@/hooks/use-toast';
import { userApi, orderApi, transactionApi } from '@/services/api';
import { User as UserType, CustomOrder } from '@/types';

const UserDetailAdmin = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: user, isLoading } = useQuery({
    queryKey: ['admin-user', id],
    queryFn: () => userApi.getProfile(id!),
    enabled: !!id,
  });

  const { data: userOrders = [] } = useQuery({
    queryKey: ['user-orders', id],
    queryFn: () => orderApi.getUserOrders(),
    enabled: !!id,
  });

  const { data: userTransactions = [] } = useQuery({
    queryKey: ['user-transactions', id],
    queryFn: async () => {
      const allTransactions = await transactionApi.getTransactions();
      // Filter transactions by user ID through orders
      const userOrderIds = userOrders.map((order: CustomOrder) => order.id);
      return allTransactions.filter((transaction: any) => 
        userOrderIds.includes(transaction.customOrderId)
      );
    },
    enabled: !!id && userOrders.length > 0,
  });

  const deleteUserMutation = useMutation({
    mutationFn: async () => {
      // Note: Add proper user deletion API endpoint
      throw new Error('User deletion not implemented');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-users'] });
      toast({
        title: 'Success',
        description: 'User deleted successfully',
      });
      navigate('/admin/users');
    },
    onError: (error: any) => {
      toast({
        title: 'Error',
        description: error?.message || 'Failed to delete user',
        variant: 'destructive',
      });
    },
  });

  const handleDeleteUser = () => {
    if (confirm(`Are you sure you want to delete user "${user?.name}"? This action cannot be undone.`)) {
      deleteUserMutation.mutate();
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'PENDING':
        return 'secondary';
      case 'PROCESSING':
        return 'default';
      case 'SHIPPED':
        return 'default';
      case 'DELIVERED':
        return 'secondary';
      case 'CANCELLED':
        return 'destructive';
      default:
        return 'secondary';
    }
  };

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p>Loading user...</p>
          </div>
        </div>
      </AdminLayout>
    );
  }

  if (!user) {
    return (
      <AdminLayout>
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold text-foreground mb-4">User not found</h2>
          <Button onClick={() => navigate('/admin/users')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Users
          </Button>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate('/admin/users')}
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div className="flex items-center space-x-3">
              <Avatar className="h-12 w-12">
                <AvatarImage src={user.imageUrl || undefined} alt={user.name} />
                <AvatarFallback>
                  {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-3xl font-bold text-foreground">{user.name}</h1>
                <p className="text-muted-foreground">User details and management</p>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Badge 
              variant="secondary"
              className="flex items-center gap-1"
            >
              <User className="h-3 w-3" />
              Customer
            </Badge>
            <Button
              variant="destructive"
              onClick={handleDeleteUser}
              disabled={true}
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Delete User (Not Available)
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* User Information */}
          <Card>
            <CardHeader>
              <CardTitle>User Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-muted-foreground">Name</Label>
                <p className="font-medium">{user.name}</p>
              </div>
              
              <div>
                <Label className="text-muted-foreground">Email</Label>
                <div className="flex items-center gap-2">
                  <p className="font-medium">{user.email}</p>
                  {user.isEmailVerified && (
                    <Badge variant="secondary" className="text-xs">Verified</Badge>
                  )}
                </div>
              </div>
              
              {user.phone && (
                <div>
                  <Label className="text-muted-foreground">Phone</Label>
                  <p className="font-medium">{user.phone}</p>
                </div>
              )}
              
              {user.address && (
                <div>
                  <Label className="text-muted-foreground">Address</Label>
                  <p className="text-sm">{user.address}</p>
                </div>
              )}
              
              {user.gender && (
                <div>
                  <Label className="text-muted-foreground">Gender</Label>
                  <p className="font-medium">{user.gender}</p>
                </div>
              )}
              
              <div>
                <Label className="text-muted-foreground">Joined</Label>
                <p className="text-sm">{formatDate(user.createdAt)}</p>
              </div>
              
              <div>
                <Label className="text-muted-foreground">Last Updated</Label>
                <p className="text-sm">{formatDate(user.updatedAt)}</p>
              </div>
            </CardContent>
          </Card>

          {/* User Statistics */}
          <Card>
            <CardHeader>
              <CardTitle>User Statistics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-muted rounded-lg">
                  <p className="text-2xl font-bold text-primary">{userOrders.length}</p>
                  <p className="text-sm text-muted-foreground">Total Orders</p>
                </div>
                <div className="text-center p-4 bg-muted rounded-lg">
                  <p className="text-2xl font-bold text-primary">
                    ${userOrders.reduce((sum, order) => sum + order.total, 0).toFixed(2)}
                  </p>
                  <p className="text-sm text-muted-foreground">Total Spent</p>
                </div>
                <div className="text-center p-4 bg-muted rounded-lg">
                  <p className="text-2xl font-bold text-primary">{userTransactions.length}</p>
                  <p className="text-sm text-muted-foreground">Transactions</p>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label className="text-muted-foreground">Recent Activity</Label>
                {userOrders.length > 0 ? (
                  <div className="space-y-1">
                    <p className="text-sm">Last order: {formatDate(userOrders[0]?.createdAt)}</p>
                    <p className="text-sm text-muted-foreground">
                      Most recent: ${userOrders[0]?.total?.toFixed(2)}
                    </p>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">No orders yet</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* User Orders */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>User Orders ({userOrders.length})</CardTitle>
            </CardHeader>
          <CardContent>
            {userOrders.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {userOrders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium">#{order.id}</TableCell>
                      <TableCell className="text-sm">
                        {formatDate(order.createdAt)}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{order.type}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getStatusVariant(order.status) as any}>
                          {order.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-medium">
                        ${order.total.toFixed(2)}
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => navigate(`/admin/orders/${order.id}`)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground">No orders found for this user</p>
              </div>
            )}
            </CardContent>
          </Card>

          {/* User Transactions */}
          <Card>
            <CardHeader>
              <CardTitle>User Transactions ({userTransactions.length})</CardTitle>
            </CardHeader>
            <CardContent>
              {userTransactions.length > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Reference</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {userTransactions.map((transaction: any) => (
                      <TableRow key={transaction.id}>
                        <TableCell className="font-medium">
                          #{transaction.reference}
                        </TableCell>
                        <TableCell className="font-medium">
                          ${transaction.amount.toFixed(2)}
                        </TableCell>
                        <TableCell>
                          <Badge variant={
                            transaction.status === 'SUCCESS' ? 'default' :
                            transaction.status === 'FAILED' ? 'destructive' : 'secondary'
                          }>
                            {transaction.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm">
                          {formatDate(transaction.createdAt)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">No transactions found for this user</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
};

export default UserDetailAdmin;