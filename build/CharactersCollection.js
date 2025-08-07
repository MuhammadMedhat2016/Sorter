import { Sorter } from './Sorter.js';
export class CharactersCollection extends Sorter {
    data;
    constructor(data) {
        super();
        this.data = data;
    }
    swap(i, j) {
        const chars = this.data.split('');
        [chars[i], chars[j]] = [chars[j], chars[i]];
        this.data = chars.join('');
    }
    compare(i, j) {
        return this.data[i].toLowerCase() > this.data[j].toLowerCase();
    }
    get length() {
        return this.data.length;
    }
}
