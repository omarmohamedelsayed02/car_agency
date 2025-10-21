// app/car/[id]/page.tsx
import React from 'react';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next'; 

import { ALL_CARS } from '../../lib/carDataGenerator'; 
import { Car } from '../../types/car'; 


interface CarDetailsPageProps {
    params: {
        id: string; 
    };
}

const getCarDetails = (id: string): Car | undefined => {
    const carId = parseInt(id, 10);
    if (isNaN(carId)) return undefined;
    
    return ALL_CARS.find(car => car.id === carId);
};


export function generateStaticParams() {
    return ALL_CARS.map(car => ({
        id: car.id.toString(),
    }));
}

export async function generateMetadata({ params }: CarDetailsPageProps): Promise<Metadata> {
    const car = getCarDetails(params.id);

    return {
        title: car ? `${car.brand} ${car.modelYear} ${car.model} | Elite Motors` : 'Car Not Found',
        description: car ? `View details, specs, and purchase this ${car.status} ${car.brand} car.` : 'Details of a specific car.',
    };
}


export default function CarDetailsPage({ params }: CarDetailsPageProps) {
    const car = getCarDetails(params.id);

    if (!car) {
        notFound();
    }

    const discountedPrice = Math.floor(car.price * 0.85);

    return (
        <>
            
            <main className="container mx-auto px-4 py-20 min-h-screen pt-28 bg-gray-50 dark:bg-gray-900 dark:text-white">
                
                <div className="mb-8">
                    <Link href="/cars" className="text-blue-600 dark:text-primary-blue hover:underline">
                        &larr; Back to Inventory
                    </Link>
                    <h1 className="text-4xl font-extrabold mt-2 text-gray-900 dark:text-white">{car.brand} {car.modelYear} {car.model}</h1>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    
                    <div className="lg:col-span-2">
                        <div className="relative h-96 w-full mb-8 rounded-xl shadow-2xl overflow-hidden">
                            <Image
                                src={car.imageUrl}
                                alt={`${car.brand} ${car.model}`}
                                fill
                                objectFit="cover"
                                sizes="(max-width: 1024px) 100vw, 66vw"
                            />
                        </div>

                        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
                            <h2 className="text-2xl font-bold mb-4 border-b pb-2 text-gray-800 dark:text-white">Description</h2>
                            <p className="text-gray-700 dark:text-gray-300">
                                This beautiful {car.brand} {car.model} from {car.modelYear} is a {car.status} arrival with low mileage. 
                                It features a smooth {car.transmission} transmission and is perfect for both city commutes and long road trips. 
                                Full inspection report is available upon request.
                            </p>
                        </div>
                    </div>

                    <div className="lg:col-span-1">
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg sticky top-28">
                            
                            <h3 className="text-2xl font-extrabold text-blue-600 dark:text-primary-blue mb-2">Offer Price</h3>
                            
                            <p className="text-lg line-through text-gray-500 mb-1">
                                Original: ${car.price.toLocaleString()}
                            </p>
                            
                            <p className="text-5xl font-black mb-6 text-blue-600 dark:text-primary-blue">
                                ${discountedPrice.toLocaleString()}
                            </p>
                            
                            <div className="space-y-3 mb-6 text-lg text-gray-700 dark:text-gray-300">
                                <p className="flex justify-between border-b pb-1">
                                    <span className="font-semibold">Year:</span> <span>{car.modelYear}</span>
                                </p>
                                <p className="flex justify-between border-b pb-1">
                                    <span className="font-semibold">Status:</span> <span className={`font-bold ${car.status === 'new' ? 'text-green-500' : 'text-yellow-600'}`}>{car.status.toUpperCase()}</span>
                                </p>
                                <p className="flex justify-between border-b pb-1">
                                    <span className="font-semibold">Mileage:</span> <span>{car.mileage.toLocaleString()} km</span>
                                </p>
                                <p className="flex justify-between pb-1">
                                    <span className="font-semibold">Transmission:</span> <span>{car.transmission}</span>
                                </p>
                            </div>

                           <Link href={`/car/${car.id}/checkout`} passHref>
                                <button
                                    className="w-full bg-green-600 text-white text-xl font-bold py-3 rounded-full hover:bg-green-700 transition duration-300 shadow-lg"
                                >
                                    Complete Purchase
                                </button>
                            </Link>
                            
                            <p className="text-center text-xs text-gray-400 mt-3">Free shipping & 7-day money-back guarantee.</p>
                        </div>
                    </div>
                </div>
            </main>

        </>
    );
}