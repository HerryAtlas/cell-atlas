import * as T from 'three';
import {setSectionOnCopy} from './channel.ts';

export type MoleculePick = { unit: T.Object3D, index?: number, section?:boolean };
type Hit = {object:T.Object3D, instanceId?:number};

// A hit on either tail must follow the same index as its own polar head.
// For a protein, glycan or sterol, keep the whole molecule, not one subunit.
export function moleculePick(part:T.Object3D, hit?:Hit):MoleculePick {
  let child=hit?.object;
  if (part.userData.molecule==='lipid') {
    const bilayer=part.children[0];
    if (child?.parent?.parent===bilayer && hit?.instanceId!==undefined) {
      return {unit:child.parent,index:hit.instanceId};
    }
    return {unit:bilayer.children[0],index:0};
  }
  while(child && child.parent!==part) child=child.parent || undefined;
  return {unit:child || part.children.find(n=>n.userData.representative) || part};
}

// Share the immutable geometry and finish. Only these three one-instance
// buffers belong to the inspection view and may be disposed on return.
export function lipidSample(layer:T.Object3D,index:number) {
  const lipid=new T.Group(), matrix=new T.Matrix4(), color=new T.Color();
  lipid.userData.leaflet=Math.sign(layer.userData.explodeY);
  for(const original of layer.children) {
    if (!(original instanceof T.InstancedMesh)) continue;
    if (index<0 || index>=original.count) throw RangeError('Lipid index outside leaflet');
    const mesh=new T.InstancedMesh(original.geometry,original.material,1);
    original.getMatrixAt(index,matrix);
    mesh.setMatrixAt(0,matrix);
    if(original.instanceColor) {
      // Only the assembled slab casts inter-chain shadows. Its baked
      // occlusion would make a central chain nearly black in isolation.
      if (original.userData.tailPigment!==undefined) color.setHex(original.userData.tailPigment);
      else original.getColorAt(index,color);
      mesh.setColorAt(0,color);
    }
    mesh.name=original.name;
    lipid.add(mesh);
  }
  return lipid;
}

// The channel in the original scene remains untouched, including when the
// learner switches models while looking at a section.
export function channelSample(pick:MoleculePick) {
  const copy=pick.unit.clone(true);
  copy.position.setScalar(0);
  copy.quaternion.identity();
  copy.scale.setScalar(1);
  setSectionOnCopy(copy,pick.section ?? !!pick.unit.userData.representative);
  return copy;
}

export function disposeSample(sample:T.Object3D) {
  sample.traverse(mesh=>{
    if(mesh instanceof T.InstancedMesh) mesh.dispose();
    if(mesh instanceof T.Mesh && mesh.userData.inspectionGeometry) mesh.geometry.dispose();
  });
  sample.removeFromParent();
}

export function moleculeText(kind:string,node:T.Object3D){
  switch(kind){
    case 'lipid': return {
      text:node.userData.leaflet>0 ? '这枚磷脂来自外层。蓝色的亲水头朝向细胞外液，两条疏水尾链伸向膜中央。' :
        '这枚磷脂来自内层。蓝色的亲水头朝向细胞质，两条疏水尾链伸向膜中央。',
      tip:'比较两条尾链。一条较直，另一条有折角。转动分子，观察折角如何影响相邻尾链的紧密排列。'};
    case 'channel': return node.userData.representative ? {
      text:'这是通道蛋白的局部剖面。模型省去了两个亚基，便于从侧面看到中央的亲水孔道。',
      tip:'切到俯视，沿孔道看进去。两端的开口较宽，中间较窄。'} : {
      text:'这条通道由六个亚基围成。它们的外侧接触膜脂，内侧围出亲水孔道。',
      tip:'切到俯视，找出六个亚基之间的孔口。侧面看不到孔道，是因为近侧的亚基挡住了视线。'};
    case 'sterol': return {
      text:(node.userData.leaflet>0?'外层':'内层')+'的胆固醇插在磷脂尾链之间。浅黄色的羟基靠近亲水头部，四环骨架和短烃链伸入疏水区。',
      tip:'从羟基沿着分子看，三个六元环与一个五元环连成刚性骨架。'};
    case 'glycan': return {
      text:node.userData.anchoredToProtein ? '这条糖链连接在膜蛋白上，形成糖蛋白。展开时它和膜蛋白留在一起。' :
        '这条糖链连接在外层膜脂上，形成糖脂。展开时它随外层磷脂一起移动。',
      tip:'从连接端沿分支走到糖链末端。这些分支伸向细胞外，参与细胞识别。'};
  }
}
