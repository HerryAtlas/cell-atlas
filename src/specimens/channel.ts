import * as T from 'three';
import { microSurface } from './surface.ts';
import { TAU, add } from './primitives.ts';

// Sweep a rounded sector around a tapered, water-filled lumen. The seam and
// poles are welded so specular highlights cross each subunit uninterrupted.
function poreSector(axis:number, phase:number, colors:T.Color[], exposed:number, section:boolean) {
  const columns=48, rows=52;
  const vertices:number[]=[], shades:number[]=[], index:number[]=[];
  const tint=new T.Color();
  const shoulderScale=section ? 1 : .92;
  for(let row=0;row<=rows;row++) {
    const t=Math.PI*row/rows, u=Math.cos(t);
    const pole=row===0||row===rows;
    const taper=pole ? 0 : Math.pow(Math.sin(t),.49);
    const y=.733*u;
    const collar=Math.exp(-Math.pow((Math.abs(y)-.52)/.205,2));
    const mouth=T.MathUtils.smoothstep(Math.abs(y),.115,.71);
    // The narrow waist remains clear along the axis, including at the
    // filter in the separate ion-transport lesson.
    const inner=.134+.113*mouth;
    const outer=shoulderScale*(.454+.138*collar+.041*mouth+.022*Math.sin(6*y+phase));
    const turn=.095*Math.sin(4.5*y)+.031*Math.sin(7*y+phase);
    for(let col=0;col<(pole?1:columns);col++) {
      const a=TAU*col/columns;
      const x=Math.cos(a), z=Math.sin(a);
      const side=taper*x*(1+.45*z*z), radial=taper*z*(1+.45*x*x);
      const azimuth=axis+turn+side*(.607+.107*collar+.025*Math.cos(7*y+phase));
      // The folded exterior has oblique grooves, soft lobes near each end
      // and a smoother lining towards the central water path.
      const groove=Math.cos(10*side+4*y+phase);
      const lobe=Math.sin(9*y+phase-4*side)*Math.cos(5*side+1.6*y);
      const relief=.024*lobe+.013*groove+.006*Math.sin(23*y-7*side+phase);
      const r=.5*(inner+outer+radial*(outer-inner))
        +taper*relief*(.65+.5*radial)+.005*side*Math.sin(13*y+phase);
      const h=y*(1+.034*Math.cos(phase))+taper*(.041*side*Math.sin(5*y+phase)
        +.064*radial*(.3+u)+.015*lobe);
      vertices.push(r*Math.cos(azimuth),h,r*Math.sin(azimuth));
      // Recesses stay dark. The exposed section picks up a narrow lilac edge
      // where the cut wall turns into the flared vestibule.
      const lining=Math.max(0,-radial);
      const edge=Math.pow(Math.max(0,side*exposed),7)*Math.exp(-30*(radial+.32)**2);
      const shade=1-.49*side*side-.36*lining*(1-mouth);
      tint.copy(colors[0]).lerp(colors[1],.23+.36*collar+.15*u+.08*Math.sin(phase))
        .multiplyScalar(shade*(1+.09*groove+.13*lobe))
        .lerp(colors[2],.55*edge+lining*(.055+.41*mouth));
      tint.toArray(shades,shades.length);
    }
  }
  const bottom=vertices.length/3-1;
  for(let row=0;row<rows;row++) for(let col=0;col<columns;col++) {
    const next=(col+1)%columns, start=1+columns*(row-1);
    const a=start+col, b=start+next;
    if(row===0) index.push(0,a+columns,b+columns);
    else if(row===rows-1) index.push(a,bottom,b);
    else index.push(a,a+columns,b, b,a+columns,b+columns);
  }
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
  geometry.setAttribute('color',new T.Float32BufferAttribute(shades,3));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}

type Palette='violet'|'indigo'|'blue';
function poreColors(palette:Palette){
  return {
    violet:[0x38145f,0xad73e7,0xddbcff], indigo:[0x142382,0x5767ed,0x81e8ff],
    blue:[0x093184,0x2481d0,0x71ecff],
  }[palette].map(c=>new T.Color(c));
}
export function proteinPore(parent:T.Group, cut:boolean, palette:Palette, seed=0) {
  const colors=poreColors(palette);
  const ring=new T.Group();
  ring.name='channel-lumen';
  parent.add(ring);
  const count=cut?4:6;
  const offset=cut ? (palette==='blue'?Math.PI/2:1.25) : .72+seed*.31;
  // Keep the construction parameters on the ring so that even a cloned
  // teaching specimen can recover the two omitted subunits for comparison.
  ring.userData.pore={offset,seed,palette};
  const finish=microSurface(new T.MeshPhysicalMaterial({vertexColors:true,roughness:.305,
    metalness:.036,clearcoat:.71,clearcoatRoughness:.20}), 'protein');
  for(let k=0;k<count;k++) {
    const axis=offset+(cut?k+1.5:k)*TAU/6;
    const edge=cut ? (k===0?-1:k===count-1?1:0) : 0;
    const geom=poreSector(axis,k*1.3+seed,colors,edge,cut);
    const subunit=add(geom,finish,null,null,ring);
    subunit.name='pore-subunit-'+k;
  }
  return ring;
}

// Only edit a private inspection copy. Four original sectors are shared by
// both views; their shape, pigment and positions remain exactly unchanged.
export function setSectionOnCopy(copy:T.Object3D,section:boolean){
  const ring=copy.children[0];
  const {offset,seed,palette}=ring.userData.pore as {offset:number,seed:number,palette:Palette};
  if (section && ring.children.length===6) {
    // Expose two adjacent sectors on the viewer-facing side of this channel.
    const first=(Math.round((1.25-offset)*6/TAU-.5)+6)%6;
    ring.remove(ring.children[first],ring.children[(first+1)%6]);
  } else if(!section && ring.children.length===4) {
    const colors=poreColors(palette);
    const material=(ring.children[0] as T.Mesh).material as T.MeshPhysicalMaterial;
    for (let k=4;k<6;k++){
      const geometry=poreSector(offset+(k+1.5)*TAU/6,k*1.3+seed,colors,0,true);
      const wall=new T.Mesh(geometry,material);
      wall.userData.inspectionGeometry=true;
      wall.name='pore-subunit-'+k;
      ring.add(wall);
    }
  }
  copy.userData.representative=section;
}
