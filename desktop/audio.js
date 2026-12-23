const RATE = 16000;

// Check vowel periodicity on a 4 kHz copy. Fricatives before the first vowel
// remain in the pre-roll, so they need not start a turn on their own.
function hasPitch(samples) {
  for(let lag=10;lag<=52;lag++){
    let cross=0,first=0,second=0;
    for(let i=lag;i<samples.length;i++){
      const a=samples[i],b=samples[i-lag];
      cross+=a*b;first+=a*a;second+=b*b;
    }
    if(cross>0 && cross*cross>.18*first*second)return true;
  }
  return false;
}

// Use speech-band energy for gating only. The decoder receives the original PCM.
export function createSegmenter(onStart,onEnd,onLevel) {
  let room=.00022, low=0, attack=0, quiet=0, size=0;
  let pre=[], frames=[];
  let analysis=new Float32Array(0);
  return function push(block) {
    if(analysis.length!==Math.floor(block.length/4))analysis=new Float32Array(Math.floor(block.length/4));
    let energy=0, raw=0, slope=0, crossings=0, previous=0, sum=0;
    for (let i=0;i<block.length;i++) {
      const sample=block[i];
      low += .072*(sample-low);
      const band=sample-low;
      energy+=band*band; raw+=sample*sample;
      if(i)slope+=(band-previous)*(band-previous);
      sum+=band;
      if(i%4===3){analysis[i>>2]=sum;sum=0;}
      if ((band>0)!==(previous>0)) crossings++;
      previous=band;
    }
    const rms=Math.sqrt(energy/block.length);
    const amplitude=Math.sqrt(raw/block.length);
    onLevel?.(Math.min(1,amplitude*8));
    const talking=frames.length>0;
    // Broadband hiss can be loud for hours. It should raise the room estimate
    // without opening a turn. Pre-roll retains initial unvoiced consonants.
    const speechBand=crossings/block.length < .32 && rms > amplitude*.23 && slope > .0064*energy;
    const above=rms > (talking ? Math.max(.00045,room*1.48) : Math.max(.00078,room*2.25));
    const speech=speechBand && above && hasPitch(analysis);
    if (!talking) {
      if (!speech) {
        room+=(rms-room)*(rms<room?.18:.10);
      }
      pre.push(block);
      if(pre.length>7)pre.shift();
      attack=speech ? attack+block.length : 0;
      if(attack < RATE*.12)return;
      frames=pre;pre=[];size=frames.reduce((n,f)=>n+f.length,0);
      onStart();
    }else{
      frames.push(block);size+=block.length;
    }
    quiet=speech ? 0 : quiet+block.length;
    if(quiet < RATE*1.08 && size < RATE*28)return;

    const pcm=new Int16Array(size);
    let offset=0;
    for(const frame of frames){
      for(const value of frame)pcm[offset++]=Math.max(-32768,Math.min(32767,value*32768));
    }
    frames=[];quiet=0;attack=0;size=0;
    onEnd(pcm);
  };
}

export async function listen(onStart,onEnd,onLost,onLevel){
  const stream=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
  let ctx,node,closed=false;
  function close(){
    closed=true;
    if(node)node.port.onmessage=null;
    stream.getTracks().forEach(t=>t.stop());
    if(ctx && ctx.state!=='closed')ctx.close();
  }
  try{
    ctx=new AudioContext({sampleRate:RATE});
    await ctx.audioWorklet.addModule('/capture.js');
    const source=ctx.createMediaStreamSource(stream);
    node=new AudioWorkletNode(ctx,'dock-input');
    const push=createSegmenter(onStart,onEnd,onLevel);
    node.port.onmessage=({data})=>{if(!closed)push(data);};
    source.connect(node);node.connect(ctx.destination);
    stream.getAudioTracks()[0].onended=onLost;
    await ctx.resume();return close;
  }catch(e){close();throw e;}
}
