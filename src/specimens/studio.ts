import * as T from 'three';

// The dark space between the panels matters as much as the lights. It gives
// clear shells a readable rim without whitening everything inside the cell.
export function specimenReflections(renderer: T.WebGLRenderer, scene: T.Scene) {
  const set = new T.Scene();
  set.background = new T.Color(0x10192e);
  const panel = (x:number, y:number, z:number, w:number, h:number, color:number, power:number) => {
    const light = new T.Mesh(new T.PlaneGeometry(w,h),
      new T.MeshBasicMaterial({color: new T.Color(color).multiplyScalar(power),toneMapped:false}));
    light.position.set(x,y,z);
    light.lookAt(0,0,0);
    set.add(light);
  };
  panel(-3.8,5.8,3.4,6.4,1.38,0xffedd9,12);
  panel(5.6,1.8,2,1.16,4.4,0xb1e4ff,8.1);
  panel(-5.2,.5,-3.3,1.1,5,0x97bfff,8);
  panel(.2,4,-5.5,7,1.45,0xc6eeff,11);
  panel(.8,-4,2,5,.75,0xcdadff,2.8);
  panel(-3.6,1.9,-4.2,4.55,.46,0xffabc8,11);
  // Secondary strip lights create narrow highlights on hydrated films.
  panel(-3.3,2.3,4.9,1.08,.34,0xf2fcff,13);
  panel(4,-1.5,-4.6,3.5,.41,0xffbaca,7);
  const pmrem = new T.PMREMGenerator(renderer);
  const env = pmrem.fromScene(set,.025);
  for (const mesh of set.children) if (mesh instanceof T.Mesh) {
    mesh.geometry.dispose(); mesh.material.dispose();
  }
  pmrem.dispose();
  scene.environment = env.texture;
  scene.environmentIntensity = .44;
  return env;
}

export function specimenStudio(renderer: T.WebGLRenderer, scene: T.Scene, shadows = true) {
  const env=specimenReflections(renderer,scene);
  scene.add(new T.HemisphereLight(0xe1f3ff,0x775789,.25));
  const key = new T.DirectionalLight(0xfff2e5,2.04);
  key.position.set(-5.9,7.1,4.8);
  if (shadows) {
    key.castShadow = true;
    key.shadow.mapSize.set(1024,1024);
    key.shadow.intensity = .86;
    key.shadow.radius = 2;
    key.shadow.normalBias = .005;
    key.shadow.bias = -.00024;
    Object.assign(key.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.1,far:24});
    key.shadow.camera.updateProjectionMatrix();
  }
  scene.add(key);
  const fill = new T.DirectionalLight(0x9fd5ff,.44);
  fill.position.set(6,1,4);
  const rim = new T.DirectionalLight(0x99d6ff,3.08);
  rim.position.set(2.5,3,-5);
  const bounce = new T.DirectionalLight(0xff88b2,.65);
  bounce.position.set(-3,-3,-2);
  scene.add(fill,rim,bounce);
  return env;
}

export function specimenShadows(root:T.Object3D) {
  root.traverse(n=>{
    if (!(n instanceof T.Mesh) || !n.material || Array.isArray(n.material)) return;
    if (n.material.transparent) {
      n.material.depthWrite = false;
      n.receiveShadow = n.material instanceof T.MeshStandardMaterial && n.material.opacity>.3;
      return;
    }
    // The outer transparent shell must never cast a solid shadow on the interior.
    n.castShadow = n.receiveShadow = n.material instanceof T.MeshStandardMaterial;
  });
}
