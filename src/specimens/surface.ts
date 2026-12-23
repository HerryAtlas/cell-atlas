import * as T from 'three';

// The field lives in object space. It turns with the surface and has no UV
// seam at the poles. Filter sub-pixel frequencies before perturbing normals.
type Finish = 'head' | 'protein' | 'tissue' | 'sugar' | 'chain' | 'membrane';
const profiles: Record<Finish, [number,number,number,number]> = {
  // frequency, normal relief, pigmentation contrast, rim
  membrane:[10,.127, .58, .47],
  head:    [20, .058, .28, .77],
  protein: [15, .116, .49, .32],
  tissue:  [11, .119, .46, .23],
  sugar:   [32, .077, .28, .54],
  chain:   [29, .060, .16, .30],
};

// Shared with the cell envelopes, in the same local coordinate space.
export const volumeNoise = `
float bioHash(vec3 p){
  p=fract(p*vec3(.1031,.1030,.0973));
  p+=dot(p,p.yxz+33.33);
  return fract((p.x+p.y)*p.z);
}
// Exact local gradient avoids the 2x2 pixel blocks produced by screen
// derivatives of the finest frequencies, especially at oblique angles.
vec4 bioSample(vec3 q){
  vec3 cell=floor(q);
  vec3 t=fract(q), f=t*t*(3.-2.*t);
  vec4 edge=vec4(bioHash(cell),bioHash(cell+vec3(1,0,0)),
                 bioHash(cell+vec3(0,1,0)),bioHash(cell+vec3(1,1,0)));
  cell.z+=1.;
  vec4 back=vec4(bioHash(cell),bioHash(cell+vec3(1,0,0)),
                 bioHash(cell+vec3(0,1,0)),bioHash(cell+vec3(1,1,0)));
  vec4 slice=mix(edge,back,f.z);
  vec2 pair=mix(slice.xz,slice.yw,f.x);
  vec4 diff=back-edge;
  vec3 gradient=6.*t*(1.-t)*vec3(
    mix(slice.y-slice.x,slice.w-slice.z,f.y),
    pair.y-pair.x,
    mix(mix(diff.x,diff.y,f.x),mix(diff.z,diff.w,f.x),f.y));
  return vec4(gradient,mix(pair.x,pair.y,f.y));
}
float bioNoise(vec3 q){return bioSample(q).w;}`;

const field = `
varying vec3 bioPosition;
uniform mat3 normalMatrix;
uniform vec4 uBioProfile;
// optical depth, scattering, wetness, transmission through the core
uniform vec4 uBioMedium;
${volumeNoise}
`;

// Evaluate three frequency bands in the specimen's own coordinate system.
// Domain warping avoids the grid of the value noise. A separate lacunar
// band breaks the wet highlight without embossing the silhouette.
const relief = `
vec3 fieldPoint=bioPosition*uBioProfile.x;
float span=max(length(dFdx(fieldPoint)),length(dFdy(fieldPoint)));
float soft=1.-smoothstep(.38,1.2,span);
float fine=1.-smoothstep(.096,.38,span);
float tiny=1.-smoothstep(.031,.117,span);
vec4 lowSample=bioSample(fieldPoint);
float broad=lowSample.w-.5;
mat3 turn=mat3(.80,-.36,-.48, .0,.80,-.60, .60,.48,.64);
vec4 midSample=bioSample(3.47*turn*fieldPoint+vec3(5.4,9.1,3.1)+1.25*broad);
float grain=midSample.w-.5;
vec4 highSample=bioSample(10.63*fieldPoint+vec3(1.8,2.3,4.7)*grain);
float speck=highSample.w-.5;
float pigment=broad*soft+grain*fine*.64+speck*tiny*.45;
float fleck=smoothstep(.16,.375,speck)*tiny;
vec3 localSlope=lowSample.xyz*soft+transpose(turn)*midSample.xyz*.94*fine+
                highSample.xyz*.83*tiny;
vec3 grad=normalMatrix*localSlope;
grad*=length(localSlope)/max(length(grad),.0001);
vec3 bioSmoothNormal=normal;
normal=normalize(normal-uBioProfile.y*(grad-normal*dot(normal,grad)));
diffuseColor.rgb*=clamp(1.+uBioProfile.z*pigment,.48,1.58);
roughnessFactor=clamp(roughnessFactor+.12*pigment+.055*fleck,.14,.89);
`;

