import test from 'node:test';
import assert from 'node:assert/strict';
import { distanceMeters,evaluate,isPoint } from '../src/lib/geofence.ts';
const center={latitude:19.7,longitude:-101.2};
test('distance zero and 20 m north',()=>{assert.equal(distanceMeters(center,center),0);assert.ok(Math.abs(distanceMeters(center,{...center,latitude:center.latitude+20/111195})-20)<0.01);});
test('5 and 20 m radii, uncertainty bounds',()=>{assert.equal(evaluate(0,10,20,10),'valid');assert.equal(evaluate(0,10,5,10),'review');assert.equal(evaluate(15,5,20,10),'valid');assert.equal(evaluate(15,6,20,10),'review');assert.equal(evaluate(26,5,20,10),'outside');assert.equal(evaluate(25,5,20,10),'review');assert.equal(evaluate(0,11,20,10),'review');});
test('invalid coordinates and antipodal distance',()=>{assert.equal(isPoint({latitude:91,longitude:0}),false);assert.equal(isPoint({latitude:NaN,longitude:0}),false);assert.equal(isPoint({latitude:'19',longitude:0}),false);assert.ok(Number.isFinite(distanceMeters({latitude:0,longitude:0},{latitude:0,longitude:180})));});
