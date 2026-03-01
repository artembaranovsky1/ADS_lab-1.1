// Stack

class Stack {
    constructor(size) {
        this.vect = new Array(size).fill(null)
        this.top = -1
    }

    isEmpty() {
        return this.top === -1
    }

    isFull() {
        return this.top === this.vect.length - 1
    }

    push(value) {
        if (this.isFull()) {
            return;
        }

        this.top ++;
        this.vect[this.top] = value;

        return;
    }

    pop() {
        if (this.isEmpty()) {
            return null;
        }

        const value = this.vect[this.top];
        this.vect[this.top] = null;
        this.top--;

        return value;
    }

    peek() {
        if (this.isEmpty()) {
            return;
        }

        const firstElement = this.vect.filter(item => item !== null).length - 1;
        console.log(this.vect[firstElement]);
    }

    show() {
        const content = this.vect.filter(item => item !== null)
        console.log(content)
    }
}


// List

class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
        this.prev = null;
    }
}

class DoubleLinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
        this.size = 0;
    }

    isEmpty() {
        return this.head === null;
    }

    addTail(value) {
        const newElement = new Node(value);

        if (this.isEmpty()) {
            this.head = newElement;
            this.tail = newElement;
        } else {
            this.tail.next = newElement;
            newElement.prev = this.tail;
            this.tail = newElement;
        }

        this.size++
    }

    addHead(value) {
        const newElement = new Node(value);

        if (this.isEmpty()) {
            this.head = newElement;
            this.tail = newElement;
        } else {
            newElement.next = this.head;
            this.head.prev = newElement;
            this.head = newElement;
        }

        this.size++;
    }

    deleteTail(value) {
        if (this.isEmpty()) {
            return null;
        }

        const tmp = this.tail.data
        if (this.head === this.tail) {
            this.head = null;
            this.tail = null;
        } else {
            this.tail = this.tail.prev;
            this.tail.next = null;
        }
        this.size--;
        return tmp;
    }

    deleteHead(value) {
        if (this.isEmpty()) {
            return null;
        }

        const tmp = this.head.data
        if (this.head === this.tail) {
            this.head = null;
            this.tail = null;
        } else {
            this.head = this.head.next;
            this.head.prev = null;
        }
        this.size--;
        return tmp;
    }

    show() {

        let cur = this.head;
        const res = [];

        while (cur !== null) {
            res.push(cur.data);
            cur = cur.next;
        }

        console.log(res);
    }
}

const stack = new Stack(10);
const list = new DoubleLinkedList();

stack.push(1);
stack.push(20);
stack.push(31);
stack.push(42);
stack.push(5);
stack.push(0);

while (!stack.isEmpty()) {
    const lastElement = stack.pop();
    const number = parseInt(lastElement);

    if (number % 2 === 0) {
        list.addHead(number);
    } else {
        list.addTail(number);
    }
}

stack.show();
list.show();
