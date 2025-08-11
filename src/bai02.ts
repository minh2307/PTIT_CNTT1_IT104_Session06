abstract class Job {
  abstract calculateSalary(): void;
  constructor(public type: string) {}

  printType() {
    console.log(`loai cong viec: `, this.type);
  }
}

class PartimeJob extends Job {
  workingHour: number;
  constructor(workingHour: number) {
    super("PartTime");
    this.workingHour = workingHour;
  }

  calculateSalary(): void {
    console.log(30000 * this.workingHour);
  }
}

class FulltimeJob extends Job {
  constructor() {
    super("FullTime");
  }

  calculateSalary(): void {
    console.log(10000000);
  }
}

let fullTime = new FulltimeJob();
fullTime.printType();
fullTime.calculateSalary();

let parTime = new PartimeJob(23);
parTime.printType();
parTime.calculateSalary();
