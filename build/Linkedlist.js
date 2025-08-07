import { Sorter } from './Sorter.js';
class Node {
    next;
    data;
    constructor(data, next) {
        this.data = data;
        this.next = next;
    }
}
export class Linkedlist extends Sorter {
    elements;
    head = null;
    tail = null;
    length = 0;
    constructor(elements) {
        super();
        this.elements = elements;
        elements.forEach((element, index) => {
            const node = new Node(element, null);
            if (index === 0) {
                this.head = this.tail = node;
            }
            else {
                this.tail.next = node;
                this.tail = node;
            }
        });
        this.length = elements.length;
    }
    getNodeAt(index) {
        if (index < 0 || index >= this.length)
            return null;
        let node = this.head;
        while (index) {
            node = node.next;
            --index;
        }
        return node;
    }
    at(index) {
        if (index < 0 || index >= this.length)
            return null;
        else {
            let iterator = this.head;
            while (index) {
                iterator = iterator.next;
                --index;
            }
            return iterator.data;
        }
    }
    push(element) {
        const node = new Node(element, null);
        if (this.length > 0) {
            this.tail.next = node;
            this.tail = node;
        }
        else {
            this.head = this.tail = node;
        }
        ++this.length;
    }
    insert(element, index) {
        if (index > this.length)
            return;
        else if (index === this.length) {
            this.push(element);
        }
        else {
            const node = new Node(element, null);
            if (index === 0) {
                node.next = this.head;
                this.head = node;
            }
            else {
                let element = this.head;
                while (index - 1) {
                    element = element.next;
                    --index;
                }
                const nextElement = element?.next;
                element.next = node;
                node.next = nextElement;
            }
            ++this.length;
        }
    }
    compare(i, j) {
        return this.at(i) > this.at(j);
    }
    swap(i, j) {
        const leftNode = this.getNodeAt(i);
        const rightNode = this.getNodeAt(j);
        if (leftNode && rightNode) {
            const temp = leftNode.data;
            leftNode.data = rightNode.data;
            rightNode.data = temp;
        }
    }
    print() {
        let iterator = this.head;
        while (iterator) {
            console.log(iterator.data);
            iterator = iterator.next;
        }
    }
}
