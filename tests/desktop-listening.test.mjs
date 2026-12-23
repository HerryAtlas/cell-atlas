import test from 'node:test';
import assert from 'node:assert/strict';
import {createSegmenter} from '../desktop/audio.js';

function capture(makeSample,blocks) {
  let starts=0;
  const turns=[];
  const push=createSegmenter(()=>starts++,pcm=>turns.push(pcm));
  for(let i=0;i<blocks;i++){
    push(Float32Array.from({length:1024},(_,k)=>makeSample(i*1024+k,i)));
  }
  return {starts,turns};
}

test('steady broadband noise, low fan noise, hum and a click do not open a speech turn',()=>{
  let seed=513,fan=0;
  function noise(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2147483648-1;}
  for(const type of ['hiss','fan','hum','click']){
    const result=capture((n,i)=>{
      if(i<10||i>55)return 0;
      if(type==='hiss')return noise()*.04;
      if(type==='fan'){fan=.94*fan+.06*noise();return .15*fan;}
      if(type==='hum')return .035*Math.sin(n*2*Math.PI*85/16000);
      return n%32000<24?.22:0;
    },80);
    assert.equal(result.starts,0,type);
  }
});

test('quiet voiced phrases separated by a short pause retain their original PCM in one turn',()=>{
  const {starts,turns}=capture((n,i)=>{
    if((i>=3&&i<12)||(i>=26&&i<37)){
      return .003*Math.sin(n*2*Math.PI*200/16000)+.001*Math.sin(n*2*Math.PI*600/16000);
    }
    return 0;
  },65);
  assert.equal(starts,1);
  assert.equal(turns.length,1);
  assert.ok(turns[0].some(v=>v>85));
});
