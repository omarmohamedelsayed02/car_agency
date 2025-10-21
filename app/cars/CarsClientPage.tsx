// app/cars/CarsClientPage.tsx 
'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Car, CAR_BRANDS } from '../types/car'; 

interface CarsClientPageProps {
    initialCars: Car[];
}

const CarCard: React.FC<{ car: Car }> = ({ car }) => {
    return (
        <div className="w-full md:w-1/2 lg:w-1/3 p-4">
            <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition duration-300 overflow-hidden group h-full flex flex-col">
                <div className="relative h-48 overflow-hidden">
                    <Image 
                        src={car.imageUrl} 
                        alt={`${car.brand} ${car.model}`} 
                        fill
                        objectFit="cover"
                        className="rounded-t-xl transition duration-500 group-hover:scale-110"
                        sizes="(max-width: 768px) 100vw, 33vw"
                    />
                </div>
                
                <div className="p-5 flex flex-col justify-between grow">
                    <div>
                        <h5 className="text-xl font-bold text-gray-900 mb-1">{car.brand} {car.modelYear}</h5>
                        <p className="text-sm text-gray-500 mb-3">{car.model}</p>
                        <p className="text-3xl font-extrabold text-primary-blue mb-4">${car.price.toLocaleString()}</p>
                        <div className="flex justify-between text-sm text-gray-600 mb-4">
                            <span><i className="fas fa-tachometer-alt mr-1"></i> {car.mileage.toLocaleString()} km</span>
                            <span><i className="fas fa-cogs mr-1"></i> {car.transmission}</span>
                        </div>
                    </div>
                    <Link 
                        href={`/car/${car.id}`} 
                        className="block text-center bg-primary-blue text-white py-2 rounded-full text-sm font-semibold hover:bg-blue-700 transition duration-300 mt-auto"
                    >
                        View Details
                    </Link>
                </div>
            </div>
        </div>
    );
};


const CarsClientPage: React.FC<CarsClientPageProps> = ({ initialCars }) => {
    const [brandFilter, setBrandFilter] = useState('');
    const [yearFilter, setYearFilter] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [sort, setSort] = useState('price-desc');
    const [budgetFilter, setBudgetFilter] = useState(200000); 

    const filteredAndSortedCars = useMemo(() => {
        let cars = initialCars;

        if (brandFilter) {
            cars = cars.filter(car => car.brand === brandFilter);
        }
        if (yearFilter) {
            cars = cars.filter(car => car.modelYear === parseInt(yearFilter));
        }
        if (statusFilter) {
            cars = cars.filter(car => car.status === statusFilter);
        }
        cars = cars.filter(car => car.price <= budgetFilter);
        
        cars.sort((a, b) => {
            if (sort === 'price-asc') return a.price - b.price;
            if (sort === 'price-desc') return b.price - a.price;
            if (sort === 'year-desc') return b.modelYear - a.modelYear;
            if (sort === 'year-asc') return a.modelYear - b.modelYear;
            return 0;
        });

        return cars;
    }, [initialCars, brandFilter, yearFilter, statusFilter, sort, budgetFilter]);


    const uniqueYears = useMemo(() => {
        const years = initialCars.map(c => c.modelYear);
        return Array.from(new Set(years)).sort((a, b) => b - a);
    }, [initialCars]);

    return (
        <main className="container mx-auto px-4 py-12 min-h-screen">
            <div className="flex flex-wrap -mx-4">
                
                <div className="w-full lg:w-1/4 px-4 mb-8 lg:mb-0">
                    <div className="bg-white p-6 rounded-xl shadow-xl sticky top-24">
                        <h3 className="text-2xl font-bold mb-6 text-gray-800">Filter Inventory</h3>

                        <div className="mb-4">
                            <label htmlFor="brand-filter" className="block text-sm font-medium text-gray-700 mb-1">Brand</label>
                            <select 
                                id="brand-filter" 
                                className="w-full border-gray-300 rounded-md shadow-sm p-2 focus:border-primary-blue focus:ring-primary-blue"
                                value={brandFilter}
                                onChange={(e) => setBrandFilter(e.target.value)}
                            >
                                <option value="">All Brands</option>
                                {CAR_BRANDS.map(brand => (
                                    <option key={brand} value={brand}>{brand}</option>
                                ))}
                            </select>
                        </div>
                        
                        <div className="mb-4">
                            <label htmlFor="year-filter" className="block text-sm font-medium text-gray-700 mb-1">Model Year</label>
                            <select 
                                id="year-filter" 
                                className="w-full border-gray-300 rounded-md shadow-sm p-2 focus:border-primary-blue focus:ring-primary-blue"
                                value={yearFilter}
                                onChange={(e) => setYearFilter(e.target.value)}
                            >
                                <option value="">All Years</option>
                                {uniqueYears.map(year => (
                                    <option key={year} value={year}>{year}</option>
                                ))}
                            </select>
                        </div>

                        <div className="mb-4">
                            <label htmlFor="status-filter" className="block text-sm font-medium text-gray-700 mb-1">Condition</label>
                            <select 
                                id="status-filter" 
                                className="w-full border-gray-300 rounded-md shadow-sm p-2 focus:border-primary-blue focus:ring-primary-blue"
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                            >
                                <option value="">New & Used</option>
                                <option value="new">New</option>
                                <option value="used">Used</option>
                            </select>
                        </div>

                        <div className="mb-4">
                            <label htmlFor="budget-filter" className="block text-sm font-medium text-gray-700 mb-3">
                                Max Price: <span className="font-bold text-primary-blue">${budgetFilter.toLocaleString()}</span>
                            </label>
                            <input 
                                type="range" 
                                id="budget-filter" 
                                min="20000" 
                                max="200000" 
                                step="1000"
                                value={budgetFilter}
                                onChange={(e) => setBudgetFilter(parseInt(e.target.value))}
                                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer range-lg"
                            />
                        </div>
                        
                        <div className="mb-4">
                            <label htmlFor="sort-filter" className="block text-sm font-medium text-gray-700 mb-1">Sort By</label>
                            <select 
                                id="sort-filter" 
                                className="w-full border-gray-300 rounded-md shadow-sm p-2 focus:border-primary-blue focus:ring-primary-blue"
                                value={sort}
                                onChange={(e) => setSort(e.target.value)}
                            >
                                <option value="price-desc">Price: High to Low</option>
                                <option value="price-asc">Price: Low to High</option>
                                <option value="year-desc">Year: Newest</option>
                                <option value="year-asc">Year: Oldest</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="w-full lg:w-3/4 px-4">
                    <h3 className="text-2xl font-bold mb-6 text-gray-800">
                        Showing {filteredAndSortedCars.length} Cars
                    </h3>
                    <div className="flex flex-wrap -mx-4" id="all-cars-list">
                        {filteredAndSortedCars.length > 0 ? (
                            filteredAndSortedCars.map(car => (
                                <CarCard key={car.id} car={car} />
                            ))
                        ) : (
                            <div className="w-full text-center py-10 bg-gray-100 rounded-lg">
                                <i className="fas fa-frown text-4xl text-gray-400 mb-4"></i>
                                <h4 className="text-xl font-semibold text-gray-700">No cars match your criteria.</h4>
                                <p className="text-gray-500">Please adjust your filters and try again.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}

export default CarsClientPage;