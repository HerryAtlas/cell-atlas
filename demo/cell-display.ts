import * as T from 'three';

// Two removable specimen stands live in the studio, outside the biological
// hierarchy. They never affect bounds, dissection, ray picking or exports.
export function pairDisplay(pair:T.Group) {
  const stands = new T.Group();
  const labels: {object:T.Object3D, text:string, point:T.Vector3}[]=[];
  const materials:T.Material[]=[];
  const steel = new T.MeshStandardMaterial({color:0x34485a,roughness:.31,metalness:.55});
  const bevel = new T.MeshStandardMaterial({color:0x8ca7bb,metalness:.84,roughness:.22});
  materials.push(steel,bevel);
  const column = new T.LatheGeometry([[.53,-.104],[.584,-.102],[.598,-.09],[.601,-.075],
    [.601,-.014],[.598,-.005],[.58,0]].map(([x,y])=>new T.Vector2(x,y)),100);
  const ring = new T.TorusGeometry(.596,.003,8,100);
  const top = new T.CircleGeometry(.599,100,0,Math.PI*2);
  for(const [i,cell] of pair.children.entries()) {
    const stand=new T.Group();
    const c=cell.getWorldPosition(new T.Vector3());
    stand.position.set(c.x,-.602,c.z);
    stand.rotation.x=.126;
    const body=new T.Mesh(column,steel);
    const lip=new T.Mesh(ring,bevel);
    lip.position.y=-.003;
    lip.rotation.x=-Math.PI/2;
    const mat=new T.ShaderMaterial({
      uniforms:{alpha:{value:1},aspect:{value:i?1:1.38}},
      vertexShader:`varying vec2 p;
        void main(){ p=position.xy/.6; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
      fragmentShader:`varying vec2 p; uniform float aspect; uniform float alpha;
        void main(){
          float d=length(p/vec2(aspect,.91));
          float ring=length(p);
          float occlusion=smoothstep(.19,1.14,d);
          float bounce=exp(-2.8*d*d);
          float contact=exp(-4.8*d*d);
          float penumbra=exp(-9.*(p.x+.13)*(p.x+.13)-2.4*(p.y-.26)*(p.y-.26));
          float glint=exp(-13.*(p.x+.57)*(p.x+.57));
          vec3 color=mix(vec3(.004,.009,.016),vec3(.033,.062,.084),occlusion);
          color+=mix(vec3(.092,.028,.059),vec3(.020,.007,.026),smoothstep(-.5,.9,p.y))*bounce;
          color*=1.-.47*contact-.33*penumbra;
          color+=vec3(.052,.076,.097)*glint*occlusion;
          color*=1.-.46*smoothstep(.82,1.,ring);
          gl_FragColor=vec4(color,alpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`
    });
    materials.push(mat);
    const lid=new T.Mesh(top,mat);
    lid.rotation.x=-Math.PI/2;
    stand.add(body,lip,lid);
    stands.add(stand);
    labels.push({object:cell,text:i?'真核细胞 · 动物细胞':'原核细胞 · 细菌',point:new T.Vector3(c.x,.605,c.z)});
  }
  for(const mat of materials) mat.transparent=true;
  function setFade(alpha:number){
    stands.visible=alpha>0;
    for(const mat of materials) {
      if(mat instanceof T.ShaderMaterial) mat.uniforms.alpha.value=alpha;
      else mat.opacity=alpha;
    }
  }
  return {stands,labels,setFade,dispose(){
    stands.removeFromParent();
    for (const obj of [top,ring,column,...materials]) obj.dispose();
  }};
}
