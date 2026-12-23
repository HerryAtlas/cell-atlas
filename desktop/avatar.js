// VoiceDock synthesizes mono PCM16 WAV. Follow the playback clock, including pauses and seeks.
export function speechLevelTrack(buffer) {
  const view = new DataView(buffer);
  const tag = i => view.getUint32(i, false);
  const silent = () => 0;
  if (view.byteLength < 44 || tag(0) !== 0x52494646 || tag(8) !== 0x57415645) return silent;
  let channels=0, rate=0, start=0, bytes=0;
  for(let i=12;i+8<=view.byteLength;){
    const size=view.getUint32(i+4,true), offset=i+8;
    if(offset+size>view.byteLength)return silent;
    if(tag(i)===0x666d7420 && size>=16){
      if(view.getUint16(offset,true)!==1 || view.getUint16(offset+14,true)!==16)return silent;
      channels=view.getUint16(offset+2,true);rate=view.getUint32(offset+4,true);
    }
    if(tag(i)===0x64617461){start=offset;bytes=size;}
    i=offset+size+(size%2);
  }
  if(!rate||!channels||!bytes)return silent;
  const block=Math.max(1,Math.round(rate*.02))*channels;
  const count=Math.floor(bytes/2), levels=new Float32Array(Math.ceil(count/block));
  for(let j=0;j<count;j+=block){
    let sum=0;
    const end=Math.min(j+block,count);
    for(let k=j;k<end;k++){const s=view.getInt16(start+k*2,true)/32768;sum+=s*s;}
    levels[j/block]=Math.min(1,Math.sqrt(Math.max(0,Math.sqrt(sum/(end-j))-.004)*3.8));
  }
  return seconds=>{
    const pos=seconds*rate*channels/block,i=Math.floor(pos);
    return i>=0&&i<levels.length?levels[i]+((levels[i+1]||0)-levels[i])*(pos-i):0;
  };
}

const TAU=2*Math.PI, STEPS=144, SEGMENT=8, FIBRES=46;
const ribbons=[
  [0.32,0.35,0,'169,218,255'], [1.10,-0.42,1.8,'255,194,159'],
  [-0.96,0.48,3.4,'167,218,255'], [0.75,-0.53,5.3,'229,239,248'],
  [0.44,0.62,2.7,'215,231,246'], [-0.62,-0.55,4.45,'246,211,189'],
];
const modes={idle:[.08,.14],listening:[0,.52],hearing:[.10,.74],
  transcribing:[.24,.56],thinking:[1,.72],preparing:[.65,.58],speaking:[.02,.73]};

// Estimate the reasoning requested by the student, independently of response latency.
export function questionPace(question='',previous=''){
  let q=String(question).trim().toLowerCase();
  if(/^(那|所以|然后|接下来|再|为什么|为啥|怎么解释|具体呢|举个例子)/.test(q) && q.length<12)q=previous+' '+q;
  const compare=/比较|对比|区别|差异|不同|两条|哪个|哪条|compare|versus/i.test(q);
  const cause=/为什么|为何|为啥|解释|原因|说明什么|怎么理解|why|explain/i.test(q);
  const infer=/如果|假如|假设|若|推断|推导|预测|区分|验证|排除|设计.{0,8}实验|如何证明|是否一定|能否证明|设计对照|怎么证明|rule out|predict|design an experiment/i.test(q);
  if(infer || (compare && cause) || (cause && /再|并且|同时|然后/.test(q)))return 'deep';
  if(compare||cause||/分析|怎么算|怎么求|算出|求出|calculate/i.test(q))return 'compare';
  return 'calm';
}
const thoughtModes={
  calm:{duration:1.65,depth:.12,rhythm:.85,ink:'183,233,242'},
  compare:{duration:1.34,depth:.53,rhythm:2.2,ink:'242,222,192'},
  deep:{duration:1.06,depth:1,rhythm:3.5,ink:'255,201,146'},
};

// Stable particle identities let live conversation phases interrupt a morph in flight.
const shapeNames=['idle','listening','thinking','speaking'];
const phaseShapes={idle:0,listening:1,hearing:1,transcribing:2,thinking:2,preparing:2,speaking:3};
const shapeLabels=['待命 · 旋转星云','倾听 · 双瓣收音','思考 · 倾斜薄壳','说话 · 声纹光丝'];

