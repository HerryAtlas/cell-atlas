import * as T from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';

// Keep the translucent surfaces in linear light until the last pass.
// Never draw labels or teaching controls into a post-processing target.
const vertexShader=`
  varying vec2 coord;
  void main() {
    coord=uv;
    gl_Position=vec4(position.xy,0.,1.);
  }`;

const diffusion=`
  varying vec2 coord;
  uniform sampler2D radiance;
  uniform vec2 texel;

  vec3 source(vec2 offset){
    vec3 c=texture2D(radiance,coord+offset*texel).rgb;
    // A soft knee carries the colour of the bright material, not its
    // brightest channel. Limit the radius of isolated specular fireflies.
    float peak=max(c.r,max(c.g,c.b));
    return c*(smoothstep(.26,1.35,peak)/(1.+.18*peak));
  }
  void main(){
    vec3 s=source(vec2(0.))*.20;
    s+=.12*(source(vec2(1.,1.))+source(vec2(1.,-1.))+
            source(vec2(-1.,1.))+source(vec2(-1.,-1.)));
    s+=.08*(source(vec2(2.5,0.))+source(vec2(-2.5,0.))+
            source(vec2(0.,2.5))+source(vec2(0.,-2.5)));
    gl_FragColor=vec4(s,1.);
  }`;

const finish=`
  varying vec2 coord;
  uniform sampler2D radiance;
  uniform sampler2D lightField;
  uniform sampler2D viewDepth;
  uniform vec2 texel;
  uniform mat4 unproject;
  uniform float softness;

  vec3 atView(vec2 uv){
    float d=texture2D(viewDepth,uv).r;
    vec4 p=unproject*vec4(uv*2.-1.,2.*d-1.,1.);
    return p.xyz/p.w;
  }
  vec3 slope(vec3 p,vec2 offset){
    vec3 a=atView(coord+offset)-p;
    vec3 b=p-atView(coord-offset);
    return abs(a.z)<abs(b.z)?a:b;
  }
  // Project into view space for both orthographic comparison and perspective
  // detail. Use the nearest continuous side at a cut edge to avoid dark haloes.
  float contact(vec3 center,out vec3 diffused){
    diffused=center;
    if(texture2D(viewDepth,coord).r>=.999999) return 0.;
    vec3 p=atView(coord);
    vec3 dx=slope(p,vec2(texel.x,0.));
    vec3 dy=slope(p,vec2(0.,texel.y));
    vec3 n=cross(dx,dy);
    n/=max(length(n),1.e-10);
    float pitch=max(1.e-6,min(length(dx),length(dy)));
    float pixels=clamp(.084/pitch,6.,32.);
    vec2 dir=vec2(.845,.535);
    float occ=0.;
    vec3 sum=center*1.7,weights=vec3(1.7);
    for(int i=0;i<14;i++){
      float t=(float(i)+.5)/14.;
      vec2 tap=coord+texel*dir*(1.45+pixels*t*t);
      vec3 delta=atView(tap)-p;
      float d=max(.00001,length(delta));
      float above=max(0.,dot(n,delta)/d-.055);
      occ+=above*(1.-smoothstep(.045,.19,d));
      // Follow nearby surfaces only. Discard the other side of a cut,
      // and give warm wavelengths a slightly longer diffusion distance.
      if(i<8){
        vec3 kernel=exp(-d*d*vec3(3900.,7100.,8000.));
        weights+=kernel;
        sum+=min(texture2D(radiance,tap).rgb,vec3(3.))*kernel;
      }
      dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
    }
    diffused=sum/weights;
    return min(.70,occ*.155);
  }
  void main(){
    vec3 raw=texture2D(radiance,coord).rgb;
    vec3 scatter=texture2D(lightField,coord).rgb*.24;
    vec2 d=vec2(1.,0.);
    for(int i=0;i<8;i++){
      scatter+=texture2D(lightField,coord+texel*d*5.*softness).rgb*.060;
      scatter+=texture2D(lightField,coord+texel*d*12.*softness).rgb*.035;
      d=mat2(.707107,.707107,-.707107,.707107)*d;
    }
    vec3 diffused;
    float ao=contact(raw,diffused);
    vec3 lit=mix(raw,diffused,.19)*(1.-ao*vec3(.93,.96,.89));
    lit*=vec3(1.04,.98,1.04);
    // Small local diffusion, no full-screen blur of cytoskeleton or tail tips.
    lit+=scatter*.22 + textureLod(lightField,coord,3.).rgb*.077;
    gl_FragColor=vec4(lit,1.);
    #include <tonemapping_fragment>
    // Retain the gallery background and floor in the lowest light levels.
    gl_FragColor.rgb=mix(max(gl_FragColor.rgb,raw*.82),gl_FragColor.rgb,
      smoothstep(.014,.07,max(raw.r,max(raw.g,raw.b))));
    #include <colorspace_fragment>
  }`;

// On devices without renderable half-float colour the specimen's material
// still provides the same absorption and scattering, rendered directly.
export function tissueLight(renderer:T.WebGLRenderer) {
  if(!renderer.extensions.has('EXT_color_buffer_float')) return null;
  const gl=renderer.getContext() as WebGL2RenderingContext;
  const samples=gl.getInternalformatParameter(gl.RENDERBUFFER,gl.RGBA16F,gl.SAMPLES) as Int32Array;
  const buffer=new T.WebGLRenderTarget(1,1,{
    type:T.HalfFloatType, samples:samples.includes(4)?4:0,
    depthTexture:new T.DepthTexture(1,1,T.UnsignedIntType)
  });
  const light=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthBuffer:false,
    generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
  const size=new T.Vector2();
  const texel={value:new T.Vector2()};
  const radiance={value:buffer.texture};
  const unproject={value:new T.Matrix4()};
  const softness={value:1};
  const extract=new T.ShaderMaterial({vertexShader,fragmentShader:diffusion,
    uniforms:{radiance,texel},toneMapped:false,depthTest:false,depthWrite:false});
  const composite=new T.ShaderMaterial({vertexShader,fragmentShader:finish,
    uniforms:{radiance,texel,unproject,softness,lightField:{value:light.texture},
      viewDepth:{value:buffer.depthTexture}},depthTest:false,depthWrite:false});
  const quad=new FullScreenQuad(extract);
  function render(scene:T.Scene,camera:T.Camera){
    renderer.getDrawingBufferSize(size);
    // Bound memory and bandwidth at high device-pixel ratios.
    const scale=Math.min(1,Math.sqrt(1800000/(size.x*size.y)));
    const w=Math.max(1,Math.round(size.x*scale)),h=Math.max(1,Math.round(size.y*scale));
    buffer.setSize(w,h);
    light.setSize(Math.ceil(w/4),Math.ceil(h/4));
    texel.value.set(1/w,1/h);
    softness.value=Math.min(1.9,Math.max(.65,w/930));
    unproject.value.copy(camera.projectionMatrixInverse);
    const target=renderer.getRenderTarget();
    try{
      renderer.setRenderTarget(buffer);
      renderer.render(scene,camera);
      renderer.setRenderTarget(light);
      quad.material=extract;
      quad.render(renderer);
    }finally{
      renderer.setRenderTarget(target);
    }
    quad.material=composite;
    quad.render(renderer);
  }
  return {render,dispose(){
    quad.dispose(); extract.dispose(); composite.dispose(); light.dispose(); buffer.dispose();
  }};
}
