// app/components/Navbar.tsx
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';


export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const isScrolled = window.scrollY > 50;
            setScrolled(isScrolled);
        };

        window.addEventListener('scroll', handleScroll);
        
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navbarClasses = `
        fixed top-0 left-0 w-full z-50 transition-all duration-300 ease-in-out py-4
        ${scrolled 
            ? 'bg-gray-900 shadow-md' 
            : 'bg-transparent' 
        }
    `;

    const linkClasses = `
        text-white hover:text-primary-blue transition duration-300 mx-2 font-medium text-lg
    `;
    

    return (
        <nav className={navbarClasses}>
            <div className="container mx-auto px-4 flex justify-between items-center">
                
                <Link href="/" className="flex items-center space-x-2">
                    <Image 
                        src="/logo.png" 
                        alt="Elite Motors Logo" 
                        width={60} 
                        height={40} 
                        className="rounded-full object-cover"
                    />

                </Link>

                <div className="flex items-center space-x-6">
                    <Link href="/" className={linkClasses}>Home</Link>
                    <Link href="/cars" className={linkClasses}>Inventory</Link>
                    <Link href="/#why-choose-us" className={linkClasses}>About</Link>
                    <Link href="/#footer" className={linkClasses}>Contact</Link>

                </div>
            </div>
        </nav>
    );
}