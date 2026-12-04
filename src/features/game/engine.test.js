import test from 'node:test';
import assert from 'node:assert/strict';
import { createGame, advanceGame, getResult, getSnapshot } from './engine.js';
test('initial state', () => assert.deepEqual(getSnapshot(createGame()), {score:0,lives:3,time:45}));
test('movement clamps at edges', () => { const g=createGame(); advanceGame(g, 3, {d:true},()=>.5); assert.equal(g.x,770); advanceGame(g,3,{a:true},()=>.5); assert.equal(g.x,30); });
test('gift and obstacle collisions', () => { const g=createGame(); g.items=[{x:400,y:370,speed:0,bad:false},{x:400,y:370,speed:0,bad:true}]; assert.deepEqual(advanceGame(g,0,{}),[false,true]); assert.equal(g.score,1); assert.equal(g.lives,2); assert.equal(g.items.length,0); });
test('win, loss and timeout', () => { const g=createGame(); assert.equal(getResult(g),null); g.score=20; assert.equal(getResult(g),'win'); g.score=0; g.lives=0; assert.equal(getResult(g),'lose'); g.lives=3; g.elapsed=45; assert.equal(getResult(g),'lose'); });
test('spawn and cleanup', () => { const g=createGame(); advanceGame(g,.64,{},()=>.5); assert.equal(g.items.length,1); g.items[0].y=500; advanceGame(g,0,{}); assert.equal(g.items.length,0); });
