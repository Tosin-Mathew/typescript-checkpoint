// vehicle-enhanced.ts

// Define the Vehicle interface
interface Vehicle {
    make: string;
    model: string;
    year: number;
    start(): void;
    stop(): void;
}

// Implement the Car class that implements the Vehicle interface
class Car implements Vehicle {
    // Properties
    make: string;
    model: string;
    year: number;
    private isRunning: boolean = false;

    // Constructor to initialize the properties
    constructor(make: string, model: string, year: number) {
        this.make = make;
        this.model = model;
        this.year = year;
    }

    // Implement the start method
    start(): void {
        if (!this.isRunning) {
            this.isRunning = true;
            console.log(`Car engine started for ${this.year} ${this.make} ${this.model}`);
        } else {
            console.log("Car is already running!");
        }
    }

    // Implement the stop method
    stop(): void {
        if (this.isRunning) {
            this.isRunning = false;
            console.log(`Car engine stopped for ${this.year} ${this.make} ${this.model}`);
        } else {
            console.log("Car is already stopped!");
        }
    }

    // Method to check if car is running
    getStatus(): string {
        return this.isRunning ? "running" : "stopped";
    }

    // Method to display car information
    displayInfo(): void {
        console.log(`=== Car Information ===`);
        console.log(`Make: ${this.make}`);
        console.log(`Model: ${this.model}`);
        console.log(`Year: ${this.year}`);
        console.log(`Status: ${this.getStatus()}`);
        console.log(`========================`);
    }
}

// Create instances of the Car class and test them
function testCar() {
    console.log("=== Testing Car Class ===\n");

    // Create first car instance
    const myCar = new Car("Toyota", "Camry", 2023);
    myCar.displayInfo();
    
    // Test start method
    myCar.start();
    myCar.displayInfo();
    
    // Try starting again (should show already running message)
    myCar.start();
    
    // Test stop method
    myCar.stop();
    myCar.displayInfo();
    
    console.log("\n" + "=".repeat(30) + "\n");
    
    // Create second car instance
    const sportsCar = new Car("Ford", "Mustang", 2024);
    sportsCar.displayInfo();
    sportsCar.start();
    sportsCar.stop();
}

// Run the test
testCar();
