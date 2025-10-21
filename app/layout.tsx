// app/layout.tsx
import React from 'react';
import type { Metadata } from 'next';
import './globals.css'; 
import Navbar from './components/Navbar';
import Footer from './components/Footer';

export const metadata: Metadata = {
    title: 'Elite Motors - Find Your Next Ride',
    description: 'Explore the best deals on new and used cars.',
    icons:{
      icon:"/logo.png",
    },
    
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <head>
              
                <link 
                    href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" 
                    rel="stylesheet" 
                />
                
                <link 
                    rel="stylesheet" 
                    href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" 
                />
                
            </head>
            <body className="font-sans antialiased bg-gray-50">
                {children}
                            <Navbar />
                            <Footer />
                
            </body>
        </html>
    );
}