// app/components/Footer.tsx
import React from 'react';
import Link from 'next/link';

export default function Footer() {
    return (
        <footer id="footer" className="bg-gray-900 dark:bg-black text-white py-12">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    
                    <div>
                        <h6 className="text-xl font-bold mb-4 text-primary-blue">Elite Motors</h6>
                        <p className="text-gray-400 text-sm">
                            Your trusted partner for buying and selling premium vehicles. We offer quality, trust, and the best deals.
                        </p>
                    </div>

                    <div>
                        <h6 className="text-xl font-bold mb-4">Quick Links</h6>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><Link href="/" className="hover:text-primary-blue transition duration-300">Home</Link></li>
                            <li><Link href="/cars" className="hover:text-primary-blue transition duration-300">Browse Cars</Link></li>
                            <li><Link href="/#why-choose-us" className="hover:text-primary-blue transition duration-300">Why Choose Us?</Link></li>
                            <li><Link href="/#footer" className="hover:text-primary-blue transition duration-300">Contact Us</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h6 className="text-xl font-bold mb-4">Contact Info</h6>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li className="flex items-start">
                                <i className="fas fa-home mt-1 mr-3 text-primary-blue"></i>
                                <span>123 Car Street, Automaton City, USA</span>
                            </li>
                            <li className="flex items-start">
                                <i className="fas fa-envelope mt-1 mr-3 text-primary-blue"></i>
                                <span>info@elitemotors.com</span>
                            </li>
                            <li className="flex items-start">
                                <i className="fas fa-phone mt-1 mr-3 text-primary-blue"></i>
                                <span>+ 01 234 567 88</span>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h6 className="text-xl font-bold mb-4">Follow Us</h6>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-primary-blue transition duration-300 text-2xl" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
                            <a href="#" className="text-gray-400 hover:text-primary-blue transition duration-300 text-2xl" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
                            <a href="#" className="text-gray-400 hover:text-primary-blue transition duration-300 text-2xl" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
                            <a href="#" className="text-gray-400 hover:text-primary-blue transition duration-300 text-2xl" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-500">
                    &copy; {new Date().getFullYear()} Elite Motors. All Rights Reserved.
                </div>
            </div>
        </footer>
    );
}