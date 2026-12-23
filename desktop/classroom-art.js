// Schematics are drawn in logical coordinates. Text in the surrounding lesson
// carries the same scientific meaning for screen readers and small viewports.
const aqua='#77e5ee', violet='#c6b3ff', amber='#ffc487';

function stroke(c,points,color,width=1){
  c.beginPath();c.moveTo(...points[0]);
  for(const p of points.slice(1))c.lineTo(...p);
  c.strokeStyle=color;c.lineWidth=width;c.stroke();
}
function bead(c,x,y,r,color){
  c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=color;c.fill();
}
function halo(c,x,y,r,color){
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,color);g.addColorStop(1,'transparent');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);
}
function canvasSurface(canvas,w,h){
  const dpr=Math.min(devicePixelRatio||1,2);
  const width=Math.round((canvas.clientWidth||w)*dpr);
  canvas.width=width;canvas.height=Math.round(width*h/w);
  const c=canvas.getContext('2d');
  if(!c)return null;
  c.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);
  c.lineCap='round';c.lineJoin='round';return c;
}
export function chapterArt(canvas,id){
  const c=canvasSurface(canvas,200,95);if(!c)return;
  halo(c,106,45,58,'#174653');
  if(id===2){
    const nodes=[[36,66,7],[62,31,11],[98,48,14],[121,18,7],[133,70,10],[171,47,7]];
    for(const [a,b] of [[0,1],[1,2],[2,3],[2,4],[4,5]])stroke(c,[nodes[a].slice(0,2),nodes[b].slice(0,2)],'#68c7d1',2);
    nodes.forEach(([x,y,r],i)=>{halo(c,x,y,r*1.8,'#2f7082');bead(c,x,y,r,i%3===1?violet:aqua);bead(c,x-2,y-3,r*.33,'#effdff');});
  }else if(id===3){
    c.translate(10,8);c.rotate(-.13);
    for(let i=0;i<19;i++){
      const x=7+i*9.4,y=34+3*Math.sin(i*.45);
      for(const sign of [-1,1]){
        const b=y+(sign+1)*14;
        stroke(c,[[x,b],[x-2,b-sign*6],[x+1,b-sign*10]],'#609aaf',1.2);
        bead(c,x,b,3.3,sign<0?aqua:violet);
      }
    }
  }else if(id===4){
    c.strokeStyle='#417d95';c.lineWidth=1.4;c.beginPath();c.ellipse(100,48,64,36,0,0,Math.PI*2);c.stroke();
    for(const side of [-1,1]){
      const pole=100+side*52;
      for(let j=0;j<4;j++){
        const y=27+j*14,x=100+side*(15+Math.sin(j)*8);
        stroke(c,[[pole,47],[x,y]],'#528a9b');
        stroke(c,[[x-side*8,y-4],[x,y],[x-side*8,y+5]],side<0?aqua:violet,3);
      }
      bead(c,pole,47,3,amber);
    }
  }else if(id===5){
    c.save();c.translate(102,48);c.rotate(-.25);c.strokeStyle=aqua;c.lineWidth=2;
    c.beginPath();c.ellipse(0,0,66,29,0,0,Math.PI*2);c.stroke();
    c.beginPath();c.moveTo(-51,1);
    for(let j=0;j<6;j++)c.bezierCurveTo(-46+j*18,-29,-43+j*18,32,-34+j*18,1);
    c.strokeStyle=amber;c.stroke();c.restore();
  }else if(id===11){
    // A neuron with branching dendrites and a myelinated axon.
    for(const y of [15,46,78]){
      stroke(c,[[63,46],[43,y],[25,y-7]],aqua,2);
      stroke(c,[[43,y],[28,y+7]],aqua);
    }
    bead(c,63,46,10,aqua);bead(c,63,46,4,'#215668');
    stroke(c,[[70,46],[163,46],[184,28]],aqua,2);
    stroke(c,[[163,46],[185,63]],aqua,2);
    for(const x of [85,108,131])stroke(c,[[x,46],[x+13,46]],violet,7);
  }else{
    const line1=[],line2=[];
    for(let x=18;x<=184;x+=2){
      const y=Math.sin((x-18)/18)*20;
      line1.push([x,48+y]);line2.push([x,48-y]);
      if((x-18)%10===0)stroke(c,[[x,48+y],[x,48-y]],'#527b94',1.4);
    }
    stroke(c,line1,aqua,2.8);stroke(c,line2,violet,2.8);
  }
}
export function pumpArt(canvas){
  const compact=canvas.clientWidth<500;
  const c=canvasSurface(canvas,compact?500:820,280);if(!c)return;
  if(compact)c.translate(-160,0);
  halo(c,410,137,209,'#174153');halo(c,510,147,127,'#232645');
  for(let x=30;x<800;x+=20)for(let y=24;y<270;y+=20)bead(c,x,y,.7,'#365261');
  const surface=x=>125+Math.sin(x/135)*5;
  for(let i=0;i<55;i++){
    const x=13+i*14.7,y=surface(x);
    for(const sign of [-1,1]){
      const base=y+(sign+1)*14;
      stroke(c,[[x-1,base],[x-3,base-sign*6],[x,base-sign*12]],'#416779',1.35);
      stroke(c,[[x+2,base],[x+4,base-sign*5],[x+3,base-sign*11]],'#365464',1);
      bead(c,x,base,4,i%3===0?'#80aeba':'#588798');
    }
  }
  // Transmembrane helices and cytoplasmic domains of a stylised transport protein.
  for(let i=0;i<9;i++){
    const x=337+i*14,y=85+Math.sin(i*1.5)*10;
    const paint=c.createLinearGradient(x-8,0,x+13,0);
    paint.addColorStop(0,'#173747');paint.addColorStop(.38,i%3===0?'#a5e2de':'#70b8cb');paint.addColorStop(.64,'#55879c');paint.addColorStop(1,'#173448');
    c.beginPath();c.moveTo(x-9,y+3);c.bezierCurveTo(x-22,y-12,x+1,y-23,x+8,y-4);
    c.bezierCurveTo(x+22,y+20,x-6,y+61,x+8,y+92);c.bezierCurveTo(x+9,y+104,x-7,y+105,x-10,y+91);
    c.bezierCurveTo(x-22,y+53,x+4,y+25,x-9,y+3);c.fillStyle=paint;c.fill();
    for(let j=1;j<=7;j++)stroke(c,[[x-6,y+j*10],[x+5,y+j*10-4]],'#c2faff50');
  }
  c.fillStyle='#195069';c.strokeStyle='#80bfc7';c.lineWidth=1.5;
  c.beginPath();c.moveTo(367,171);c.bezierCurveTo(331,186,340,218,375,216);c.bezierCurveTo(402,214,413,201,432,206);
  c.bezierCurveTo(459,213,475,199,469,181);c.bezierCurveTo(450,161,435,181,413,180);c.closePath();c.fill();c.stroke();
  function arrow(x,y,sign,color){
    c.beginPath();c.moveTo(x,y-sign*120);c.quadraticCurveTo(x-sign*17,y-sign*57,x,y);
    c.strokeStyle='#173743';c.lineWidth=5;c.stroke();
    c.strokeStyle=color;c.lineWidth=2.6;c.setLineDash([4,5]);c.stroke();c.setLineDash([]);
    stroke(c,[[x-6,y-sign*9],[x,y],[x+6,y-sign*9]],color,2.5);
  }
  arrow(358,66,-1,aqua);arrow(447,206,1,violet);
  for(const [x,y] of [[325,60],[340,43],[363,46]]){halo(c,x,y,12,'#278393');bead(c,x,y,4.1,aqua);}
  for(const [x,y] of [[455,226],[475,218]]){halo(c,x,y,12,'#61518b');bead(c,x,y,4.3,violet);}
  stroke(c,[[279,223],[318,223],[348,203]],amber,1);
  const label=(s,x,y,color,size)=>{c.fillStyle=color;c.font='500 '+size+'px "Microsoft YaHei UI",sans-serif';c.fillText(s,x,y);};
  const edge=compact?173:25;
  label('胞外',edge,99,'#acc8d2',compact?19:16);label('胞内',edge,189,'#acc8d2',compact?19:16);
  label('3 Na⁺',245,59,aqua,25);label('2 K⁺',492,220,violet,25);
  label('ATP → ADP + Pi',compact?177:127,compact?249:230,amber,18);
}
