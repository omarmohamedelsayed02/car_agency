// app/page.tsx 

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getFeaturedCars } from './lib/carDataGenerator'; 
import { Car } from './types/car'; 


interface FeaturedCarCardProps {
    car: Car;
    index: number; 
}

const FeaturedCarCard: React.FC<FeaturedCarCardProps> = ({ car, index }) => {
    const discountedPrice = Math.floor(car.price * 0.85);

    const delayClass = index === 1 ? 'delay-100' : index === 2 ? 'delay-200' : 'delay-0';

    return (
        <div 
            className={`w-full md:w-1/2 lg:w-1/3 p-4 animate-slide-in-slow ${delayClass}`}
        >
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 overflow-hidden group">
                

                <div className="relative h-64 overflow-hidden">
                    <Image 
                        src={car.imageUrl} 
                        alt={`${car.brand} ${car.model}`} 
                        fill
                        objectFit="cover"
                        className="rounded-t-xl transition duration-500 group-hover:scale-110"
                        sizes="(max-width: 768px) 100vw, 33vw"
                    />
                </div>
                
                <div className="p-6">
                    <h5 className="text-xl font-bold text-gray-900 dark:text-white mb-1">{car.brand} {car.modelYear}</h5>
                    
                    <p className="text-sm line-through text-gray-500 mb-1">${car.price.toLocaleString()}</p>
                    
                    <p className="text-2xl font-extrabold text-primary-blue mb-4">${discountedPrice.toLocaleString()}</p>
                    
                    <div className="w-full">
                        <Link 
                            href={`/car/${car.id}`} 
                            className="block text-center bg-primary-blue text-white py-2 rounded-full text-sm font-semibold hover:bg-blue-700 transition duration-300"
                        >
                            View Details
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};


export default function Home() {
    const FEATURED_CARS = getFeaturedCars();
    const heroVideoPath = "/video.bg.mp4"; 

    return (
        <>
            
            <header className="relative h-[80vh] flex items-center justify-center overflow-hidden mt-[-70px]">
                <video 
                    autoPlay 
                    loop 
                    muted 
                    className="absolute z-0 w-full h-full object-cover"
                >
                    <source src={heroVideoPath} type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
                
                <div className="absolute top-0 left-0 w-full h-full bg-black/65 z-10"></div> 

                <div className="relative z-20 text-center text-white p-6 animate-fade-in-slow">
                    <h1 className="text-5xl md:text-6xl font-extrabold mb-4 animate-slide-in-slow">Find Your Dream Car</h1>
                    <p className="text-lg mb-8 animate-slide-in-slow delay-100">The best deals on new and used vehicles, delivered to your door.</p>
                    <Link 
                        href="/cars" 
                        className="bg-primary-blue text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-blue-700 transition duration-300 shadow-xl"
                    >
                        Explore Inventory
                    </Link>
                </div>
            </header>

            <section id="why-choose-us" className="py-16 bg-gray-50 dark:bg-gray-900 dark:text-gray-200">
                <div className="container mx-auto px-4">
                    <h2 className="text-center text-4xl font-bold mb-12 text-gray-800 dark:text-white">Why Choose <span className="text-primary-blue">Elite Motors</span>?</h2>
                    <div className="flex flex-wrap -mx-4">
                        <div className="w-full md:w-1/3 px-4 mb-8">
                            <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg h-full text-center hover:scale-[1.02] transition duration-300 ease-in-out">
                                <i className="fas fa-handshake text-4xl text-primary-blue mb-4"></i>
                                <h5 className="text-xl font-bold mb-2 text-gray-800 dark:text-white">Trusted Experts</h5>
                                <p className="text-gray-600 dark:text-gray-400">Our team provides honest advice and reliable service.</p>
                            </div>
                        </div>
                        <div className="w-full md:w-1/3 px-4 mb-8">
                            <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg h-full text-center hover:scale-[1.02] transition duration-300 ease-in-out">
                                <i className="fas fa-dollar-sign text-4xl text-primary-blue mb-4"></i>
                                <h5 className="text-xl font-bold mb-2 text-gray-800 dark:text-white">Best Prices</h5>
                                <p className="text-gray-600 dark:text-gray-400">We guarantee the most competitive pricing in the market.</p>
                            </div>
                        </div>
                        <div className="w-full md:w-1/3 px-4 mb-8">
                            <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg h-full text-center hover:scale-[1.02] transition duration-300 ease-in-out">
                                <i className="fas fa-shield-alt text-4xl text-primary-blue mb-4"></i>
                                <h5 className="text-xl font-bold mb-2 text-gray-800 dark:text-white">Certified Quality</h5>
                                <p className="text-gray-600 dark:text-gray-400">Every car undergoes a rigorous inspection and certification process.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section id="featured-offers" className="py-16 bg-primary-blue dark:bg-blue-900">
                <div className="container mx-auto px-4">
                    <h2 className="text-center text-4xl font-bold mb-12 text-white">Featured Offers</h2>
                    <div className="flex flex-wrap -mx-4">
                        {FEATURED_CARS.map((car, index) => (
                            <FeaturedCarCard key={car.id} car={car} index={index} />
                        ))}
                    </div>
                    <div className="text-center mt-8">
                        <Link 
                            href="/cars" 
                            className="bg-white text-primary-blue px-8 py-3 rounded-full text-lg font-semibold hover:bg-gray-200 transition duration-300 shadow-xl"
                        >
                            View All Offers
                        </Link>
                    </div>
                </div>
            </section>

        </>
    );
}