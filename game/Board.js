export class Board {
    constructor(size, cellSize) {
        this.size = size;
        this.cellSize = cellSize;
        this.cols = size / cellSize;
        this.rows = size / cellSize;
    }
}