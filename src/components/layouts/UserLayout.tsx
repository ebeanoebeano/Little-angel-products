import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

interface UserLayoutProps {
  children: React.ReactNode;
}

const UserLayout: React.FC<UserLayoutProps> = ({ children }) => {
  return (
    <div className="page-background">
      <Navbar />
      
      <main className="flex-1 relative z-10 container mx-auto px-4 py-8">
        {children}
      </main>

      <Footer />
    </div>
  );
};

export default UserLayout;