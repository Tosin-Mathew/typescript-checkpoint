// vehicle.ts

// Define the Vehicle interface
interface Vehicle {
    make: string;
    model: string;
    year: number;
    start(): void;
}

// Implement the Car class that implements the Vehicle interface
class Car implements Vehicle {
    // Properties
    make: string;
    model: string;
    year: number;

    // Constructor to initialize the properties
    constructor(make: string, model: string, year: number) {
        this.make = make;
        this.model = model;
        this.year = year;
    }

    // Implement the start method
    start(): void {
        console.log("Car engine started");
    }

    // Optional: Add a method to display car information
    displayInfo(): void {
        console.log(`Car: ${this.year} ${this.make} ${this.model}`);
    }
}

// Create an instance of the Car class
const myCar = new Car("Toyota", "Camry", 2023);

// Display car information
myCar.displayInfo();

// Call the start method
myCar.start();

// Create another instance with different values
const sportsCar = new Car("Ford", "Mustang", 2024);
sportsCar.displayInfo();
sportsCar.start();
