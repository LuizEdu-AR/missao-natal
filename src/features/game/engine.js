import { WIDTH, HEIGHT, GOAL, DURATION, LIVES } from './constants.js';
export function createGame() {
  return { x: WIDTH / 2, items: [], score: 0, lives: LIVES, elapsed: 0, spawn: 0 };
}
export function advanceGame(game, dt, keys, random = Math.random) {
  game.elapsed += dt;
  game.spawn += dt;
  const direction = Number(!!(keys.arrowright || keys.d)) - Number(!!(keys.arrowleft || keys.a));
  game.x = Math.max(30, Math.min(WIDTH - 30, game.x + direction * 390 * dt));
  if (game.spawn > .63) {
    game.spawn = 0;
    game.items.push({ x: 30 + random() * (WIDTH - 60), y: -25, bad: random() < .23, speed: 115 + random() * 85 + game.elapsed * 1.4 });
  }
  const hits = [];
  for (const item of game.items) {
    item.y += item.speed * dt;
    if (item.y > HEIGHT - 75 && item.y < HEIGHT - 12 && Math.abs(item.x - game.x) < 43) {
      item.hit = true;
      if (item.bad) game.lives = Math.max(0, game.lives - 1);
      else game.score++;
      hits.push(item.bad);
    }
  }
  game.items = game.items.filter(item => !item.hit && item.y < HEIGHT + 35);
  return hits;
}
export function getSnapshot(game) {
  return { score: game.score, lives: game.lives, time: Math.max(0, Math.ceil(DURATION - game.elapsed)) };
}
export function getResult(game) {
  if (game.score >= GOAL) return 'win';
  if (game.lives <= 0 || game.elapsed >= DURATION) return 'lose';
  return null;
}
