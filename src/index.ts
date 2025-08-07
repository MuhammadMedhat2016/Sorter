import { Sorter } from './Sorter.js';
import { NumbersCollection } from './NumbersCollection.js';
import { CharactersCollection } from './CharactersCollection.js';
import { Linkedlist } from './Linkedlist.js';

const list = new Linkedlist([10, -1, 0, -5, 7]);
list.sort();
list.print();
const charList = new CharactersCollection('Hello World!');
charList.sort();
console.log(charList.data);

const numList = new NumbersCollection([-1, 10, 8, 5, 0, 2]);
numList.sort();
console.log(numList.data);