// types/car.ts
export interface Car {
    id: number;
    brand: string;
    model: string;
    modelYear: number;
    price: number;
    imageUrl: string; 
    status: 'new' | 'used';
    mileage: number;
    transmission: 'Automatic' | 'Manual';
    fuelType: 'Gasoline' | 'Diesel' | 'Electric';
    description: string;
}

export const CAR_BRANDS = [
    'Audi', 'Mercedes-Benz', 'BMW', 'Ford', 'Honda', 'Toyota', 'Nissan', 'Hyundai', 'Kia', 'Chevrolet',
    'Volkswagen', 'Tesla', 'Porsche', 'Jeep', 'Lexus', 'Subaru', 'Volvo', 'Mazda', 'Ferrari', 'Lamborghini'
];