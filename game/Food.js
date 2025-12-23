export class Food {
    constructor(board){
        this.board = board;
        this.position = {x: 0 , y:0};
    }

    spawn(snake) {
        let valid = false;

        while (!valid){
            this.position = {
                x: Math.floor(Math.random() * this.board.cols),
                y: Math.floor(Math.random() * this.board.rows)
            };

            valid = !snake.segments.some (
              s => s.x === this.position.x && s.y === this.position.y 
            );
        }
    }
}