import { Game, GAME_STATE } from "./game/Game.js";
import { Snake } from "./game/Snake.js";
import { Board } from "./game/Board.js";
import { Food } from "./game/Food.js";
import { Renderer } from "./game/Renderer.js";

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const board = new Board (600, 20);
const snake = new Snake ();
const food = new Food(board);
food.spawn(snake);

const game = new Game( board, snake, food);
const renderer = new Renderer ( ctx, board);

const stateText = document.getElementById('stateText');
const scoreText = document.getElementById('scoreText');

const pauseBtn = document.getElementById('pauseBtn');

let gameOverProgress = 0;

document.addEventListener('keydown', e => {
    const map = {
        ArrowUp: {x : 0 , y : -1},
        ArrowDown: {x : 0 , y : 1 },
        ArrowLeft: {x : -1 , y : 0},
        ArrowRight: {x : 1 , y : 0}
    };

    if (map[e.key]) {
        game.start();
        snake.setDirection(map[e.key]);
    }

    if (e.key === ''){
        game.state === GAME_STATE.RUNNING ? game.pause() : game.resume();
    }
});

document.getElementById('startBtn').onclick = () => {
    if (game.state === GAME_STATE.GAME_OVER) {
    GAME_STATE.startNewGame();} else {
        game.start();
    } 
    pauseBtn.textContent = 'Pause';
};
document.getElementById('pauseBtn').onclick = () => game.togglePause();

document.getElementById('restartBtn').onclick = () => {
    game.reset(); 
    pauseBtn.textContent = 'Pause'
};


function loop(){
    game.update();
    renderer.clear();
    renderer.drawSnake(snake);
    renderer.drawFood(food);
    pauseBtn.textContent = game.state === GAME_STATE.PAUSED ? 'Renning' : 'Pause';

    if (game.state === GAME_STATE.GAME_OVER) {
        gameOverProgress = Math.min(gameOverProgress + 0.1, 1);
        renderer.drawGameOver(gameOverProgress);
    } else {
        gameOverProgress = 0;
    }

    if (game.state === GAME_STATE.PAUSED) {
        renderer.drawPaused();
    }

    stateText.textContent = game.state;
    scoreText.textContent = `Score: ${game.score}`;

    setTimeout(loop, 120);
}

loop();