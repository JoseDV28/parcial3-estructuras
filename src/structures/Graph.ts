class Graph {
  private adjacencyList: Map<string, string[]>;
  constructor() {
    this.adjacencyList = new Map();
  }
  addVertex(cancion: string): void {
    if (!this.adjacencyList.has(cancion)) {
      this.adjacencyList.set(cancion, []);
    }
  }
  addEdge(cancion1: string, cancion2: string): void {
    if (!this.adjacencyList.has(cancion1)) this.addVertex(cancion1);
    if (!this.adjacencyList.has(cancion2)) this.addVertex(cancion2);
    this.adjacencyList.get(cancion1)!.push(cancion2);
    this.adjacencyList.get(cancion2)!.push(cancion1);
  }
  getNeighbors(cancion: string): string[] {
    return this.adjacencyList.get(cancion) || [];
  }
  getAllVertices(): string[] {
    return Array.from(this.adjacencyList.keys());
  }
}

export { Graph };
