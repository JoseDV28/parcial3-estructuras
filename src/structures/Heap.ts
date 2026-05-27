interface Cancion {
  titulo: string;
  reproducciones: number;
}

class Heap {
  private items: Cancion[];
  constructor() {
    this.items = [];
  }
  insert(cancion: Cancion): void {
    this.items.push(cancion);
    this.heapifyUp(this.items.length - 1);
  }
  extractMax(): Cancion | undefined {
    if (this.items.length === 0) return undefined;
    const max = this.items[0];
    const last = this.items.pop()!;
    if (this.items.length > 0) {
      this.items[0] = last;
      this.heapifyDown(0);
    }
    return max;
  }
  peek(): Cancion | undefined {
    return this.items[0];
  }
  getSize(): number {
    return this.items.length;
  }
  getSorted(): Cancion[] {
    return [...this.items].sort((a, b) => b.reproducciones - a.reproducciones);
  }
  private heapifyUp(index: number): void {
    while (index > 0) {
      const parent = Math.floor((index - 1) / 2);
      if (this.items[parent].reproducciones < this.items[index].reproducciones) {
        this.swap(parent, index);
        index = parent;
      } else break;
    }
  }
  private heapifyDown(index: number): void {
    const length = this.items.length;
    while (true) {
      let largest = index;
      const left = 2 * index + 1;
      const right = 2 * index + 2;
      if (left < length && this.items[left].reproducciones > this.items[largest].reproducciones) largest = left;
      if (right < length && this.items[right].reproducciones > this.items[largest].reproducciones) largest = right;
      if (largest !== index) {
        this.swap(index, largest);
        index = largest;
      } else break;
    }
  }
  private swap(i: number, j: number): void {
    [this.items[i], this.items[j]] = [this.items[j], this.items[i]];
  }
}

export { Heap };
export type { Cancion };
