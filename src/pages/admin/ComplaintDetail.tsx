import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, MessageSquare, User, Calendar, Mail, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import AdminLayout from '@/components/layouts/AdminLayout';
import { toast } from '@/hooks/use-toast';
import { complaintApi } from '@/services/api';
import { Complaint } from '@/types';
import { useNavigate, useParams } from 'react-router-dom';

const ComplaintDetailAdmin = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const queryClient = useQueryClient();

  const { data: complaint, isLoading } = useQuery({
    queryKey: ['admin-complaint', id],
    queryFn: () => complaintApi.getComplaint(id!),
    enabled: !!id,
  });

  const updateComplaintMutation = useMutation({
    mutationFn: ({ complaintId, status }: { complaintId: string; status: 'PENDING' | 'RESOLVED' | 'UNRESOLVED' }) => 
      complaintApi.updateComplaint(complaintId, { status }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-complaint', id] });
      queryClient.invalidateQueries({ queryKey: ['admin-complaints'] });
      toast({
        title: 'Success',
        description: 'Complaint status updated successfully!',
      });
    },
    onError: (error: any) => {
      toast({
        title: 'Error',
        description: error?.response?.data?.message || 'Failed to update complaint status',
        variant: 'destructive',
      });
    },
  });

  const handleStatusUpdate = (newStatus: 'PENDING' | 'RESOLVED' | 'UNRESOLVED') => {
    if (complaint) {
      updateComplaintMutation.mutate({ complaintId: complaint.id, status: newStatus });
    }
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'RESOLVED': return 'success';
      case 'UNRESOLVED': return 'destructive';
      case 'PENDING': return 'secondary';
      default: return 'default';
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

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary mx-auto"></div>
            <p className="text-muted-foreground mt-4">Loading complaint details...</p>
          </div>
        </div>
      </AdminLayout>
    );
  }

  if (!complaint) {
    return (
      <AdminLayout>
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold mb-4">Complaint not found</h2>
          <p className="text-muted-foreground mb-6">The complaint you're looking for doesn't exist.</p>
          <Button onClick={() => navigate('/admin/complaints')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Complaints
          </Button>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => navigate('/admin/complaints')}
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Complaint Details</h1>
              <p className="text-muted-foreground">Submitted on {formatDate(complaint.createdAt)}</p>
            </div>
          </div>
          
          <Badge variant={getStatusVariant(complaint.status) as any} className="text-sm px-3 py-1">
            {complaint.status}
          </Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Complaint Details */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                Complaint Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label className="text-base font-semibold">Subject</Label>
                <p className="mt-1 text-lg">{complaint.subject}</p>
              </div>
              
              <div>
                <Label className="text-base font-semibold">Message</Label>
                <div className="mt-2 p-4 bg-muted/50 rounded-lg">
                  <p className="whitespace-pre-wrap">{complaint.message}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div>
                  <Label className="text-base font-semibold">Status</Label>
                  <div className="mt-2">
                    <Select 
                      value={complaint.status} 
                      onValueChange={handleStatusUpdate}
                      disabled={updateComplaintMutation.isPending}
                    >
                      <SelectTrigger className="w-48">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="PENDING">Pending</SelectItem>
                        <SelectItem value="RESOLVED">Resolved</SelectItem>
                        <SelectItem value="UNRESOLVED">Unresolved</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t">
                <div className="flex items-center gap-3">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Submitted</p>
                    <p className="font-medium">{formatDate(complaint.createdAt)}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Last Updated</p>
                    <p className="font-medium">{formatDate(complaint.updatedAt)}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Customer Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Customer Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3 pb-4">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={complaint.user?.imageUrl} alt={complaint.user?.name} />
                  <AvatarFallback>
                    {complaint.user?.name?.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">{complaint.user?.name}</p>
                  <p className="text-sm text-muted-foreground">Customer</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-medium">{complaint.user?.email}</p>
                  </div>
                </div>
                
                {complaint.user?.phone && (
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Phone</p>
                      <p className="font-medium">{complaint.user.phone}</p>
                    </div>
                  </div>
                )}
                
                <div className="flex items-center gap-3">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Member Since</p>
                    <p className="font-medium">{formatDate(complaint.user?.createdAt || '')}</p>
                  </div>
                </div>
              </div>
              
              <div className="pt-4 border-t">
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => navigate(`/admin/users/${complaint.user?.id}`)}
                >
                  View User Profile
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
};

export default ComplaintDetailAdmin;