import {test} from 'node:test';import assert from 'node:assert/strict';import {compileMap} from '../map-runtime.mjs';
const make=()=>({format:'tank-map',version:1,meta:{cols:4,rows:4,cellSize:100,name:'Teste'},terrain:Array.from({length:4},()=>Array(4).fill('grass')),heightMap:Array.from({length:4},()=>Array(4).fill(2)),objects:[{kind:'spawn',team:'blue',x:200,y:200,scale:1}]});
test('escala e centro',()=>{const m=compileMap(make());assert.equal(m.w,360);assert.deepEqual(m.toWorld(200,200),{x:0,z:0});assert.equal(m.spawns[0].x,0);assert.equal(m.height(0,0),4)});
test('tipo e interpolação',()=>{let a=make();a.terrain[0][0]='water';assert.equal(compileMap(a).type(-170,-170),'water')});
test('rejeita matriz inválida',()=>{let a=make();a.heightMap.pop();assert.throws(()=>compileMap(a))});
