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
            return;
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


const stack = new Stack(6);

stack.push(1);
stack.push(2);
stack.pop();
stack.push(3);
stack.push(4);

stack.show()

stack.peek();
