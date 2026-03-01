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

const list = new DoubleLinkedList()

list.addTail(5);
list.addHead(4)

list.show()