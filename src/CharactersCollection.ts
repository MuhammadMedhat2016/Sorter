import { Sorter } from './Sorter.js';

export class CharactersCollection extends Sorter {
  constructor(public data: string) {
    super();
  }

  swap(i: number, j: number): void {
    const chars = this.data.split('');
    [chars[i], chars[j]] = [chars[j]!, chars[i]!];
    this.data = chars.join('');
  }
  compare(i: number, j: number): boolean {
    return this.data[i]!.toLowerCase() > this.data[j]!.toLowerCase();
  }
  get length(): number {
    return this.data.length;
  }
}