function particleCloud(count){
  let seed=38917;
  const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  const points=new Float32Array(count*16);
  for(let i=0;i<count;i++){
    const strand=i%64, lane=strand/63;
    const u=(Math.floor(i/64)+random()*.75)/Math.ceil(count/64), edge=random();
    const haze=strand%4>=2 && random()<.4;
    const angle=u*TAU, phase=strand*2.39996, spread=haze?.058:.005;
    const jx=(random()-.5)*spread, jy=(random()-.5)*spread, jz=(random()-.5)*spread;
    // Four spiral arms around a luminous nucleus, viewed at an oblique angle.
    const radius=Math.pow(u,.71)*.94, spiral=radius*4.6+(strand%4)*TAU/4+Math.sin(phase)*.49;
    const idle=[radius*Math.cos(spiral),.52*radius*Math.sin(spiral)+Math.cos(phase)*.055,radius*Math.sin(spiral)*.62];
    // Two inward-facing silk loops keep the ear-like central aperture open.
    const side=strand%2?1:-1, weave=angle+.23*Math.sin(phase);
    const listen=[side*(.52+.23*Math.cos(weave)+.084*Math.sin(2*weave+lane*3.6)),
      (.44+.13*lane)*Math.sin(weave)+.16*Math.cos(weave),.19*Math.cos(weave+phase*.22)];
    // Closed elliptical paths sweep over the front and back of a tilted, woven shell.
    const sx=(.77+.19*lane)*Math.cos(angle);
    const sy=(.11+.13*lane)*Math.sin(angle)+.085*Math.sin(2*angle+phase*.13);
    const think=[.944*sx-.33*sy,.33*sx+.944*sy,(.29+.09*lane)*Math.sin(angle)];
    const x=(2*u-1)*1.01;
    const speak=[x,.064*Math.sin(x*6.4+phase*.12)+.055*Math.sin(phase),
      .19*Math.cos(x*3+phase*.12)];
    let offset=i*16;
    for(const pos of [idle,listen,think,speak]){
      points[offset++]=pos[0]+jx;points[offset++]=pos[1]+jy;points[offset++]=pos[2]+jz;
    }
    points.set([u,lane,edge,haze?1:0],offset);
  }
  return points;
}

const particleVertex=`
  precision highp float;
  attribute vec3 aIdle,aListen,aThink,aSpeak;
  attribute vec4 aSeed;
  uniform vec4 weights;
  uniform vec2 viewport,pointer;
  uniform float t,beat,depth,voice,mic,pixel,hover;
  varying vec3 tint;
  varying float light;
  void main(){
    float u=aSeed.x, lane=aSeed.y, angle=u*6.28318;
    float spin=t*.17, cs=cos(spin), sn=sin(spin);
    vec3 idle=aIdle;
    float across=aIdle.z/.62;
    idle.x=cs*aIdle.x-sn*across;
    idle.z=(sn*aIdle.x+cs*across)*.62;
    idle.y=(sn*aIdle.x+cs*across)*.48+(aIdle.y-across*.52)+.031*sin(t*.42+angle);
    vec3 listen=aListen;
    listen.x+=sign(listen.x)*(.022*sin(t*1.25)+mic*.07);
    listen.y*=1.+.042*sin(t*1.3+2.*lane)+mic*.12;
    vec3 think=aThink;
    float crest=sin(angle*2.-beat+lane*1.6);
    think.y+=(.022+.061*depth)*crest;
    think.z+=depth*.07*cos(beat-angle+lane*2.);
    vec3 speak=aSpeak;
    float arch=.29+.71*sin(u*3.14159);
    float wave=sin(speak.x*6.6-t*3.7+lane*3.)+.32*sin(speak.x*11.+t*2.1+lane*4.3);
    speak.y+=arch*(.12+.48*voice)*wave;
    speak.z+=arch*(.04+.12*voice)*cos(speak.x*6.+lane*3.-t*3.7);
    vec3 p=idle*weights.x+listen*weights.y+think*weights.z+speak*weights.w;
    float perspective=2.8/(2.8-p.z);
    vec2 xy=p.xy*perspective;
    vec2 away=xy-pointer;
    float distanceToPointer=length(away);
    xy+=away/max(distanceToPointer,.02)*pow(max(0.,1.-distanceToPointer/.34),2.)*.11*hover;
    gl_Position=vec4(xy*viewport,0.,1.);
    float nearSide=clamp(.52+p.z*.78,0.,1.);
    gl_PointSize=clamp((.77+1.36*aSeed.z+.72*nearSide+.5*aSeed.w)*pixel,.9,7.);
    vec3 teal=vec3(.24,.95,.76),violet=vec3(.54,.36,1.);
    vec3 nebula=mix(teal,violet,.18+.70*u);
    tint=nebula*weights.x+mix(teal,vec3(.59,.92,1.),lane)*weights.y+
      mix(vec3(.93,.53,.25),vec3(.92,.83,.98),lane)*weights.z+
      mix(violet,vec3(.43,.85,1.),u)*weights.w;
    tint=mix(tint,vec3(.97,.95,.90),pow(aSeed.z,5.)*.83);
    light=(.21+.61*nearSide)*(.67+.33*aSeed.z)*(1.-aSeed.w*.59);
    light+=weights.z*(.07+.13*depth)*pow(.5+.5*crest,5.);
    light+=weights.w*.21*voice;
  }`;
