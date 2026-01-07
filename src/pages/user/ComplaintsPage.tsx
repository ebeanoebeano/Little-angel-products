import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { MessageSquare, Plus, Clock, CheckCircle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import UserLayout from '@/components/layouts/UserLayout';
import { toast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import { complaintApi } from '@/services/api';
import { CreateComplaintDto, Complaint } from '@/types';

const ComplaintsPage = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [newComplaint, setNewComplaint] = useState({
    subject: '',
    message: '',
  });

  const { data: complaints = [], isLoading, error } = useQuery({
    queryKey: ['user-complaints', user?.id],
    queryFn: () => complaintApi.getUserComplaints(user?.id!),
    enabled: !!user?.id,
  });

  const createComplaintMutation = useMutation({
    mutationFn: (data: CreateComplaintDto) => complaintApi.createComplaint(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-complaints'] });
      toast({
        title: 'Complaint submitted',
        description: 'Your complaint has been submitted successfully',
      });
      setNewComplaint({ subject: '', message: '' });
      setIsCreateDialogOpen(false);
    },
    onError: (error: any) => {
      toast({
        title: 'Error',
        description: error?.response?.data?.message || 'Failed to submit complaint',
        variant: 'destructive',
      });
    },
  });

  const handleSubmitComplaint = () => {
    if (!newComplaint.subject.trim() || !newComplaint.message.trim()) {
      toast({
        title: 'Error',
        description: 'Please fill in all fields',
        variant: 'destructive',
      });
      return;
    }

    createComplaintMutation.mutate({
      userId: user?.id!,
      subject: newComplaint.subject,
      message: newComplaint.message,
    });
  };

  const getStatusIcon = (status: Complaint['status']) => {
    switch (status) {
      case 'PENDING':
        return <Clock className="h-4 w-4" />;
      case 'RESOLVED':
        return <CheckCircle className="h-4 w-4" />;
      case 'UNRESOLVED':
        return <X className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  if (isLoading) {
    return (
      <UserLayout>
        <div className="container mx-auto px-4 py-8">
          <div className="space-y-6">
            <Skeleton className="h-8 w-48" />
            <div className="space-y-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-32 w-full" />
              ))}
            </div>
          </div>
        </div>
      </UserLayout>
    );
  }

  if (error) {
    return (
      <UserLayout>
        <div className="container mx-auto px-4 py-8">
          <div className="text-center py-12">
            <h3 className="text-xl font-semibold text-foreground mb-2">Error loading complaints</h3>
            <p className="text-muted-foreground">Please try again later</p>
          </div>
        </div>
      </UserLayout>
    );
  }

  return (
    <UserLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Support & Complaints</h1>
            <p className="text-muted-foreground">Manage your support requests and complaints</p>
          </div>
          
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                New Complaint
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Submit a Complaint</DialogTitle>
              </DialogHeader>
              
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input
                    id="subject"
                    value={newComplaint.subject}
                    onChange={(e) => setNewComplaint({ ...newComplaint, subject: e.target.value })}
                    placeholder="Brief description of your issue"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    value={newComplaint.message}
                    onChange={(e) => setNewComplaint({ ...newComplaint, message: e.target.value })}
                    placeholder="Provide detailed information about your complaint"
                    rows={4}
                  />
                </div>

                <div className="flex justify-end gap-2">
                  <Button
                    variant="outline"
                    onClick={() => setIsCreateDialogOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button 
                    onClick={handleSubmitComplaint}
                    disabled={createComplaintMutation.isPending}
                  >
                    {createComplaintMutation.isPending ? 'Submitting...' : 'Submit Complaint'}
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="space-y-4">
          {complaints.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <MessageSquare className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No complaints yet</h3>
                <p className="text-muted-foreground text-center mb-4">
                  You haven't submitted any complaints. If you have any issues, feel free to reach out.
                </p>
              </CardContent>
            </Card>
          ) : (
            complaints.map((complaint) => (
              <Card key={complaint.id}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <div>
                    <CardTitle className="text-base">{complaint.subject}</CardTitle>
                    <p className="text-sm text-muted-foreground">
                      Submitted on {new Date(complaint.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <Badge
                    variant={
                      complaint.status === 'RESOLVED' ? 'default' :
                      complaint.status === 'UNRESOLVED' ? 'destructive' : 'outline'
                    }
                    className="flex items-center gap-1"
                  >
                    {getStatusIcon(complaint.status)}
                    {complaint.status}
                  </Badge>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{complaint.message}</p>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>Last updated: {new Date(complaint.updatedAt).toLocaleDateString()}</span>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </UserLayout>
  );
};

export default ComplaintsPage;