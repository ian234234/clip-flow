const assert=require('node:assert/strict'),{parseSrt,analyze,csv}=require('./engine');
const rows=parseSrt('1\n00:00:00,000 --> 00:00:01,000\nA very long subtitle that needs a split.\n\n2\n00:00:03,000 --> 00:00:04,000\nNext.');
const r=analyze(rows);assert.equal(r.length,2);assert(r[0].flags.includes('Fast reading'));assert(r[1].flags.includes('Long gap'));assert(csv(r).includes('Fast reading'));assert.throws(()=>parseSrt('1\n00:00:04,000 --> 00:00:02,000\nBad'));console.log('ClipFlow smoke tests passed');