const particleFragment=`
  precision mediump float;
  uniform float filament;
  varying vec3 tint;
  varying float light;
  void main(){
    if(filament>.5){gl_FragColor=vec4(tint,.28*light);return;}
    vec2 p=gl_PointCoord*2.-1.;
    float rr=dot(p,p);
    if(rr>1.)discard;
    gl_FragColor=vec4(tint,light*exp(-3.3*rr));
  }`;

function gpuPortrait(canvas,gl,readLevel,readMicLevel){
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let program,locations,count,filamentIndices,frame=0,last=null,t=0,beat=0,level=0,mic=0,phase='idle',target=0;
  let thought=thoughtModes.calm,hover=0,over=false,px=0,py=0;
  const weights=new Float32Array([1,0,0,0]);
  function setup(){
    program=gl.createProgram();
    for(const [type,source] of [[gl.VERTEX_SHADER,particleVertex],[gl.FRAGMENT_SHADER,particleFragment]]){
      const shader=gl.createShader(type);
      gl.shaderSource(shader,source);gl.compileShader(shader);
      if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
      gl.attachShader(program,shader);gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    count=window.innerWidth<=760?9000:24000;
    const buffer=gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,particleCloud(count),gl.STATIC_DRAW);
    for(const [i,name] of ['aIdle','aListen','aThink','aSpeak','aSeed'].entries()){
      const loc=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc,i===4?4:3,gl.FLOAT,false,64,i*12);
    }
    // Trace a subset of the particle paths continuously so the silk survives at narrow widths.
    const links=[];
    for(let strand=0;strand<64;strand+=4){
      for(let i=strand;i+65<count;i+=64)links.push(i,i+64,i+1,i+65);
    }
    filamentIndices=links.length;
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(links),gl.STATIC_DRAW);
    locations=Object.fromEntries(['weights','viewport','pointer','t','beat','depth','voice','mic','pixel','hover','filament'].map(k=>[k,gl.getUniformLocation(program,k)]));
    gl.clearColor(0,0,0,0);gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE,gl.ONE,gl.ONE);
  }
  function draw(now){
    frame=0;
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!w||!h||document.hidden||gl.isContextLost()){last=null;return;}
    const dpr=Math.min(devicePixelRatio||1,2),width=Math.round(w*dpr),height=Math.round(h*dpr);
    if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height;}
    const dt=last===null?0:Math.min(.12,(now-last)/1000);last=now;
    const steady=reduced.matches,blend=steady?1:1-Math.exp(-dt*(target===2?5.6:7.5));
    for(let i=0;i<4;i++)weights[i]+=((i===target?1:0)-weights[i])*blend;
    const amplitude=target===3?readLevel():0;
    level+=(amplitude-level)*(1-Math.exp(-dt*(amplitude>level?31:15)));
    mic+=((target===1?readMicLevel():0)-mic)*(1-Math.exp(-dt*18));
    hover+=((over?1:0)-hover)*(1-Math.exp(-dt*9));
    if(!steady){t+=dt;beat+=dt*thought.rhythm;}
    const span=Math.min(w*.405,h*.595);
    gl.viewport(0,0,width,height);gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(locations.viewport,2*span/w,2*span/h);
    gl.uniform4fv(locations.weights,weights);gl.uniform2f(locations.pointer,px,py);
    gl.uniform1f(locations.hover,steady?0:hover);gl.uniform1f(locations.pixel,dpr*Math.min(1.25,Math.max(.75,span/118)));
    gl.uniform1f(locations.t,t);gl.uniform1f(locations.beat,beat);gl.uniform1f(locations.depth,thought.depth);
    gl.uniform1f(locations.voice,steady?0:level);gl.uniform1f(locations.mic,steady?0:mic);
    gl.uniform1f(locations.filament,1);gl.drawElements(gl.LINES,filamentIndices,gl.UNSIGNED_SHORT,0);
    gl.uniform1f(locations.filament,0);gl.drawArrays(gl.POINTS,0,count);
    if(!steady)frame=requestAnimationFrame(draw);
  }
  function refresh(){cancelAnimationFrame(frame);last=null;draw(performance.now());}
  setup();
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();cancelAnimationFrame(frame);});
  canvas.addEventListener('webglcontextrestored',()=>{setup();refresh();});
  canvas.addEventListener('pointermove',e=>{
    const rect=canvas.getBoundingClientRect(),span=Math.min(rect.width*.405,rect.height*.595);
    px=(e.clientX-rect.left-rect.width/2)/span;py=(rect.top+rect.height/2-e.clientY)/span;over=true;
  });
  canvas.addEventListener('pointerleave',()=>{over=false;});
  new ResizeObserver(refresh).observe(canvas);
  reduced.addEventListener('change',refresh);document.addEventListener('visibilitychange',refresh);
  refresh();
  return (next,pace)=>{
    const shape=phaseShapes[next]??0;
    if(next==='thinking' && (pace || phase!=='thinking'))thought=thoughtModes[pace]||thoughtModes.calm;
    phase=next;target=shape;
    canvas.dataset.phase=phase;canvas.dataset.shape=shapeNames[shape];
    canvas.setAttribute('aria-label','Jarvis '+shapeLabels[shape]);
    if(next==='thinking')canvas.dataset.pace=pace||Object.keys(thoughtModes).find(k=>thoughtModes[k]===thought);
    else delete canvas.dataset.pace;
    if(reduced.matches || !frame)refresh();
  };
}


