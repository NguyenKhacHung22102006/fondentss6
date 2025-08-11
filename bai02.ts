
abstract class Job {
    protected type: string;

    constructor(type: string) {
        this.type = type;
    }
    public printType(): void {
        console.log(`Loại công việc: ${this.type}`);
    }
    public abstract calculateSalary(): number;
}

class FulltimeJob extends Job {
    constructor() {
        super("Fulltime");
    }

    public calculateSalary(): number {
        return 10_000_000;
    }
}
class ParttimeJob extends Job {
    private workingHour: number;

    constructor(workingHour: number) {
        super("Parttime");
        this.workingHour = workingHour;
    }

    public calculateSalary(): number {
        return 30_000 * this.workingHour;
    }
}

const fulltime = new FulltimeJob();
const parttime = new ParttimeJob(120);

fulltime.printType();
console.log("Lương:", fulltime.calculateSalary(), "VND");

parttime.printType();
console.log("Lương:", parttime.calculateSalary(), "VND");
