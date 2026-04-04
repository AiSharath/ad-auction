class PriorityQueue {
  constructor() {
    this.heap = [];
  }

  size() {
    return this.heap.length;
  }

  isEmpty() {
    return this.heap.length === 0;
  }

  peek() {
    return this.heap[0];
  }

  insert(bid) {
    this.heap.push(bid);
    this.heapifyUp(this.heap.length - 1);
  }

  heapifyUp(i) {
    while (i > 0) {
      let pi = Math.floor((i - 1) / 2);
      if (this.heap[i].bidAmount > this.heap[pi].bidAmount) {
        this.swap(i, pi);
        i = pi;
      } else {
        break;
      }
    }
  }

  heapifyDown(i) {
    while (true) {
      let left = 2 * i + 1;
      let right = 2 * i + 2;
      let maxChild = left;

      if (left >= this.size()) break;

      if (
        right < this.size() &&
        this.heap[left].bidAmount < this.heap[right].bidAmount
      ) {
        maxChild = right; // ✅ just pick index
      }

      if (this.heap[maxChild].bidAmount > this.heap[i].bidAmount) {
        this.swap(i, maxChild);
        i = maxChild; // ✅ move down after swap
      } else {
        break;
      }
    }
  }

  extractMax() {
    if (this.isEmpty()) return null;
    let max = this.peek();
    this.heap[0] = this.heap[this.size() - 1];
    this.heap.pop();
    this.heapifyDown(0);
    return max;
  }

  swap(i, j) {
    let temp = this.heap[i];
    this.heap[i] = this.heap[j];
    this.heap[j] = temp;
  }
}

module.exports = PriorityQueue;
