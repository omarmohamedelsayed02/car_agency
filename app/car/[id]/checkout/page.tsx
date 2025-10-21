// app/car/[id]/checkout/page.tsx
'use client'; 

import React, { useState, FormEvent } from 'react';
import { notFound, useRouter } from 'next/navigation';
import Link from 'next/link';

import { ALL_CARS } from '../../../lib/carDataGenerator'; 
import { Car } from '../../../types/car'; 

const getCarDetails = (id: string): Car | undefined => {
    const car = ALL_CARS.find(c => c.id.toString() === id);
    return car;
};

interface CheckoutPageProps {
    params: {
        id: string; 
    };
}

export default function CheckoutPage({ params }: CheckoutPageProps) {
    const carId = params.id;
    const car = getCarDetails(carId);
    
    const [step, setStep] = useState<'form' | 'loading' | 'success'>('form');

    if (!car) {
        notFound();
    }

    const discountedPrice = Math.floor(car.price * 0.85);

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        setStep('loading');
        
        setTimeout(() => {
            setStep('success');
        }, 3000);
    };

    if (step === 'success') {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
                <div className="bg-white dark:bg-gray-800 p-10 rounded-xl shadow-2xl text-center max-w-lg w-full">
                    <i className="fas fa-check-circle text-green-500 text-6xl mb-6 animate-pulse"></i>
                    <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">Purchase Complete!</h1>
                    <p className="text-gray-700 dark:text-gray-300 text-lg mb-8">
                        Congratulations! Your order for the **{car.brand} {car.modelYear} {car.model}** has been successfully placed.
                    </p>
                    
                    <Link href="/" passHref>
                        <button className="w-full bg-blue-600 text-white text-xl font-bold py-3 rounded-full hover:bg-blue-700 transition duration-300 shadow-lg">
                            <i className="fas fa-home me-2"></i> Back to Home Page
                        </button>
                    </Link>
                </div>
            </div>
        );
    }
    
    if (step === 'loading') {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
                <div className="text-center">
                    <i className="fas fa-spinner fa-spin text-blue-600 dark:text-primary-blue text-5xl mb-4"></i>
                    <p className="text-xl font-semibold text-gray-800 dark:text-gray-200">Processing your purchase...</p>
                </div>
            </div>
        );
    }


    return (
        <main className="container mx-auto px-4 py-20 min-h-screen pt-28 bg-gray-50 dark:bg-gray-900 dark:text-white">
            <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-10 text-center">Complete Your Purchase</h1>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                
                <div className="lg:col-span-2 bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg">
                    <h2 className="text-2xl font-bold mb-6 border-b pb-2 text-gray-800 dark:text-white">Buyer Information</h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Full Name</label>
                                <input type="text" id="fullName" required className="mt-1 block w-full border border-gray-300 dark:border-gray-600 rounded-md shadow-sm p-3 dark:bg-gray-700 dark:text-white focus:ring-blue-500 focus:border-blue-500"/>
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email Address</label>
                                <input type="email" id="email" required className="mt-1 block w-full border border-gray-300 dark:border-gray-600 rounded-md shadow-sm p-3 dark:bg-gray-700 dark:text-white focus:ring-blue-500 focus:border-blue-500"/>
                            </div>
                        </div>
                        <div>
                            <label htmlFor="address" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Delivery Address</label>
                            <input type="text" id="address" required className="mt-1 block w-full border border-gray-300 dark:border-gray-600 rounded-md shadow-sm p-3 dark:bg-gray-700 dark:text-white focus:ring-blue-500 focus:border-blue-500"/>
                        </div>

                        <h2 className="text-2xl font-bold mb-6 border-b pb-2 pt-4 text-gray-800 dark:text-white">Payment Details</h2>

                        <div>
                            <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Card Number</label>
                            <input type="text" id="cardNumber" required className="mt-1 block w-full border border-gray-300 dark:border-gray-600 rounded-md shadow-sm p-3 dark:bg-gray-700 dark:text-white focus:ring-blue-500 focus:border-blue-500" placeholder="XXXX XXXX XXXX XXXX"/>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-blue-600 text-white text-xl font-bold py-3 rounded-full hover:bg-blue-700 transition duration-300 shadow-lg mt-6"
                        >
                            <i className="fas fa-lock me-2"></i> Submit Purchase
                        </button>
                    </form>
                </div>
                
                <div className="lg:col-span-1">
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg sticky top-28">
                        <h2 className="text-2xl font-bold mb-4 border-b pb-2 text-gray-800 dark:text-white">Order Summary</h2>
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-lg font-semibold text-gray-700 dark:text-gray-300">{car.brand} {car.model}</span>
                            <span className="text-lg font-extrabold text-blue-600 dark:text-primary-blue">${discountedPrice.toLocaleString()}</span>
                        </div>
                        <div className="border-t pt-4">
                            <div className="flex justify-between items-center text-xl font-bold">
                                <span>Total Payable</span>
                                <span className="text-green-600 dark:text-green-400">${discountedPrice.toLocaleString()}</span>
                            </div>
                        </div>
                        <p className="text-center text-xs text-gray-400 mt-3">All taxes and fees included.</p>
                    </div>
                </div>
            </div>
            
            <div className="text-center mt-8">
                <Link href={`/car/${carId}`} className="text-blue-600 dark:text-primary-blue hover:underline text-lg">
                    &larr; Go back to car details
                </Link>
            </div>
        </main>
    );
}