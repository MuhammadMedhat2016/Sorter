import { Sorter } from "./Sorter.js";

export class NumbersCollection extends Sorter {
  constructor(public data: number[]) {
    super();
  }

  get length(): number {
    return this.data.length;
  }

  swap(leftIndex: number, rightIndex: number): void {
    [this.data[leftIndex], this.data[rightIndex]] = [
      this.data[rightIndex]!,
      this.data[leftIndex]!,
    ];
  }
  compare(leftIndex: number, rightIndex: number): boolean {
    return this.data[leftIndex]! > this.data[rightIndex]!;
  }
}