// A direct-light approximation to subsurface transport. Integrate a short
// chord for rounded structures, or a longer oblique path for a thin sheet.
// Optical distances are illustrative; no camera-depth readback or stale
// screen-space colour is baked into the model.
const scattering = `
float facing=clamp(dot(bioSmoothNormal,geometryViewDir),0.,1.);
float glancing=1.-facing;
vec3 basePigment=sqrt(clamp(diffuseColor.rgb,vec3(.001),vec3(1.)));
vec3 sigma=vec3(1.68)-1.34*basePigment;
float localDepth=uBioMedium.x*clamp(1.+.82*pigment,.46,1.7);
#ifdef BIO_SHEET
  float opticalPath=localDepth*inversesqrt(.23+facing*facing);
  // More light is absorbed when looking along a curved wall. Never seal
  // the clear capsule or mask a selected organelle behind the window.
  diffuseColor.a=1.-pow(max(1.-diffuseColor.a,0.),clamp(.85+.53*glancing+.34*pigment,.54,1.56));
#else
  float opticalPath=localDepth*(.29+.96*facing);
#endif
vec3 through=exp(-sigma*opticalPath);
vec3 subsurface=vec3(0.);
#ifdef BIO_POLAR
  // A ray entering the curved head travels to the opposite side. Use
  // the exit normal for focusing and the chord length for attenuation.
  vec3 refracted=refract(-geometryViewDir,bioSmoothNormal,.742);
  float chord=-2.*dot(bioSmoothNormal,refracted);
  vec3 exitNormal=normalize(bioSmoothNormal+chord*refracted);
  vec3 inside=exp(-sigma*(localDepth*.78*chord));
  vec3 lens=vec3(0.);
#endif
#if NUM_DIR_LIGHTS > 0
  for(int bioI=0;bioI<NUM_DIR_LIGHTS;bioI++){
    vec3 L=directionalLights[bioI].direction;
    vec3 energy=directionalLights[bioI].color;
    float NL=dot(bioSmoothNormal,L);
    float back=max(0.,-NL);
    float wrap=max(0.,(.52+NL)/1.52)-max(0.,NL);
    float cosTheta=max(0.,dot(geometryViewDir,-L));
    float forward=cosTheta*cosTheta;
    float scatterWeight=wrap*.37+back*(.18+.82*forward*forward)*(.12+.88*glancing+uBioMedium.w);
    subsurface+=energy*scatterWeight;
    #ifdef BIO_POLAR
      float entering=max(0.,dot(exitNormal,L));
      float focused=max(0.,dot(normalize(exitNormal-.44*bioSmoothNormal),L));
      lens+=energy*entering*(.094+1.13*pow(focused,24.));
    #endif
  }
#endif
vec3 glowTint=mix(basePigment,diffuseColor.rgb,.36);
vec3 reflected=reflect(-geometryViewDir,normal);
float rim=glancing*glancing;
vec3 tint=mix(basePigment,vec3(.40,.76,1.),.27);
float fresnel=rim*(.38+.62*glancing);
float softStrip=pow(max(0.,dot(reflected,normalize(vec3(-.45,.68,-.58)))),18.);
float humid=uBioMedium.z*(.89-.16*pigment);
outgoingLight+=uBioMedium.y*through*glowTint*subsurface;
outgoingLight+=tint*uBioProfile.w*(fresnel*.58+.012);
outgoingLight+=humid*(.06+.6*softStrip)*fleck*tint;
#ifdef BIO_POLAR
  // The far-side highlight narrows towards the equator. Keeping these
  // instances depth-writing means hundreds of lipids can overlap cleanly.
  float caustic=exp(-35.*(facing-.54-.08*pigment)*(facing-.54-.08*pigment));
  float under=pow(max(0.,dot(normal,normalize(vec3(.30,-.72,.64)))),9.);
  float band=smoothstep(.24,.95,-reflected.y+.14*reflected.x);
  outgoingLight*=.64+.18*facing;
  outgoingLight+=inside*glowTint*lens*(.57+.31*pigment);
  // Microscopic concentration variations inside the sphere remain in object
  // space when the user turns it; the highlight follows the incident light.
  vec3 localRay=normalize(transpose(normalMatrix)*refracted);
  vec3 samplePos=fieldPoint+.87*chord*localRay;
  float pearl=bioNoise(samplePos*2.8+broad*1.21);
  float seed=smoothstep(.65,.89,pearl)*soft;
  vec3 pearlTint=mix(tint,vec3(.83,.94,1.),.31);
  outgoingLight+=inside*pearlTint*(seed*(.15+.34*caustic)+.06*pearl);
  outgoingLight+=pearlTint*(.30+.19*pearl)*softStrip;
  outgoingLight+=through*(basePigment*(.68*under+.14*caustic)+tint*(.25*band*caustic+.08*rim));
#else
  outgoingLight+=humid*tint*(.31*softStrip+.055*rim)*(.57+.94*fine*grain);
  #ifdef BIO_SHEET
    float foldLight=smoothstep(.17,.36,grain+.24*speck)*fine;
    outgoingLight+=tint*(.049+.13*rim)*foldLight;
    outgoingLight += through*glowTint*.078*(.55+pigment);
  #endif
#endif
`;

const media: Record<Finish, [number,number,number,number]> = {
  head:     [.77,.62,.62,.19],
  protein:  [1.22,.51,.82,.05],
  tissue:   [1.27,.40,.69,.08],
  sugar:    [.64,.67,.53,.14],
  chain:    [.78,.32,.48,.04],
  membrane: [.79,.48,.96,.12],
};

export function microSurface<M extends T.MeshStandardMaterial>(material:M, kind:Finish):M {
  const flags=kind==='head'||kind==='sugar'?'#define BIO_POLAR':kind==='membrane'?'#define BIO_SHEET':'';
  material.customProgramCacheKey=()=>'atlas-bio-3-'+flags;
  material.onBeforeCompile=shader=>{
    shader.uniforms.uBioProfile={value:new T.Vector4(...profiles[kind])};
    shader.uniforms.uBioMedium={value:new T.Vector4(...media[kind])};
    shader.vertexShader=shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 bioPosition;')
      .replace('#include <begin_vertex>',`#include <begin_vertex>
        bioPosition=position;
        #ifdef USE_INSTANCING
          bioPosition=(instanceMatrix*vec4(position,1.)).xyz;
        #endif`);
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <common>', '#include <common>\n'+flags+'\n'+field)
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n'+relief)
      .replace('#include <opaque_fragment>',scattering+'\n#include <opaque_fragment>');
  };
  return material;
}

// Three.Material.clone() resets the shader hooks. Preserve them on selection
// and when extracting a single instance for the classroom detail viewer.
export function detailCopy<M extends T.Material>(material:M):M {
  const copy=material.clone();
  copy.onBeforeCompile=material.onBeforeCompile;
  copy.customProgramCacheKey=material.customProgramCacheKey;
  return copy;
}
