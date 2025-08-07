import { Sorter } from './Sorter.js';

class Node {
  next: Node | null;
  data: number;
  constructor(data: number, next: Node | null) {
    this.data = data;
    this.next = next;
  }
}

export class Linkedlist extends Sorter {
  private head: Node | null = null;
  private tail: Node | null = null;
  public length: number = 0;

  constructor(private elements: number[]) {
    super();
    elements.forEach((element, index) => {
      const node = new Node(element, null);
      if (index === 0) {
        this.head = this.tail = node;
      } else {
        this.tail!.next = node;
        this.tail = node;
      }
    });
    this.length = elements.length;
  }
  private getNodeAt(index: number): Node | null {
    if (index < 0 || index >= this.length) return null;
    let node = this.head;
    while (index) {
      node = node!.next;
      --index;
    }
    return node;
  }
  at(index: number): number | null {
    if (index < 0 || index >= this.length) return null;
    else {
      let iterator = this.head;
      while (index) {
        iterator = iterator!.next;
        --index;
      }
      return iterator!.data;
    }
  }
  push(element: number): void {
    const node = new Node(element, null);
    if (this.length > 0) {
      this.tail!.next = node;
      this.tail = node;
    } else {
      this.head = this.tail = node;
    }
    ++this.length;
  }
  insert(element: number, index: number): void {
    if (index > this.length) return;
    else if (index === this.length) {
      this.push(element);
    } else {
      const node = new Node(element, null);
      if (index === 0) {
        node.next = this.head;
        this.head = node;
      } else {
        let element = this.head;
        while (index - 1) {
          element = element!.next;
          --index;
        }
        const nextElement = element?.next;
        element!.next = node;
        node.next = nextElement!;
      }
      ++this.length;
    }
  }
  compare(i: number, j: number): boolean {
    return this.at(i)! > this.at(j)!;
  }
  swap(i: number, j: number): void {
    const leftNode = this.getNodeAt(i);
    const rightNode = this.getNodeAt(j);
    if (leftNode && rightNode) {
      const temp = leftNode.data;
      leftNode.data = rightNode.data;
      rightNode.data = temp;
    }
  }
  print(): void {
    let iterator = this.head;
    while (iterator) {
      console.log(iterator.data);
      iterator = iterator.next;
    }
  }
}
