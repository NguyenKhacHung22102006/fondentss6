interface ChangeSpeed {
    speedUp(value: number): void;
    slowDown(value: number): void;
    stop(): void;
}

class Vehicle implements ChangeSpeed {
    private speed: number;

    constructor() {
        this.speed = 0;
    }

    public speedUp(value: number): void {
        this.speed += value;
        console.log(`Tăng tốc thêm ${value} km/h. Tốc độ hiện tại: ${this.speed} km/h`);
    }

    public slowDown(value: number): void {
        this.speed -= value;
        if (this.speed < 0) this.speed = 0;
        console.log(`Giảm tốc ${value} km/h. Tốc độ hiện tại: ${this.speed} km/h`);
    }

    public stop(): void {
        this.speed = 0;
        console.log(`Phương tiện đã dừng. Tốc độ hiện tại: ${this.speed} km/h`);
    }
}

const myVehicle = new Vehicle();
myVehicle.speedUp(50);
myVehicle.speedUp(20);
myVehicle.slowDown(30);
myVehicle.stop();