export function createAvatar(canvas, readLevel=()=>0, readMicLevel=()=>0){
  const gl=canvas.getContext('webgl',{alpha:true,antialias:false,premultipliedAlpha:false});
  if(gl)return gpuPortrait(canvas,gl,readLevel,readMicLevel);
  const ctx=canvas.getContext('2d'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let seed=31987;
  const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  const signal = new Float32Array(82);
  const dust=Array.from({length:640},()=>[random()-.5,random()-.5,random(),random()*TAU]);
  // Each ribbon has a shared lattice. Neighbouring slices share their seam vertices.
  const bands=ribbons.map(([tilt,twist,phase,color])=>({
    tilt,twist,phase,color,xy:new Float32Array(STEPS*FIBRES*2), depth:new Float32Array(STEPS),
  }));
  const slices=bands.flatMap(band=>Array.from({length:STEPS/SEGMENT},(_,j)=>({
    band,start:j*SEGMENT,z:0,
    grains:Array.from({length:96},()=>[Math.floor(random()*SEGMENT),Math.floor(random()*FIBRES),random(),random()]),
  })));
  let state='idle', fold=.08,speed=.14,clock=.9,level=0,last=0,frame=0;
  let thoughtTime=0, entryFold=fold, thought=thoughtModes.calm, releaseReceiver=false;
  const isReceiving=()=>state==='listening'||state==='hearing'||state==='transcribing';
  function receiverAmount(){
    if(isReceiving())return 1;
    if(state!=='thinking'||!releaseReceiver||reduced.matches)return 0;
    const t=Math.min(1,thoughtTime/.68);
    return 1-t*t*(3-2*t);
  }
  function projectBand(band,index){
    const opening=receiverAmount(), side=index%2===0?-1:1;
    // A slow rocking axis keeps the two crossing regions in view as the veils revolve.
    const yaw=.27*Math.sin(clock*.62)+.12, cy=Math.cos(yaw),sy=Math.sin(yaw);
    const phase=clock*.43+band.phase;
    // Under sustained reasoning, alternate a travelling accent and a short settling beat.
    const cycle=thoughtTime*thought.rhythm;
    const scan=cycle+thought.depth*.64*Math.sin(cycle)+index*.83;
    for(let i=0;i<STEPS;i++){
      const a=i*TAU/STEPS,c=Math.cos(a),s=Math.sin(a);
      const innerBand=index>=4;
      const roll=band.tilt+.57*Math.sin(phase)+1.18*c+band.twist*Math.sin(2*a+phase);
      const radius=68+5*Math.sin(3*a+phase)+level*4*Math.sin(2*a+index);
      // Offset the four winding planes so the light crosses inside the volume.
      const azimuth=band.phase*.26;
      // Two narrower figure-eight paths cross the open middle at different depths.
      const x=innerBand?68*c:(radius+6)*Math.cos(a+azimuth*.60);
      const z=innerBand?43*s*Math.cos(roll)+11*c:radius*s*Math.cos(roll);
      const orbY=innerBand?34*Math.sin(2*a+band.phase*.8)+9*s*Math.sin(phase):
        radius*s*Math.sin(roll)+8*Math.sin(2*a-phase)+5*Math.cos(a+azimuth);
      const rotatedX=x*cy+z*sy, rotatedZ=z*cy-x*sy;
      // Tension travels around the cloth. The same vertices survive the entire fold.
      const strain=4*fold*(1-fold);
      const pull=fold+strain*(.12*c+.045*Math.sin(a+band.phase));
      const depthMotion=state==='thinking'?thought.depth*pull:0;
      const depth=rotatedZ*(1-pull)+s*57*pull+depthMotion*(index-2.5)*8*Math.cos(scan*.55);
      const perspective=295/(295-depth);
      // Sections of one tilted shell: the back rails bunch at the lip and fan apart in front.
      const belly=(1+s)*.5;
      const layer=index/(ribbons.length-1);
      const shellRadius=88-5*layer;
      const shellY=10*s+3*c*c+(layer-.5)*(5+22*belly)+1.6*Math.sin(a+thoughtTime*thought.rhythm)+
        depthMotion*((layer-.5)*19+7*Math.sin(a+scan));
      // At rest the silk wraps around a small upright spindle. Listening opens the full weave.
      const resting=state==='idle';
      const spiral=(i/STEPS)*1.6+band.phase+clock*.15;
      let midX=resting?(11+66*i/STEPS)*Math.cos(spiral):
        ((1-pull)*rotatedX+pull*(shellRadius*c+4*s)+strain*9*c)*perspective;
      let midY=resting?(5+38*i/STEPS)*Math.sin(spiral):((1-pull)*orbY+pull*shellY+
        strain*(5*Math.sin(2*a-4*fold+band.phase)))*perspective;
      const spread=perspective*(1+level*.48);
      if(state==='speaking'){
        midX=88*c;
        midY=(9+34*level)*Math.sin(c*5-clock*3+index*.44)*(.42+.58*s*s)+s*3;
      }
      // Separate banks of curved silk frame the microphone, leaving a dark central aperture.
      if(opening>0){
        const bank=Math.floor(index/2);
        const wingX=side*(47+6*bank+18*c+7*Math.cos(2*a+phase*.45));
        const wingY=(30+8*bank)*s+side*11*c+3*Math.sin(2*a+phase);
        midX+=(wingX-midX)*opening;
        midY+=(wingY-midY)*opening;
      }
      const sash=(innerBand?.56:1)*(1-.72*opening);
      const dx=resting?3.8*s:((7*c+10*Math.sin(2*a+phase))*(1-pull)*sash+2.1*c*pull)*spread;
      const dy=resting?1.4*c:((13+7*Math.sin(a+phase))*(1-pull)*sash+(1.0+1.5*belly)*pull)*spread;
      const bend=Math.cos(3*a+phase)*(1-fold);
      band.depth[i]=depth;
      for(let j=0;j<FIBRES;j++){
        const v=2*j/(FIBRES-1)-1;
        const u=v+fold*.82*(Math.sin(v*Math.PI)/Math.PI);
        const inner=(1-u*u)*bend, slot=(i*FIBRES+j)*2;
        band.xy[slot]=midX+u*dx+inner*2.6;
        band.xy[slot+1]=midY+u*dy+inner*5.5;
      }
    }
  }
  function drawSlice({band,start,z,grains}){
    const {xy}=band, near=Math.max(0,Math.min(1,(z+75)/150));
    const color=state==='idle'?'108,218,199':state==='speaking'?'170,146,255':isReceiving()?'105,223,240':fold>.72&&state==='thinking'?thought.ink:band.color;
    const a=(start+SEGMENT*.5)*TAU/STEPS;
    const focus=(.5+.5*Math.cos(2*a+.34*Math.sin(clock+band.phase)))**5;
    function edge(j,reverse=false){
      for(let k=0;k<=SEGMENT;k++){
        const i=(start+(reverse?SEGMENT-k:k))%STEPS;
        const slot=(i*FIBRES+j)*2;
        if(k===0&&!reverse)ctx.moveTo(xy[slot],xy[slot+1]);else ctx.lineTo(xy[slot],xy[slot+1]);
      }
    }
    // A translucent surface attenuates the far filaments before highlights are added.
    ctx.globalCompositeOperation='source-over';
    ctx.beginPath();edge(0);edge(FIBRES-1,true);ctx.closePath();
    ctx.fillStyle='rgba(49,64,81,'+(.035+.16*near)+')';ctx.fill();
    ctx.globalCompositeOperation='lighter';
    ctx.beginPath();edge(7);edge(18);edge(30);edge(40);
    ctx.lineWidth=4+near*3;ctx.strokeStyle='rgba('+color+','+((.022+.038*near+.07*focus)*(1-.53*fold))+')';ctx.stroke();
    ctx.beginPath();for(let j=0;j<FIBRES;j++)edge(j);
    ctx.lineWidth=.17+.20*near;
    ctx.strokeStyle='rgba('+color+','+((.17+.33*near+.24*focus+.08*level)*(1-.57*fold))+')';ctx.stroke();
    // A narrow satin highlight migrates across the width as the twist is pulled out.
    const sheen=.5+.5*Math.cos(a*1.8+band.phase-clock*.95-fold*4.2);
    const seam=4+Math.round(sheen*(FIBRES-10));
    ctx.beginPath();edge(seam);edge(seam+1);edge(seam+2);
    ctx.lineWidth=.7+near*.5;
    ctx.strokeStyle='rgba(255,249,239,'+(.065+.23*near+.18*Math.sin(fold*Math.PI))+')';ctx.stroke();
    ctx.beginPath();edge(0);edge(FIBRES-1);ctx.lineWidth=.28+.29*near;
    ctx.strokeStyle='rgba('+color+','+(.20+.48*near)+')';ctx.stroke();
    if(state==='thinking'){
      const beat=thoughtTime*thought.rhythm;
      const front=beat+thought.depth*.64*Math.sin(beat)-(start+SEGMENT*.5)*TAU/STEPS+band.phase;
      const crest=(.5+.5*Math.cos(front))**6;
      ctx.beginPath();for(let j=4;j<FIBRES;j+=5)edge(j);
      ctx.strokeStyle='rgba('+thought.ink+','+(.07+(.22+.36*thought.depth)*crest)+')';ctx.lineWidth=.38+crest*.36;ctx.stroke();
    }
    ctx.fillStyle='rgba('+color+','+(.24+.48*near)+')';
    for(const [di,j,f,size] of grains){
      const i=start+di, p=(i*FIBRES+j)*2,q=(((i+1)%STEPS)*FIBRES+j)*2;
      const r=(.17+size*.43)*(.78+near*.47);
      ctx.fillRect(xy[p]+(xy[q]-xy[p])*f,xy[p+1]+(xy[q+1]-xy[p+1])*f,r,r);
    }
  }
  function render(){
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!ctx||!w||!h)return;
    const dpr=Math.min(devicePixelRatio,2),width=Math.round(w*dpr),height=Math.round(h*dpr);
    if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height;}
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.globalCompositeOperation='source-over';
    ctx.fillStyle='#020b13';ctx.fillRect(0,0,w,h);
    const scale=Math.min(w/243,h/205);ctx.translate(w/2,h*.50);ctx.scale(scale,scale);
    const fog=ctx.createRadialGradient(-6,0,4,0,0,106);
    fog.addColorStop(0,'#0a2433');fog.addColorStop(.68,'#06141f');fog.addColorStop(1,'#020b13');
    ctx.fillStyle=fog;ctx.fillRect(-108,-108,216,216);
    // Graduated receiver dial around the silk, drawn independently of microphone access.
    for(let i=0;i<96;i++){
      const a=i*TAU/96, r=i%8===0?88:91;
      ctx.beginPath();ctx.moveTo(r*Math.cos(a),r*Math.sin(a));
      ctx.lineTo(93*Math.cos(a),93*Math.sin(a));
      ctx.strokeStyle=i%8===0?'#366278':'#1a3545';ctx.lineWidth=.65;ctx.stroke();
    }
    for(const [r,start,end] of [[86,.32,1.78],[86,2.18,4.87],[96,4.26,5.75]]){
      ctx.beginPath();ctx.arc(0,0,r,start,end);ctx.strokeStyle='#25566b';ctx.lineWidth=.7;ctx.stroke();
    }
    for(let i=0;i<dust.length;i++){
      const [x,y,d,phase]=dust[i];
      const px=x*295+Math.sin(clock*.26+phase)*d*2,py=((y*220+110+clock*(1+d)*2)%220)-110;
      ctx.fillStyle='rgba(186,213,238,'+(.13+.34*d)+')';ctx.fillRect(px,py,.32+.5*d,.32+.5*d);
      if(i%8===0){ctx.fillStyle='#354255';ctx.fillRect(px,py,.24,3+d*12);}
    }
    ctx.save();
    // Listening radiates outwards. At handover the same waves converge onto the silk.
    const receptive=isReceiving(), aperture=receiverAmount();
    if(state==='idle'){
      // The short horizontal baseline also identifies standby when animation is disabled.
      ctx.strokeStyle='#62798b';ctx.lineWidth=.85;ctx.beginPath();
      ctx.moveTo(-12,56);ctx.lineTo(12,56);ctx.stroke();
    }
    if(aperture>0){
      const gather=1-aperture;
      for(let i=0;i<3;i++){
        const breath=(clock*.52+i/3)%1;
        const radius=(74+23*breath)*(1-.79*gather);
        ctx.beginPath();ctx.ellipse(0,0,radius,radius*.70,-.24,0,TAU);
        ctx.lineWidth=.7+gather*.85;
        ctx.strokeStyle='rgba('+(receptive?'124,223,245':thought.ink)+','+((1-gather)*(.16+.34*(1-breath)))+')';
        ctx.stroke();
      }
      // Two opposing receiver arcs keep a clear outline even on the small sidebar canvas.
      ctx.lineCap='round';
      for(const side of [0,Math.PI]){
        for(let ring=0;ring<2;ring++){
          const radius=(92+ring*9)*(1-.72*gather);
          ctx.beginPath();ctx.ellipse(0,0,radius,radius*.82,0,side-.63,side+.63);
          ctx.strokeStyle='rgba(125,239,242,'+((1-gather)*(ring?.50:.84))+')';
          ctx.lineWidth=ring?1:2;ctx.stroke();
        }
      }
      ctx.save();ctx.scale(aperture,aperture);
      ctx.fillStyle='#091922';ctx.beginPath();ctx.arc(0,0,20,0,TAU);ctx.fill();
      ctx.strokeStyle='#71e9ea';ctx.lineWidth=1.35;ctx.stroke();
      // Microphone glyph stays upright and legible when the ribbon animation is frozen.
      ctx.strokeStyle='#dbfffb';ctx.lineWidth=2.1;
      ctx.beginPath();ctx.roundRect(-3.4,-10,6.8,13,3.4);ctx.stroke();
      ctx.beginPath();ctx.arc(0,0,7,0,Math.PI);ctx.moveTo(0,7);ctx.lineTo(0,11);
      ctx.moveTo(-4,11);ctx.lineTo(4,11);ctx.stroke();ctx.restore();
    }
    ctx.lineWidth=.26;ctx.strokeStyle=state==='idle'?'#323f50':'#657084';ctx.setLineDash([.9,1.8]);
    for(const tilt of [-.64,.41]){ctx.beginPath();ctx.ellipse(0,0,98,50,tilt,0,TAU);ctx.stroke();}
    ctx.setLineDash([]);
    for(let i=0;i<(state==='idle'?0:5);i++){
      const a=i*2.26+.4*Math.sin(clock*.31+i), x=99*Math.cos(a),y=74*Math.sin(a);
      const g=ctx.createRadialGradient(x,y,0,x,y,5);
      g.addColorStop(0,'#deedff');g.addColorStop(.18,i%2?'#ffa56c':'#75cbff');
      g.addColorStop(1,'rgba(75,125,177,0)');ctx.fillStyle=g;ctx.fillRect(x-5,y-5,10,10);
    }
    const thoughtRoll=state==='thinking'?(.025+.07*thought.depth)*Math.sin(thoughtTime*thought.rhythm):0;
    ctx.rotate(.10*(1-fold)-.32*fold+.045*Math.sin(clock*.48)+thoughtRoll);
    ctx.scale((1.14-.07*fold)*(1+level*.085),(.84+.16*fold)*(1+level*.11));
    if(state==='idle')ctx.globalAlpha=.64;
    bands.forEach(projectBand);
    for(const slice of slices)slice.z=slice.band.depth[slice.start+SEGMENT/2];
    slices.sort((a,b)=>a.z-b.z);
    for(const slice of slices)drawSlice(slice);
    // Diffuse the light where the veils bunch. Pin the glow to the projected fibres.
    for(const band of bands){
      for(const i of [1,STEPS/2+1]){
        const p=(i*FIBRES+(FIBRES>>1))*2,x=band.xy[p],y=band.xy[p+1];
        const radius=state==='idle'?4:23-12*fold-9*aperture;
        const glow=ctx.createRadialGradient(x,y,0,x,y,radius);
        glow.addColorStop(0,'rgba(255,248,236,.46)');glow.addColorStop(.3,'rgba('+band.color+',.22)');
        glow.addColorStop(1,'rgba('+band.color+',0)');ctx.fillStyle=glow;
        ctx.fillRect(x-radius,y-radius,2*radius,2*radius);
      }
    }
    ctx.globalCompositeOperation='source-over';
    ctx.restore();
    ctx.setTransform(dpr,0,0,dpr,0,0);
    const y = h-8, step = w*.78/signal.length;
    ctx.strokeStyle='#264a5d';ctx.lineWidth=1;ctx.beginPath();
    ctx.moveTo(w*.1,y);ctx.lineTo(w*.9,y);ctx.stroke();
    ctx.strokeStyle=state==='speaking'?'#b5b5ff':'#69dcf6';ctx.beginPath();
    for(let i=0;i<signal.length;i++){
      const x=w*.11+i*step, amplitude=signal[i]*7;
      ctx.moveTo(x,y-amplitude);ctx.lineTo(x,y+amplitude);
    }
    ctx.stroke();
  }
  function draw(now){
    const dt=last?Math.min((now-last)/1000,.12):0;
    if(!last||dt>=1/30){
      last=now;
      const [targetFold,targetSpeed]=modes[state]||modes.idle,mix=1-Math.exp(-3.2*dt);
      if(state==='thinking'){
        thoughtTime+=dt;
        const fraction=Math.min(1,thoughtTime/thought.duration);
        fold=entryFold+(1-entryFold)*fraction*fraction*(3-2*fraction);
      }else fold+=(targetFold-fold)*mix;
      speed+=(targetSpeed-speed)*mix;
      const amplitude=state==='speaking'?readLevel():isReceiving()?readMicLevel():0;
      signal.copyWithin(0,1);signal[signal.length-1]=amplitude;
      level+=(amplitude-level)*(1-Math.exp(-dt*(amplitude>level?25:14)));
      clock+=dt*speed;render();
    }
    frame=requestAnimationFrame(draw);
  }
  function refresh(){
    cancelAnimationFrame(frame);last=0;
    if(document.hidden)return;
    if(reduced.matches){[fold,speed]=modes[state]||modes.idle;clock=.9;level=0;}
    render();
    if(!reduced.matches)frame=requestAnimationFrame(draw);
  }
  new ResizeObserver(refresh).observe(canvas);
  reduced.addEventListener('change',refresh);
  document.addEventListener('visibilitychange',refresh);
  refresh();
  return (phase,pace)=>{
    if(phase==='thinking' && state!==phase){
      releaseReceiver=isReceiving();
      thoughtTime=0;
      entryFold=fold;
    }
    if(phase==='thinking' && (pace || state!==phase))thought=thoughtModes[pace]||thoughtModes.calm;
    state=phase;canvas.dataset.phase=phase;
    const shape=phaseShapes[phase]??0;
    canvas.dataset.shape=shapeNames[shape];
    canvas.setAttribute('aria-label','Jarvis '+shapeLabels[shape]);
    if(phase==='thinking')canvas.dataset.pace=Object.keys(thoughtModes).find(k=>thoughtModes[k]===thought);
    else delete canvas.dataset.pace;
    if(phase==='idle')signal.fill(0);
    if(phase!=='speaking')level=0;
    // Paint the transition inside the state event, including short requests and throttled tabs.
    refresh();
  };
}
