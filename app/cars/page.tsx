// app/cars/page.tsx 
import React from 'react';
import Navbar from '../components/Navbar'; 
import Footer from '../components/Footer'; 
import { ALL_CARS } from '../lib/carDataGenerator'; 
import { Car } from '../types/car'; 
import CarsClientPage from './CarsClientPage'; 

const getAllCars = (): Car[] => {
    return ALL_CARS as Car[]; 
};

export default function CarsPage() {
    const carsData = getAllCars();

    return (
        <>
            <Navbar />
            
            <header className="h-[40vh] bg-linear-to-br from-primary-blue to-blue-900 flex items-center justify-center mt-[70px]">
                <div className="container mx-auto px-4 text-center text-white p-6 animate-fade-in-slow">
                    <h1 className="text-5xl font-extrabold mb-2">Our Full Inventory</h1>
                    <p className="text-lg">Explore the best deals on new and used cars.</p>
                </div>
            </header>

            <CarsClientPage initialCars={carsData} />

            <Footer />
        </>
    );
}