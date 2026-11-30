import {test} from 'node:test';import assert from 'node:assert/strict';import {segmentBox,hullBounds,turretBounds,applyDamage} from '../combat.mjs';
test('tiro frontal no chassi',()=>assert.ok(segmentBox([0,1,10],[0,1,-10],hullBounds)<1));
test('tiro na torre',()=>assert.ok(segmentBox([0,.8,10],[0,.8,-10],turretBounds)<1));
test('tiro fora do volume',()=>assert.equal(segmentBox([5,1,10],[5,1,-10],hullBounds),Infinity));
test('trajetória rápida atravessando chassi',()=>assert.ok(segmentBox([0,1,100],[0,1,-100],hullBounds)<1));
test('dano reduz HP e contabiliza apenas HP restante',()=>{assert.deepEqual(applyDamage(1500,230),{hp:1270,damage:230,dead:false});assert.deepEqual(applyDamage(100,230),{hp:0,damage:100,dead:true});});
