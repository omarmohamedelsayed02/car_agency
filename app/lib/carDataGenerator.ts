// lib/carDataGenerator.ts

import { Car, CAR_BRANDS } from '../types/car'; 

const YEARS = Array.from({length: 21}, (_, i) => 2005 + i);
const BASE_IMAGE_URL = 'https://raw.githubusercontent.com/omarmohamedelsayed02/car-agency/master/img/';

function generateCarsData(): Car[] {
    const generatedCars: Car[] = [];
    let carIdCounter = 1;

    CAR_BRANDS.forEach(brand => {
        YEARS.forEach(modelYear => {
            
            const randomModel = `${brand.slice(0, 2).toUpperCase()}${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${modelYear}`;
            const randomPrice = Math.floor(Math.random() * (150000 - 20000 + 1)) + 20000;
            const status = modelYear <= 2014 ? 'used' : 'new';
            const mileage = status === 'used' 
                ? Math.floor(Math.random() * (200000 - 50000 + 1)) + 50000
                : Math.floor(Math.random() * 10000);
            const transmissionOptions = ['Automatic', 'Manual'];
            const transmission = transmissionOptions[Math.floor(Math.random() * transmissionOptions.length)] as 'Automatic' | 'Manual';
            const fuelTypeOptions = ['Gasoline', 'Diesel', 'Electric'];
            const fuelType = fuelTypeOptions[Math.floor(Math.random() * fuelTypeOptions.length)] as 'Gasoline' | 'Diesel' | 'Electric';

            const brandPrefix = brand.split('-')[0].toLowerCase(); 
            const imageUrl = `${BASE_IMAGE_URL}${brandPrefix}${modelYear}.jpeg`;

            generatedCars.push({
                id: carIdCounter++,
                brand,
                model: randomModel,
                modelYear,
                price: randomPrice,
                imageUrl, 
                status,
                mileage,
                transmission,
                fuelType,
                description: `Experience the luxury and performance of this ${modelYear} ${brand} ${randomModel}. This vehicle combines cutting-edge technology with unparalleled comfort and safety features. Perfect for discerning drivers.`,
            });
        });
    });
    return generatedCars;
}

export const ALL_CARS: Car[] = generateCarsData();


export const getFeaturedCars = (): Car[] => {
    const shuffled = [...ALL_CARS].sort(() => 0.5 - Math.random());
    
    return shuffled.slice(0, 6);
};