import test from 'node:test';
import assert from 'node:assert/strict';
import { parseMeasurement, bestReading } from '../src/lib/location-measurement.ts';
const sample = {latitude:19.702123456,longitude:-101.192123456,accuracy:1234.567,deviceType:'mobile',consent:true};
test('preserves decimal coordinates and accepts low precision measurements',()=>assert.deepEqual(parseMeasurement(sample),sample));
test('does not accept invalid coordinates, non-finite precision or missing consent',()=>{
  for(const patch of [{latitude:91},{longitude:-181},{accuracy:Infinity},{accuracy:NaN},{accuracy:-1},{consent:false},{deviceType:'invalid'},{latitude:'19'}]) assert.equal(parseMeasurement({...sample,...patch}),null);
  assert.equal(parseMeasurement(null),null);
});
test('ignores client-provided IP and any geofence fields',()=>assert.deepEqual(parseMeasurement({...sample,ip:'192.0.2.1',radius:5}),sample));
test('best reading selects smallest uncertainty without a cutoff',()=>{
  const worse={accuracy:1000,latitude:1}, better={accuracy:20,latitude:2};
  assert.equal(bestReading(null,worse),worse);
  assert.equal(bestReading(worse,better),better);
  assert.equal(bestReading(better,worse),better);
});
