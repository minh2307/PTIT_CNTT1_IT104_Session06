abstract class Shape {
  constructor(public name: string) {}
  getName(): void {}
  abstract getSize(): void;
}

class Rectangle extends Shape {
  width: number;
  height: number;
  constructor(name: string, width: number, height: number) {
    super(name);
    this.width = width;
    this.height = height;
  }

  getSize() {
    console.log(`Chieu dai cua hinh chu nhat la:`, this.width);
    console.log(`Chieu cao cua hinh chu nhat la:`, this.height);
  }
}

let rectangle = new Rectangle("hinh chu nhat", 23, 34);

rectangle.getSize();
