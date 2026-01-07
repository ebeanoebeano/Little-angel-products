import React, { createContext, useContext, useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';
import { authApi, userApi, adminApi } from '@/services/api';
import { User, Admin, LoginDto, AuthResponse } from '@/types';
import { toast } from '@/hooks/use-toast';

interface DecodedToken {
  id: string;
  type?: 'user' | 'admin';
  role?: 'user' | 'admin';
  exp: number;
}

interface AuthContextType {
  user: User | null;
  admin: Admin | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (credentials: LoginDto, isAdmin?: boolean) => Promise<void>;
  logout: () => void;
  getToken: () => string | null;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [admin, setAdmin] = useState<Admin | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load token from storage on mount
  useEffect(() => {
    const storedToken = localStorage.getItem('app_token');
    if (storedToken) {
      try {
        const decoded: DecodedToken = jwtDecode(storedToken);
        
        // Check if token is expired
        if (decoded.exp * 1000 > Date.now()) {
          setToken(storedToken);
          // Fetch appropriate user/admin details based on token type or role
          const isAdmin = decoded.type === 'admin' || decoded.role === 'admin';
          if (isAdmin) {
            fetchAdminDetails(decoded.id);
          } else {
            fetchUserDetails(decoded.id);
          }
        } else {
          localStorage.removeItem('app_token');
        }
      } catch (error) {
        console.error('Invalid token:', error);
        localStorage.removeItem('app_token');
      }
    }
    setIsLoading(false);
  }, []);

  const fetchUserDetails = async (userId: string) => {
    try {
      const userData = await userApi.getProfile(userId);
      setUser(userData);
      setAdmin(null);
    } catch (error) {
      console.error('Failed to fetch user details:', error);
      // If fetching fails, clear the invalid token
      localStorage.removeItem('app_token');
      setToken(null);
    }
  };

  const fetchAdminDetails = async (adminId: string) => {
    try {
      // We need to get admin details from the admin list since there's no getAdmin(id) endpoint
      const adminData = await adminApi.getAdmin(adminId);
      if (adminData) {
        setAdmin(adminData);
        setUser(null);
      } else {
        throw new Error('Admin not found');
      }
    } catch (error) {
      console.error('Failed to fetch admin details:', error);
      // If fetching fails, clear the invalid token
      localStorage.removeItem('app_token');
      setToken(null);
    }
  };

  const login = async (credentials: LoginDto, isAdmin: boolean = false) => {
    try {
      setIsLoading(true);
      const response = isAdmin 
        ? await authApi.loginAdmin(credentials)
        : await authApi.loginUser(credentials);
      
      const { token, user: userData, admin: adminData } = response;
      const decoded: DecodedToken = jwtDecode(token);
      
      setToken(token);
      if (isAdmin && adminData) {
        setAdmin(adminData);
        setUser(null);
      } else if (userData) {
        setUser(userData);
        setAdmin(null);
      }
      localStorage.setItem('app_token', token);
      
      toast({
        title: 'Success',
        description: 'Logged in successfully!',
      });
      
      // Auto redirect after login
      if (isAdmin && adminData) {
        window.location.href = '/admin/dashboard';
      } else if (!isAdmin && userData) {
        window.location.href = '/user/dashboard';
      }
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error?.response?.data?.message || 'Login failed',
        variant: 'destructive',
      });
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setAdmin(null);
    setToken(null);
    localStorage.removeItem('app_token');
    
    toast({
      title: 'Success',
      description: 'Logged out successfully!',
    });
  };

  const getToken = () => token;

  const refreshUser = async () => {
    if (user?.id) {
      await fetchUserDetails(user.id);
    }
  };

  const isAuthenticated = !!token && (!!user || !!admin);
  const isAdmin = !!admin;

  const value: AuthContextType = {
    user,
    admin,
    token,
    isLoading,
    isAuthenticated,
    isAdmin,
    login,
    logout,
    getToken,
    refreshUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
