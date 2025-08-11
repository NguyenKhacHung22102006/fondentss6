// Abstract class Vehicle
abstract class Vehicle {
    protected brand: string;

    constructor(brand: string) {
        this.brand = brand;
    }

    // Method thường - có sẵn logic
    public printBrand(): void {
        console.log(`Hãng xe: ${this.brand}`);
    }

    // Abstract method - lớp con bắt buộc phải triển khai
    public abstract move(): void;
}

// Lớp Car kế thừa Vehicle
class Car extends Vehicle {
    constructor(brand: string) {
        super(brand);
    }

    public move(): void {
        console.log("Xe ô tô chạy bằng 4 bánh.");
    }
}

// Lớp Bike kế thừa Vehicle
class Bike extends Vehicle {
    constructor(brand: string) {
        super(brand);
    }

    public move(): void {
        console.log("Xe máy chạy bằng 2 bánh.");
    }
}

// Test
const car = new Car("Toyota");
const bike = new Bike("Honda");

car.printBrand(); // method thường
car.move();       // abstract method

bike.printBrand();
bike.move();
