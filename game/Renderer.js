export class Renderer {
  constructor(ctx, board) {
    this.ctx = ctx;
    this.board = board;

    this.gradient = ctx.createLinearGradient(0, 0, board.size, board.size);
    this.gradient.addColorStop(0.0, '#f97316');
    this.gradient.addColorStop(0.2, '#ef4444');
    this.gradient.addColorStop(0.4, '#a855f7');
    this.gradient.addColorStop(0.6, '#3b82f6');
    this.gradient.addColorStop(0.8, '#06b6d4');
    this.gradient.addColorStop(1.0, '#22c55e');
  }

  roundRect(x, y, w, h, r) {
  const ctx = this.ctx;
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
  ctx.fill();
}

  clear() {
    this.ctx.clearRect(0, 0, this.board.size, this.board.size);
  }

  drawSnake(snake) {
  const ctx = this.ctx;
  const size = this.board.cellSize;
  const radius = 30;

  ctx.shadowBlur = 18;
  ctx.shadowColor = 'rgba(80, 200, 255, 0.9)';
  ctx.fillStyle = this.gradient;

  snake.segments.forEach(seg => {
    this.roundRect(
      seg.x * size,
      seg.y * size,
      size,
      size,
      radius
    );
  });

    ctx.shadowBlur = 0;
  }

  drawFood(food) {
    const ctx = this.ctx;
    const size = this.board.cellSize;

    ctx.shadowBlur = 15;
    ctx.shadowColor = 'rgba(255, 80, 80, 0.9)';
    ctx.fillStyle = '#f43f5e';

    ctx.beginPath();
    ctx.arc(
      food.position.x * size + size / 2,
      food.position.y * size + size / 2,
      size / 2.2,
      0,
      Math.PI * 2
    );
    ctx.fill();

    ctx.shadowBlur = 0;
  }

 drawGameOver(progress) {
    const ctx = this.ctx;
    const size = this.board.size;

    // dark overlay
  ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
  ctx.fillRect(0, 0, size, size);

  // scale animation
  const scale = 0.5 + progress * 0.5; // from 0.5 → 1
  ctx.save();
  ctx.translate(size / 2, size / 2);
  ctx.scale(scale, scale);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 48px fantasy';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  ctx.fillText('GAME OVER', 0, -10);

  ctx.font = '18px fantasy';
  ctx.fillText('Press Start', 0, 30);

  ctx.restore();
 }

 drawPaused() {
  const ctx = this.ctx;
  const size = this.board.size;

  ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
  ctx.fillRect(0, 0, size, size);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 32px fantasy';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  ctx.fillText('PAUSED', size / 2, size / 2);
}
}