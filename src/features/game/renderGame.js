import { WIDTH, HEIGHT, HEROES } from './constants.js';
export function renderGame(ctx, game, hero) {
  ctx.clearRect(0, 0, WIDTH, HEIGHT);
  ctx.font = '30px serif';
  ctx.textAlign = 'center';
  for (const item of game.items) ctx.fillText(item.bad ? '🪨' : '🎁', item.x, item.y);
  ctx.font = '42px serif';
  ctx.fillText(HEROES[hero], game.x, HEIGHT - 38);
  ctx.font = 'bold 15px system-ui';
  ctx.fillStyle = '#fff';
  ctx.fillText(hero, game.x, HEIGHT - 12);
}
