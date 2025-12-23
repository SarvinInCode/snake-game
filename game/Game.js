export const GAME_STATE ={
    IDLE: 'IDLE',
    RUNNING: 'RUNNING',
    PAUSED: 'PAUSED',
    GAME_OVER: 'GAME_OVER'
};

export class Game {
    constructor(board, snake, food){
        this.board = board;
        this.snake = snake;
        this.food = food;

        this.state = GAME_STATE.IDLE;
        this.score = 0;
    }

    start() {
        if (this.state === GAME_STATE.IDLE || this.state === GAME_STATE.PAUSED){
            this.state = GAME_STATE.RUNNING;
        }
    }

    pause() {
        if (this.state === GAME_STATE.RUNNING) {
            this.state = GAME_STATE.PAUSED;
        }
    }

    togglePause() {
        if (this.state === GAME_STATE.RUNNING){
            this.state = GAME_STATE.PAUSED;
        }else if (this.state === GAME_STATE.PAUSED){
            this.state = GAME_STATE.RUNNING;
        }
    }

    resume() {
        if (this.state === GAME_STATE.PAUSED) {
            this.state = GAME_STATE.RUNNING;
        }
    }

    reset () {
        this.snake.reset();
        this.food.spawn(this.snake);
        this.score = 0;
        this.state = GAME_STATE.IDLE;
    }

    update() {
        if (this.state !== GAME_STATE.RUNNING) return;

        this.snake.move();

        if (this.snake.hitsWall(this.board) || this.snake.hitsSelf()) {
            this.state = GAME_STATE.GAME_OVER;
            return;
        }

        if (this.snake.eats(this.food)) {
            this.snake.grow();
            this.food.spawn(this.snake);
            this.score += 10;
        }
    }

    startNewGame() {
        this.snake.reset();
        this.food.span(this.snake);
        this.score = 0;
        this.state = GAME_STATE.RUNNING;
    }
}