export class Snake {
    constructor() {
        this.reset();
    }

    reset() {
        this.direction = {x:1 , y:0};
        this.segments = [
            {x:10 , y:10},
            {x:9 , y:10}
        ];
    }

    setDirection(dir) {
        if (!this.isOpposite(dir)) {
            this.direction = dir;
        }
    }

    move() {
        const head = this.segments[0];
        const newHead = {
            x: head.x + this.direction.x,
            y:head.y + this.direction.y
        };

        this.segments.unshift(newHead);
        this.segments.pop();
    }

    grow() {
        const tail = this.segments[this.segments.length - 1];
        this.segments.push({ ...tail });
    }

    eats(food){
        const head = this.segments[0];
        return head.x === food.position.x && head.y === food.position.y;
    }

    hitsWall(board) {
        const head = this.segments[0];
        return (
            head.x < 0 || head.y < 0 || head.x >= board.cols || head.y >= board.rows
        );
    }

    hitsSelf() {
        const [head, ...body] = this.segments;
        return body.some(seg => seg.x === head.x && seg.y === head.y);
    }

    isOpposite(dir) {
        return (
             this.direction.x + dir.x === 0 && this.direction.y + dir.y === 0);
            }
}