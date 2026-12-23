const Pn={ROTATE:0,DOLLY:1,PAN:2},Rn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Eu=0,Zo=1,Ru=2,rr=1,Cu=2,tr=3,ii=0,qe=1,_n=2,Nn=0,sr=1,Yo=2,$o=3,tl=4,wu=5,Ui=100,Pu=101,Nu=102,Fu=103,Iu=104,Ou=200,Lu=201,Vu=202,Du=203,xc=204,vc=205,ku=206,Ku=207,Bu=208,qu=209,Wu=210,Hu=211,zu=212,Gu=213,Ju=214,ha=0,da=1,fa=2,dr=3,pa=4,ma=5,ga=6,Sa=7,yc=0,Xu=1,ju=2,Sn=0,bc=1,Ac=2,Tc=3,co=4,Mc=5,Uc=6,_c=7,Ec=300,ri=301,Oi=302,Rs=303,Cs=304,bs=306,xa=1e3,Cn=1001,va=1002,Ce=1003,Qu=1004,_r=1005,Fe=1006,ws=1007,Gn=1008,Je=1009,Rc=1010,Cc=1011,fr=1012,uo=1013,cn=1014,on=1015,tn=1016,ho=1017,fo=1018,pr=1020,wc=35902,Pc=35899,Nc=1021,Fc=1022,ln=1023,In=1026,ni=1027,po=1028,mo=1029,si=1030,go=1031,So=1033,is=33776,rs=33777,ss=33778,as=33779,ya=35840,ba=35841,Aa=35842,Ta=35843,Ma=36196,Ua=37492,_a=37496,Ea=37488,Ra=37489,cs=37490,Ca=37491,wa=37808,Pa=37809,Na=37810,Fa=37811,Ia=37812,Oa=37813,La=37814,Va=37815,Da=37816,ka=37817,Ka=37818,Ba=37819,qa=37820,Wa=37821,Ha=36492,za=36494,Ga=36495,Ja=36283,Xa=36284,us=36285,ja=36286,Qa=2200,Zu=2201,Yu=2202,hs=2300,Za=2301,Ps=2302,el=2303,Ei=2400,Ri=2401,ds=2402,xo=2500,$u=2501,th=3200,Ya=0,eh=1,zn="",Be="srgb",fs="srgb-linear",ps="linear",le="srgb",Ns=7680,nh=519,ih=512,rh=513,sh=514,vo=515,ah=516,oh=517,yo=518,lh=519,ch=35044,nl="300 es",gn=2e3,mr=2001;function uh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function hh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ms(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function dh(){const i=ms("canvas");return i.style.display="block",i}const il={};function rl(...i){const t="THREE."+i.shift();console.log(t,...i)}function Ic(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Wt(...i){i=Ic(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ht(...i){i=Ic(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Pi(...i){const t=i.join(" ");t in il||(il[t]=!0,Wt(...i))}function fh(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const ph={[ha]:da,[fa]:ga,[pa]:Sa,[dr]:ma,[da]:ha,[ga]:fa,[Sa]:pa,[ma]:dr};class On{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const r=n[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}}const Pe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let sl=1234567;const ar=Math.PI/180,gr=180/Math.PI;function jn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pe[i&255]+Pe[i>>8&255]+Pe[i>>16&255]+Pe[i>>24&255]+"-"+Pe[t&255]+Pe[t>>8&255]+"-"+Pe[t>>16&15|64]+Pe[t>>24&255]+"-"+Pe[e&63|128]+Pe[e>>8&255]+"-"+Pe[e>>16&255]+Pe[e>>24&255]+Pe[n&255]+Pe[n>>8&255]+Pe[n>>16&255]+Pe[n>>24&255]).toLowerCase()}function Jt(i,t,e){return Math.max(t,Math.min(e,i))}function bo(i,t){return(i%t+t)%t}function mh(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function gh(i,t,e){return i!==t?(e-i)/(t-i):0}function or(i,t,e){return(1-e)*i+e*t}function Sh(i,t,e,n){return or(i,t,1-Math.exp(-e*n))}function xh(i,t=1){return t-Math.abs(bo(i,t*2)-t)}function vh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function yh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function bh(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ah(i,t){return i+Math.random()*(t-i)}function Th(i){return i*(.5-Math.random())}function Mh(i){i!==void 0&&(sl=i);let t=sl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Uh(i){return i*ar}function _h(i){return i*gr}function Eh(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Rh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ch(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function wh(i,t,e,n,r){const s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),u=a((t+n)/2),d=s((t-n)/2),h=a((t-n)/2),f=s((n-t)/2),g=a((n-t)/2);switch(r){case"XYX":i.set(o*u,l*d,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*d,o*c);break;case"ZXZ":i.set(l*d,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*u,o*c);break;default:Wt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function _i(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Le(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const Ye={DEG2RAD:ar,RAD2DEG:gr,generateUUID:jn,clamp:Jt,euclideanModulo:bo,mapLinear:mh,inverseLerp:gh,lerp:or,damp:Sh,pingpong:xh,smoothstep:vh,smootherstep:yh,randInt:bh,randFloat:Ah,randFloatSpread:Th,seededRandom:Mh,degToRad:Uh,radToDeg:_h,isPowerOfTwo:Eh,ceilPowerOfTwo:Rh,floorPowerOfTwo:Ch,setQuaternionFromProperEuler:wh,normalize:Le,denormalize:_i};class ot{static{ot.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $e{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let l=n[r+0],c=n[r+1],u=n[r+2],d=n[r+3],h=s[a+0],f=s[a+1],g=s[a+2],b=s[a+3];if(d!==b||l!==h||c!==f||u!==g){let m=l*h+c*f+u*g+d*b;m<0&&(h=-h,f=-f,g=-g,b=-b,m=-m);let p=1-o;if(m<.9995){const A=Math.acos(m),y=Math.sin(A);p=Math.sin(p*A)/y,o=Math.sin(o*A)/y,l=l*p+h*o,c=c*p+f*o,u=u*p+g*o,d=d*p+b*o}else{l=l*p+h*o,c=c*p+f*o,u=u*p+g*o,d=d*p+b*o;const A=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=A,c*=A,u*=A,d*=A}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,r,s,a){const o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],d=s[a],h=s[a+1],f=s[a+2],g=s[a+3];return t[e]=o*g+u*d+l*f-c*h,t[e+1]=l*g+u*h+c*d-o*f,t[e+2]=c*g+u*f+o*h-l*d,t[e+3]=u*g-o*d-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),d=o(s/2),h=l(n/2),f=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"YZX":this._x=h*u*d+c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d-h*f*g;break;case"XZY":this._x=h*u*d-c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d+h*f*g;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=n+o+d;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-r*o,this._w=a*u-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{static{P.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(al.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(al.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*n),u=2*(o*e-s*r),d=2*(s*n-a*e);return this.x=e+l*c+a*d-o*u,this.y=n+l*u+o*c-s*d,this.z=r+l*d+s*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Fs.copy(this).projectOnVector(t),this.sub(Fs)}reflect(t){return this.sub(Fs.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Fs=new P,al=new $e;class Gt{static{Gt.prototype.isMatrix3=!0}constructor(t,e,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c)}set(t,e,n,r,s,a,o,l,c){const u=this.elements;return u[0]=t,u[1]=r,u[2]=o,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],g=n[8],b=r[0],m=r[3],p=r[6],A=r[1],y=r[4],S=r[7],U=r[2],M=r[5],R=r[8];return s[0]=a*b+o*A+l*U,s[3]=a*m+o*y+l*M,s[6]=a*p+o*S+l*R,s[1]=c*b+u*A+d*U,s[4]=c*m+u*y+d*M,s[7]=c*p+u*S+d*R,s[2]=h*b+f*A+g*U,s[5]=h*m+f*y+g*M,s[8]=h*p+f*S+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*s*u+n*o*l+r*s*c-r*a*l}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,h=o*l-u*s,f=c*s-a*l,g=e*d+n*h+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/g;return t[0]=d*b,t[1]=(r*c-u*n)*b,t[2]=(o*n-r*a)*b,t[3]=h*b,t[4]=(u*e-r*l)*b,t[5]=(r*s-o*e)*b,t[6]=f*b,t[7]=(n*l-c*e)*b,t[8]=(a*e-n*s)*b,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Is.makeScale(t,e)),this}rotate(t){return Pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Is.makeRotation(-t)),this}translate(t,e){return Pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Is.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Is=new Gt,ol=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ll=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ph(){const i={enabled:!0,workingColorSpace:fs,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===le&&(r.r=Fn(r.r),r.g=Fn(r.g),r.b=Fn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===le&&(r.r=Ni(r.r),r.g=Ni(r.g),r.b=Ni(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===zn?ps:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Pi("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Pi("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fs]:{primaries:t,whitePoint:n,transfer:ps,toXYZ:ol,fromXYZ:ll,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:n,transfer:le,toXYZ:ol,fromXYZ:ll,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),i}const ne=Ph();function Fn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ni(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let hi;class Nh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{hi===void 0&&(hi=ms("canvas")),hi.width=t.width,hi.height=t.height;const r=hi.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=hi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ms("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Fn(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fn(e[n]/255)*255):e[n]=Fn(e[n]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Fh=0;class Ao{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fh++}),this.uuid=jn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Os(r[a].image)):s.push(Os(r[a]))}else s=Os(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function Os(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Nh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}let Ih=0;const Ls=new P;class Ie extends On{constructor(t=Ie.DEFAULT_IMAGE,e=Ie.DEFAULT_MAPPING,n=Cn,r=Cn,s=Fe,a=Gn,o=ln,l=Je,c=Ie.DEFAULT_ANISOTROPY,u=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ih++}),this.uuid=jn(),this.name="",this.source=new Ao(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ls).x}get height(){return this.source.getSize(Ls).y}get depth(){return this.source.getSize(Ls).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ec)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xa:t.x=t.x-Math.floor(t.x);break;case Cn:t.x=t.x<0?0:1;break;case va:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xa:t.y=t.y-Math.floor(t.y);break;case Cn:t.y=t.y<0?0:1;break;case va:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ie.DEFAULT_IMAGE=null;Ie.DEFAULT_MAPPING=Ec;Ie.DEFAULT_ANISOTROPY=1;class Se{static{Se.prototype.isVector4=!0}constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],g=l[9],b=l[2],m=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+b)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,S=(f+1)/2,U=(p+1)/2,M=(u+h)/4,R=(d+b)/4,v=(g+m)/4;return y>S&&y>U?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=M/n,s=R/n):S>U?S<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),n=M/r,s=v/r):U<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(U),n=R/s,r=v/s),this.set(n,r,s,e),this}let A=Math.sqrt((m-g)*(m-g)+(d-b)*(d-b)+(h-u)*(h-u));return Math.abs(A)<.001&&(A=1),this.x=(m-g)/A,this.y=(d-b)/A,this.z=(h-u)/A,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Oh extends On{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e),this.textures=[];const r={width:t,height:e,depth:n.depth},s=new Ie(r),a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Fe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new Ao(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class je extends Oh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Oc extends Ie{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Lh extends Ie{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class se{static{se.prototype.isMatrix4=!0}constructor(t,e,n,r,s,a,o,l,c,u,d,h,f,g,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c,u,d,h,f,g,b,m)}set(t,e,n,r,s,a,o,l,c,u,d,h,f,g,b,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=g,p[11]=b,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new se().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,r=1/di.setFromMatrixColumn(t,0).length(),s=1/di.setFromMatrixColumn(t,1).length(),a=1/di.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const h=a*u,f=a*d,g=o*u,b=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=h-b*c,e[9]=-o*l,e[2]=b-h*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){const h=l*u,f=l*d,g=c*u,b=c*d;e[0]=h+b*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=f*o-g,e[6]=b+h*o,e[10]=a*l}else if(t.order==="ZXY"){const h=l*u,f=l*d,g=c*u,b=c*d;e[0]=h-b*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*u,e[9]=b-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const h=a*u,f=a*d,g=o*u,b=o*d;e[0]=l*u,e[4]=g*c-f,e[8]=h*c+b,e[1]=l*d,e[5]=b*c+h,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const h=a*l,f=a*c,g=o*l,b=o*c;e[0]=l*u,e[4]=b-h*d,e[8]=g*d+f,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*d+g,e[10]=h-b*d}else if(t.order==="XZY"){const h=a*l,f=a*c,g=o*l,b=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+b,e[5]=a*u,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*u,e[10]=b*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vh,t,Dh)}lookAt(t,e,n){const r=this.elements;return He.subVectors(t,e),He.lengthSq()===0&&(He.z=1),He.normalize(),kn.crossVectors(n,He),kn.lengthSq()===0&&(Math.abs(n.z)===1?He.x+=1e-4:He.z+=1e-4,He.normalize(),kn.crossVectors(n,He)),kn.normalize(),Er.crossVectors(He,kn),r[0]=kn.x,r[4]=Er.x,r[8]=He.x,r[1]=kn.y,r[5]=Er.y,r[9]=He.y,r[2]=kn.z,r[6]=Er.z,r[10]=He.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],g=n[2],b=n[6],m=n[10],p=n[14],A=n[3],y=n[7],S=n[11],U=n[15],M=r[0],R=r[4],v=r[8],_=r[12],C=r[1],N=r[5],V=r[9],k=r[13],F=r[2],K=r[6],z=r[10],G=r[14],rt=r[3],J=r[7],nt=r[11],Y=r[15];return s[0]=a*M+o*C+l*F+c*rt,s[4]=a*R+o*N+l*K+c*J,s[8]=a*v+o*V+l*z+c*nt,s[12]=a*_+o*k+l*G+c*Y,s[1]=u*M+d*C+h*F+f*rt,s[5]=u*R+d*N+h*K+f*J,s[9]=u*v+d*V+h*z+f*nt,s[13]=u*_+d*k+h*G+f*Y,s[2]=g*M+b*C+m*F+p*rt,s[6]=g*R+b*N+m*K+p*J,s[10]=g*v+b*V+m*z+p*nt,s[14]=g*_+b*k+m*G+p*Y,s[3]=A*M+y*C+S*F+U*rt,s[7]=A*R+y*N+S*K+U*J,s[11]=A*v+y*V+S*z+U*nt,s[15]=A*_+y*k+S*G+U*Y,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],f=t[14],g=t[3],b=t[7],m=t[11],p=t[15],A=l*f-c*h,y=o*f-c*d,S=o*h-l*d,U=a*f-c*u,M=a*h-l*u,R=a*d-o*u;return e*(b*A-m*y+p*S)-n*(g*A-m*U+p*M)+r*(g*y-b*U+p*R)-s*(g*S-b*M+m*R)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(s*u-o*l)+r*(s*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],f=t[11],g=t[12],b=t[13],m=t[14],p=t[15],A=e*o-n*a,y=e*l-r*a,S=e*c-s*a,U=n*l-r*o,M=n*c-s*o,R=r*c-s*l,v=u*b-d*g,_=u*m-h*g,C=u*p-f*g,N=d*m-h*b,V=d*p-f*b,k=h*p-f*m,F=A*k-y*V+S*N+U*C-M*_+R*v;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const K=1/F;return t[0]=(o*k-l*V+c*N)*K,t[1]=(r*V-n*k-s*N)*K,t[2]=(b*R-m*M+p*U)*K,t[3]=(h*M-d*R-f*U)*K,t[4]=(l*C-a*k-c*_)*K,t[5]=(e*k-r*C+s*_)*K,t[6]=(m*S-g*R-p*y)*K,t[7]=(u*R-h*S+f*y)*K,t[8]=(a*V-o*C+c*v)*K,t[9]=(n*C-e*V-s*v)*K,t[10]=(g*M-b*S+p*A)*K,t[11]=(d*S-u*M-f*A)*K,t[12]=(o*_-a*N-l*v)*K,t[13]=(e*N-n*_+r*v)*K,t[14]=(b*y-g*U-m*A)*K,t[15]=(u*U-d*y+h*A)*K,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,u=a+a,d=o+o,h=s*c,f=s*u,g=s*d,b=a*u,m=a*d,p=o*d,A=l*c,y=l*u,S=l*d,U=n.x,M=n.y,R=n.z;return r[0]=(1-(b+p))*U,r[1]=(f+S)*U,r[2]=(g-y)*U,r[3]=0,r[4]=(f-S)*M,r[5]=(1-(h+p))*M,r[6]=(m+A)*M,r[7]=0,r[8]=(g+y)*R,r[9]=(m-A)*R,r[10]=(1-(h+b))*R,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let a=di.set(r[0],r[1],r[2]).length();const o=di.set(r[4],r[5],r[6]).length(),l=di.set(r[8],r[9],r[10]).length();s<0&&(a=-a),nn.copy(this);const c=1/a,u=1/o,d=1/l;return nn.elements[0]*=c,nn.elements[1]*=c,nn.elements[2]*=c,nn.elements[4]*=u,nn.elements[5]*=u,nn.elements[6]*=u,nn.elements[8]*=d,nn.elements[9]*=d,nn.elements[10]*=d,e.setFromRotationMatrix(nn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,r,s,a,o=gn,l=!1){const c=this.elements,u=2*s/(e-t),d=2*s/(n-r),h=(e+t)/(e-t),f=(n+r)/(n-r);let g,b;if(l)g=s/(a-s),b=a*s/(a-s);else if(o===gn)g=-(a+s)/(a-s),b=-2*a*s/(a-s);else if(o===mr)g=-a/(a-s),b=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=gn,l=!1){const c=this.elements,u=2/(e-t),d=2/(n-r),h=-(e+t)/(e-t),f=-(n+r)/(n-r);let g,b;if(l)g=1/(a-s),b=a/(a-s);else if(o===gn)g=-2/(a-s),b=-(a+s)/(a-s);else if(o===mr)g=-1/(a-s),b=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const di=new P,nn=new se,Vh=new P(0,0,0),Dh=new P(1,1,1),kn=new P,Er=new P,He=new P,cl=new se,ul=new $e;class Xn{constructor(t=0,e=0,n=0,r=Xn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],d=r[2],h=r[6],f=r[10];switch(e){case"XYZ":this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Jt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return cl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ul.setFromEuler(this),this.setFromQuaternion(ul,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xn.DEFAULT_ORDER="XYZ";class To{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let kh=0;const hl=new P,fi=new $e,yn=new se,Rr=new P,Hi=new P,Kh=new P,Bh=new $e,dl=new P(1,0,0),fl=new P(0,1,0),pl=new P(0,0,1),ml={type:"added"},qh={type:"removed"},pi={type:"childadded",child:null},Vs={type:"childremoved",child:null};class Ue extends On{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kh++}),this.uuid=jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ue.DEFAULT_UP.clone();const t=new P,e=new Xn,n=new $e,r=new P(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new se},normalMatrix:{value:new Gt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=Ue.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new To,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fi.setFromAxisAngle(t,e),this.quaternion.multiply(fi),this}rotateOnWorldAxis(t,e){return fi.setFromAxisAngle(t,e),this.quaternion.premultiply(fi),this}rotateX(t){return this.rotateOnAxis(dl,t)}rotateY(t){return this.rotateOnAxis(fl,t)}rotateZ(t){return this.rotateOnAxis(pl,t)}translateOnAxis(t,e){return hl.copy(t).applyQuaternion(this.quaternion),this.position.add(hl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(dl,t)}translateY(t){return this.translateOnAxis(fl,t)}translateZ(t){return this.translateOnAxis(pl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Rr.copy(t):Rr.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Hi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yn.lookAt(Hi,Rr,this.up):yn.lookAt(Rr,Hi,this.up),this.quaternion.setFromRotationMatrix(yn),r&&(yn.extractRotation(r.matrixWorld),fi.setFromRotationMatrix(yn),this.quaternion.premultiply(fi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ml),pi.child=t,this.dispatchEvent(pi),pi.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qh),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ml),pi.child=t,this.dispatchEvent(pi),pi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hi,t,Kh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hi,Bh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ue.DEFAULT_UP=new P(0,1,0);Ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Jn extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Wh={type:"move"};class Ds{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const b of t.hand.values()){const m=e.getJointPose(b,n),p=this._getHandJoint(c,b);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wh)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Jn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Lc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},Cr={h:0,s:0,l:0};function ks(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Xt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=ne.workingColorSpace){if(t=bo(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=ks(a,s,t+1/3),this.g=ks(a,s,t),this.b=ks(a,s,t-1/3)}return ne.colorSpaceToWorking(this,r),this}setStyle(t,e=Be){function n(s){s!==void 0&&parseFloat(s)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){const n=Lc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fn(t.r),this.g=Fn(t.g),this.b=Fn(t.b),this}copyLinearToSRGB(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return ne.workingToColorSpace(Ne.copy(this),t),Math.round(Jt(Ne.r*255,0,255))*65536+Math.round(Jt(Ne.g*255,0,255))*256+Math.round(Jt(Ne.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(Ne.copy(this),e);const n=Ne.r,r=Ne.g,s=Ne.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=Be){ne.workingToColorSpace(Ne.copy(this),t);const e=Ne.r,n=Ne.g,r=Ne.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Kn),this.setHSL(Kn.h+t,Kn.s+e,Kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Kn),t.getHSL(Cr);const n=or(Kn.h,Cr.h,e),r=or(Kn.s,Cr.s,e),s=or(Kn.l,Cr.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ne=new Xt;Xt.NAMES=Lc;class Vc extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const rn=new P,bn=new P,Ks=new P,An=new P,mi=new P,gi=new P,gl=new P,Bs=new P,qs=new P,Ws=new P,Hs=new Se,zs=new Se,Gs=new Se;class an{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),rn.subVectors(t,e),r.cross(rn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){rn.subVectors(r,e),bn.subVectors(n,e),Ks.subVectors(t,e);const a=rn.dot(rn),o=rn.dot(bn),l=rn.dot(Ks),c=bn.dot(bn),u=bn.dot(Ks),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;const h=1/d,f=(c*l-o*u)*h,g=(a*u-o*l)*h;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(t,e,n,r,s,a,o,l){return this.getBarycoord(t,e,n,r,An)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,An.x),l.addScaledVector(a,An.y),l.addScaledVector(o,An.z),l)}static getInterpolatedAttribute(t,e,n,r,s,a){return Hs.setScalar(0),zs.setScalar(0),Gs.setScalar(0),Hs.fromBufferAttribute(t,e),zs.fromBufferAttribute(t,n),Gs.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Hs,s.x),a.addScaledVector(zs,s.y),a.addScaledVector(Gs,s.z),a}static isFrontFacing(t,e,n,r){return rn.subVectors(n,e),bn.subVectors(t,e),rn.cross(bn).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return rn.subVectors(this.c,this.b),bn.subVectors(this.a,this.b),rn.cross(bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return an.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return an.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return an.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return an.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return an.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let a,o;mi.subVectors(r,n),gi.subVectors(s,n),Bs.subVectors(t,n);const l=mi.dot(Bs),c=gi.dot(Bs);if(l<=0&&c<=0)return e.copy(n);qs.subVectors(t,r);const u=mi.dot(qs),d=gi.dot(qs);if(u>=0&&d<=u)return e.copy(r);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(mi,a);Ws.subVectors(t,s);const f=mi.dot(Ws),g=gi.dot(Ws);if(g>=0&&f<=g)return e.copy(s);const b=f*c-l*g;if(b<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(gi,o);const m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return gl.subVectors(s,r),o=(d-u)/(d-u+(f-g)),e.copy(r).addScaledVector(gl,o);const p=1/(m+b+h);return a=b*p,o=h*p,e.copy(n).addScaledVector(mi,a).addScaledVector(gi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Xe{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,sn):sn.fromBufferAttribute(s,a),sn.applyMatrix4(t.matrixWorld),this.expandByPoint(sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wr.copy(n.boundingBox)),wr.applyMatrix4(t.matrixWorld),this.union(wr)}const r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,sn),sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zi),Pr.subVectors(this.max,zi),Si.subVectors(t.a,zi),xi.subVectors(t.b,zi),vi.subVectors(t.c,zi),Bn.subVectors(xi,Si),qn.subVectors(vi,xi),Zn.subVectors(Si,vi);let e=[0,-Bn.z,Bn.y,0,-qn.z,qn.y,0,-Zn.z,Zn.y,Bn.z,0,-Bn.x,qn.z,0,-qn.x,Zn.z,0,-Zn.x,-Bn.y,Bn.x,0,-qn.y,qn.x,0,-Zn.y,Zn.x,0];return!Js(e,Si,xi,vi,Pr)||(e=[1,0,0,0,1,0,0,0,1],!Js(e,Si,xi,vi,Pr))?!1:(Nr.crossVectors(Bn,qn),e=[Nr.x,Nr.y,Nr.z],Js(e,Si,xi,vi,Pr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Tn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Tn=[new P,new P,new P,new P,new P,new P,new P,new P],sn=new P,wr=new Xe,Si=new P,xi=new P,vi=new P,Bn=new P,qn=new P,Zn=new P,zi=new P,Pr=new P,Nr=new P,Yn=new P;function Js(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Yn.fromArray(i,s);const o=r.x*Math.abs(Yn.x)+r.y*Math.abs(Yn.y)+r.z*Math.abs(Yn.z),l=t.dot(Yn),c=e.dot(Yn),u=n.dot(Yn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Ae=new P,Fr=new ot;let Hh=0;class xn extends On{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ch,this.updateRanges=[],this.gpuType=on,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fr.fromBufferAttribute(this,e),Fr.applyMatrix3(t),this.setXY(e,Fr.x,Fr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=_i(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Le(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_i(e,this.array)),e}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_i(e,this.array)),e}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_i(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_i(e,this.array)),e}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),r=Le(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),r=Le(r,this.array),s=Le(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}}class Dc extends xn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class kc extends xn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Yt extends xn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const zh=new Xe,Gi=new P,Xs=new P;class oi{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):zh.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gi.subVectors(t,this.center);const e=Gi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Gi,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xs.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gi.copy(t.center).add(Xs)),this.expandByPoint(Gi.copy(t.center).sub(Xs))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Gh=0;const Ze=new se,js=new Ue,yi=new P,ze=new Xe,Ji=new Xe,Re=new P;class ye extends On{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gh++}),this.uuid=jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uh(t)?kc:Dc)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Gt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ze.makeRotationFromQuaternion(t),this.applyMatrix4(Ze),this}rotateX(t){return Ze.makeRotationX(t),this.applyMatrix4(Ze),this}rotateY(t){return Ze.makeRotationY(t),this.applyMatrix4(Ze),this}rotateZ(t){return Ze.makeRotationZ(t),this.applyMatrix4(Ze),this}translate(t,e,n){return Ze.makeTranslation(t,e,n),this.applyMatrix4(Ze),this}scale(t,e,n){return Ze.makeScale(t,e,n),this.applyMatrix4(Ze),this}lookAt(t){return js.lookAt(t),js.updateMatrix(),this.applyMatrix4(js.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yi).negate(),this.translate(yi.x,yi.y,yi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Yt(n,3))}else{const n=Math.min(t.length,e.count);for(let r=0;r<n;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xe);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];ze.setFromBufferAttribute(s),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,ze.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,ze.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(ze.min),this.boundingBox.expandByPoint(ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(ze.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];Ji.setFromBufferAttribute(o),this.morphTargetsRelative?(Re.addVectors(ze.min,Ji.min),ze.expandByPoint(Re),Re.addVectors(ze.max,Ji.max),ze.expandByPoint(Re)):(ze.expandByPoint(Ji.min),ze.expandByPoint(Ji.max))}ze.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)Re.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Re));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Re.fromBufferAttribute(o,c),l&&(yi.fromBufferAttribute(t,c),Re.add(yi)),r=Math.max(r,n.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new xn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[];for(let v=0;v<n.count;v++)o[v]=new P,l[v]=new P;const c=new P,u=new P,d=new P,h=new ot,f=new ot,g=new ot,b=new P,m=new P;function p(v,_,C){c.fromBufferAttribute(n,v),u.fromBufferAttribute(n,_),d.fromBufferAttribute(n,C),h.fromBufferAttribute(s,v),f.fromBufferAttribute(s,_),g.fromBufferAttribute(s,C),u.sub(c),d.sub(c),f.sub(h),g.sub(h);const N=1/(f.x*g.y-g.x*f.y);isFinite(N)&&(b.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(N),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(N),o[v].add(b),o[_].add(b),o[C].add(b),l[v].add(m),l[_].add(m),l[C].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let v=0,_=A.length;v<_;++v){const C=A[v],N=C.start,V=C.count;for(let k=N,F=N+V;k<F;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const y=new P,S=new P,U=new P,M=new P;function R(v){U.fromBufferAttribute(r,v),M.copy(U);const _=o[v];y.copy(_),y.sub(U.multiplyScalar(U.dot(_))).normalize(),S.crossVectors(M,_);const N=S.dot(l[v])<0?-1:1;a.setXYZW(v,y.x,y.y,y.z,N)}for(let v=0,_=A.length;v<_;++v){const C=A[v],N=C.start,V=C.count;for(let k=N,F=N+V;k<F;k+=3)R(t.getX(k+0)),R(t.getX(k+1)),R(t.getX(k+2))}this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new xn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const r=new P,s=new P,a=new P,o=new P,l=new P,c=new P,u=new P,d=new P;if(t)for(let h=0,f=t.count;h<f;h+=3){const g=t.getX(h+0),b=t.getX(h+1),m=t.getX(h+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,b),a.fromBufferAttribute(e,m),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)r.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u);let f=0,g=0;for(let b=0,m=l.length;b<m;b++){o.isInterleavedBufferAttribute?f=l[b]*o.data.stride+o.offset:f=l[b]*u;for(let p=0;p<u;p++)h[g++]=c[f++]}return new xn(h,u,d)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ye,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=t(l,n);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,d=c.length;u<d;u++){const h=c[u],f=t(h,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(r[l]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const r=t.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(e))}const s=t.morphAttributes;for(const c in s){const u=[],d=s[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Qs=new P,Jh=new P,Xh=new Gt;class Un{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=Qs.subVectors(n,e).cross(Jh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const r=t.delta(Qs),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(r,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Xh.getNormalMatrix(t),r=this.coplanarPoint(Qs).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let jh=0;class li extends On{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jh++}),this.uuid=jn(),this.name="",this.type="Material",this.blending=sr,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xc,this.blendDst=vc,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ns,this.stencilZFail=Ns,this.stencilZPass=Ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Un().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ot().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ot().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Mn=new P,Zs=new P,Ir=new P,Or=new P;class yr{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Mn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mn.copy(this.origin).addScaledVector(this.direction,e),Mn.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Zs.copy(t).add(e).multiplyScalar(.5),Ir.copy(e).sub(t).normalize(),Or.copy(this.origin).sub(Zs);const s=t.distanceTo(e)*.5,a=-this.direction.dot(Ir),o=Or.dot(this.direction),l=-Or.dot(Ir),c=Or.lengthSq(),u=Math.abs(1-a*a);let d,h,f,g;if(u>0)if(d=a*l-o,h=a*o-l,g=s*u,d>=0)if(h>=-g)if(h<=g){const b=1/u;d*=b,h*=b,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-a*s+o)),h=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+c):(d=Math.max(0,-(a*s+o)),h=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c);else h=a>0?-s:s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Zs).addScaledVector(Ir,h),f}intersectSphere(t,e){if(t.radius<0)return null;Mn.subVectors(t.center,this.origin);const n=Mn.dot(this.direction),r=Mn.dot(Mn)-n*n,s=t.radius*t.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,r=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,r=(t.min.x-h.x)*c),u>=0?(s=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(s=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Mn)!==null}intersectTriangle(t,e,n,r,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=t.x-a.x,h=t.y-a.y,f=t.z-a.z,g=e.x-a.x,b=e.y-a.y,m=e.z-a.z,p=n.x-a.x,A=n.y-a.y,y=n.z-a.z,S=Math.abs(l),U=Math.abs(c),M=Math.abs(u);let R,v,_,C,N,V,k,F,K,z,G,rt;if(S>=U&&S>=M?(_=l,V=d,K=g,rt=p,l>=0?(R=c,v=u,C=h,N=f,k=b,F=m,z=A,G=y):(R=u,v=c,C=f,N=h,k=m,F=b,z=y,G=A)):U>=M?(_=c,V=h,K=b,rt=A,c>=0?(R=u,v=l,C=f,N=d,k=m,F=g,z=y,G=p):(R=l,v=u,C=d,N=f,k=g,F=m,z=p,G=y)):(_=u,V=f,K=m,rt=y,u>=0?(R=l,v=c,C=d,N=h,k=g,F=b,z=p,G=A):(R=c,v=l,C=h,N=d,k=b,F=g,z=A,G=p)),_===0)return null;const J=R/_,nt=v/_,Y=1/_,It=C-J*V,Ut=N-nt*V,te=k-J*K,jt=F-nt*K,ee=z-J*rt,X=G-nt*rt,Z=ee*jt-X*te,bt=It*X-Ut*ee,qt=te*Ut-jt*It;if(r){if(Z<0||bt<0||qt<0)return null}else if((Z<0||bt<0||qt<0)&&(Z>0||bt>0||qt>0))return null;const _t=Z+bt+qt;if(_t===0)return null;const Kt=Y*(Z*V+bt*K+qt*rt);return(_t>0?Kt<0:Kt>0)?null:this.at(Kt/_t,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Mo extends li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Sl=new se,$n=new yr,Lr=new oi,xl=new P,Vr=new P,Dr=new P,kr=new P,Ys=new P,Kr=new P,vl=new P,Br=new P;class me extends Ue{constructor(t=new ye,e=new Mo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const o=this.morphTargetInfluences;if(s&&o){Kr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],d=s[l];u!==0&&(Ys.fromBufferAttribute(d,t),a?Kr.addScaledVector(Ys,u):Kr.addScaledVector(Ys.sub(e),u))}e.add(Kr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere),Lr.applyMatrix4(s),$n.copy(t.ray).recast(t.near),!(Lr.containsPoint($n.origin)===!1&&($n.intersectSphere(Lr,xl)===null||$n.origin.distanceToSquared(xl)>(t.far-t.near)**2))&&(Sl.copy(s).invert(),$n.copy(t.ray).applyMatrix4(Sl),!(n.boundingBox!==null&&$n.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,$n)))}_computeIntersections(t,e,n){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=h.length;g<b;g++){const m=h[g],p=a[m.materialIndex],A=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let S=A,U=y;S<U;S+=3){const M=o.getX(S),R=o.getX(S+1),v=o.getX(S+2);r=qr(this,p,t,n,c,u,d,M,R,v),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let m=g,p=b;m<p;m+=3){const A=o.getX(m),y=o.getX(m+1),S=o.getX(m+2);r=qr(this,a,t,n,c,u,d,A,y,S),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,b=h.length;g<b;g++){const m=h[g],p=a[m.materialIndex],A=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=A,U=y;S<U;S+=3){const M=S,R=S+1,v=S+2;r=qr(this,p,t,n,c,u,d,M,R,v),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,f.start),b=Math.min(l.count,f.start+f.count);for(let m=g,p=b;m<p;m+=3){const A=m,y=m+1,S=m+2;r=qr(this,a,t,n,c,u,d,A,y,S),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}}function Qh(i,t,e,n,r,s,a,o){let l;if(t.side===qe?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,t.side===ii,o),l===null)return null;Br.copy(o),Br.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Br);return c<e.near||c>e.far?null:{distance:c,point:Br.clone(),object:i}}function qr(i,t,e,n,r,s,a,o,l,c){i.getVertexPosition(o,Vr),i.getVertexPosition(l,Dr),i.getVertexPosition(c,kr);const u=Qh(i,t,e,n,Vr,Dr,kr,vl);if(u){const d=new P;an.getBarycoord(vl,Vr,Dr,kr,d),r&&(u.uv=an.getInterpolatedAttribute(r,o,l,c,d,new ot)),s&&(u.uv1=an.getInterpolatedAttribute(s,o,l,c,d,new ot)),a&&(u.normal=an.getInterpolatedAttribute(a,o,l,c,d,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new P,materialIndex:0};an.getNormal(Vr,Dr,kr,h.normal),u.face=h,u.barycoord=d}return u}class Kc extends Ie{constructor(t=null,e=1,n=1,r,s,a,o,l,c=Ce,u=Ce,d,h){super(null,a,o,l,c,u,r,s,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class yl extends xn{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const bi=new se,bl=new se,Wr=[],Al=new Xe,Zh=new se,Xi=new me,ji=new oi;class Uo extends me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new yl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Zh)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xe),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,bi),Al.copy(t.boundingBox).applyMatrix4(bi),this.boundingBox.union(Al)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new oi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,bi),ji.copy(t.boundingSphere).applyMatrix4(bi),this.boundingSphere.union(ji)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(t,e){const n=this.matrixWorld,r=this.count;if(Xi.geometry=this.geometry,Xi.material=this.material,Xi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ji.copy(this.boundingSphere),ji.applyMatrix4(n),t.ray.intersectsSphere(ji)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,bi),bl.multiplyMatrices(n,bi),Xi.matrixWorld=bl,Xi.raycast(t,Wr);for(let a=0,o=Wr.length;a<o;a++){const l=Wr[a];l.instanceId=s,l.object=this,e.push(l)}Wr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new yl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Kc(new Float32Array(r*this.count),r,this.count,po,on));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*t;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ti=new oi,Yh=new ot(.5,.5),Hr=new P;class _o{constructor(t=new Un,e=new Un,n=new Un,r=new Un,s=new Un,a=new Un){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=gn,n=!1){const r=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],d=s[5],h=s[6],f=s[7],g=s[8],b=s[9],m=s[10],p=s[11],A=s[12],y=s[13],S=s[14],U=s[15];if(r[0].setComponents(c-a,f-u,p-g,U-A).normalize(),r[1].setComponents(c+a,f+u,p+g,U+A).normalize(),r[2].setComponents(c+o,f+d,p+b,U+y).normalize(),r[3].setComponents(c-o,f-d,p-b,U-y).normalize(),n)r[4].setComponents(l,h,m,S).normalize(),r[5].setComponents(c-l,f-h,p-m,U-S).normalize();else if(r[4].setComponents(c-l,f-h,p-m,U-S).normalize(),e===gn)r[5].setComponents(c+l,f+h,p+m,U+S).normalize();else if(e===mr)r[5].setComponents(l,h,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ti.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ti.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ti)}intersectsSprite(t){ti.center.set(0,0,0);const e=Yh.distanceTo(t.center);return ti.radius=.7071067811865476+e,ti.applyMatrix4(t.matrixWorld),this.intersectsSphere(ti)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(Hr.x=r.normal.x>0?t.max.x:t.min.x,Hr.y=r.normal.y>0?t.max.y:t.min.y,Hr.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Hr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class $h extends li{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const gs=new P,Ss=new P,Tl=new se,Qi=new yr,zr=new oi,$s=new P,Ml=new P;class Fi extends Ue{constructor(t=new ye,e=new $h){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)gs.fromBufferAttribute(e,r-1),Ss.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=gs.distanceTo(Ss);t.setAttribute("lineDistance",new Yt(n,1))}else Wt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zr.copy(n.boundingSphere),zr.applyMatrix4(r),zr.radius+=s,t.ray.intersectsSphere(zr)===!1)return;Tl.copy(r).invert(),Qi.copy(t.ray).applyMatrix4(Tl);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){const f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let b=f,m=g-1;b<m;b+=c){const p=u.getX(b),A=u.getX(b+1),y=Gr(this,t,Qi,l,p,A,b);y&&e.push(y)}if(this.isLineLoop){const b=u.getX(g-1),m=u.getX(f),p=Gr(this,t,Qi,l,b,m,g-1);p&&e.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let b=f,m=g-1;b<m;b+=c){const p=Gr(this,t,Qi,l,b,b+1,b);p&&e.push(p)}if(this.isLineLoop){const b=Gr(this,t,Qi,l,g-1,f,g-1);b&&e.push(b)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Gr(i,t,e,n,r,s,a){const o=i.geometry.attributes.position;if(gs.fromBufferAttribute(o,r),Ss.fromBufferAttribute(o,s),e.distanceSqToSegment(gs,Ss,$s,Ml)>n)return;$s.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo($s);if(!(c<t.near||c>t.far))return{distance:c,point:Ml.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}class td extends li{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ul=new se,$a=new yr,Jr=new oi,Xr=new P;class lr extends Ue{constructor(t=new ye,e=new td){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere),Jr.applyMatrix4(r),Jr.radius+=s,t.ray.intersectsSphere(Jr)===!1)return;Ul.copy(r).invert(),$a.copy(t.ray).applyMatrix4(Ul);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=h,b=f;g<b;g++){const m=c.getX(g);Xr.fromBufferAttribute(d,m),_l(Xr,m,l,r,t,e,this)}}else{const h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=h,b=f;g<b;g++)Xr.fromBufferAttribute(d,g),_l(Xr,g,l,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function _l(i,t,e,n,r,s,a){const o=$a.distanceSqToPoint(i);if(o<e){const l=new P;$a.closestPointToPoint(i,l),l.applyMatrix4(n);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Bc extends Ie{constructor(t=[],e=ri,n,r,s,a,o,l,c,u){super(t,e,n,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ed extends Ie{constructor(t,e,n,r,s,a,o,l,c){super(t,e,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Li extends Ie{constructor(t,e,n=cn,r,s,a,o=Ce,l=Ce,c,u=In,d=1){if(u!==In&&u!==ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:t,height:e,depth:d};super(h,r,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ao(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class nd extends Li{constructor(t,e=cn,n=ri,r,s,a=Ce,o=Ce,l,c=In){const u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,r,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class qc extends Ie{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class br extends ye{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],d=[];let h=0,f=0;g("z","y","x",-1,-1,n,e,t,a,s,0),g("z","y","x",1,-1,n,e,-t,a,s,1),g("x","z","y",1,1,t,n,e,r,a,2),g("x","z","y",1,-1,t,n,-e,r,a,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(u,3)),this.setAttribute("uv",new Yt(d,2));function g(b,m,p,A,y,S,U,M,R,v,_){const C=S/R,N=U/v,V=S/2,k=U/2,F=M/2,K=R+1,z=v+1;let G=0,rt=0;const J=new P;for(let nt=0;nt<z;nt++){const Y=nt*N-k;for(let It=0;It<K;It++){const Ut=It*C-V;J[b]=Ut*A,J[m]=Y*y,J[p]=F,c.push(J.x,J.y,J.z),J[b]=0,J[m]=0,J[p]=M>0?1:-1,u.push(J.x,J.y,J.z),d.push(It/R),d.push(1-nt/v),G+=1}}for(let nt=0;nt<v;nt++)for(let Y=0;Y<R;Y++){const It=h+Y+K*nt,Ut=h+Y+K*(nt+1),te=h+(Y+1)+K*(nt+1),jt=h+(Y+1)+K*nt;l.push(It,Ut,jt),l.push(Ut,te,jt),rt+=6}o.addGroup(f,rt,_),f+=rt,h+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new br(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Wc extends ye{constructor(t=1,e=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:r,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const a=[],o=[],l=[],c=[],u=e/2,d=Math.PI/2*t,h=e,f=2*d+h,g=n*2+s,b=r+1,m=new P,p=new P;for(let A=0;A<=g;A++){let y=0,S=0,U=0,M=0;if(A<=n){const _=A/n,C=_*Math.PI/2;S=-u-t*Math.cos(C),U=t*Math.sin(C),M=-t*Math.cos(C),y=_*d}else if(A<=n+s){const _=(A-n)/s;S=-u+_*e,U=t,M=0,y=d+_*h}else{const _=(A-n-s)/n,C=_*Math.PI/2;S=u+t*Math.sin(C),U=t*Math.cos(C),M=t*Math.sin(C),y=d+h+_*d}const R=Math.max(0,Math.min(1,y/f));let v=0;A===0?v=.5/r:A===g&&(v=-.5/r);for(let _=0;_<=r;_++){const C=_/r,N=C*Math.PI*2,V=Math.sin(N),k=Math.cos(N);p.x=-U*k,p.y=S,p.z=U*V,o.push(p.x,p.y,p.z),m.set(-U*k,M,U*V),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+v,R)}if(A>0){const _=(A-1)*b;for(let C=0;C<r;C++){const N=_+C,V=_+C+1,k=A*b+C,F=A*b+C+1;a.push(N,V,k),a.push(V,F,k)}}}this.setIndex(a),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(l,3)),this.setAttribute("uv",new Yt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wc(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Eo extends ye{constructor(t=1,e=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},e=Math.max(3,e);const s=[],a=[],o=[],l=[],c=new P,u=new ot;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=e;d++,h+=3){const f=n+d/e*r;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/t+1)/2,u.y=(a[h+1]/t+1)/2,l.push(u.x,u.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(o,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Eo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ro extends ye{constructor(t=1,e=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],d=[],h=[],f=[];let g=0;const b=[],m=n/2;let p=0;A(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Yt(d,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(f,2));function A(){const S=new P,U=new P;let M=0;const R=(e-t)/n;for(let v=0;v<=s;v++){const _=[],C=v/s,N=C*(e-t)+t;for(let V=0;V<=r;V++){const k=V/r,F=k*l+o,K=Math.sin(F),z=Math.cos(F);U.x=N*K,U.y=-C*n+m,U.z=N*z,d.push(U.x,U.y,U.z),S.set(K,R,z).normalize(),h.push(S.x,S.y,S.z),f.push(k,1-C),_.push(g++)}b.push(_)}for(let v=0;v<r;v++)for(let _=0;_<s;_++){const C=b[_][v],N=b[_+1][v],V=b[_+1][v+1],k=b[_][v+1];(t>0||_!==0)&&(u.push(C,N,k),M+=3),(e>0||_!==s-1)&&(u.push(N,V,k),M+=3)}c.addGroup(p,M,0),p+=M}function y(S){const U=g,M=new ot,R=new P;let v=0;const _=S===!0?t:e,C=S===!0?1:-1;for(let V=1;V<=r;V++)d.push(0,m*C,0),h.push(0,C,0),f.push(.5,.5),g++;const N=g;for(let V=0;V<=r;V++){const F=V/r*l+o,K=Math.cos(F),z=Math.sin(F);R.x=_*z,R.y=m*C,R.z=_*K,d.push(R.x,R.y,R.z),h.push(0,C,0),M.x=K*.5+.5,M.y=z*.5*C+.5,f.push(M.x,M.y),g++}for(let V=0;V<r;V++){const k=U+V,F=N+V;S===!0?u.push(F,F+1,k):u.push(F+1,F,k),v+=3}c.addGroup(p,v,S===!0?1:2),p+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ro(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Hc extends Ro{constructor(t=1,e=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Hc(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Co extends ye{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};const s=[],a=[];o(r),c(n),u(),this.setAttribute("position",new Yt(s,3)),this.setAttribute("normal",new Yt(s.slice(),3)),this.setAttribute("uv",new Yt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(A){const y=new P,S=new P,U=new P;for(let M=0;M<e.length;M+=3)f(e[M+0],y),f(e[M+1],S),f(e[M+2],U),l(y,S,U,A)}function l(A,y,S,U){const M=U+1,R=[];for(let v=0;v<=M;v++){R[v]=[];const _=A.clone().lerp(S,v/M),C=y.clone().lerp(S,v/M),N=M-v;for(let V=0;V<=N;V++)V===0&&v===M?R[v][V]=_:R[v][V]=_.clone().lerp(C,V/N)}for(let v=0;v<M;v++)for(let _=0;_<2*(M-v)-1;_++){const C=Math.floor(_/2);_%2===0?(h(R[v][C+1]),h(R[v+1][C]),h(R[v][C])):(h(R[v][C+1]),h(R[v+1][C+1]),h(R[v+1][C]))}}function c(A){const y=new P;for(let S=0;S<s.length;S+=3)y.x=s[S+0],y.y=s[S+1],y.z=s[S+2],y.normalize().multiplyScalar(A),s[S+0]=y.x,s[S+1]=y.y,s[S+2]=y.z}function u(){const A=new P;for(let y=0;y<s.length;y+=3){A.x=s[y+0],A.y=s[y+1],A.z=s[y+2];const S=m(A)/2/Math.PI+.5,U=p(A)/Math.PI+.5;a.push(S,1-U)}g(),d()}function d(){for(let A=0;A<a.length;A+=6){const y=a[A+0],S=a[A+2],U=a[A+4],M=Math.max(y,S,U),R=Math.min(y,S,U);M>.9&&R<.1&&(y<.2&&(a[A+0]+=1),S<.2&&(a[A+2]+=1),U<.2&&(a[A+4]+=1))}}function h(A){s.push(A.x,A.y,A.z)}function f(A,y){const S=A*3;y.x=t[S+0],y.y=t[S+1],y.z=t[S+2]}function g(){const A=new P,y=new P,S=new P,U=new P,M=new ot,R=new ot,v=new ot;for(let _=0,C=0;_<s.length;_+=9,C+=6){A.set(s[_+0],s[_+1],s[_+2]),y.set(s[_+3],s[_+4],s[_+5]),S.set(s[_+6],s[_+7],s[_+8]),M.set(a[C+0],a[C+1]),R.set(a[C+2],a[C+3]),v.set(a[C+4],a[C+5]),U.copy(A).add(y).add(S).divideScalar(3);const N=m(U);b(M,C+0,A,N),b(R,C+2,y,N),b(v,C+4,S,N)}}function b(A,y,S,U){U<0&&A.x===1&&(a[y]=A.x-1),S.x===0&&S.z===0&&(a[y]=U/2/Math.PI+.5)}function m(A){return Math.atan2(A.z,-A.x)}function p(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Co(t.vertices,t.indices,t.radius,t.detail)}}class vn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Wt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,r=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let r=0;const s=n.length;let a;e?a=e:a=t*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);const u=n[r],h=n[r+1]-u,f=(a-u)/h;return(r+f)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=e||(a.isVector2?new ot:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new P,r=[],s=[],a=[],o=new P,l=new se;for(let f=0;f<=t;f++){const g=f/t;r[f]=this.getTangentAt(g,new P)}s[0]=new P,a[0]=new P;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),d=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Jt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(r[f],s[f])}if(e===!0){let f=Math.acos(Jt(s[0].dot(s[t]),-1,1));f/=t,r[0].dot(o.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],f*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class wo extends vn{constructor(t=0,e=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ot){const n=e,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class id extends wo{constructor(t,e,n,r,s,a){super(t,e,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Po(){let i=0,t=0,e=0,n=0;function r(s,a,o,l){i=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,d){let h=(a-s)/c-(o-s)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,f*=u,r(a,o,h,f)},calc:function(s){const a=s*s,o=a*s;return i+t*s+e*a+n*o}}}const El=new P,Rl=new P,ta=new Po,ea=new Po,na=new Po;class rd extends vn{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new P){const n=e,r=this.points,s=r.length,a=(s-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(Rl.subVectors(r[0],r[1]).add(r[0]),c=Rl);const d=r[o%s],h=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(El.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=El),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),f),b=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);b<1e-4&&(b=1),g<1e-4&&(g=b),m<1e-4&&(m=b),ta.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,g,b,m),ea.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,g,b,m),na.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,g,b,m)}else this.curveType==="catmullrom"&&(ta.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),ea.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),na.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(ta.calc(l),ea.calc(l),na.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new P().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Cl(i,t,e,n,r){const s=(n-t)*.5,a=(r-e)*.5,o=i*i,l=i*o;return(2*e-2*n+s+a)*l+(-3*e+3*n-2*s-a)*o+s*i+e}function sd(i,t){const e=1-i;return e*e*t}function ad(i,t){return 2*(1-i)*i*t}function od(i,t){return i*i*t}function cr(i,t,e,n){return sd(i,t)+ad(i,e)+od(i,n)}function ld(i,t){const e=1-i;return e*e*e*t}function cd(i,t){const e=1-i;return 3*e*e*i*t}function ud(i,t){return 3*(1-i)*i*i*t}function hd(i,t){return i*i*i*t}function ur(i,t,e,n,r){return ld(i,t)+cd(i,e)+ud(i,n)+hd(i,r)}class zc extends vn{constructor(t=new ot,e=new ot,n=new ot,r=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new ot){const n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ur(t,r.x,s.x,a.x,o.x),ur(t,r.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class dd extends vn{constructor(t=new P,e=new P,n=new P,r=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new P){const n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ur(t,r.x,s.x,a.x,o.x),ur(t,r.y,s.y,a.y,o.y),ur(t,r.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Gc extends vn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fd extends vn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Jc extends vn{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){const n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(cr(t,r.x,s.x,a.x),cr(t,r.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xc extends vn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(cr(t,r.x,s.x,a.x),cr(t,r.y,s.y,a.y),cr(t,r.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class jc extends vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){const n=e,r=this.points,s=(r.length-1)*t,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return n.set(Cl(o,l.x,c.x,u.x,d.x),Cl(o,l.y,c.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new ot().fromArray(r))}return this}}var xs=Object.freeze({__proto__:null,ArcCurve:id,CatmullRomCurve3:rd,CubicBezierCurve:zc,CubicBezierCurve3:dd,EllipseCurve:wo,LineCurve:Gc,LineCurve3:fd,QuadraticBezierCurve:Jc,QuadraticBezierCurve3:Xc,SplineCurve:jc});class pd extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xs[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(new xs[r.type]().fromJSON(r))}return this}}class wl extends pd{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Gc(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){const s=new Jc(this.currentPoint.clone(),new ot(t,e),new ot(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,a){const o=new zc(this.currentPoint.clone(),new ot(t,e),new ot(n,r),new ot(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new jc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,r,s,a),this}absarc(t,e,n,r,s,a){return this.absellipse(t,e,n,n,r,s,a),this}ellipse(t,e,n,r,s,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,r,s,a,o,l),this}absellipse(t,e,n,r,s,a,o,l){const c=new wo(t,e,n,r,s,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class md extends wl{constructor(t){super(t),this.uuid=jn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(new wl().fromJSON(r))}return this}}function gd(i,t,e=2){const n=t&&t.length,r=n?t[0]*e:i.length;let s=Qc(i,0,r,e,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=bd(i,t,s,e)),i.length>80*e){o=i[0],l=i[1];let u=o,d=l;for(let h=e;h<r;h+=e){const f=i[h],g=i[h+1];f<o&&(o=f),g<l&&(l=g),f>u&&(u=f),g>d&&(d=g)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return Sr(s,a,e,o,l,c,0),a}function Qc(i,t,e,n,r){let s;if(r===Nd(i,t,e,n)>0)for(let a=t;a<e;a+=n)s=Pl(a/n|0,i[a],i[a+1],s);else for(let a=e-n;a>=t;a-=n)s=Pl(a/n|0,i[a],i[a+1],s);return s&&Vi(s,s.next)&&(vr(s),s=s.next),s}function ai(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Vi(e,e.next)||xe(e.prev,e,e.next)===0)){if(vr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Sr(i,t,e,n,r,s,a){if(!i)return;!a&&s&&_d(i,n,r,s);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(s?xd(i,n,r,s):Sd(i)){t.push(l.i,i.i,c.i),vr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=vd(ai(i),t),Sr(i,t,e,n,r,s,2)):a===2&&yd(i,t,e,n,r,s):Sr(ai(i),t,e,n,r,s,1);break}}}function Sd(i){const t=i.prev,e=i,n=i.next;if(xe(t,e,n)>=0)return!1;const r=t.x,s=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(r,s,a),d=Math.min(o,l,c),h=Math.max(r,s,a),f=Math.max(o,l,c);let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=h&&g.y>=d&&g.y<=f&&er(r,o,s,l,a,c,g.x,g.y)&&xe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function xd(i,t,e,n){const r=i.prev,s=i,a=i.next;if(xe(r,s,a)>=0)return!1;const o=r.x,l=s.x,c=a.x,u=r.y,d=s.y,h=a.y,f=Math.min(o,l,c),g=Math.min(u,d,h),b=Math.max(o,l,c),m=Math.max(u,d,h),p=to(f,g,t,e,n),A=to(b,m,t,e,n);let y=i.prevZ,S=i.nextZ;for(;y&&y.z>=p&&S&&S.z<=A;){if(y.x>=f&&y.x<=b&&y.y>=g&&y.y<=m&&y!==r&&y!==a&&er(o,u,l,d,c,h,y.x,y.y)&&xe(y.prev,y,y.next)>=0||(y=y.prevZ,S.x>=f&&S.x<=b&&S.y>=g&&S.y<=m&&S!==r&&S!==a&&er(o,u,l,d,c,h,S.x,S.y)&&xe(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=b&&y.y>=g&&y.y<=m&&y!==r&&y!==a&&er(o,u,l,d,c,h,y.x,y.y)&&xe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;S&&S.z<=A;){if(S.x>=f&&S.x<=b&&S.y>=g&&S.y<=m&&S!==r&&S!==a&&er(o,u,l,d,c,h,S.x,S.y)&&xe(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function vd(i,t){let e=i;do{const n=e.prev,r=e.next.next;!Vi(n,r)&&Yc(n,e,e.next,r)&&xr(n,r)&&xr(r,n)&&(t.push(n.i,e.i,r.i),vr(e),vr(e.next),e=i=r),e=e.next}while(e!==i);return ai(e)}function yd(i,t,e,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Cd(a,o)){let l=$c(a,o);a=ai(a,a.next),l=ai(l,l.next),Sr(a,t,e,n,r,s,0),Sr(l,t,e,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function bd(i,t,e,n){const r=[];for(let s=0,a=t.length;s<a;s++){const o=t[s]*n,l=s<a-1?t[s+1]*n:i.length,c=Qc(i,o,l,n,!1);c===c.next&&(c.steiner=!0),r.push(Rd(c))}r.sort(Ad);for(let s=0;s<r.length;s++)e=Td(r[s],e);return e}function Ad(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function Td(i,t){const e=Md(i,t);if(!e)return t;const n=$c(e,i);return ai(n,n.next),ai(e,e.next)}function Md(i,t){let e=t;const n=i.x,r=i.y;let s=-1/0,a;if(Vi(i,e))return e;do{if(Vi(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const d=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>s&&(s=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,c=a.y;let u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Zc(r<c?n:s,r,l,c,r<c?s:n,r,e.x,e.y)){const d=Math.abs(r-e.y)/(n-e.x);xr(e,i)&&(d<u||d===u&&(e.x>a.x||e.x===a.x&&Ud(a,e)))&&(a=e,u=d)}e=e.next}while(e!==o);return a}function Ud(i,t){return xe(i.prev,i,t.prev)<0&&xe(t.next,i,i.next)<0}function _d(i,t,e,n){let r=i;do r.z===0&&(r.z=to(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Ed(r)}function Ed(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,e*=2}while(t>1);return i}function to(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Rd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Zc(i,t,e,n,r,s,a,o){return(r-a)*(t-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(r-a)*(n-o)}function er(i,t,e,n,r,s,a,o){return!(i===a&&t===o)&&Zc(i,t,e,n,r,s,a,o)}function Cd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!wd(i,t)&&(xr(i,t)&&xr(t,i)&&Pd(i,t)&&(xe(i.prev,i,t.prev)||xe(i,t.prev,t))||Vi(i,t)&&xe(i.prev,i,i.next)>0&&xe(t.prev,t,t.next)>0)}function xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Vi(i,t){return i.x===t.x&&i.y===t.y}function Yc(i,t,e,n){const r=Qr(xe(i,t,e)),s=Qr(xe(i,t,n)),a=Qr(xe(e,n,i)),o=Qr(xe(e,n,t));return!!(r!==s&&a!==o||r===0&&jr(i,e,t)||s===0&&jr(i,n,t)||a===0&&jr(e,i,n)||o===0&&jr(e,t,n))}function jr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Qr(i){return i>0?1:i<0?-1:0}function wd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Yc(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function xr(i,t){return xe(i.prev,i,i.next)<0?xe(i,t,i.next)>=0&&xe(i,i.prev,t)>=0:xe(i,t,i.prev)<0||xe(i,i.next,t)<0}function Pd(i,t){let e=i,n=!1;const r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function $c(i,t){const e=eo(i.i,i.x,i.y),n=eo(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Pl(i,t,e,n){const r=eo(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function vr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function eo(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Nd(i,t,e,n){let r=0;for(let s=t,a=e-n;s<e;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}class Fd{static triangulate(t,e,n=2){return gd(t,e,n)}}class Ci{static area(t){const e=t.length;let n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return Ci.area(t)<0}static triangulateShape(t,e){const n=[],r=[],s=[];Nl(t),Fl(n,t);let a=t.length;e.forEach(Nl);for(let l=0;l<e.length;l++)r.push(a),a+=e[l].length,Fl(n,e[l]);const o=Fd.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function Nl(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Fl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class tu extends ye{constructor(t=new md([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,r=[],s=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new Yt(r,3)),this.setAttribute("uv",new Yt(s,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,b=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,A=e.UVGenerator!==void 0?e.UVGenerator:Id;let y,S=!1,U,M,R,v;if(p){y=p.getSpacedPoints(u),S=!0,h=!1;const et=p.isCatmullRomCurve3?p.closed:!1;U=p.computeFrenetFrames(u,et),M=new P,R=new P,v=new P}h||(m=0,f=0,g=0,b=0);const _=o.extractPoints(c);let C=_.shape;const N=_.holes;if(!Ci.isClockWise(C)){C=C.reverse();for(let et=0,at=N.length;et<at;et++){const lt=N[et];Ci.isClockWise(lt)&&(N[et]=lt.reverse())}}function k(et){const lt=10000000000000001e-36;let ct=et[0];for(let pt=1;pt<=et.length;pt++){const Bt=pt%et.length,L=et[Bt],it=L.x-ct.x,ft=L.y-ct.y,w=it*it+ft*ft,Vt=Math.max(Math.abs(L.x),Math.abs(L.y),Math.abs(ct.x),Math.abs(ct.y)),xt=lt*Vt*Vt;if(w<=xt){et.splice(Bt,1),pt--;continue}ct=L}}k(C),N.forEach(k);const F=N.length,K=C;for(let et=0;et<F;et++){const at=N[et];C=C.concat(at)}function z(et,at,lt){return at||Ht("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(at,lt)}const G=C.length;function rt(et,at,lt){let ct,pt,Bt;const L=et.x-at.x,it=et.y-at.y,ft=lt.x-et.x,w=lt.y-et.y,Vt=L*L+it*it,xt=L*w-it*ft;if(Math.abs(xt)>Number.EPSILON){const E=Math.sqrt(Vt),x=Math.sqrt(ft*ft+w*w),D=at.x-it/E,B=at.y+L/E,j=lt.x-w/x,ht=lt.y+ft/x,dt=((j-D)*w-(ht-B)*ft)/(L*w-it*ft);ct=D+L*dt-et.x,pt=B+it*dt-et.y;const Q=ct*ct+pt*pt;if(Q<=2)return new ot(ct,pt);Bt=Math.sqrt(Q/2)}else{let E=!1;L>Number.EPSILON?ft>Number.EPSILON&&(E=!0):L<-Number.EPSILON?ft<-Number.EPSILON&&(E=!0):Math.sign(it)===Math.sign(w)&&(E=!0),E?(ct=-it,pt=L,Bt=Math.sqrt(Vt)):(ct=L,pt=it,Bt=Math.sqrt(Vt/2))}return new ot(ct/Bt,pt/Bt)}const J=[];for(let et=0,at=K.length,lt=at-1,ct=et+1;et<at;et++,lt++,ct++)lt===at&&(lt=0),ct===at&&(ct=0),J[et]=rt(K[et],K[lt],K[ct]);const nt=[];let Y,It=J.concat();for(let et=0,at=F;et<at;et++){const lt=N[et];Y=[];for(let ct=0,pt=lt.length,Bt=pt-1,L=ct+1;ct<pt;ct++,Bt++,L++)Bt===pt&&(Bt=0),L===pt&&(L=0),Y[ct]=rt(lt[ct],lt[Bt],lt[L]);nt.push(Y),It=It.concat(Y)}let Ut;if(m===0)Ut=Ci.triangulateShape(K,N);else{const et=[],at=[];for(let lt=0;lt<m;lt++){const ct=lt/m,pt=f*Math.cos(ct*Math.PI/2),Bt=g*Math.sin(ct*Math.PI/2)+b;for(let L=0,it=K.length;L<it;L++){const ft=z(K[L],J[L],Bt);bt(ft.x,ft.y,-pt),ct===0&&et.push(ft)}for(let L=0,it=F;L<it;L++){const ft=N[L];Y=nt[L];const w=[];for(let Vt=0,xt=ft.length;Vt<xt;Vt++){const E=z(ft[Vt],Y[Vt],Bt);bt(E.x,E.y,-pt),ct===0&&w.push(E)}ct===0&&at.push(w)}}Ut=Ci.triangulateShape(et,at)}const te=Ut.length,jt=g+b;for(let et=0;et<G;et++){const at=h?z(C[et],It[et],jt):C[et];S?(R.copy(U.normals[0]).multiplyScalar(at.x),M.copy(U.binormals[0]).multiplyScalar(at.y),v.copy(y[0]).add(R).add(M),bt(v.x,v.y,v.z)):bt(at.x,at.y,0)}for(let et=1;et<=u;et++)for(let at=0;at<G;at++){const lt=h?z(C[at],It[at],jt):C[at];S?(R.copy(U.normals[et]).multiplyScalar(lt.x),M.copy(U.binormals[et]).multiplyScalar(lt.y),v.copy(y[et]).add(R).add(M),bt(v.x,v.y,v.z)):bt(lt.x,lt.y,d/u*et)}for(let et=m-1;et>=0;et--){const at=et/m,lt=f*Math.cos(at*Math.PI/2),ct=g*Math.sin(at*Math.PI/2)+b;for(let pt=0,Bt=K.length;pt<Bt;pt++){const L=z(K[pt],J[pt],ct);bt(L.x,L.y,d+lt)}for(let pt=0,Bt=N.length;pt<Bt;pt++){const L=N[pt];Y=nt[pt];for(let it=0,ft=L.length;it<ft;it++){const w=z(L[it],Y[it],ct);S?bt(w.x,w.y+y[u-1].y,y[u-1].x+lt):bt(w.x,w.y,d+lt)}}}ee(),X();function ee(){const et=r.length/3;if(h){let at=0,lt=G*at;for(let ct=0;ct<te;ct++){const pt=Ut[ct];qt(pt[2]+lt,pt[1]+lt,pt[0]+lt)}at=u+m*2,lt=G*at;for(let ct=0;ct<te;ct++){const pt=Ut[ct];qt(pt[0]+lt,pt[1]+lt,pt[2]+lt)}}else{for(let at=0;at<te;at++){const lt=Ut[at];qt(lt[2],lt[1],lt[0])}for(let at=0;at<te;at++){const lt=Ut[at];qt(lt[0]+G*u,lt[1]+G*u,lt[2]+G*u)}}n.addGroup(et,r.length/3-et,0)}function X(){const et=r.length/3;let at=0;Z(K,at),at+=K.length;for(let lt=0,ct=N.length;lt<ct;lt++){const pt=N[lt];Z(pt,at),at+=pt.length}n.addGroup(et,r.length/3-et,1)}function Z(et,at){let lt=et.length;for(;--lt>=0;){const ct=lt;let pt=lt-1;pt<0&&(pt=et.length-1);for(let Bt=0,L=u+m*2;Bt<L;Bt++){const it=G*Bt,ft=G*(Bt+1),w=at+ct+it,Vt=at+pt+it,xt=at+pt+ft,E=at+ct+ft;_t(w,Vt,xt,E)}}}function bt(et,at,lt){l.push(et),l.push(at),l.push(lt)}function qt(et,at,lt){Kt(et),Kt(at),Kt(lt);const ct=r.length/3,pt=A.generateTopUV(n,r,ct-3,ct-2,ct-1);re(pt[0]),re(pt[1]),re(pt[2])}function _t(et,at,lt,ct){Kt(et),Kt(at),Kt(ct),Kt(at),Kt(lt),Kt(ct);const pt=r.length/3,Bt=A.generateSideWallUV(n,r,pt-6,pt-3,pt-2,pt-1);re(Bt[0]),re(Bt[1]),re(Bt[3]),re(Bt[1]),re(Bt[2]),re(Bt[3])}function Kt(et){r.push(l[et*3+0]),r.push(l[et*3+1]),r.push(l[et*3+2])}function re(et){s.push(et.x),s.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Od(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,a=t.shapes.length;s<a;s++){const o=e[t.shapes[s]];n.push(o)}const r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new xs[r.type]().fromJSON(r)),new tu(n,t.options)}}const Id={generateTopUV:function(i,t,e,n,r){const s=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[r*3],u=t[r*3+1];return[new ot(s,a),new ot(o,l),new ot(c,u)]},generateSideWallUV:function(i,t,e,n,r,s){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],d=t[n*3+2],h=t[r*3],f=t[r*3+1],g=t[r*3+2],b=t[s*3],m=t[s*3+1],p=t[s*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ot(a,1-l),new ot(c,1-d),new ot(h,1-g),new ot(b,1-p)]:[new ot(o,1-l),new ot(u,1-d),new ot(f,1-g),new ot(m,1-p)]}};function Od(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class eu extends Co{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new eu(t.radius,t.detail)}}class No extends ye{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=Jt(r,0,Math.PI*2);const s=[],a=[],o=[],l=[],c=[],u=1/e,d=new P,h=new ot,f=new P,g=new P,b=new P;let m=0,p=0;for(let A=0;A<=t.length-1;A++)switch(A){case 0:m=t[A+1].x-t[A].x,p=t[A+1].y-t[A].y,f.x=p*1,f.y=-m,f.z=p*0,b.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(b.x,b.y,b.z);break;default:m=t[A+1].x-t[A].x,p=t[A+1].y-t[A].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=b.x,f.y+=b.y,f.z+=b.z,f.normalize(),l.push(f.x,f.y,f.z),b.copy(g)}for(let A=0;A<=e;A++){const y=n+A*u*r,S=Math.sin(y),U=Math.cos(y);for(let M=0;M<=t.length-1;M++){d.x=t[M].x*S,d.y=t[M].y,d.z=t[M].x*U,a.push(d.x,d.y,d.z),h.x=A/e,h.y=M/(t.length-1),o.push(h.x,h.y);const R=l[3*M+0]*S,v=l[3*M+1],_=l[3*M+0]*U;c.push(R,v,_)}}for(let A=0;A<e;A++)for(let y=0;y<t.length-1;y++){const S=y+A*t.length,U=S,M=S+t.length,R=S+t.length+1,v=S+1;s.push(U,M,v),s.push(R,v,M)}this.setIndex(s),this.setAttribute("position",new Yt(a,3)),this.setAttribute("uv",new Yt(o,2)),this.setAttribute("normal",new Yt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new No(t.points,t.segments,t.phiStart,t.phiLength)}}class Ar extends ye{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,d=t/o,h=e/l,f=[],g=[],b=[],m=[];for(let p=0;p<u;p++){const A=p*h-a;for(let y=0;y<c;y++){const S=y*d-s;g.push(S,-A,0),b.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let A=0;A<o;A++){const y=A+c*p,S=A+c*(p+1),U=A+1+c*(p+1),M=A+1+c*p;f.push(y,S,M),f.push(S,U,M)}this.setIndex(f),this.setAttribute("position",new Yt(g,3)),this.setAttribute("normal",new Yt(b,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ar(t.width,t.height,t.widthSegments,t.heightSegments)}}class nu extends ye{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],d=new P,h=new P,f=[],g=[],b=[],m=[];for(let p=0;p<=n;p++){const A=[],y=p/n,S=a+y*o,U=t*Math.cos(S),M=Math.sqrt(t*t-U*U);let R=0;p===0&&a===0?R=.5/e:p===n&&l===Math.PI&&(R=-.5/e);for(let v=0;v<=e;v++){const _=v/e,C=r+_*s;d.x=-M*Math.cos(C),d.y=U,d.z=M*Math.sin(C),g.push(d.x,d.y,d.z),h.copy(d).normalize(),b.push(h.x,h.y,h.z),m.push(_+R,1-y),A.push(c++)}u.push(A)}for(let p=0;p<n;p++)for(let A=0;A<e;A++){const y=u[p][A+1],S=u[p][A],U=u[p+1][A],M=u[p+1][A+1];(p!==0||a>0)&&f.push(y,S,M),(p!==n-1||l<Math.PI)&&f.push(S,U,M)}this.setIndex(f),this.setAttribute("position",new Yt(g,3)),this.setAttribute("normal",new Yt(b,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nu(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class As extends ye{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);const l=[],c=[],u=[],d=[],h=new P,f=new P,g=new P;for(let b=0;b<=n;b++){const m=a+b/n*o;for(let p=0;p<=r;p++){const A=p/r*s;f.x=(t+e*Math.cos(m))*Math.cos(A),f.y=(t+e*Math.cos(m))*Math.sin(A),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),h.x=t*Math.cos(A),h.y=t*Math.sin(A),g.subVectors(f,h).normalize(),u.push(g.x,g.y,g.z),d.push(p/r),d.push(b/n)}}for(let b=1;b<=n;b++)for(let m=1;m<=r;m++){const p=(r+1)*b+m-1,A=(r+1)*(b-1)+m-1,y=(r+1)*(b-1)+m,S=(r+1)*b+m;l.push(p,A,S),l.push(A,y,S)}this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(u,3)),this.setAttribute("uv",new Yt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new As(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class iu extends ye{constructor(t=new Xc(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};const a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new P,l=new P,c=new ot;let u=new P;const d=[],h=[],f=[],g=[];b(),this.setIndex(g),this.setAttribute("position",new Yt(d,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(f,2));function b(){for(let y=0;y<e;y++)m(y);m(s===!1?e:0),A(),p()}function m(y){u=t.getPointAt(y/e,u);const S=a.normals[y],U=a.binormals[y];for(let M=0;M<=r;M++){const R=M/r*Math.PI*2,v=Math.sin(R),_=-Math.cos(R);l.x=_*S.x+v*U.x,l.y=_*S.y+v*U.y,l.z=_*S.z+v*U.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,d.push(o.x,o.y,o.z)}}function p(){for(let y=1;y<=e;y++)for(let S=1;S<=r;S++){const U=(r+1)*(y-1)+(S-1),M=(r+1)*y+(S-1),R=(r+1)*y+S,v=(r+1)*(y-1)+S;g.push(U,M,v),g.push(M,R,v)}}function A(){for(let y=0;y<=e;y++)for(let S=0;S<=r;S++)c.x=y/e,c.y=S/r,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new iu(new xs[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function Di(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];if(Il(r))r.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if(Il(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();t[e][n]=s}else t[e][n]=r.slice();else t[e][n]=r}}return t}function Ve(i){const t={};for(let e=0;e<i.length;e++){const n=Di(i[e]);for(const r in n)t[r]=n[r]}return t}function Il(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ld(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ru(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}const Vd={clone:Di,merge:Ve};var Dd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class We extends li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dd,this.fragmentShader=kd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Di(t.uniforms),this.uniformsGroups=Ld(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new Xt().setHex(r.value);break;case"v2":this.uniforms[n].value=new ot().fromArray(r.value);break;case"v3":this.uniforms[n].value=new P().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Se().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Gt().fromArray(r.value);break;case"m4":this.uniforms[n].value=new se().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Kd extends We{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ki extends li{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ya,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Mx extends ki{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Bd extends li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=th,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class qd extends li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function Hn(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function os(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Wd(i){function t(r,s){return i[r]-i[s]}const e=i.length,n=new Array(e);for(let r=0;r!==e;++r)n[r]=r;return n.sort(t),n}function Ol(i,t,e){const n=i.length,r=new i.constructor(n);for(let s=0,a=0;a!==n;++s){const o=e[s]*t;for(let l=0;l!==t;++l)r[a++]=i[o+l]}return r}function Hd(i,t,e,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(t.push(s.time),e.push(...a)),s=i[r++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(t.push(s.time),a.toArray(e,e.length)),s=i[r++];while(s!==void 0);else do a=s[n],a!==void 0&&(t.push(s.time),e.push(a)),s=i[r++];while(s!==void 0)}class Tr{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,r=e[n],s=e[n-1];t:{e:{let a;n:{i:if(!(t<r)){for(let o=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=e[++n],t<r)break e}a=e.length;break n}if(!(t>=s)){const o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=e[--n-1],t>=s)break e}a=n,n=0;break n}break t}for(;n<a;){const o=n+a>>>1;t<e[o]?a=o:n=o+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class zd extends Tr{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ei,endingEnd:Ei}}intervalChanged_(t,e,n){const r=this.parameterPositions;let s=t-2,a=t+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ri:s=t,o=2*e-n;break;case ds:s=r.length-2,o=e+r[s]-r[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ri:a=t,l=2*n-e;break;case ds:a=1,l=n+r[1]-r[0];break;default:a=t-1,l=e}const c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(t,e,n,r){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-e)/(r-e),b=g*g,m=b*g,p=-h*m+2*h*b-h*g,A=(1+h)*m+(-1.5-2*h)*b+(-.5+h)*g+1,y=(-1-f)*m+(1.5+f)*b+.5*g,S=f*m-f*b;for(let U=0;U!==o;++U)s[U]=p*a[u+U]+A*a[c+U]+y*a[l+U]+S*a[d+U];return s}}class su extends Tr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(r-e),d=1-u;for(let h=0;h!==o;++h)s[h]=a[c+h]*d+a[l+h]*u;return s}}class Gd extends Tr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}}class Jd extends Tr{interpolate_(t,e,n,r){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){const g=(n-e)/(r-e),b=1-g;for(let m=0;m!==o;++m)s[m]=a[c+m]*b+a[l+m]*g;return s}const h=o*2,f=t-1;for(let g=0;g!==o;++g){const b=a[c+g],m=a[l+g],p=f*h+g*2,A=d[p],y=d[p+1],S=t*h+g*2,U=u[S],M=u[S+1],R=jd(n,e,A,U,r);s[g]=au(R,b,y,M,m)}return s}}function au(i,t,e,n,r){const s=1-i;return s*s*s*t+3*s*s*i*e+3*s*i*i*n+i*i*i*r}function Xd(i,t,e,n,r){const s=1-i;return 3*s*s*(e-t)+6*s*i*(n-e)+3*i*i*(r-n)}function jd(i,t,e,n,r){let s=(i-t)/(r-t);for(let a=0;a<8;a++){const o=au(s,t,e,n,r)-i;if(Math.abs(o)<1e-10)break;const l=Xd(s,t,e,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}class un{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Hn(e,this.TimeBufferType),this.values=Hn(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Hn(t.times,Array),values:Hn(t.values,Array)};const r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r),os(t.settings)&&(n.settings={inTangents:Hn(t.settings.inTangents,Array),outTangents:Hn(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Gd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new su(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new zd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){const e=new Jd(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case hs:e=this.InterpolantFactoryMethodDiscrete;break;case Za:e=this.InterpolantFactoryMethodLinear;break;case Ps:e=this.InterpolantFactoryMethodSmooth;break;case el:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Wt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hs;case this.InterpolantFactoryMethodLinear:return Za;case this.InterpolantFactoryMethodSmooth:return Ps;case this.InterpolantFactoryMethodBezier:return el}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t;os(this.settings)&&(Ll(this.settings.inTangents,t),Ll(this.settings.outTangents,t))}return this}trim(t,e){const n=this.times,r=n.length;let s=0,a=r-1;for(;s!==r&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);const o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,r=this.values,s=n.length;s===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){Ht("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ht("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(r!==void 0&&hh(r))for(let o=0,l=r.length;o!==l;++o){const c=r[o];if(isNaN(c)){Ht("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ps,s=t.length-1;let a=1;for(let o=1;o<s;++o){let l=!1;const c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(r)l=!0;else{const d=o*n,h=d-n,f=d+n;for(let g=0;g!==n;++g){const b=e[d+g];if(b!==e[h+g]||b!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];const d=o*n,h=a*n;for(let f=0;f!==n;++f)e[h+f]=e[d+f]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,os(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}}function Ll(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}un.prototype.ValueTypeName="";un.prototype.TimeBufferType=Float32Array;un.prototype.ValueBufferType=Float32Array;un.prototype.DefaultInterpolation=Za;class Bi extends un{constructor(t,e,n){super(t,e,n)}}Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=hs;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;class ou extends un{constructor(t,e,n,r){super(t,e,n,r)}}ou.prototype.ValueTypeName="color";class Ts extends un{constructor(t,e,n,r){super(t,e,n,r)}}Ts.prototype.ValueTypeName="number";class Qd extends Tr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(r-e);let c=t*o;for(let u=c+o;c!==u;c+=4)$e.slerpFlat(s,0,a,c-o,a,c,l);return s}}class Fo extends un{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new Qd(this.times,this.values,this.getValueSize(),t)}}Fo.prototype.ValueTypeName="quaternion";Fo.prototype.InterpolantFactoryMethodSmooth=void 0;class qi extends un{constructor(t,e,n){super(t,e,n)}}qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=hs;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;class vs extends un{constructor(t,e,n,r){super(t,e,n,r)}}vs.prototype.ValueTypeName="vector";class hr{constructor(t="",e=-1,n=[],r=xo){this.name=t,this.tracks=n,this.duration=e,this.blendMode=r,this.uuid=jn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,r=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(Yd(n[a]).scale(r));const s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s.userData=JSON.parse(t.userData||"{}"),s}static toJSON(t){const e=[],n=t.tracks,r={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let s=0,a=n.length;s!==a;++s)e.push(un.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(t,e,n,r){const s=e.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);const u=Wd(l);l=Ol(l,1,u),c=Ol(c,1,u),!r&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new Ts(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const r=t;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===e)return n[r];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const r={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){const c=t[o],u=c.name.match(s);if(u&&u.length>1){const d=u[1];let h=r[d];h||(r[d]=h=[]),h.push(c)}}const a=[];for(const o in r)a.push(this.CreateFromMorphTargetSequence(o,r[o],e,n));return a}resetDuration(){const t=this.tracks;let e=0;for(let n=0,r=t.length;n!==r;++n){const s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());const e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}}function Zd(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ts;case"vector":case"vector2":case"vector3":case"vector4":return vs;case"color":return ou;case"quaternion":return Fo;case"bool":case"boolean":return Bi;case"string":return qi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Yd(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=Zd(i.type);if(i.times===void 0){const n=[],r=[];Hd(i.keys,n,r,"value"),i.times=n,i.values=r}let e;return t.parse!==void 0?e=t.parse(i):e=new t(i.name,i.times,i.values,i.interpolation),os(i.settings)&&(e.settings={inTangents:Hn(i.settings.inTangents,Float32Array),outTangents:Hn(i.settings.outTangents,Float32Array)}),e}class Io extends Ue{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class $d extends Io{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const ia=new se,Vl=new P,Dl=new P;class tf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=Je,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _o,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Vl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vl),Dl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Dl),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,r){ia.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ia,t.coordinateSystem,t.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;t.coordinateSystem===mr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(ia)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Zr=new P,Yr=new $e,fn=new P;class lu extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Zr,Yr,fn),fn.x===1&&fn.y===1&&fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zr,Yr,fn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Zr,Yr,fn),fn.x===1&&fn.y===1&&fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zr,Yr,fn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Wn=new P,kl=new ot,Kl=new ot;class Ge extends lu{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=gr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ar*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z),Wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z)}getViewSize(t,e){return this.getViewBounds(t,kl,Kl),e.subVectors(Kl,kl)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ar*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Ki extends lu{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class ef extends tf{constructor(){super(new Ki(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class $r extends Io{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new ef}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Ai=-90,Ti=1;class nf extends Ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Ge(Ai,Ti,t,e);r.layers=this.layers,this.add(r);const s=new Ge(Ai,Ti,t,e);s.layers=this.layers,this.add(s);const a=new Ge(Ai,Ti,t,e);a.layers=this.layers,this.add(a);const o=new Ge(Ai,Ti,t,e);o.layers=this.layers,this.add(o);const l=new Ge(Ai,Ti,t,e);l.layers=this.layers,this.add(l);const c=new Ge(Ai,Ti,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,l]=e;for(const c of e)this.remove(c);if(t===gn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=b,t.setRenderTarget(n,5,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class rf extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class sf{constructor(t,e,n){this.binding=t,this.valueSize=n;let r,s,a;switch(e){case"quaternion":r=this._slerp,s=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":r=this._select,s=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:r=this._lerp,s=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=s,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,r=this.valueSize,s=t*r+r;let a=this.cumulativeWeight;if(a===0){for(let o=0;o!==r;++o)n[s+o]=n[o];a=e}else{a+=e;const o=e/a;this._mixBufferRegion(n,s,0,o,r)}this.cumulativeWeight=a}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,r,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,r=t*e+e,s=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){const l=e*this._origIndex;this._mixBufferRegion(n,r,l,1-s,e)}a>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){o.setValue(n,r);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,r=n*this._origIndex;t.getValue(e,r);for(let s=n,a=r;s!==a;++s)e[s]=e[r+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,r,s){if(r>=.5)for(let a=0;a!==s;++a)t[e+a]=t[n+a]}_slerp(t,e,n,r){$e.slerpFlat(t,e,t,e,t,n,r)}_slerpAdditive(t,e,n,r,s){const a=this._workIndex*s;$e.multiplyQuaternionsFlat(t,a,t,e,t,n),$e.slerpFlat(t,e,t,e,t,a,r)}_lerp(t,e,n,r,s){const a=1-r;for(let o=0;o!==s;++o){const l=e+o;t[l]=t[l]*a+t[n+o]*r}}_lerpAdditive(t,e,n,r,s){for(let a=0;a!==s;++a){const o=e+a;t[o]=t[o]+t[n+a]*r}}}const Oo="\\[\\]\\.:\\/",af=new RegExp("["+Oo+"]","g"),Lo="[^"+Oo+"]",of="[^"+Oo.replace("\\.","")+"]",lf=/((?:WC+[\/:])*)/.source.replace("WC",Lo),cf=/(WCOD+)?/.source.replace("WCOD",of),uf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lo),hf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lo),df=new RegExp("^"+lf+cf+uf+hf+"$"),ff=["material","materials","bones","map"];class pf{constructor(t,e,n){const r=n||ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class ce{constructor(t,e,n){this.path=e,this.parsedPath=n||ce.parseTrackName(e),this.node=ce.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new ce.Composite(t,e,n):new ce(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(af,"")}static parseTrackName(t){const e=df.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){const s=n.nodeName.substring(r+1);ff.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(s){for(let a=0;a<s.length;a++){const o=s[a];if(o.name===e||o.uuid===e)return o;const l=n(o.children);if(l)return l}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,r=e.propertyName;let s=e.propertyIndex;if(t||(t=ce.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const a=t[r];if(a===void 0){const c=e.nodeName;Ht("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ce.Composite=pf;ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ce.prototype.GetterByBindingType=[ce.prototype._getValue_direct,ce.prototype._getValue_array,ce.prototype._getValue_arrayElement,ce.prototype._getValue_toArray];ce.prototype.SetterByBindingTypeAndVersioning=[[ce.prototype._setValue_direct,ce.prototype._setValue_direct_setNeedsUpdate,ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_array,ce.prototype._setValue_array_setNeedsUpdate,ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_arrayElement,ce.prototype._setValue_arrayElement_setNeedsUpdate,ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_fromArray,ce.prototype._setValue_fromArray_setNeedsUpdate,ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class mf{constructor(t,e,n=null,r=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=r;const s=e.tracks,a=s.length,o=new Array(a),l={endingStart:Ei,endingEnd:Ei};for(let c=0;c!==a;++c){const u=s[c].createInterpolant(null);o[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Zu,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){const r=this._clip.duration,s=t._clip.duration,a=s/r,o=r/s;t._restoreTimeScale=t.timeScale,this._restoreTimeScale=this.timeScale,t.warp(1,a,e),this.warp(o,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const r=this._mixer,s=r.time,a=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);const l=o.parameterPositions,c=o.sampleValues;return l[0]=s,l[1]=s+n,c[0]=t/a,c[1]=e/a,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,r){if(!this.enabled){this._updateWeight(t);return}const s=this._startTime;if(s!==null){const l=(t-s)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);const a=this._updateTime(e),o=this._updateWeight(t);if(o>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case $u:for(let u=0,d=l.length;u!==d;++u)l[u].evaluate(a),c[u].accumulateAdditive(o);break;case xo:default:for(let u=0,d=l.length;u!==d;++u)l[u].evaluate(a),c[u].accumulate(r,o)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const r=n.evaluate(t)[0];e*=r,t>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const r=n.evaluate(t)[0];e*=r,t>n.parameterPositions[1]&&(e===0?this.paused=!0:(this._restoreTimeScale!==null&&(e=this._restoreTimeScale),this.timeScale=e),this.stopWarping())}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let r=this.time+t,s=this._loopCount;const a=n===Yu;if(t===0)return s===-1?r:a&&(s&1)===1?e-r:r;if(n===Qa){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(r>=e)r=e;else if(r<0)r=0;else{this.time=r;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(s===-1&&(t>=0?(s=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),r>=e||r<0){const o=Math.floor(r/e);r-=e*o,s+=Math.abs(o);const l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=t>0?e:0,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){const c=t<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=s,this.time=r,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=s,this.time=r;if(a&&(s&1)===1)return e-r}return r}_setEndings(t,e,n){const r=this._interpolantSettings;n?(r.endingStart=Ri,r.endingEnd=Ri):(t?r.endingStart=this.zeroSlopeAtStart?Ri:Ei:r.endingStart=ds,e?r.endingEnd=this.zeroSlopeAtEnd?Ri:Ei:r.endingEnd=ds)}_scheduleFading(t,e,n){const r=this._mixer,s=r.time;let a=this._weightInterpolant;a===null&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);const o=a.parameterPositions,l=a.sampleValues;return o[0]=s,l[0]=e,o[1]=s+t,l[1]=n,this}}const gf=new Float32Array(1);class Sf extends On{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){const n=t._localRoot||this._root,r=t._clip.tracks,s=r.length,a=t._propertyBindings,o=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let u=c[l];u===void 0&&(u={},c[l]=u);for(let d=0;d!==s;++d){const h=r[d],f=h.name;let g=u[f];if(g!==void 0)++g.referenceCount,a[d]=g;else{if(g=a[d],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,f));continue}const b=e&&e._propertyBindings[d].binding.parsedPath;g=new sf(ce.create(n,f,b),h.ValueTypeName,h.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,f),a[d]=g}o[d].resultBuffer=g.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,r=t._clip.uuid,s=this._actionsByClip[r];this._bindAction(t,s&&s.knownActions[0]),this._addInactiveAction(t,r,n)}const e=t._propertyBindings;for(let n=0,r=e.length;n!==r;++n){const s=e[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,r=e.length;n!==r;++n){const s=e[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const r=this._actions,s=this._actionsByClip;let a=s[e];if(a===void 0)a={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,s[e]=a;else{const o=a.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=r.length,r.push(t),a.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],r=t._cacheIndex;n._cacheIndex=r,e[r]=n,e.pop(),t._cacheIndex=null;const s=t._clip.uuid,a=this._actionsByClip,o=a[s],l=o.knownActions,c=l[l.length-1],u=t._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),t._byClipCacheIndex=null;const d=o.actionByRoot,h=(t._localRoot||this._root).uuid;delete d[h],l.length===0&&delete a[s],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,r=e.length;n!==r;++n){const s=e[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,r=this._nActiveActions++,s=e[r];t._cacheIndex=r,e[r]=t,s._cacheIndex=n,e[n]=s}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,r=--this._nActiveActions,s=e[r];t._cacheIndex=r,e[r]=t,s._cacheIndex=n,e[n]=s}_addInactiveBinding(t,e,n){const r=this._bindingsByRootAndName,s=this._bindings;let a=r[e];a===void 0&&(a={},r[e]=a),a[n]=t,t._cacheIndex=s.length,s.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,r=n.rootNode.uuid,s=n.path,a=this._bindingsByRootAndName,o=a[r],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete o[s],Object.keys(o).length===0&&delete a[r]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,r=this._nActiveBindings++,s=e[r];t._cacheIndex=r,e[r]=t,s._cacheIndex=n,e[n]=s}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,r=--this._nActiveBindings,s=e[r];t._cacheIndex=r,e[r]=t,s._cacheIndex=n,e[n]=s}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new su(new Float32Array(2),new Float32Array(2),1,gf),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,r=--this._nActiveControlInterpolants,s=e[r];t.__cacheIndex=r,e[r]=t,s.__cacheIndex=n,e[n]=s}clipAction(t,e,n){const r=e||this._root,s=r.uuid;let a=typeof t=="string"?hr.findByName(r,t):t;const o=a!==null?a.uuid:t,l=this._actionsByClip[o];let c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=xo),l!==void 0){const d=l.actionByRoot[s];if(d!==void 0&&d.blendMode===n)return d;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;const u=new mf(this,a,e,n);return this._bindAction(u,c),this._addInactiveAction(u,o,s),u}existingAction(t,e){const n=e||this._root,r=n.uuid,s=typeof t=="string"?hr.findByName(n,t):t,a=s?s.uuid:t,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[r]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,r=this.time+=t,s=Math.sign(t),a=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(r,t,s,a);const o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,r=this._actionsByClip,s=r[n];if(s!==void 0){const a=s.knownActions;for(let o=0,l=a.length;o!==l;++o){const c=a[o];this._deactivateAction(c);const u=c._cacheIndex,d=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,d._cacheIndex=u,e[u]=d,e.pop(),this._removeInactiveBindingsForAction(c)}delete r[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const a in n){const o=n[a].actionByRoot,l=o[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const r=this._bindingsByRootAndName,s=r[e];if(s!==void 0)for(const a in s){const o=s[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}const Bl=new se;class xf{constructor(t,e,n=0,r=1/0){this.ray=new yr(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new To,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ht("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Bl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bl),this}intersectObject(t,e=!0,n=[]){return no(t,this,n,e),n.sort(ql),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)no(t[r],this,n,e);return n.sort(ql),n}}function ql(i,t){return i.distance-t.distance}function no(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let a=0,o=s.length;a<o;a++)no(s[a],t,e,!0)}}class Wl{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Jt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Jt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class cu{static{cu.prototype.isMatrix2=!0}constructor(t,e,n,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,r){const s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=r,this}}class vf extends On{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function Hl(i,t,e,n){const r=yf(n);switch(e){case Nc:return i*t;case po:return i*t/r.components*r.byteLength;case mo:return i*t/r.components*r.byteLength;case si:return i*t*2/r.components*r.byteLength;case go:return i*t*2/r.components*r.byteLength;case Fc:return i*t*3/r.components*r.byteLength;case ln:return i*t*4/r.components*r.byteLength;case So:return i*t*4/r.components*r.byteLength;case is:case rs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ss:case as:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ba:case Ta:return Math.max(i,16)*Math.max(t,8)/4;case ya:case Aa:return Math.max(i,8)*Math.max(t,8)/2;case Ma:case Ua:case Ea:case Ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _a:case cs:case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Na:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ia:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Oa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case La:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Va:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Da:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ka:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ba:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case qa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Wa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ha:case za:case Ga:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ja:case Xa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case us:case ja:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yf(i){switch(i){case Je:case Rc:return{byteLength:1,components:1};case fr:case Cc:case tn:return{byteLength:2,components:1};case ho:case fo:return{byteLength:2,components:4};case cn:case uo:case on:return{byteLength:4,components:1};case wc:case Pc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function uu(){let i=null,t=!1,e=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),e(s,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function bf(i){const t=new WeakMap;function e(o,l){const c=o.array,u=o.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const u=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){const g=d[h],b=d[f];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++h,d[h]=b)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){const b=d[f];i.bufferSubData(c,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Af=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Mf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_f=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ef=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Cf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Pf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ff=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,If=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Of=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Lf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,zf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Gf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Jf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Xf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yf="gl_FragColor = linearToOutputTexel( gl_FragColor );",$f=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,ep=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,np=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ip=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,sp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ap=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,op=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,up=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,pp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,mp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,yp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,bp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ap=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Tp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mp=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Up=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_p=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ep=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Np=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ip=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Op=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,kp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Bp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Gp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Yp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$p=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,em=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,sm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,am=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,om=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,lm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,um=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,dm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,gm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Sm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,bm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Am=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Um=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Em=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Cm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,wm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Pm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Im=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Om=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Lm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Vm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,km=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Km=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Bm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Wm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Hm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Jm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Zm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ym=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$m=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,tg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,eg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Zt={alphahash_fragment:Af,alphahash_pars_fragment:Tf,alphamap_fragment:Mf,alphamap_pars_fragment:Uf,alphatest_fragment:_f,alphatest_pars_fragment:Ef,aomap_fragment:Rf,aomap_pars_fragment:Cf,batching_pars_vertex:wf,batching_vertex:Pf,begin_vertex:Nf,beginnormal_vertex:Ff,bsdfs:If,iridescence_fragment:Of,bumpmap_pars_fragment:Lf,clipping_planes_fragment:Vf,clipping_planes_pars_fragment:Df,clipping_planes_pars_vertex:kf,clipping_planes_vertex:Kf,color_fragment:Bf,color_pars_fragment:qf,color_pars_vertex:Wf,color_vertex:Hf,common:zf,cube_uv_reflection_fragment:Gf,defaultnormal_vertex:Jf,displacementmap_pars_vertex:Xf,displacementmap_vertex:jf,emissivemap_fragment:Qf,emissivemap_pars_fragment:Zf,colorspace_fragment:Yf,colorspace_pars_fragment:$f,envmap_fragment:tp,envmap_common_pars_fragment:ep,envmap_pars_fragment:np,envmap_pars_vertex:ip,envmap_physical_pars_fragment:pp,envmap_vertex:rp,fog_vertex:sp,fog_pars_vertex:ap,fog_fragment:op,fog_pars_fragment:lp,gradientmap_pars_fragment:cp,lightmap_pars_fragment:up,lights_lambert_fragment:hp,lights_lambert_pars_fragment:dp,lights_pars_begin:fp,lights_toon_fragment:mp,lights_toon_pars_fragment:gp,lights_phong_fragment:Sp,lights_phong_pars_fragment:xp,lights_physical_fragment:vp,lights_physical_pars_fragment:yp,lights_fragment_begin:bp,lights_fragment_maps:Ap,lights_fragment_end:Tp,lightprobes_pars_fragment:Mp,logdepthbuf_fragment:Up,logdepthbuf_pars_fragment:_p,logdepthbuf_pars_vertex:Ep,logdepthbuf_vertex:Rp,map_fragment:Cp,map_pars_fragment:wp,map_particle_fragment:Pp,map_particle_pars_fragment:Np,metalnessmap_fragment:Fp,metalnessmap_pars_fragment:Ip,morphinstance_vertex:Op,morphcolor_vertex:Lp,morphnormal_vertex:Vp,morphtarget_pars_vertex:Dp,morphtarget_vertex:kp,normal_fragment_begin:Kp,normal_fragment_maps:Bp,normal_pars_fragment:qp,normal_pars_vertex:Wp,normal_vertex:Hp,normalmap_pars_fragment:zp,clearcoat_normal_fragment_begin:Gp,clearcoat_normal_fragment_maps:Jp,clearcoat_pars_fragment:Xp,iridescence_pars_fragment:jp,opaque_fragment:Qp,packing:Zp,premultiplied_alpha_fragment:Yp,project_vertex:$p,dithering_fragment:tm,dithering_pars_fragment:em,roughnessmap_fragment:nm,roughnessmap_pars_fragment:im,shadowmap_pars_fragment:rm,shadowmap_pars_vertex:sm,shadowmap_vertex:am,shadowmask_pars_fragment:om,skinbase_vertex:lm,skinning_pars_vertex:cm,skinning_vertex:um,skinnormal_vertex:hm,specularmap_fragment:dm,specularmap_pars_fragment:fm,tonemapping_fragment:pm,tonemapping_pars_fragment:mm,transmission_fragment:gm,transmission_pars_fragment:Sm,uv_pars_fragment:xm,uv_pars_vertex:vm,uv_vertex:ym,worldpos_vertex:bm,background_vert:Am,background_frag:Tm,backgroundCube_vert:Mm,backgroundCube_frag:Um,cube_vert:_m,cube_frag:Em,depth_vert:Rm,depth_frag:Cm,distance_vert:wm,distance_frag:Pm,equirect_vert:Nm,equirect_frag:Fm,linedashed_vert:Im,linedashed_frag:Om,meshbasic_vert:Lm,meshbasic_frag:Vm,meshlambert_vert:Dm,meshlambert_frag:km,meshmatcap_vert:Km,meshmatcap_frag:Bm,meshnormal_vert:qm,meshnormal_frag:Wm,meshphong_vert:Hm,meshphong_frag:zm,meshphysical_vert:Gm,meshphysical_frag:Jm,meshtoon_vert:Xm,meshtoon_frag:jm,points_vert:Qm,points_frag:Zm,shadow_vert:Ym,shadow_frag:$m,sprite_vert:tg,sprite_frag:eg},At={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new P},probesMax:{value:new P},probesResolution:{value:new P}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},mn={basic:{uniforms:Ve([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Ve([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Ve([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Ve([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Ve([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Ve([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Ve([At.points,At.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Ve([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Ve([At.common,At.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Ve([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Ve([At.sprite,At.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distance:{uniforms:Ve([At.common,At.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distance_vert,fragmentShader:Zt.distance_frag},shadow:{uniforms:Ve([At.lights,At.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};mn.physical={uniforms:Ve([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const ts={r:0,b:0,g:0},ng=new se,hu=new Gt;hu.set(-1,0,0,0,1,0,0,0,1);function ig(i,t,e,n,r,s){const a=new Xt(0);let o=r===!0?0:1,l,c,u=null,d=0,h=null;function f(A){let y=A.isScene===!0?A.background:null;if(y&&y.isTexture){const S=A.backgroundBlurriness>0;y=t.get(y,S)}return y}function g(A){let y=!1;const S=f(A);S===null?m(a,o):S&&S.isColor&&(m(S,1),y=!0);const U=i.xr.getEnvironmentBlendMode();U==="additive"?e.buffers.color.setClear(0,0,0,1,s):U==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(A,y){const S=f(y);S&&(S.isCubeTexture||S.mapping===bs)?(c===void 0&&(c=new me(new br(1,1,1),new We({name:"BackgroundCubeMaterial",uniforms:Di(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(U,M,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ng.makeRotationFromEuler(y.backgroundRotation)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(hu),c.material.toneMapped=ne.getTransfer(S.colorSpace)!==le,(u!==S||d!==S.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,d=S.version,h=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new me(new Ar(2,2),new We({name:"BackgroundMaterial",uniforms:Di(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ne.getTransfer(S.colorSpace)!==le,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,d=S.version,h=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function m(A,y){A.getRGB(ts,ru(i)),e.buffers.color.setClear(ts.r,ts.g,ts.b,y,s)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(A,y=1){a.set(A),o=y,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,m(a,o)},render:g,addToRenderList:b,dispose:p}}function rg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null);let s=r,a=!1;function o(N,V,k,F,K){let z=!1;const G=d(N,F,k,V);s!==G&&(s=G,c(s.object)),z=f(N,F,k,K),z&&g(N,F,k,K),K!==null&&t.update(K,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,S(N,V,k,F),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function u(N){return i.deleteVertexArray(N)}function d(N,V,k,F){const K=F.wireframe===!0;let z=n[V.id];z===void 0&&(z={},n[V.id]=z);const G=N.isInstancedMesh===!0?N.id:0;let rt=z[G];rt===void 0&&(rt={},z[G]=rt);let J=rt[k.id];J===void 0&&(J={},rt[k.id]=J);let nt=J[K];return nt===void 0&&(nt=h(l()),J[K]=nt),nt}function h(N){const V=[],k=[],F=[];for(let K=0;K<e;K++)V[K]=0,k[K]=0,F[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:k,attributeDivisors:F,object:N,attributes:{},index:null}}function f(N,V,k,F){const K=s.attributes,z=V.attributes;let G=0;const rt=k.getAttributes();for(const J in rt)if(rt[J].location>=0){const Y=K[J];let It=z[J];if(It===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&(It=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&(It=N.instanceColor)),Y===void 0||Y.attribute!==It||It&&Y.data!==It.data)return!0;G++}return s.attributesNum!==G||s.index!==F}function g(N,V,k,F){const K={},z=V.attributes;let G=0;const rt=k.getAttributes();for(const J in rt)if(rt[J].location>=0){let Y=z[J];Y===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&(Y=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&(Y=N.instanceColor));const It={};It.attribute=Y,Y&&Y.data&&(It.data=Y.data),K[J]=It,G++}s.attributes=K,s.attributesNum=G,s.index=F}function b(){const N=s.newAttributes;for(let V=0,k=N.length;V<k;V++)N[V]=0}function m(N){p(N,0)}function p(N,V){const k=s.newAttributes,F=s.enabledAttributes,K=s.attributeDivisors;k[N]=1,F[N]===0&&(i.enableVertexAttribArray(N),F[N]=1),K[N]!==V&&(i.vertexAttribDivisor(N,V),K[N]=V)}function A(){const N=s.newAttributes,V=s.enabledAttributes;for(let k=0,F=V.length;k<F;k++)V[k]!==N[k]&&(i.disableVertexAttribArray(k),V[k]=0)}function y(N,V,k,F,K,z,G){G===!0?i.vertexAttribIPointer(N,V,k,K,z):i.vertexAttribPointer(N,V,k,F,K,z)}function S(N,V,k,F){b();const K=F.attributes,z=k.getAttributes(),G=V.defaultAttributeValues;for(const rt in z){const J=z[rt];if(J.location>=0){let nt=K[rt];if(nt===void 0&&(rt==="instanceMatrix"&&N.instanceMatrix&&(nt=N.instanceMatrix),rt==="instanceColor"&&N.instanceColor&&(nt=N.instanceColor)),nt!==void 0){const Y=nt.normalized,It=nt.itemSize,Ut=t.get(nt);if(Ut===void 0)continue;const te=Ut.buffer,jt=Ut.type,ee=Ut.bytesPerElement,X=jt===i.INT||jt===i.UNSIGNED_INT||nt.gpuType===uo;if(nt.isInterleavedBufferAttribute){const Z=nt.data,bt=Z.stride,qt=nt.offset;if(Z.isInstancedInterleavedBuffer){for(let _t=0;_t<J.locationSize;_t++)p(J.location+_t,Z.meshPerAttribute);N.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let _t=0;_t<J.locationSize;_t++)m(J.location+_t);i.bindBuffer(i.ARRAY_BUFFER,te);for(let _t=0;_t<J.locationSize;_t++)y(J.location+_t,It/J.locationSize,jt,Y,bt*ee,(qt+It/J.locationSize*_t)*ee,X)}else{if(nt.isInstancedBufferAttribute){for(let Z=0;Z<J.locationSize;Z++)p(J.location+Z,nt.meshPerAttribute);N.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Z=0;Z<J.locationSize;Z++)m(J.location+Z);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Z=0;Z<J.locationSize;Z++)y(J.location+Z,It/J.locationSize,jt,Y,It*ee,It/J.locationSize*Z*ee,X)}}else if(G!==void 0){const Y=G[rt];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(J.location,Y);break;case 3:i.vertexAttrib3fv(J.location,Y);break;case 4:i.vertexAttrib4fv(J.location,Y);break;default:i.vertexAttrib1fv(J.location,Y)}}}}A()}function U(){_();for(const N in n){const V=n[N];for(const k in V){const F=V[k];for(const K in F){const z=F[K];for(const G in z)u(z[G].object),delete z[G];delete F[K]}}delete n[N]}}function M(N){if(n[N.id]===void 0)return;const V=n[N.id];for(const k in V){const F=V[k];for(const K in F){const z=F[K];for(const G in z)u(z[G].object),delete z[G];delete F[K]}}delete n[N.id]}function R(N){for(const V in n){const k=n[V];for(const F in k){const K=k[F];if(K[N.id]===void 0)continue;const z=K[N.id];for(const G in z)u(z[G].object),delete z[G];delete K[N.id]}}}function v(N){for(const V in n){const k=n[V],F=N.isInstancedMesh===!0?N.id:0,K=k[F];if(K!==void 0){for(const z in K){const G=K[z];for(const rt in G)u(G[rt].object),delete G[rt];delete K[z]}delete k[F],Object.keys(k).length===0&&delete n[V]}}}function _(){C(),a=!0,s!==r&&(s=r,c(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:_,resetDefaultState:C,dispose:U,releaseStatesOfGeometry:M,releaseStatesOfObject:v,releaseStatesOfProgram:R,initAttributes:b,enableAttribute:m,disableUnusedAttributes:A}}function sg(i,t,e){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];e.update(h,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function ag(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(R){return!(R!==ln&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const v=R===tn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Je&&R!==on&&!v&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(Wt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&h===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:A,maxVaryings:y,maxFragmentUniforms:S,maxSamples:U,samples:M}}function og(i){const t=this;let e=null,n=0,r=!1,s=!1;const a=new Un,o=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const f=d.length!==0||h||n!==0||r;return r=h,n=d.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){const g=d.clippingPlanes,b=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{const A=s?0:n,y=A*4;let S=p.clippingState||null;l.value=S,S=u(g,h,y,f);for(let U=0;U!==y;++U)S[U]=e[U];p.clippingState=S,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,f,g){const b=d!==null?d.length:0;let m=null;if(b!==0){if(m=l.value,g!==!0||m===null){const p=f+b*4,A=h.matrixWorldInverse;o.getNormalMatrix(A),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,S=f;y!==b;++y,S+=4)a.copy(d[y]).applyMatrix4(A,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,m}}const wi=4,lg=6,cg=20,ug=256,Zi=new Ki,zl=new Xt;let ra=null,sa=0,aa=0,oa=!1;const hg=new P,ei=new P;class io{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){const{size:a=256,position:o=hg}=s;ra=this._renderer.getRenderTarget(),sa=this._renderer.getActiveCubeFace(),aa=this._renderer.getActiveMipmapLevel(),oa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,r,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(ra,sa,aa),this._renderer.xr.enabled=oa,t.scissorTest=!1,Mi(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ri||t.mapping===Oi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ra=this._renderer.getRenderTarget(),sa=this._renderer.getActiveCubeFace(),aa=this._renderer.getActiveMipmapLevel(),oa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Fe,minFilter:Fe,generateMipmaps:!1,type:tn,format:ln,colorSpace:fs,depthBuffer:!1},r=Gl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gl(t,e,n);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=dg(s)),this._blurMaterial=pg(s,t,e),this._ggxMaterial=fg(s,t,e)}return r}_compileMaterial(t){const e=new me(new ye,t);this._renderer.compile(e,Zi)}_sceneToCubeUV(t,e,n,r,s){const l=new Ge(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(zl),d.toneMapping=Sn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new me(new br,new Mo({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1})));const b=this._backgroundBox,m=b.material;let p=!1;const A=t.background;A?A.isColor&&(m.color.copy(A),t.background=null,p=!0):(m.color.copy(zl),p=!0);for(let y=0;y<6;y++){const S=y%3;S===0?(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[y],s.y,s.z)):S===1?(l.up.set(0,0,c[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[y],s.z)):(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[y]));const U=this._cubeSize;Mi(r,S*U,y>2?U:0,U,U),d.setRenderTarget(r),p&&d.render(b,l),d.render(t,l)}d.toneMapping=f,d.autoClear=h,t.background=A}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===ri||t.mapping===Oi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jl());const s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;const o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;Mi(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Zi)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(t,s-1,s);e.autoClear=n}_applyGGXFilter(t,e,n){const r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const l=a.uniforms,c=n/(this._lodMeshes.length-1),u=e/(this._lodMeshes.length-1),d=Math.sqrt(c*c-u*u),h=c*1.25,f=d*h,{_lodMax:g}=this,b=this._sizeLods[n],m=3*b*(n>g-wi?n-g+wi:0),p=4*(this._cubeSize-b);l.envMap.value=t.texture,l.roughness.value=f,l.mipInt.value=g-e,Mi(s,m,p,3*b,2*b),r.setRenderTarget(s),r.render(o,Zi),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=g-n,Mi(t,m,p,3*b,2*b),r.setRenderTarget(t),r.render(o,Zi)}_blur(t,e,n,r){const s=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(t,s,e,n,a),this._blurPass(s,t,n,n,a)}_blurPass(t,e,n,r,s){const a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[r];l.material=o;const c=o.uniforms;c.envMap.value=t.texture,c.sigma.value=s,c.mipInt.value=this._lodMax-n;const u=this._sizeLods[r],d=3*u*(r>this._lodMax-wi?r-this._lodMax+wi:0),h=4*(this._cubeSize-u);Mi(e,d,h,3*u,2*u),a.setRenderTarget(e),a.render(l,Zi)}}function dg(i){const t=[],e=[];let n=i;const r=i-wi+1+lg;for(let s=0;s<r;s++){const a=Math.pow(2,n);t.push(a);const o=1/(a-2),l=-o,c=1+o,u=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,h=6,f=3,g=new Float32Array(f*h*d),b=new Float32Array(f*h*d);for(let p=0;p<d;p++){const A=p%3*2/3-1,y=p>2?0:-1,S=[A,y,0,A+2/3,y,0,A+2/3,y+1,0,A,y,0,A+2/3,y+1,0,A,y+1,0];g.set(S,f*h*p);for(let U=0;U<h;U++){const M=u[U*2]*2-1,R=u[U*2+1]*2-1;p===0?ei.set(1,R,M):p===1?ei.set(-M,1,-R):p===2?ei.set(-M,R,1):p===3?ei.set(-1,R,-M):p===4?ei.set(-M,-1,R):ei.set(M,R,-1),ei.toArray(b,(p*h+U)*f)}}const m=new ye;m.setAttribute("position",new xn(g,f)),m.setAttribute("outputDirection",new xn(b,f)),e.push(new me(m,null)),n>wi&&n--}return{lodMeshes:e,sizeLods:t}}function Gl(i,t,e){const n=new je(i,t,e);return n.texture.mapping=bs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Mi(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function fg(i,t,e){return new We({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:ug,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ms(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function pg(i,t,e){return new We({name:"SphericalGaussianBlur",defines:{SAMPLES:cg,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Ms(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Jl(){return new We({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ms(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Xl(){return new We({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ms(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Ms(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class du extends je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Bc(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new br(5,5,5),s=new We({name:"CubemapFromEquirect",uniforms:Di(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:Nn});s.uniforms.tEquirect.value=e;const a=new me(r,s),o=e.minFilter;return e.minFilter===Gn&&(e.minFilter=Fe),new nf(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}}function mg(i){let t=new WeakMap,e=new WeakMap,n=null;function r(h,f=!1){return h==null?null:f?a(h):s(h)}function s(h){if(h&&h.isTexture){const f=h.mapping;if(f===Rs||f===Cs)if(t.has(h)){const g=t.get(h).texture;return o(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const b=new du(g.height);return b.fromEquirectangularTexture(i,h),t.set(h,b),h.addEventListener("dispose",c),o(b.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){const f=h.mapping,g=f===Rs||f===Cs,b=f===ri||f===Oi;if(g||b){let m=e.get(h);const p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new io(i)),m=g?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{const A=h.image;return g&&A&&A.height>0||b&&A&&l(A)?(n===null&&(n=new io(i)),m=g?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,f){return f===Rs?h.mapping=ri:f===Cs&&(h.mapping=Oi),h}function l(h){let f=0;const g=6;for(let b=0;b<g;b++)h[b]!==void 0&&f++;return f===g}function c(h){const f=h.target;f.removeEventListener("dispose",c);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(h){const f=h.target;f.removeEventListener("dispose",u);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:d}}function gg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&Pi("WebGLRenderer: "+n+" extension not supported."),r}}}function Sg(i,t,e,n){const r={},s=new WeakMap;function a(d){const h=d.target;h.index!==null&&t.remove(h.index);for(const g in h.attributes)t.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete r[h.id];const f=s.get(h);f&&(t.remove(f),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(d,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,e.memory.geometries++),h}function l(d){const h=d.attributes;for(const f in h)t.update(h[f],i.ARRAY_BUFFER)}function c(d){const h=[],f=d.index,g=d.attributes.position;let b=0;if(g===void 0)return;if(f!==null){const A=f.array;b=f.version;for(let y=0,S=A.length;y<S;y+=3){const U=A[y+0],M=A[y+1],R=A[y+2];h.push(U,M,M,R,R,U)}}else{const A=g.array;b=g.version;for(let y=0,S=A.length/3-1;y<S;y+=3){const U=y+0,M=y+1,R=y+2;h.push(U,M,M,R,R,U)}}const m=new(g.count>=65535?kc:Dc)(h,1);m.version=b;const p=s.get(d);p&&t.remove(p),s.set(d,m)}function u(d){const h=s.get(d);if(h){const f=d.index;f!==null&&h.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function xg(i,t,e){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,s,d*a),e.update(h,n,1)}function c(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,s,d*a,f),e.update(h,n,f))}function u(d,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,d,0,f);let b=0;for(let m=0;m<f;m++)b+=h[m];e.update(b,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function vg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:Ht("WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function yg(i,t,e){const n=new WeakMap,r=new Se;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let h=n.get(o);if(h===void 0||h.count!==d){let _=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",_)};h!==void 0&&h.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],A=o.morphAttributes.color||[];let y=0;f===!0&&(y=1),g===!0&&(y=2),b===!0&&(y=3);let S=o.attributes.position.count*y,U=1;S>t.maxTextureSize&&(U=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const M=new Float32Array(S*U*4*d),R=new Oc(M,S,U,d);R.type=on,R.needsUpdate=!0;const v=y*4;for(let C=0;C<d;C++){const N=m[C],V=p[C],k=A[C],F=S*U*4*C;for(let K=0;K<N.count;K++){const z=K*v;f===!0&&(r.fromBufferAttribute(N,K),M[F+z+0]=r.x,M[F+z+1]=r.y,M[F+z+2]=r.z,M[F+z+3]=0),g===!0&&(r.fromBufferAttribute(V,K),M[F+z+4]=r.x,M[F+z+5]=r.y,M[F+z+6]=r.z,M[F+z+7]=0),b===!0&&(r.fromBufferAttribute(k,K),M[F+z+8]=r.x,M[F+z+9]=r.y,M[F+z+10]=r.z,M[F+z+11]=k.itemSize===4?r.w:1)}}h={count:d,texture:R,size:new ot(S,U)},n.set(o,h),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let b=0;b<c.length;b++)f+=c[b];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function bg(i,t,e,n,r){let s=new WeakMap;function a(c){const u=r.render.frame,d=c.geometry,h=t.get(c,d);if(s.get(h)!==u&&(t.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return h}function o(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}const Ag={[bc]:"LINEAR_TONE_MAPPING",[Ac]:"REINHARD_TONE_MAPPING",[Tc]:"CINEON_TONE_MAPPING",[co]:"ACES_FILMIC_TONE_MAPPING",[Uc]:"AGX_TONE_MAPPING",[_c]:"NEUTRAL_TONE_MAPPING",[Mc]:"CUSTOM_TONE_MAPPING"};function Tg(i,t,e,n,r,s){const a=new je(t,e,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null;const c=new ye;c.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Yt([0,2,0,0,2,0],2));const u=new Kd({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new me(c,u),h=new Ki(-1,1,1,-1,0,1);let f=null,g=null,b=!1,m,p=null,A=[],y=!1;this.setSize=function(S,U){a.setSize(S,U),o!==null&&o.setSize(S,U),l!==null&&l.setSize(S,U);for(let M=0;M<A.length;M++){const R=A[M];R.setSize&&R.setSize(S,U)}},this.setEffects=function(S){A=S,y=A.length>0&&A[0].isRenderPass===!0;const U=a.width,M=a.height;A.length>0&&o===null&&(o=new je(U,M,{type:tn,depthBuffer:!1,stencilBuffer:!1}),l=new je(U,M,{type:tn,depthBuffer:!1,stencilBuffer:!1}));for(let R=0;R<A.length;R++){const v=A[R];v.setSize&&v.setSize(U,M)}},this.begin=function(S,U){if(b||S.toneMapping===Sn&&A.length===0)return!1;if(p=U,U!==null){const M=U.width,R=U.height;(a.width!==M||a.height!==R)&&this.setSize(M,R)}return y===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=Sn,!0},this.hasRenderPass=function(){return y},this.end=function(S,U){S.toneMapping=m,b=!0;let M=a,R=o;for(let v=0;v<A.length;v++){const _=A[v];_.enabled!==!1&&(_.render(S,R,M,U),_.needsSwap!==!1&&(M=R,R=R===o?l:o))}if(f!==S.outputColorSpace||g!==S.toneMapping){f=S.outputColorSpace,g=S.toneMapping,u.defines={},ne.getTransfer(f)===le&&(u.defines.SRGB_TRANSFER="");const v=Ag[g];v&&(u.defines[v]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=M.texture,S.setRenderTarget(p),S.render(d,h),p=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),u.dispose()}}const fu=new Ie,ro=new Li(1,1),pu=new Oc,mu=new Lh,gu=new Bc,jl=[],Ql=[],Zl=new Float32Array(16),Yl=new Float32Array(9),$l=new Float32Array(4);function Wi(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=jl[r];if(s===void 0&&(s=new Float32Array(r),jl[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function _e(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ee(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Us(i,t){let e=Ql[t];e===void 0&&(e=new Int32Array(t),Ql[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Mg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ug(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;i.uniform2fv(this.addr,t),Ee(e,t)}}function _g(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_e(e,t))return;i.uniform3fv(this.addr,t),Ee(e,t)}}function Eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;i.uniform4fv(this.addr,t),Ee(e,t)}}function Rg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(_e(e,n))return;$l.set(n),i.uniformMatrix2fv(this.addr,!1,$l),Ee(e,n)}}function Cg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(_e(e,n))return;Yl.set(n),i.uniformMatrix3fv(this.addr,!1,Yl),Ee(e,n)}}function wg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(_e(e,n))return;Zl.set(n),i.uniformMatrix4fv(this.addr,!1,Zl),Ee(e,n)}}function Pg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ng(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;i.uniform2iv(this.addr,t),Ee(e,t)}}function Fg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;i.uniform3iv(this.addr,t),Ee(e,t)}}function Ig(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;i.uniform4iv(this.addr,t),Ee(e,t)}}function Og(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Lg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;i.uniform2uiv(this.addr,t),Ee(e,t)}}function Vg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;i.uniform3uiv(this.addr,t),Ee(e,t)}}function Dg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;i.uniform4uiv(this.addr,t),Ee(e,t)}}function kg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(ro.compareFunction=e.isReversedDepthBuffer()?yo:vo,s=ro):s=fu,e.setTexture2D(t||s,r)}function Kg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||mu,r)}function Bg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||gu,r)}function qg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||pu,r)}function Wg(i){switch(i){case 5126:return Mg;case 35664:return Ug;case 35665:return _g;case 35666:return Eg;case 35674:return Rg;case 35675:return Cg;case 35676:return wg;case 5124:case 35670:return Pg;case 35667:case 35671:return Ng;case 35668:case 35672:return Fg;case 35669:case 35673:return Ig;case 5125:return Og;case 36294:return Lg;case 36295:return Vg;case 36296:return Dg;case 35678:case 36198:case 36298:case 36306:case 35682:return kg;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return Bg;case 36289:case 36303:case 36311:case 36292:return qg}}function Hg(i,t){i.uniform1fv(this.addr,t)}function zg(i,t){const e=Wi(t,this.size,2);i.uniform2fv(this.addr,e)}function Gg(i,t){const e=Wi(t,this.size,3);i.uniform3fv(this.addr,e)}function Jg(i,t){const e=Wi(t,this.size,4);i.uniform4fv(this.addr,e)}function Xg(i,t){const e=Wi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function jg(i,t){const e=Wi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Qg(i,t){const e=Wi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Zg(i,t){i.uniform1iv(this.addr,t)}function Yg(i,t){i.uniform2iv(this.addr,t)}function $g(i,t){i.uniform3iv(this.addr,t)}function t0(i,t){i.uniform4iv(this.addr,t)}function e0(i,t){i.uniform1uiv(this.addr,t)}function n0(i,t){i.uniform2uiv(this.addr,t)}function i0(i,t){i.uniform3uiv(this.addr,t)}function r0(i,t){i.uniform4uiv(this.addr,t)}function s0(i,t,e){const n=this.cache,r=t.length,s=Us(e,r);_e(n,s)||(i.uniform1iv(this.addr,s),Ee(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=ro:a=fu;for(let o=0;o!==r;++o)e.setTexture2D(t[o]||a,s[o])}function a0(i,t,e){const n=this.cache,r=t.length,s=Us(e,r);_e(n,s)||(i.uniform1iv(this.addr,s),Ee(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||mu,s[a])}function o0(i,t,e){const n=this.cache,r=t.length,s=Us(e,r);_e(n,s)||(i.uniform1iv(this.addr,s),Ee(n,s));for(let a=0;a!==r;++a)e.setTextureCube(t[a]||gu,s[a])}function l0(i,t,e){const n=this.cache,r=t.length,s=Us(e,r);_e(n,s)||(i.uniform1iv(this.addr,s),Ee(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||pu,s[a])}function c0(i){switch(i){case 5126:return Hg;case 35664:return zg;case 35665:return Gg;case 35666:return Jg;case 35674:return Xg;case 35675:return jg;case 35676:return Qg;case 5124:case 35670:return Zg;case 35667:case 35671:return Yg;case 35668:case 35672:return $g;case 35669:case 35673:return t0;case 5125:return e0;case 36294:return n0;case 36295:return i0;case 36296:return r0;case 35678:case 36198:case 36298:case 36306:case 35682:return s0;case 35679:case 36299:case 36307:return a0;case 35680:case 36300:case 36308:case 36293:return o0;case 36289:case 36303:case 36311:case 36292:return l0}}class u0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Wg(e.type)}}class h0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=c0(e.type)}}class d0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(t,e[o.id],n)}}}const la=/(\w+)(\])?(\[|\.)?/g;function tc(i,t){i.seq.push(t),i.map[t.id]=t}function f0(i,t,e){const n=i.name,r=n.length;for(la.lastIndex=0;;){const s=la.exec(n),a=la.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){tc(e,c===void 0?new u0(o,i,t):new h0(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new d0(o),tc(e,d)),e=d}}}class ls{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);f0(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const a=t[r];a.id in e&&n.push(a)}return n}}function ec(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const p0=37297;let m0=0;function g0(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const nc=new Gt;function S0(i){ne._getMatrix(nc,ne.workingColorSpace,i);const t=`mat3( ${nc.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case ps:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ic(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+g0(i.getShaderSource(t),o)}else return s}function x0(i,t){const e=S0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const v0={[bc]:"Linear",[Ac]:"Reinhard",[Tc]:"Cineon",[co]:"ACESFilmic",[Uc]:"AgX",[_c]:"Neutral",[Mc]:"Custom"};function y0(i,t){const e=v0[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const es=new P;function b0(){ne.getLuminanceCoefficients(es);const i=es.x.toFixed(4),t=es.y.toFixed(4),e=es.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nr).join(`
`)}function T0(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function M0(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function nr(i){return i!==""}function rc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function sc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const U0=/^[ \t]*#include +<([\w\d./]+)>/gm;function so(i){return i.replace(U0,E0)}const _0=new Map;function E0(i,t){let e=Zt[t];if(e===void 0){const n=_0.get(t);if(n!==void 0)e=Zt[n],Wt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return so(e)}const R0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ac(i){return i.replace(R0,C0)}function C0(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function oc(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const w0={[rr]:"SHADOWMAP_TYPE_PCF",[tr]:"SHADOWMAP_TYPE_VSM"};function P0(i){return w0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const N0={[ri]:"ENVMAP_TYPE_CUBE",[Oi]:"ENVMAP_TYPE_CUBE",[bs]:"ENVMAP_TYPE_CUBE_UV"};function F0(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":N0[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const I0={[Oi]:"ENVMAP_MODE_REFRACTION"};function O0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":I0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const L0={[yc]:"ENVMAP_BLENDING_MULTIPLY",[Xu]:"ENVMAP_BLENDING_MIX",[ju]:"ENVMAP_BLENDING_ADD"};function V0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":L0[i.combine]||"ENVMAP_BLENDING_NONE"}function D0(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function k0(i,t,e,n){const r=i.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=P0(e),c=F0(e),u=O0(e),d=V0(e),h=D0(e),f=A0(e),g=T0(s),b=r.createProgram();let m,p,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(nr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(nr).join(`
`),p.length>0&&(p+=`
`)):(m=[oc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nr).join(`
`),p=[oc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Sn?"#define TONE_MAPPING":"",e.toneMapping!==Sn?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Sn?y0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,x0("linearToOutputTexel",e.outputColorSpace),b0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(nr).join(`
`)),a=so(a),a=rc(a,e),a=sc(a,e),o=so(o),o=rc(o,e),o=sc(o,e),a=ac(a),o=ac(o),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===nl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=A+m+a,S=A+p+o,U=ec(r,r.VERTEX_SHADER,y),M=ec(r,r.FRAGMENT_SHADER,S);r.attachShader(b,U),r.attachShader(b,M),e.index0AttributeName!==void 0?r.bindAttribLocation(b,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(b,0,"position"),r.linkProgram(b);function R(N){if(i.debug.checkShaderErrors){const V=r.getProgramInfoLog(b)||"",k=r.getShaderInfoLog(U)||"",F=r.getShaderInfoLog(M)||"",K=V.trim(),z=k.trim(),G=F.trim();let rt=!0,J=!0;if(r.getProgramParameter(b,r.LINK_STATUS)===!1)if(rt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,b,U,M);else{const nt=ic(r,U,"vertex"),Y=ic(r,M,"fragment");Ht("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(b,r.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+K+`
`+nt+`
`+Y)}else K!==""?Wt("WebGLProgram: Program Info Log:",K):(z===""||G==="")&&(J=!1);J&&(N.diagnostics={runnable:rt,programLog:K,vertexShader:{log:z,prefix:m},fragmentShader:{log:G,prefix:p}})}r.deleteShader(U),r.deleteShader(M),v=new ls(r,b),_=M0(r,b)}let v;this.getUniforms=function(){return v===void 0&&R(this),v};let _;this.getAttributes=function(){return _===void 0&&R(this),_};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(b,p0)),C},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(b),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=m0++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=U,this.fragmentShader=M,this}let K0=0;class B0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new q0(t),e.set(t,n)),n}}class q0{constructor(t){this.id=K0++,this.code=t,this.usedTimes=0}}function W0(i){return i===si||i===cs||i===us}function H0(i,t,e,n,r,s){const a=new To,o=new B0,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer;let h=n.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return l.add(v),v===0?"uv":`uv${v}`}function b(v,_,C,N,V,k){const F=N.fog,K=V.geometry,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?N.environment:null,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,rt=t.get(v.envMap||z,G),J=rt&&rt.mapping===bs?rt.image.height:null,nt=f[v.type];v.precision!==null&&(h=n.getMaxPrecision(v.precision),h!==v.precision&&Wt("WebGLProgram.getParameters:",v.precision,"not supported, using",h,"instead."));const Y=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,It=Y!==void 0?Y.length:0;let Ut=0;K.morphAttributes.position!==void 0&&(Ut=1),K.morphAttributes.normal!==void 0&&(Ut=2),K.morphAttributes.color!==void 0&&(Ut=3);let te,jt,ee,X;if(nt){const fe=mn[nt];te=fe.vertexShader,jt=fe.fragmentShader}else{te=v.vertexShader,jt=v.fragmentShader;const fe=o.getVertexShaderStage(v),ae=o.getFragmentShaderStage(v);o.update(v,fe,ae),ee=fe.id,X=ae.id}const Z=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),qt=V.isInstancedMesh===!0,_t=V.isBatchedMesh===!0,Kt=!!v.map,re=!!v.matcap,et=!!rt,at=!!v.aoMap,lt=!!v.lightMap,ct=!!v.bumpMap&&v.wireframe===!1,pt=!!v.normalMap,Bt=!!v.displacementMap,L=!!v.emissiveMap,it=!!v.metalnessMap,ft=!!v.roughnessMap,w=v.anisotropy>0,Vt=v.clearcoat>0,xt=v.dispersion>0,E=v.retroreflectivity>0,x=v.iridescence>0,D=v.sheen>0,B=v.transmission>0,j=w&&!!v.anisotropyMap,ht=Vt&&!!v.clearcoatMap,dt=Vt&&!!v.clearcoatNormalMap,Q=Vt&&!!v.clearcoatRoughnessMap,$=x&&!!v.iridescenceMap,gt=x&&!!v.iridescenceThicknessMap,Ft=D&&!!v.sheenColorMap,mt=D&&!!v.sheenRoughnessMap,St=!!v.specularMap,Rt=!!v.specularColorMap,Dt=!!v.specularIntensityMap,zt=B&&!!v.transmissionMap,I=B&&!!v.thicknessMap,vt=!!v.gradientMap,tt=!!v.alphaMap,yt=v.alphaTest>0,Et=!!v.alphaHash,st=!!v.extensions;let kt=Sn;v.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(kt=i.toneMapping);const Ot={shaderID:nt,shaderType:v.type,shaderName:v.name,vertexShader:te,fragmentShader:jt,defines:v.defines,customVertexShaderID:ee,customFragmentShaderID:X,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:h,batching:_t,batchingColor:_t&&V._colorsTexture!==null,instancing:qt,instancingColor:qt&&V.instanceColor!==null,instancingMorph:qt&&V.morphTexture!==null,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:ne.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Kt,matcap:re,envMap:et,envMapMode:et&&rt.mapping,envMapCubeUVHeight:J,aoMap:at,lightMap:lt,bumpMap:ct,normalMap:pt,displacementMap:Bt,emissiveMap:L,normalMapObjectSpace:pt&&v.normalMapType===eh,normalMapTangentSpace:pt&&v.normalMapType===Ya,packedNormalMap:pt&&v.normalMapType===Ya&&W0(v.normalMap.format),metalnessMap:it,roughnessMap:ft,anisotropy:w,anisotropyMap:j,clearcoat:Vt,clearcoatMap:ht,clearcoatNormalMap:dt,clearcoatRoughnessMap:Q,dispersion:xt,retroreflection:E,iridescence:x,iridescenceMap:$,iridescenceThicknessMap:gt,sheen:D,sheenColorMap:Ft,sheenRoughnessMap:mt,specularMap:St,specularColorMap:Rt,specularIntensityMap:Dt,transmission:B,transmissionMap:zt,thicknessMap:I,gradientMap:vt,opaque:v.transparent===!1&&v.blending===sr&&v.alphaToCoverage===!1,alphaMap:tt,alphaTest:yt,alphaHash:Et,combine:v.combine,mapUv:Kt&&g(v.map.channel),aoMapUv:at&&g(v.aoMap.channel),lightMapUv:lt&&g(v.lightMap.channel),bumpMapUv:ct&&g(v.bumpMap.channel),normalMapUv:pt&&g(v.normalMap.channel),displacementMapUv:Bt&&g(v.displacementMap.channel),emissiveMapUv:L&&g(v.emissiveMap.channel),metalnessMapUv:it&&g(v.metalnessMap.channel),roughnessMapUv:ft&&g(v.roughnessMap.channel),anisotropyMapUv:j&&g(v.anisotropyMap.channel),clearcoatMapUv:ht&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:dt&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:$&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:mt&&g(v.sheenRoughnessMap.channel),specularMapUv:St&&g(v.specularMap.channel),specularColorMapUv:Rt&&g(v.specularColorMap.channel),specularIntensityMapUv:Dt&&g(v.specularIntensityMap.channel),transmissionMapUv:zt&&g(v.transmissionMap.channel),thicknessMapUv:I&&g(v.thicknessMap.channel),alphaMapUv:tt&&g(v.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(pt||w),vertexNormals:!!K.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!K.attributes.uv&&(Kt||tt),fog:!!F,useFog:v.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||K.attributes.normal===void 0&&pt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:bt,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:K.attributes.position!==void 0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:It,morphTextureStride:Ut,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:k.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:kt,decodeVideoTexture:Kt&&v.map.isVideoTexture===!0&&ne.getTransfer(v.map.colorSpace)===le,decodeVideoTextureEmissive:L&&v.emissiveMap.isVideoTexture===!0&&ne.getTransfer(v.emissiveMap.colorSpace)===le,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===_n,flipSided:v.side===qe,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:st&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&v.extensions.multiDraw===!0||_t)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function m(v){const _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(const C in v.defines)_.push(C),_.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(p(_,v),A(_,v),_.push(i.outputColorSpace)),_.push(v.customProgramCacheKey),_.join()}function p(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapCubeUVHeight),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.morphAttributeCount),v.push(_.numSunLights),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numSunLightShadows),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function A(v,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){const _=f[v.type];let C;if(_){const N=mn[_];C=Vd.clone(N.uniforms)}else C=v.uniforms;return C}function S(v,_){let C=u.get(_);return C!==void 0?++C.usedTimes:(C=new k0(i,_,v,r),c.push(C),u.set(_,C)),C}function U(v){if(--v.usedTimes===0){const _=c.indexOf(v);c[_]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function M(v){o.remove(v)}function R(){o.dispose()}return{getParameters:b,getProgramCacheKey:m,getUniforms:y,acquireProgram:S,releaseProgram:U,releaseShaderCache:M,programs:c,dispose:R}}function z0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function G0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function lc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function cc(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,b,m,p){let A=i[t];return A===void 0?(A={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:b,renderOrder:h.renderOrder,z:m,group:p},i[t]=A):(A.id=h.id,A.object=h,A.geometry=f,A.material=g,A.materialVariant=a(h),A.groupOrder=b,A.renderOrder=h.renderOrder,A.z=m,A.group=p),t++,A}function l(h,f,g,b,m,p,A){A.reversedDepth===!0&&(m=-m);const y=o(h,f,g,b,m,p);g.transmission>0?n.push(y):g.transparent===!0?r.push(y):e.push(y)}function c(h,f,g,b,m,p){const A=o(h,f,g,b,m,p);g.transmission>0?n.unshift(A):g.transparent===!0?r.unshift(A):e.unshift(A)}function u(h,f){e.length>1&&e.sort(h||G0),n.length>1&&n.sort(f||lc),r.length>1&&r.sort(f||lc)}function d(){for(let h=t,f=i.length;h<f;h++){const g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:d,sort:u}}function J0(){let i=new WeakMap;function t(n,r){const s=i.get(n);let a;return s===void 0?(a=new cc,i.set(n,[a])):r>=s.length?(a=new cc,s.push(a)):a=s[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function X0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new Xt};break;case"SpotLight":e={position:new P,direction:new P,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function j0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Q0=0;function Z0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Y0(i){const t=new X0,e=j0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);const r=new P,s=new se,a=new se;function o(c){let u=0,d=0,h=0;for(let V=0;V<9;V++)n.probe[V].set(0,0,0);let f=0,g=0,b=0,m=0,p=0,A=0,y=0,S=0,U=0,M=0,R=0,v=0,_=0,C=0;c.sort(Z0);for(let V=0,k=c.length;V<k;V++){const F=c[V],K=F.color,z=F.intensity,G=F.distance;let rt=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===si?rt=F.shadow.map.texture:rt=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)u+=K.r*z,d+=K.g*z,h+=K.b*z;else if(F.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(F.sh.coefficients[J],z);C++}else if(F.isSunLight){const J=t.get(F);if(J.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const nt=F.shadow,Y=e.get(F);Y.shadowIntensity=nt.intensity,Y.shadowBias=nt.bias,Y.shadowNormalBias=nt.normalBias,Y.shadowRadius=nt.radius,Y.shadowMapSize.copy(nt.mapSize).multiply(nt.getFrameExtents()),n.sunShadow[g]=Y,n.sunShadowMap[g]=rt;const It=nt.getViewportCount();for(let Ut=0;Ut<It;Ut++)n.sunShadowMatrix[b+Ut]=nt.getMatrix(Ut),n.sunShadowCascade[b+Ut]=nt._cascadeData[Ut];b+=It,g++}n.sun[f]=J,f++}else if(F.isDirectionalLight){const J=t.get(F);if(J.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const nt=F.shadow,Y=e.get(F);Y.shadowIntensity=nt.intensity,Y.shadowBias=nt.bias,Y.shadowNormalBias=nt.normalBias,Y.shadowRadius=nt.radius,Y.shadowMapSize=nt.mapSize,n.directionalShadow[m]=Y,n.directionalShadowMap[m]=rt,n.directionalShadowMatrix[m]=F.shadow.matrix,U++}n.directional[m]=J,m++}else if(F.isSpotLight){const J=t.get(F);J.position.setFromMatrixPosition(F.matrixWorld),J.color.copy(K).multiplyScalar(z),J.distance=G,J.coneCos=Math.cos(F.angle),J.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),J.decay=F.decay,n.spot[A]=J;const nt=F.shadow;if(F.map&&(n.spotLightMap[v]=F.map,v++,nt.updateMatrices(F),F.castShadow&&_++),n.spotLightMatrix[A]=nt.matrix,F.castShadow){const Y=e.get(F);Y.shadowIntensity=nt.intensity,Y.shadowBias=nt.bias,Y.shadowNormalBias=nt.normalBias,Y.shadowRadius=nt.radius,Y.shadowMapSize=nt.mapSize,n.spotShadow[A]=Y,n.spotShadowMap[A]=rt,R++}A++}else if(F.isRectAreaLight){const J=t.get(F);J.color.copy(K).multiplyScalar(z),J.halfWidth.set(F.width*.5,0,0),J.halfHeight.set(0,F.height*.5,0),n.rectArea[y]=J,y++}else if(F.isPointLight){const J=t.get(F);if(J.color.copy(F.color).multiplyScalar(F.intensity),J.distance=F.distance,J.decay=F.decay,F.castShadow){const nt=F.shadow,Y=e.get(F);Y.shadowIntensity=nt.intensity,Y.shadowBias=nt.bias,Y.shadowNormalBias=nt.normalBias,Y.shadowRadius=nt.radius,Y.shadowMapSize=nt.mapSize,Y.shadowCameraNear=nt.camera.near,Y.shadowCameraFar=nt.camera.far,n.pointShadow[p]=Y,n.pointShadowMap[p]=rt,n.pointShadowMatrix[p]=F.shadow.matrix,M++}n.point[p]=J,p++}else if(F.isHemisphereLight){const J=t.get(F);J.skyColor.copy(F.color).multiplyScalar(z),J.groundColor.copy(F.groundColor).multiplyScalar(z),n.hemi[S]=J,S++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;const N=n.hash;(N.sunLength!==f||N.directionalLength!==m||N.pointLength!==p||N.spotLength!==A||N.rectAreaLength!==y||N.hemiLength!==S||N.numSunShadows!==g||N.numDirectionalShadows!==U||N.numPointShadows!==M||N.numSpotShadows!==R||N.numSpotMaps!==v||N.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=m,n.spot.length=A,n.rectArea.length=y,n.point.length=p,n.hemi.length=S,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=U,n.directionalShadowMap.length=U,n.directionalShadowMatrix.length=U,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=R,n.spotShadowMap.length=R,n.spotLightMatrix.length=R+v-_,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=C,N.sunLength=f,N.directionalLength=m,N.pointLength=p,N.spotLength=A,N.rectAreaLength=y,N.hemiLength=S,N.numSunShadows=g,N.numDirectionalShadows=U,N.numPointShadows=M,N.numSpotShadows=R,N.numSpotMaps=v,N.numLightProbes=C,n.version=Q0++)}function l(c,u){let d=0,h=0,f=0,g=0,b=0,m=0;const p=u.matrixWorldInverse;for(let A=0,y=c.length;A<y;A++){const S=c[A];if(S.isSunLight){const U=n.sun[d];U.direction.setFromMatrixPosition(S.matrixWorld),U.direction.transformDirection(p),d++}else if(S.isDirectionalLight){const U=n.directional[h];U.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),U.direction.sub(r),U.direction.transformDirection(p),h++}else if(S.isSpotLight){const U=n.spot[g];U.position.setFromMatrixPosition(S.matrixWorld),U.position.applyMatrix4(p),U.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),U.direction.sub(r),U.direction.transformDirection(p),g++}else if(S.isRectAreaLight){const U=n.rectArea[b];U.position.setFromMatrixPosition(S.matrixWorld),U.position.applyMatrix4(p),a.identity(),s.copy(S.matrixWorld),s.premultiply(p),a.extractRotation(s),U.halfWidth.set(S.width*.5,0,0),U.halfHeight.set(0,S.height*.5,0),U.halfWidth.applyMatrix4(a),U.halfHeight.applyMatrix4(a),b++}else if(S.isPointLight){const U=n.point[f];U.position.setFromMatrixPosition(S.matrixWorld),U.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){const U=n.hemi[m];U.direction.setFromMatrixPosition(S.matrixWorld),U.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function uc(i){const t=new Y0(i),e=[],n=[],r=[];function s(h){d.camera=h,e.length=0,n.length=0,r.length=0}function a(h){e.push(h)}function o(h){n.push(h)}function l(h){r.push(h)}function c(){t.setup(e)}function u(h){t.setupView(e,h)}const d={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function $0(i){let t=new WeakMap;function e(r,s=0){const a=t.get(r);let o;return a===void 0?(o=new uc(i),t.set(r,[o])):s>=a.length?(o=new uc(i),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const tS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,nS=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],iS=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],hc=new se,Yi=new P,ca=new P;function rS(i,t,e){let n=new _o;const r=new ot,s=new ot,a=new Se,o=new Bd,l=new qd,c={},u=e.maxTextureSize,d={[ii]:qe,[qe]:ii,[_n]:_n},h=new We({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:tS,fragmentShader:eS}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const g=new ye;g.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new me(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rr;let p=this.type;this.render=function(M,R,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Cu&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rr);const _=i.getRenderTarget(),C=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Nn),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const k=p!==this.type;k&&R.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(K=>K.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,K=M.length;F<K;F++){const z=M[F],G=z.shadow;if(G===void 0){Wt("WebGLShadowMap:",z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);const rt=G.getFrameExtents();r.multiply(rt),s.copy(G.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/rt.x),r.x=s.x*rt.x,G.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/rt.y),r.y=s.y*rt.y,G.mapSize.y=s.y));const J=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=J,G.map===null||k===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===tr){if(z.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new je(r.x,r.y,{format:si,type:tn,minFilter:Fe,magFilter:Fe,generateMipmaps:!1}),G.map.texture.name=z.name+".shadowMap",G.map.depthTexture=new Li(r.x,r.y,on),G.map.depthTexture.name=z.name+".shadowMapDepth",G.map.depthTexture.format=In,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ce,G.map.depthTexture.magFilter=Ce}else z.isPointLight?(G.map=new du(r.x),G.map.depthTexture=new nd(r.x,cn)):(G.map=new je(r.x,r.y),G.map.depthTexture=new Li(r.x,r.y,cn)),G.map.depthTexture.name=z.name+".shadowMap",G.map.depthTexture.format=In,this.type===rr?(G.map.depthTexture.compareFunction=J?yo:vo,G.map.depthTexture.minFilter=Fe,G.map.depthTexture.magFilter=Fe):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ce,G.map.depthTexture.magFilter=Ce);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==r.x||G.map.height!==r.y)&&G.map.setSize(r.x,r.y);const nt=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();z.isPointLight!==!0&&G.updateMatrices(z,v);for(let Y=0;Y<nt;Y++){const It=G.getCamera(Y);if(z.isPointLight){const Ut=G.camera,te=G.matrix,jt=z.distance||Ut.far;jt!==Ut.far&&(Ut.far=jt,Ut.updateProjectionMatrix()),Yi.setFromMatrixPosition(z.matrixWorld),Ut.position.copy(Yi),ca.copy(Ut.position),ca.add(nS[Y]),Ut.up.copy(iS[Y]),Ut.lookAt(ca),Ut.updateMatrixWorld(),te.makeTranslation(-Yi.x,-Yi.y,-Yi.z),hc.multiplyMatrices(Ut.projectionMatrix,Ut.matrixWorldInverse),G._frustum.setFromProjectionMatrix(hc,Ut.coordinateSystem,Ut.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,Y),i.clear();else{Y===0&&(i.setRenderTarget(G.map),i.clear());const Ut=G.getViewport(Y);a.set(s.x*Ut.x,s.y*Ut.y,s.x*Ut.z,s.y*Ut.w),V.viewport(a)}n=G.getFrustum(Y),S(R,v,It,z,this.type)}G.isPointLightShadow!==!0&&this.type===tr&&A(G,v),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(_,C,N)};function A(M,R){const v=t.update(b);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new je(r.x,r.y,{format:si,type:tn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(R,null,v,h,b,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(R,null,v,f,b,null)}function y(M,R,v,_){let C=null;const N=v.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)C=N;else if(C=v.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const V=C.uuid,k=R.uuid;let F=c[V];F===void 0&&(F={},c[V]=F);let K=F[k];K===void 0&&(K=C.clone(),F[k]=K,R.addEventListener("dispose",U)),C=K}if(C.visible=R.visible,C.wireframe=R.wireframe,_===tr?C.side=R.shadowSide!==null?R.shadowSide:R.side:C.side=R.shadowSide!==null?R.shadowSide:d[R.side],C.alphaMap=R.alphaMap,C.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,C.map=R.map,C.clipShadows=R.clipShadows,C.clippingPlanes=R.clippingPlanes,C.clipIntersection=R.clipIntersection,C.displacementMap=R.displacementMap,C.displacementScale=R.displacementScale,C.displacementBias=R.displacementBias,C.wireframeLinewidth=R.wireframeLinewidth,C.linewidth=R.linewidth,v.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const V=i.properties.get(C);V.light=v}return C}function S(M,R,v,_,C){if(M.visible===!1)return;if(M.layers.test(R.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&C===tr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,M.matrixWorld);const k=t.update(M),F=M.material;if(Array.isArray(F)){const K=k.groups;for(let z=0,G=K.length;z<G;z++){const rt=K[z],J=F[rt.materialIndex];if(J&&J.visible){const nt=y(M,J,_,C);M.onBeforeShadow(i,M,R,v,k,nt,rt),i.renderBufferDirect(v,null,k,nt,M,rt),M.onAfterShadow(i,M,R,v,k,nt,rt)}}}else if(F.visible){const K=y(M,F,_,C);M.onBeforeShadow(i,M,R,v,k,K,null),i.renderBufferDirect(v,null,k,K,M,null),M.onAfterShadow(i,M,R,v,k,K,null)}}const V=M.children;for(let k=0,F=V.length;k<F;k++)S(V[k],R,v,_,C)}function U(M){M.target.removeEventListener("dispose",U);for(const v in c){const _=c[v],C=M.target.uuid;C in _&&(_[C].dispose(),delete _[C])}}}function sS(i,t){function e(){let I=!1;const vt=new Se;let tt=null;const yt=new Se(0,0,0,0);return{setMask:function(Et){tt!==Et&&!I&&(i.colorMask(Et,Et,Et,Et),tt=Et)},setLocked:function(Et){I=Et},setClear:function(Et,st,kt,Ot,fe){fe===!0&&(Et*=Ot,st*=Ot,kt*=Ot),vt.set(Et,st,kt,Ot),yt.equals(vt)===!1&&(i.clearColor(Et,st,kt,Ot),yt.copy(vt))},reset:function(){I=!1,tt=null,yt.set(-1,0,0,0)}}}function n(){let I=!1,vt=!1,tt=null,yt=null,Et=null;return{setReversed:function(st){if(vt!==st){const kt=t.get("EXT_clip_control");st?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),vt=st;const Ot=Et;Et=null,this.setClear(Ot)}},getReversed:function(){return vt},setTest:function(st){st?Z(i.DEPTH_TEST):bt(i.DEPTH_TEST)},setMask:function(st){tt!==st&&!I&&(i.depthMask(st),tt=st)},setFunc:function(st){if(vt&&(st=ph[st]),yt!==st){switch(st){case ha:i.depthFunc(i.NEVER);break;case da:i.depthFunc(i.ALWAYS);break;case fa:i.depthFunc(i.LESS);break;case dr:i.depthFunc(i.LEQUAL);break;case pa:i.depthFunc(i.EQUAL);break;case ma:i.depthFunc(i.GEQUAL);break;case ga:i.depthFunc(i.GREATER);break;case Sa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=st}},setLocked:function(st){I=st},setClear:function(st){Et!==st&&(Et=st,vt&&(st=1-st),i.clearDepth(st))},reset:function(){I=!1,tt=null,yt=null,Et=null,vt=!1}}}function r(){let I=!1,vt=null,tt=null,yt=null,Et=null,st=null,kt=null,Ot=null,fe=null;return{setTest:function(ae){I||(ae?Z(i.STENCIL_TEST):bt(i.STENCIL_TEST))},setMask:function(ae){vt!==ae&&!I&&(i.stencilMask(ae),vt=ae)},setFunc:function(ae,en,hn){(tt!==ae||yt!==en||Et!==hn)&&(i.stencilFunc(ae,en,hn),tt=ae,yt=en,Et=hn)},setOp:function(ae,en,hn){(st!==ae||kt!==en||Ot!==hn)&&(i.stencilOp(ae,en,hn),st=ae,kt=en,Ot=hn)},setLocked:function(ae){I=ae},setClear:function(ae){fe!==ae&&(i.clearStencil(ae),fe=ae)},reset:function(){I=!1,vt=null,tt=null,yt=null,Et=null,st=null,kt=null,Ot=null,fe=null}}}const s=new e,a=new n,o=new r,l=new WeakMap,c=new WeakMap;let u={},d={},h={},f=new WeakMap,g=[],b=null,m=!1,p=null,A=null,y=null,S=null,U=null,M=null,R=null,v=new Xt(0,0,0),_=0,C=!1,N=null,V=null,k=null,F=null,K=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,rt=0;const J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(J)[1]),G=rt>=1):J.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),G=rt>=2);let nt=null,Y={};const It=i.getParameter(i.SCISSOR_BOX),Ut=i.getParameter(i.VIEWPORT),te=new Se().fromArray(It),jt=new Se().fromArray(Ut);function ee(I,vt,tt,yt){const Et=new Uint8Array(4),st=i.createTexture();i.bindTexture(I,st),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<tt;kt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(vt,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(vt+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return st}const X={};X[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(i.DEPTH_TEST),a.setFunc(dr),ct(!1),pt(Zo),Z(i.CULL_FACE),at(Nn);function Z(I){u[I]!==!0&&(i.enable(I),u[I]=!0)}function bt(I){u[I]!==!1&&(i.disable(I),u[I]=!1)}function qt(I,vt){return h[I]!==vt?(i.bindFramebuffer(I,vt),h[I]=vt,I===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=vt),I===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=vt),!0):!1}function _t(I,vt){let tt=g,yt=!1;if(I){tt=f.get(vt),tt===void 0&&(tt=[],f.set(vt,tt));const Et=I.textures;if(tt.length!==Et.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let st=0,kt=Et.length;st<kt;st++)tt[st]=i.COLOR_ATTACHMENT0+st;tt.length=Et.length,yt=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,yt=!0);yt&&i.drawBuffers(tt)}function Kt(I){return b!==I?(i.useProgram(I),b=I,!0):!1}const re={[Ui]:i.FUNC_ADD,[Pu]:i.FUNC_SUBTRACT,[Nu]:i.FUNC_REVERSE_SUBTRACT};re[Fu]=i.MIN,re[Iu]=i.MAX;const et={[Ou]:i.ZERO,[Lu]:i.ONE,[Vu]:i.SRC_COLOR,[xc]:i.SRC_ALPHA,[Wu]:i.SRC_ALPHA_SATURATE,[Bu]:i.DST_COLOR,[ku]:i.DST_ALPHA,[Du]:i.ONE_MINUS_SRC_COLOR,[vc]:i.ONE_MINUS_SRC_ALPHA,[qu]:i.ONE_MINUS_DST_COLOR,[Ku]:i.ONE_MINUS_DST_ALPHA,[Hu]:i.CONSTANT_COLOR,[zu]:i.ONE_MINUS_CONSTANT_COLOR,[Gu]:i.CONSTANT_ALPHA,[Ju]:i.ONE_MINUS_CONSTANT_ALPHA};function at(I,vt,tt,yt,Et,st,kt,Ot,fe,ae){if(I===Nn){m===!0&&(bt(i.BLEND),m=!1);return}if(m===!1&&(Z(i.BLEND),m=!0),I!==wu){if(I!==p||ae!==C){if((A!==Ui||U!==Ui)&&(i.blendEquation(i.FUNC_ADD),A=Ui,U=Ui),ae)switch(I){case sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yo:i.blendFunc(i.ONE,i.ONE);break;case $o:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ht("WebGLState: Invalid blending: ",I);break}else switch(I){case sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $o:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tl:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",I);break}y=null,S=null,M=null,R=null,v.set(0,0,0),_=0,p=I,C=ae}return}Et=Et||vt,st=st||tt,kt=kt||yt,(vt!==A||Et!==U)&&(i.blendEquationSeparate(re[vt],re[Et]),A=vt,U=Et),(tt!==y||yt!==S||st!==M||kt!==R)&&(i.blendFuncSeparate(et[tt],et[yt],et[st],et[kt]),y=tt,S=yt,M=st,R=kt),(Ot.equals(v)===!1||fe!==_)&&(i.blendColor(Ot.r,Ot.g,Ot.b,fe),v.copy(Ot),_=fe),p=I,C=!1}function lt(I,vt){I.side===_n?bt(i.CULL_FACE):Z(i.CULL_FACE);let tt=I.side===qe;vt&&(tt=!tt),ct(tt),I.blending===sr&&I.transparent===!1?at(Nn):at(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);const yt=I.stencilWrite;o.setTest(yt),yt&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),L(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ct(I){N!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),N=I)}function pt(I){I!==Eu?(Z(i.CULL_FACE),I!==V&&(I===Zo?i.cullFace(i.BACK):I===Ru?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):bt(i.CULL_FACE),V=I}function Bt(I){I!==k&&(G&&i.lineWidth(I),k=I)}function L(I,vt,tt){I?(Z(i.POLYGON_OFFSET_FILL),(F!==vt||K!==tt)&&(F=vt,K=tt,a.getReversed()&&(vt=-vt),i.polygonOffset(vt,tt))):bt(i.POLYGON_OFFSET_FILL)}function it(I){I?Z(i.SCISSOR_TEST):bt(i.SCISSOR_TEST)}function ft(I){I===void 0&&(I=i.TEXTURE0+z-1),nt!==I&&(i.activeTexture(I),nt=I)}function w(I,vt,tt){tt===void 0&&(nt===null?tt=i.TEXTURE0+z-1:tt=nt);let yt=Y[tt];yt===void 0&&(yt={type:void 0,texture:void 0},Y[tt]=yt),(yt.type!==I||yt.texture!==vt)&&(nt!==tt&&(i.activeTexture(tt),nt=tt),i.bindTexture(I,vt||X[I]),yt.type=I,yt.texture=vt)}function Vt(){const I=Y[nt];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function xt(){try{i.compressedTexImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function E(){try{i.compressedTexImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function x(){try{i.texSubImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function D(){try{i.texSubImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function B(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function j(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function ht(){try{i.texStorage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function dt(){try{i.texStorage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function Q(){try{i.texImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function $(){try{i.texImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function gt(I){return d[I]!==void 0?d[I]:i.getParameter(I)}function Ft(I,vt){d[I]!==vt&&(i.pixelStorei(I,vt),d[I]=vt)}function mt(I){te.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),te.copy(I))}function St(I){jt.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),jt.copy(I))}function Rt(I,vt){let tt=c.get(vt);tt===void 0&&(tt=new WeakMap,c.set(vt,tt));let yt=tt.get(I);yt===void 0&&(yt=i.getUniformBlockIndex(vt,I.name),tt.set(I,yt))}function Dt(I,vt){const yt=c.get(vt).get(I);l.get(vt)!==yt&&(i.uniformBlockBinding(vt,yt,I.__bindingPointIndex),l.set(vt,yt))}function zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},nt=null,Y={},h={},f=new WeakMap,g=[],b=null,m=!1,p=null,A=null,y=null,S=null,U=null,M=null,R=null,v=new Xt(0,0,0),_=0,C=!1,N=null,V=null,k=null,F=null,K=null,te.set(0,0,i.canvas.width,i.canvas.height),jt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Z,disable:bt,bindFramebuffer:qt,drawBuffers:_t,useProgram:Kt,setBlending:at,setMaterial:lt,setFlipSided:ct,setCullFace:pt,setLineWidth:Bt,setPolygonOffset:L,setScissorTest:it,activeTexture:ft,bindTexture:w,unbindTexture:Vt,compressedTexImage2D:xt,compressedTexImage3D:E,texImage2D:Q,texImage3D:$,pixelStorei:Ft,getParameter:gt,updateUBOMapping:Rt,uniformBlockBinding:Dt,texStorage2D:ht,texStorage3D:dt,texSubImage2D:x,texSubImage3D:D,compressedTexSubImage2D:B,compressedTexSubImage3D:j,scissor:mt,viewport:St,reset:zt}}function aS(i,t,e,n,r,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,u=new WeakMap,d=new Set;let h;const f=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(E,x){return g?new OffscreenCanvas(E,x):ms("canvas")}function m(E,x,D){let B=1;const j=xt(E);if((j.width>D||j.height>D)&&(B=D/Math.max(j.width,j.height)),B<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const ht=Math.floor(B*j.width),dt=Math.floor(B*j.height);h===void 0&&(h=b(ht,dt));const Q=x?b(ht,dt):h;return Q.width=ht,Q.height=dt,Q.getContext("2d").drawImage(E,0,0,ht,dt),Wt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ht+"x"+dt+")."),Q}else return"data"in E&&Wt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),E;return E}function p(E){return E.generateMipmaps}function A(E){i.generateMipmap(E)}function y(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(E,x,D,B,j,ht=!1){if(E!==null){if(i[E]!==void 0)return i[E];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let dt;B&&(dt=t.get("EXT_texture_norm16"),dt||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=x;if(x===i.RED&&(D===i.FLOAT&&(Q=i.R32F),D===i.HALF_FLOAT&&(Q=i.R16F),D===i.UNSIGNED_BYTE&&(Q=i.R8),D===i.UNSIGNED_SHORT&&dt&&(Q=dt.R16_EXT),D===i.SHORT&&dt&&(Q=dt.R16_SNORM_EXT)),x===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(Q=i.R8UI),D===i.UNSIGNED_SHORT&&(Q=i.R16UI),D===i.UNSIGNED_INT&&(Q=i.R32UI),D===i.BYTE&&(Q=i.R8I),D===i.SHORT&&(Q=i.R16I),D===i.INT&&(Q=i.R32I)),x===i.RG&&(D===i.FLOAT&&(Q=i.RG32F),D===i.HALF_FLOAT&&(Q=i.RG16F),D===i.UNSIGNED_BYTE&&(Q=i.RG8),D===i.UNSIGNED_SHORT&&dt&&(Q=dt.RG16_EXT),D===i.SHORT&&dt&&(Q=dt.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(Q=i.RG8UI),D===i.UNSIGNED_SHORT&&(Q=i.RG16UI),D===i.UNSIGNED_INT&&(Q=i.RG32UI),D===i.BYTE&&(Q=i.RG8I),D===i.SHORT&&(Q=i.RG16I),D===i.INT&&(Q=i.RG32I)),x===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),D===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),D===i.UNSIGNED_INT&&(Q=i.RGB32UI),D===i.BYTE&&(Q=i.RGB8I),D===i.SHORT&&(Q=i.RGB16I),D===i.INT&&(Q=i.RGB32I)),x===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),D===i.UNSIGNED_INT&&(Q=i.RGBA32UI),D===i.BYTE&&(Q=i.RGBA8I),D===i.SHORT&&(Q=i.RGBA16I),D===i.INT&&(Q=i.RGBA32I)),x===i.RGB&&(D===i.UNSIGNED_SHORT&&dt&&(Q=dt.RGB16_EXT),D===i.SHORT&&dt&&(Q=dt.RGB16_SNORM_EXT),D===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),D===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),x===i.RGBA){const $=ht?ps:ne.getTransfer(j);D===i.FLOAT&&(Q=i.RGBA32F),D===i.HALF_FLOAT&&(Q=i.RGBA16F),D===i.UNSIGNED_BYTE&&(Q=$===le?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT&&dt&&(Q=dt.RGBA16_EXT),D===i.SHORT&&dt&&(Q=dt.RGBA16_SNORM_EXT),D===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function U(E,x){let D;return E?x===null||x===cn||x===pr?D=i.DEPTH24_STENCIL8:x===on?D=i.DEPTH32F_STENCIL8:x===fr&&(D=i.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===cn||x===pr?D=i.DEPTH_COMPONENT24:x===on?D=i.DEPTH_COMPONENT32F:x===fr&&(D=i.DEPTH_COMPONENT16),D}function M(E,x){return p(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ce&&E.minFilter!==Fe?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function R(E){const x=E.target;x.removeEventListener("dispose",R),_(x),x.isVideoTexture&&u.delete(x),x.isHTMLTexture&&d.delete(x)}function v(E){const x=E.target;x.removeEventListener("dispose",v),N(x)}function _(E){const x=n.get(E);if(x.__webglInit===void 0)return;const D=E.source,B=f.get(D);if(B){const j=B[x.__cacheKey];j.usedTimes--,j.usedTimes===0&&C(E),Object.keys(B).length===0&&f.delete(D)}n.remove(E)}function C(E){const x=n.get(E);i.deleteTexture(x.__webglTexture);const D=E.source,B=f.get(D);delete B[x.__cacheKey],a.memory.textures--}function N(E){const x=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(x.__webglFramebuffer[B]))for(let j=0;j<x.__webglFramebuffer[B].length;j++)i.deleteFramebuffer(x.__webglFramebuffer[B][j]);else i.deleteFramebuffer(x.__webglFramebuffer[B]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[B])}else{if(Array.isArray(x.__webglFramebuffer))for(let B=0;B<x.__webglFramebuffer.length;B++)i.deleteFramebuffer(x.__webglFramebuffer[B]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let B=0;B<x.__webglColorRenderbuffer.length;B++)x.__webglColorRenderbuffer[B]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[B]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const D=E.textures;for(let B=0,j=D.length;B<j;B++){const ht=n.get(D[B]);ht.__webglTexture&&(i.deleteTexture(ht.__webglTexture),a.memory.textures--),n.remove(D[B])}n.remove(E)}let V=0;function k(){V=0}function F(){return V}function K(E){V=E}function z(){const E=V;return E>=r.maxTextures&&Wt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+r.maxTextures),V+=1,E}function G(E){const x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function rt(E,x){const D=n.get(E);if(E.isVideoTexture&&w(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&D.__version!==E.version){const B=E.image;if(B===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(B.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{bt(D,E,x);return}}else E.isExternalTexture&&(D.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+x)}function J(E,x){const D=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&D.__version!==E.version){bt(D,E,x);return}else E.isExternalTexture&&(D.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+x)}function nt(E,x){const D=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&D.__version!==E.version){bt(D,E,x);return}e.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+x)}function Y(E,x){const D=n.get(E);if(E.isCubeDepthTexture!==!0&&E.version>0&&D.__version!==E.version){qt(D,E,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+x)}const It={[xa]:i.REPEAT,[Cn]:i.CLAMP_TO_EDGE,[va]:i.MIRRORED_REPEAT},Ut={[Ce]:i.NEAREST,[Qu]:i.NEAREST_MIPMAP_NEAREST,[_r]:i.NEAREST_MIPMAP_LINEAR,[Fe]:i.LINEAR,[ws]:i.LINEAR_MIPMAP_NEAREST,[Gn]:i.LINEAR_MIPMAP_LINEAR},te={[ih]:i.NEVER,[lh]:i.ALWAYS,[rh]:i.LESS,[vo]:i.LEQUAL,[sh]:i.EQUAL,[yo]:i.GEQUAL,[ah]:i.GREATER,[oh]:i.NOTEQUAL};function jt(E,x){if(x.type===on&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Fe||x.magFilter===ws||x.magFilter===_r||x.magFilter===Gn||x.minFilter===Fe||x.minFilter===ws||x.minFilter===_r||x.minFilter===Gn)&&Wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,It[x.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,It[x.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,It[x.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Ut[x.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Ut[x.minFilter]),x.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,te[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ce||x.minFilter!==_r&&x.minFilter!==Gn||x.type===on&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const D=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ee(E,x){let D=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",R));const B=x.source;let j=f.get(B);j===void 0&&(j={},f.set(B,j));const ht=G(x);if(ht!==E.__cacheKey){j[ht]===void 0&&(j[ht]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,D=!0),j[ht].usedTimes++;const dt=j[E.__cacheKey];dt!==void 0&&(j[E.__cacheKey].usedTimes--,dt.usedTimes===0&&C(x)),E.__cacheKey=ht,E.__webglTexture=j[ht].texture}return D}function X(E,x,D){return Math.floor(Math.floor(E/D)/x)}function Z(E,x,D,B){const ht=E.updateRanges;if(ht.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,D,B,x.data);else{ht.sort((Ft,mt)=>Ft.start-mt.start);let dt=0;for(let Ft=1;Ft<ht.length;Ft++){const mt=ht[dt],St=ht[Ft],Rt=mt.start+mt.count,Dt=X(St.start,x.width,4),zt=X(mt.start,x.width,4);St.start<=Rt+1&&Dt===zt&&X(St.start+St.count-1,x.width,4)===Dt?mt.count=Math.max(mt.count,St.start+St.count-mt.start):(++dt,ht[dt]=St)}ht.length=dt+1;const Q=e.getParameter(i.UNPACK_ROW_LENGTH),$=e.getParameter(i.UNPACK_SKIP_PIXELS),gt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Ft=0,mt=ht.length;Ft<mt;Ft++){const St=ht[Ft],Rt=Math.floor(St.start/4),Dt=Math.ceil(St.count/4),zt=Rt%x.width,I=Math.floor(Rt/x.width),vt=Dt,tt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,zt),e.pixelStorei(i.UNPACK_SKIP_ROWS,I),e.texSubImage2D(i.TEXTURE_2D,0,zt,I,vt,tt,D,B,x.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,$),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt)}}function bt(E,x,D){let B=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(B=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(B=i.TEXTURE_3D);const j=ee(E,x),ht=x.source;e.bindTexture(B,E.__webglTexture,i.TEXTURE0+D);const dt=n.get(ht);if(ht.version!==dt.__version||j===!0){if(e.activeTexture(i.TEXTURE0+D),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){const tt=ne.getPrimaries(ne.workingColorSpace),yt=x.colorSpace===zn?null:ne.getPrimaries(x.colorSpace),Et=x.colorSpace===zn||tt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let $=m(x.image,!1,r.maxTextureSize);$=Vt(x,$);const gt=s.convert(x.format,x.colorSpace),Ft=s.convert(x.type);let mt=S(x.internalFormat,gt,Ft,x.normalized,x.colorSpace,x.isVideoTexture);jt(B,x);let St;const Rt=x.mipmaps,Dt=x.isVideoTexture!==!0,zt=dt.__version===void 0||j===!0,I=ht.dataReady,vt=M(x,$);if(x.isDepthTexture)mt=U(x.format===ni,x.type),zt&&(Dt?e.texStorage2D(i.TEXTURE_2D,1,mt,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,mt,$.width,$.height,0,gt,Ft,null));else if(x.isDataTexture)if(Rt.length>0){Dt&&zt&&e.texStorage2D(i.TEXTURE_2D,vt,mt,Rt[0].width,Rt[0].height);for(let tt=0,yt=Rt.length;tt<yt;tt++)St=Rt[tt],Dt?I&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,St.width,St.height,gt,Ft,St.data):e.texImage2D(i.TEXTURE_2D,tt,mt,St.width,St.height,0,gt,Ft,St.data);x.generateMipmaps=!1}else Dt?(zt&&e.texStorage2D(i.TEXTURE_2D,vt,mt,$.width,$.height),I&&Z(x,$,gt,Ft)):e.texImage2D(i.TEXTURE_2D,0,mt,$.width,$.height,0,gt,Ft,$.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Dt&&zt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,mt,Rt[0].width,Rt[0].height,$.depth);for(let tt=0,yt=Rt.length;tt<yt;tt++)if(St=Rt[tt],x.format!==ln)if(gt!==null)if(Dt){if(I)if(x.layerUpdates.size>0){const Et=Hl(St.width,St.height,x.format,x.type);for(const st of x.layerUpdates){const kt=St.data.subarray(st*Et/St.data.BYTES_PER_ELEMENT,(st+1)*Et/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,st,St.width,St.height,1,gt,kt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,St.width,St.height,$.depth,gt,St.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,tt,mt,St.width,St.height,$.depth,0,St.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Dt?I&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,St.width,St.height,$.depth,gt,Ft,St.data):e.texImage3D(i.TEXTURE_2D_ARRAY,tt,mt,St.width,St.height,$.depth,0,gt,Ft,St.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{Dt&&zt&&e.texStorage2D(i.TEXTURE_2D,vt,mt,Rt[0].width,Rt[0].height);for(let tt=0,yt=Rt.length;tt<yt;tt++)St=Rt[tt],x.format!==ln?gt!==null?Dt?I&&e.compressedTexSubImage2D(i.TEXTURE_2D,tt,0,0,St.width,St.height,gt,St.data):e.compressedTexImage2D(i.TEXTURE_2D,tt,mt,St.width,St.height,0,St.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Dt?I&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,St.width,St.height,gt,Ft,St.data):e.texImage2D(i.TEXTURE_2D,tt,mt,St.width,St.height,0,gt,Ft,St.data)}else if(x.isDataArrayTexture)if(Dt){if(zt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,mt,$.width,$.height,$.depth),I)if(x.layerUpdates.size>0){const tt=Hl($.width,$.height,x.format,x.type);for(const yt of x.layerUpdates){const Et=$.data.subarray(yt*tt/$.data.BYTES_PER_ELEMENT,(yt+1)*tt/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,yt,$.width,$.height,1,gt,Ft,Et)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,gt,Ft,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,mt,$.width,$.height,$.depth,0,gt,Ft,$.data);else if(x.isData3DTexture)Dt?(zt&&e.texStorage3D(i.TEXTURE_3D,vt,mt,$.width,$.height,$.depth),I&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,gt,Ft,$.data)):e.texImage3D(i.TEXTURE_3D,0,mt,$.width,$.height,$.depth,0,gt,Ft,$.data);else if(x.isFramebufferTexture){if(zt)if(Dt)e.texStorage2D(i.TEXTURE_2D,vt,mt,$.width,$.height);else{let tt=$.width,yt=$.height;for(let Et=0;Et<vt;Et++)e.texImage2D(i.TEXTURE_2D,Et,mt,tt,yt,0,gt,Ft,null),tt>>=1,yt>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){const tt=i.canvas;if(tt.hasAttribute("layoutsubtree")||tt.setAttribute("layoutsubtree","true"),$.parentNode!==tt){tt.appendChild($),d.add(x),tt.onpaint=yt=>{const Et=yt.changedElements;for(const st of d)Et.includes(st.image)&&(st.needsUpdate=!0)},tt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,$);else{const Et=i.RGBA,st=i.RGBA,kt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Et,st,kt,$)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Rt.length>0){if(Dt&&zt){const tt=xt(Rt[0]);e.texStorage2D(i.TEXTURE_2D,vt,mt,tt.width,tt.height)}for(let tt=0,yt=Rt.length;tt<yt;tt++)St=Rt[tt],Dt?I&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,gt,Ft,St):e.texImage2D(i.TEXTURE_2D,tt,mt,gt,Ft,St);x.generateMipmaps=!1}else if(Dt){if(zt){const tt=xt($);e.texStorage2D(i.TEXTURE_2D,vt,mt,tt.width,tt.height)}I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,Ft,$)}else e.texImage2D(i.TEXTURE_2D,0,mt,gt,Ft,$);p(x)&&A(B),dt.__version=ht.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function qt(E,x,D){if(x.image.length!==6)return;const B=ee(E,x),j=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+D);const ht=n.get(j);if(j.version!==ht.__version||B===!0){e.activeTexture(i.TEXTURE0+D);const dt=ne.getPrimaries(ne.workingColorSpace),Q=x.colorSpace===zn?null:ne.getPrimaries(x.colorSpace),$=x.colorSpace===zn||dt===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);const gt=x.isCompressedTexture||x.image[0].isCompressedTexture,Ft=x.image[0]&&x.image[0].isDataTexture,mt=[];for(let st=0;st<6;st++)!gt&&!Ft?mt[st]=m(x.image[st],!0,r.maxCubemapSize):mt[st]=Ft?x.image[st].image:x.image[st],mt[st]=Vt(x,mt[st]);const St=mt[0],Rt=s.convert(x.format,x.colorSpace),Dt=s.convert(x.type),zt=S(x.internalFormat,Rt,Dt,x.normalized,x.colorSpace),I=x.isVideoTexture!==!0,vt=ht.__version===void 0||B===!0,tt=j.dataReady;let yt=M(x,St);jt(i.TEXTURE_CUBE_MAP,x);let Et;if(gt){I&&vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,zt,St.width,St.height);for(let st=0;st<6;st++){Et=mt[st].mipmaps;for(let kt=0;kt<Et.length;kt++){const Ot=Et[kt];x.format!==ln?Rt!==null?I?tt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,kt,0,0,Ot.width,Ot.height,Rt,Ot.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,kt,zt,Ot.width,Ot.height,0,Ot.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,kt,0,0,Ot.width,Ot.height,Rt,Dt,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,kt,zt,Ot.width,Ot.height,0,Rt,Dt,Ot.data)}}}else{if(Et=x.mipmaps,I&&vt){Et.length>0&&yt++;const st=xt(mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,zt,st.width,st.height)}for(let st=0;st<6;st++)if(Ft){I?tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,mt[st].width,mt[st].height,Rt,Dt,mt[st].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,zt,mt[st].width,mt[st].height,0,Rt,Dt,mt[st].data);for(let kt=0;kt<Et.length;kt++){const fe=Et[kt].image[st].image;I?tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,kt+1,0,0,fe.width,fe.height,Rt,Dt,fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,kt+1,zt,fe.width,fe.height,0,Rt,Dt,fe.data)}}else{I?tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Rt,Dt,mt[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,zt,Rt,Dt,mt[st]);for(let kt=0;kt<Et.length;kt++){const Ot=Et[kt];I?tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,kt+1,0,0,Rt,Dt,Ot.image[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,kt+1,zt,Rt,Dt,Ot.image[st])}}}p(x)&&A(i.TEXTURE_CUBE_MAP),ht.__version=j.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function _t(E,x,D,B,j,ht){const dt=s.convert(D.format,D.colorSpace),Q=s.convert(D.type),$=S(D.internalFormat,dt,Q,D.normalized,D.colorSpace),gt=n.get(x),Ft=n.get(D);if(Ft.__renderTarget=x,!gt.__hasExternalTextures){const mt=Math.max(1,x.width>>ht),St=Math.max(1,x.height>>ht);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,ht,$,mt,St,x.depth,0,dt,Q,null):e.texImage2D(j,ht,$,mt,St,0,dt,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),ft(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,B,j,Ft.__webglTexture,0,it(x)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,B,j,Ft.__webglTexture,ht),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(E,x,D){if(i.bindRenderbuffer(i.RENDERBUFFER,E),x.depthBuffer){const B=x.depthTexture,j=B&&B.isDepthTexture?B.type:null,ht=U(x.stencilBuffer,j),dt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ft(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it(x),ht,x.width,x.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,it(x),ht,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ht,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,E)}else{const B=x.textures;for(let j=0;j<B.length;j++){const ht=B[j],dt=s.convert(ht.format,ht.colorSpace),Q=s.convert(ht.type),$=S(ht.internalFormat,dt,Q,ht.normalized,ht.colorSpace);ft(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it(x),$,x.width,x.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,it(x),$,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,$,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function re(E,x,D){const B=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=n.get(x.depthTexture);if(j.__renderTarget=x,(!j.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),B){if(j.__webglInit===void 0&&(j.__webglInit=!0,x.depthTexture.addEventListener("dispose",R)),j.__webglTexture===void 0){j.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),jt(i.TEXTURE_CUBE_MAP,x.depthTexture);const gt=s.convert(x.depthTexture.format),Ft=s.convert(x.depthTexture.type);let mt;x.depthTexture.format===In?mt=i.DEPTH_COMPONENT24:x.depthTexture.format===ni&&(mt=i.DEPTH24_STENCIL8);for(let St=0;St<6;St++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,mt,x.width,x.height,0,gt,Ft,null)}}else rt(x.depthTexture,0);const ht=j.__webglTexture,dt=it(x),Q=B?i.TEXTURE_CUBE_MAP_POSITIVE_X+D:i.TEXTURE_2D,$=x.depthTexture.format===ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===In)ft(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,Q,ht,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,$,Q,ht,0);else if(x.depthTexture.format===ni)ft(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,Q,ht,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,$,Q,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function et(E){const x=n.get(E),D=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){const B=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),B){const j=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,B.removeEventListener("dispose",j)};B.addEventListener("dispose",j),x.__depthDisposeCallback=j}x.__boundDepthTexture=B}if(E.depthTexture&&!x.__autoAllocateDepthBuffer)if(D)for(let B=0;B<6;B++)re(x.__webglFramebuffer[B],E,B);else{const B=E.texture.mipmaps;B&&B.length>0?re(x.__webglFramebuffer[0],E,0):re(x.__webglFramebuffer,E,0)}else if(D){x.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[B]),x.__webglDepthbuffer[B]===void 0)x.__webglDepthbuffer[B]=i.createRenderbuffer(),Kt(x.__webglDepthbuffer[B],E,!1);else{const j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=x.__webglDepthbuffer[B];i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ht)}}else{const B=E.texture.mipmaps;if(B&&B.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Kt(x.__webglDepthbuffer,E,!1);else{const j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ht)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function at(E,x,D){const B=n.get(E);x!==void 0&&_t(B.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&et(E)}function lt(E){const x=E.texture,D=n.get(E),B=n.get(x);E.addEventListener("dispose",v);const j=E.textures,ht=E.isWebGLCubeRenderTarget===!0,dt=j.length>1;if(dt||(B.__webglTexture===void 0&&(B.__webglTexture=i.createTexture()),B.__version=x.version,a.memory.textures++),ht){D.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(x.mipmaps&&x.mipmaps.length>0){D.__webglFramebuffer[Q]=[];for(let $=0;$<x.mipmaps.length;$++)D.__webglFramebuffer[Q][$]=i.createFramebuffer()}else D.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){D.__webglFramebuffer=[];for(let Q=0;Q<x.mipmaps.length;Q++)D.__webglFramebuffer[Q]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(dt)for(let Q=0,$=j.length;Q<$;Q++){const gt=n.get(j[Q]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&ft(E)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let Q=0;Q<j.length;Q++){const $=j[Q];D.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[Q]);const gt=s.convert($.format,$.colorSpace),Ft=s.convert($.type),mt=S($.internalFormat,gt,Ft,$.normalized,$.colorSpace,E.isXRRenderTarget===!0),St=it(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,St,mt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,D.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),Kt(D.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ht){e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture),jt(i.TEXTURE_CUBE_MAP,x);for(let Q=0;Q<6;Q++)if(x.mipmaps&&x.mipmaps.length>0)for(let $=0;$<x.mipmaps.length;$++)_t(D.__webglFramebuffer[Q][$],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,$);else _t(D.__webglFramebuffer[Q],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);p(x)&&A(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(dt){for(let Q=0,$=j.length;Q<$;Q++){const gt=j[Q],Ft=n.get(gt);let mt=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(mt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,Ft.__webglTexture),jt(mt,gt),_t(D.__webglFramebuffer,E,gt,i.COLOR_ATTACHMENT0+Q,mt,0),p(gt)&&A(mt)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Q=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,B.__webglTexture),jt(Q,x),x.mipmaps&&x.mipmaps.length>0)for(let $=0;$<x.mipmaps.length;$++)_t(D.__webglFramebuffer[$],E,x,i.COLOR_ATTACHMENT0,Q,$);else _t(D.__webglFramebuffer,E,x,i.COLOR_ATTACHMENT0,Q,0);p(x)&&A(Q),e.unbindTexture()}E.depthBuffer&&et(E)}function ct(E){const x=E.textures;for(let D=0,B=x.length;D<B;D++){const j=x[D];if(p(j)){const ht=y(E),dt=n.get(j).__webglTexture;e.bindTexture(ht,dt),A(ht),e.unbindTexture()}}}const pt=[],Bt=[];function L(E){if(E.samples>0){if(ft(E)===!1){const x=E.textures,D=E.width,B=E.height;let j=i.COLOR_BUFFER_BIT;const ht=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=n.get(E),Q=x.length>1;if(Q)for(let gt=0;gt<x.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer);const $=E.texture.mipmaps;$&&$.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let gt=0;gt<x.length;gt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,dt.__webglColorRenderbuffer[gt]);const Ft=n.get(x[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ft,0)}i.blitFramebuffer(0,0,D,B,0,0,D,B,j,i.NEAREST),l===!0&&(pt.length=0,Bt.length=0,pt.push(i.COLOR_ATTACHMENT0+gt),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&(pt.push(ht),Bt.push(ht),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Bt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let gt=0;gt<x.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,dt.__webglColorRenderbuffer[gt]);const Ft=n.get(x[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,Ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){const x=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function it(E){return Math.min(r.maxSamples,E.samples)}function ft(E){const x=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function w(E){const x=a.render.frame;u.get(E)!==x&&(u.set(E,x),E.update())}function Vt(E,x){const D=E.colorSpace,B=E.format,j=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||D!==fs&&D!==zn&&(ne.getTransfer(D)===le?(B!==ln||j!==Je)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",D)),x}function xt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=k,this.getTextureUnits=F,this.setTextureUnits=K,this.setTexture2D=rt,this.setTexture2DArray=J,this.setTexture3D=nt,this.setTextureCube=Y,this.rebindTextures=at,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=L,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=ft,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function oS(i,t){function e(n,r=zn){let s;const a=ne.getTransfer(r);if(n===Je)return i.UNSIGNED_BYTE;if(n===ho)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rc)return i.BYTE;if(n===Cc)return i.SHORT;if(n===fr)return i.UNSIGNED_SHORT;if(n===uo)return i.INT;if(n===cn)return i.UNSIGNED_INT;if(n===on)return i.FLOAT;if(n===tn)return i.HALF_FLOAT;if(n===Nc)return i.ALPHA;if(n===Fc)return i.RGB;if(n===ln)return i.RGBA;if(n===In)return i.DEPTH_COMPONENT;if(n===ni)return i.DEPTH_STENCIL;if(n===po)return i.RED;if(n===mo)return i.RED_INTEGER;if(n===si)return i.RG;if(n===go)return i.RG_INTEGER;if(n===So)return i.RGBA_INTEGER;if(n===is||n===rs||n===ss||n===as)if(a===le)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===is)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===rs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ss)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===as)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===is)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===rs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ss)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===as)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ya||n===ba||n===Aa||n===Ta)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ya)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ba)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Aa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ta)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ma||n===Ua||n===_a||n===Ea||n===Ra||n===cs||n===Ca)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ma||n===Ua)return a===le?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===_a)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ea)return s.COMPRESSED_R11_EAC;if(n===Ra)return s.COMPRESSED_SIGNED_R11_EAC;if(n===cs)return s.COMPRESSED_RG11_EAC;if(n===Ca)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wa||n===Pa||n===Na||n===Fa||n===Ia||n===Oa||n===La||n===Va||n===Da||n===ka||n===Ka||n===Ba||n===qa||n===Wa)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===wa)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pa)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Na)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fa)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ia)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oa)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===La)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Va)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Da)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ka)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ka)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ba)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qa)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wa)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ha||n===za||n===Ga)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Ha)return a===le?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===za)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ga)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ja||n===Xa||n===us||n===ja)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ja)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Xa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===us)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ja)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const lS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cS=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class uS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new qc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new We({vertexShader:lS,fragmentShader:cS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new Ar(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class hS extends On{constructor(t,e){super();const n=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,g=null;const b=typeof XRWebGLBinding<"u",m=new uS,p={},A=e.getContextAttributes();let y=null,S=null;const U=[],M=[],R=new ot;let v=null,_=null;const C=new Ge;C.viewport=new Se;const N=new Ge;N.viewport=new Se;const V=[C,N],k=new rf;let F=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Z=U[X];return Z===void 0&&(Z=new Ds,U[X]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(X){let Z=U[X];return Z===void 0&&(Z=new Ds,U[X]=Z),Z.getGripSpace()},this.getHand=function(X){let Z=U[X];return Z===void 0&&(Z=new Ds,U[X]=Z),Z.getHandSpace()};function z(X){const Z=M.indexOf(X.inputSource);if(Z===-1)return;const bt=U[Z];bt!==void 0&&(bt.update(X.inputSource,X.frame,c||a),bt.dispatchEvent({type:X.type,data:X.inputSource}))}function G(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",rt);for(let X=0;X<U.length;X++){const Z=M[X];Z!==null&&(M[X]=null,U[X].disconnect(Z))}F=null,K=null,m.reset();for(const X in p)delete p[X];if(t.setRenderTarget(y),f=null,h=null,d=null,r=null,S=null,ee.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(R.width,R.height,!1),_!==null){const X=_.camera;X.fov=_.fov,X.zoom=_.zoom,X.updateProjectionMatrix(),_=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&b&&(d=new XRWebGLBinding(r,e)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(y=t.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",G),r.addEventListener("inputsourceschange",rt),A.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(R),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,qt=null,_t=null;A.depth&&(_t=A.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=A.stencil?ni:In,qt=A.stencil?pr:cn);const Kt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(Kt),r.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),S=new je(h.textureWidth,h.textureHeight,{format:ln,type:Je,depthTexture:new Li(h.textureWidth,h.textureHeight,qt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:A.stencil,colorSpace:t.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const bt={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,e,bt),r.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new je(f.framebufferWidth,f.framebufferHeight,{format:ln,type:Je,colorSpace:t.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),ee.setContext(r),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function rt(X){for(let Z=0;Z<X.removed.length;Z++){const bt=X.removed[Z],qt=M.indexOf(bt);qt>=0&&(M[qt]=null,U[qt].disconnect(bt))}for(let Z=0;Z<X.added.length;Z++){const bt=X.added[Z];let qt=M.indexOf(bt);if(qt===-1){for(let Kt=0;Kt<U.length;Kt++)if(Kt>=M.length){M.push(bt),qt=Kt;break}else if(M[Kt]===null){M[Kt]=bt,qt=Kt;break}if(qt===-1)break}const _t=U[qt];_t&&_t.connect(bt)}}const J=new P,nt=new P;function Y(X,Z,bt){J.setFromMatrixPosition(Z.matrixWorld),nt.setFromMatrixPosition(bt.matrixWorld);const qt=J.distanceTo(nt),_t=Z.projectionMatrix.elements,Kt=bt.projectionMatrix.elements,re=_t[14]/(_t[10]-1),et=_t[14]/(_t[10]+1),at=(_t[9]+1)/_t[5],lt=(_t[9]-1)/_t[5],ct=(_t[8]-1)/_t[0],pt=(Kt[8]+1)/Kt[0],Bt=re*ct,L=re*pt,it=qt/(-ct+pt),ft=it*-ct;if(Z.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ft),X.translateZ(it),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),_t[10]===-1)X.projectionMatrix.copy(Z.projectionMatrix),X.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const w=re+it,Vt=et+it,xt=Bt-ft,E=L+(qt-ft),x=at*et/Vt*w,D=lt*et/Vt*w;X.projectionMatrix.makePerspective(xt,E,x,D,w,Vt),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function It(X,Z){Z===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Z.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let Z=X.near,bt=X.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(bt=m.depthFar)),k.near=N.near=C.near=Z,k.far=N.far=C.far=bt,(F!==k.near||K!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),F=k.near,K=k.far),k.layers.mask=X.layers.mask|6,C.layers.mask=k.layers.mask&-5,N.layers.mask=k.layers.mask&-3;const qt=X.parent,_t=k.cameras;It(k,qt);for(let Kt=0;Kt<_t.length;Kt++)It(_t[Kt],qt);_t.length===2?Y(k,C,N):k.projectionMatrix.copy(C.projectionMatrix),_===null&&X.isPerspectiveCamera&&(_={camera:X,fov:X.fov,zoom:X.zoom}),Ut(X,k,qt)};function Ut(X,Z,bt){bt===null?X.matrix.copy(Z.matrixWorld):(X.matrix.copy(bt.matrixWorld),X.matrix.invert(),X.matrix.multiply(Z.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Z.projectionMatrix),X.projectionMatrixInverse.copy(Z.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=gr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(X){l=X,h!==null&&(h.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(X){return p[X]};let te=null;function jt(X,Z){if(u=Z.getViewerPose(c||a),g=Z,u!==null){const bt=u.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let qt=!1;bt.length!==k.cameras.length&&(k.cameras.length=0,qt=!0);for(let et=0;et<bt.length;et++){const at=bt[et];let lt=null;if(f!==null)lt=f.getViewport(at);else{const pt=d.getViewSubImage(h,at);lt=pt.viewport,et===0&&(t.setRenderTargetTextures(S,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(S))}let ct=V[et];ct===void 0&&(ct=new Ge,ct.layers.enable(et),ct.viewport=new Se,V[et]=ct),ct.matrix.fromArray(at.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(at.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(lt.x,lt.y,lt.width,lt.height),et===0&&(k.matrix.copy(ct.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),qt===!0&&k.cameras.push(ct)}const _t=r.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&b){d=n.getBinding();const et=d.getDepthInformation(bt[0]);et&&et.isValid&&et.texture&&m.init(et,r.renderState)}if(_t&&_t.includes("camera-access")&&b){t.state.unbindTexture(),d=n.getBinding();for(let et=0;et<bt.length;et++){const at=bt[et].camera;if(at){let lt=p[at];lt||(lt=new qc,p[at]=lt);const ct=d.getCameraImage(at);lt.sourceTexture=ct}}}}for(let bt=0;bt<U.length;bt++){const qt=M[bt],_t=U[bt];qt!==null&&_t!==void 0&&_t.update(qt,Z,c||a)}te&&te(X,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}const ee=new uu;ee.setAnimationLoop(jt),this.setAnimationLoop=function(X){te=X},this.dispose=function(){}}}const dS=new se,Su=new Gt;Su.set(-1,0,0,0,1,0,0,0,1);function fS(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ru(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,A,y,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(m,p):p.isMeshLambertMaterial?(s(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(m,p),d(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),b(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,A,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===qe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===qe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const A=t.get(p),y=A.envMap,S=A.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(dS.makeRotationFromEuler(S)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Su),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,A,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*A,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,A){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function b(m,p){const A=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function pS(i,t,e,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,U){const M=U.program;n.uniformBlockBinding(S,M)}function c(S,U){let M=r[S.id];M===void 0&&(m(S),M=u(S),r[S.id]=M,S.addEventListener("dispose",A));const R=U.program;n.updateUBOMapping(S,R);const v=t.render.frame;s[S.id]!==v&&(h(S),s[S.id]=v)}function u(S){const U=d();S.__bindingPointIndex=U;const M=i.createBuffer(),R=S.__size,v=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,R,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,U,M),M}function d(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return Ht("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(S){const U=r[S.id],M=S.uniforms,R=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,U);for(let v=0,_=M.length;v<_;v++){const C=M[v];if(Array.isArray(C))for(let N=0,V=C.length;N<V;N++)f(C[N],v,N,R);else f(C,v,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,U,M,R){if(b(S,U,M,R)===!0){const v=S.__offset,_=S.value;if(Array.isArray(_)){let C=0;for(let N=0;N<_.length;N++){const V=_[N],k=p(V);g(V,S.__data,C),typeof V!="number"&&typeof V!="boolean"&&!V.isMatrix3&&!ArrayBuffer.isView(V)&&(C+=k.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(_,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,S.__data)}}function g(S,U,M){typeof S=="number"||typeof S=="boolean"?U[0]=S:S.isMatrix3?(U[0]=S.elements[0],U[1]=S.elements[1],U[2]=S.elements[2],U[3]=0,U[4]=S.elements[3],U[5]=S.elements[4],U[6]=S.elements[5],U[7]=0,U[8]=S.elements[6],U[9]=S.elements[7],U[10]=S.elements[8],U[11]=0):ArrayBuffer.isView(S)?U.set(new S.constructor(S.buffer,S.byteOffset,U.length)):S.toArray(U,M)}function b(S,U,M,R){const v=S.value,_=U+"_"+M;if(R[_]===void 0)return typeof v=="number"||typeof v=="boolean"?R[_]=v:ArrayBuffer.isView(v)?R[_]=v.slice():R[_]=v.clone(),!0;{const C=R[_];if(typeof v=="number"||typeof v=="boolean"){if(C!==v)return R[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(C.equals(v)===!1)return C.copy(v),!0}}return!1}function m(S){const U=S.uniforms;let M=0;const R=16;for(let _=0,C=U.length;_<C;_++){const N=Array.isArray(U[_])?U[_]:[U[_]];for(let V=0,k=N.length;V<k;V++){const F=N[V],K=Array.isArray(F.value)?F.value:[F.value];for(let z=0,G=K.length;z<G;z++){const rt=K[z],J=p(rt),nt=M%R,Y=nt%J.boundary,It=nt+Y;M+=Y,It!==0&&R-It<J.storage&&(M+=R-It),F.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=M,M+=J.storage}}}const v=M%R;return v>0&&(M+=R-v),S.__size=M,S.__cache={},this}function p(S){const U={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(U.boundary=4,U.storage=4):S.isVector2?(U.boundary=8,U.storage=8):S.isVector3||S.isColor?(U.boundary=16,U.storage=12):S.isVector4?(U.boundary=16,U.storage=16):S.isMatrix3?(U.boundary=48,U.storage=48):S.isMatrix4?(U.boundary=64,U.storage=64):S.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(U.boundary=16,U.storage=S.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",S),U}function A(S){const U=S.target;U.removeEventListener("dispose",A);const M=a.indexOf(U.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(r[U.id]),delete r[U.id],delete s[U.id]}function y(){for(const S in r)i.deleteBuffer(r[S]);a=[],r={},s={}}return{bind:l,update:c,dispose:y}}const mS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let pn=null;function gS(){return pn===null&&(pn=new Kc(mS,16,16,si,tn),pn.name="DFG_LUT",pn.minFilter=Fe,pn.magFilter=Fe,pn.wrapS=Cn,pn.wrapT=Cn,pn.generateMipmaps=!1,pn.needsUpdate=!0),pn}class SS{constructor(t={}){const{canvas:e=dh(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Je}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const b=f,m=new Set([So,go,mo]),p=new Set([Je,cn,fr,pr,ho,fo]),A=new Uint32Array(4),y=new Int32Array(4),S=new P;let U=null,M=null;const R=[],v=[];let _=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Sn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let N=!1,V=null,k=null,F=null,K=null;this._outputColorSpace=Be;let z=0,G=0,rt=null,J=-1,nt=null;const Y=new Se,It=new Se;let Ut=null;const te=new Xt(0);let jt=0,ee=e.width,X=e.height,Z=1,bt=null,qt=null;const _t=new Se(0,0,ee,X),Kt=new Se(0,0,ee,X);let re=!1;const et=new _o;let at=!1,lt=!1;const ct=new se,pt=new P,Bt=new Se,L={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let it=!1;function ft(){return rt===null?Z:1}let w=n;function Vt(T,O){return e.getContext(T,O)}let xt,E,x,D,B,j,ht,dt,Q,$,gt,Ft,mt,St,Rt,Dt,zt,I,vt,tt,yt,Et,st;try{const T={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r186"),e.addEventListener("webglcontextlost",fe,!1),e.addEventListener("webglcontextrestored",ae,!1),e.addEventListener("webglcontextcreationerror",en,!1),w===null){const O="webgl2";if(w=Vt(O,T),w===null)throw Vt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(T){throw e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",en,!1),Ht("WebGLRenderer: "+T.message),T}function kt(){xt=new gg(w),xt.init(),yt=new oS(w,xt),E=new ag(w,xt,t,yt),x=new sS(w,xt),E.reversedDepthBuffer&&h&&x.buffers.depth.setReversed(!0),k=w.createFramebuffer(),F=w.createFramebuffer(),K=w.createFramebuffer(),D=new vg(w),B=new z0,j=new aS(w,xt,x,B,E,yt,D),ht=new mg(C),dt=new bf(w),Et=new rg(w,dt),Q=new Sg(w,dt,D,Et),$=new bg(w,Q,dt,Et,D),I=new yg(w,E,j),Rt=new og(B),gt=new H0(C,ht,xt,E,Et,Rt),Ft=new fS(C,B),mt=new J0,St=new $0(xt),zt=new ig(C,ht,x,$,g,l),Dt=new rS(C,$,E),st=new pS(w,D,E,x),vt=new sg(w,xt,D),tt=new xg(w,xt,D),D.programs=gt.programs,C.capabilities=E,C.extensions=xt,C.properties=B,C.renderLists=mt,C.shadowMap=Dt,C.state=x,C.info=D}b!==Je&&(_=new Tg(b,e.width,e.height,o,r,s));const Ot=new hS(C,w);this.xr=Ot,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){const T=xt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=xt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(T){T!==void 0&&(Z=T,this.setSize(ee,X,!1))},this.getSize=function(T){return T.set(ee,X)},this.setSize=function(T,O,H=!0){if(Ot.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}ee=T,X=O,e.width=Math.floor(T*Z),e.height=Math.floor(O*Z),H===!0&&(e.style.width=T+"px",e.style.height=O+"px"),_!==null&&_.setSize(e.width,e.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(ee*Z,X*Z).floor()},this.setDrawingBufferSize=function(T,O,H){ee=T,X=O,Z=H,e.width=Math.floor(T*H),e.height=Math.floor(O*H),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(b===Je){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}_.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Y)},this.getViewport=function(T){return T.copy(_t)},this.setViewport=function(T,O,H,q){T.isVector4?_t.set(T.x,T.y,T.z,T.w):_t.set(T,O,H,q),x.viewport(Y.copy(_t).multiplyScalar(Z).round())},this.getScissor=function(T){return T.copy(Kt)},this.setScissor=function(T,O,H,q){T.isVector4?Kt.set(T.x,T.y,T.z,T.w):Kt.set(T,O,H,q),x.scissor(It.copy(Kt).multiplyScalar(Z).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(T){x.setScissorTest(re=T)},this.setOpaqueSort=function(T){bt=T},this.setTransparentSort=function(T){qt=T},this.getClearColor=function(T){return T.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,H=!0){let q=0;if(T){let W=!1;if(rt!==null){const Mt=rt.texture.format;W=m.has(Mt)}if(W){const Mt=rt.texture.type,wt=p.has(Mt),Tt=zt.getClearColor(),Pt=zt.getClearAlpha(),Lt=Tt.r,Qt=Tt.g,$t=Tt.b;wt?(A[0]=Lt,A[1]=Qt,A[2]=$t,A[3]=Pt,w.clearBufferuiv(w.COLOR,0,A)):(y[0]=Lt,y[1]=Qt,y[2]=$t,y[3]=Pt,w.clearBufferiv(w.COLOR,0,y))}else q|=w.COLOR_BUFFER_BIT}O&&(q|=w.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(q|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&w.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),V=T},this.dispose=function(){e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",en,!1),zt.dispose(),mt.dispose(),St.dispose(),B.dispose(),ht.dispose(),$.dispose(),Et.dispose(),st.dispose(),gt.dispose(),Ot.dispose(),Ot.removeEventListener("sessionstart",qo),Ot.removeEventListener("sessionend",Wo),Qn.stop()};function fe(T){T.preventDefault(),rl("WebGLRenderer: Context Lost."),N=!0}function ae(){rl("WebGLRenderer: Context Restored."),N=!1;const T=D.autoReset,O=Dt.enabled,H=Dt.autoUpdate,q=Dt.needsUpdate,W=Dt.type;kt(),D.autoReset=T,Dt.enabled=O,Dt.autoUpdate=H,Dt.needsUpdate=q,Dt.type=W}function en(T){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function hn(T){const O=T.target;O.removeEventListener("dispose",hn),yu(O)}function yu(T){bu(T),B.remove(T)}function bu(T){const O=B.get(T).programs;O!==void 0&&(O.forEach(function(H){gt.releaseProgram(H)}),T.isShaderMaterial&&gt.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,H,q,W,Mt){O===null&&(O=L);const wt=W.isMesh&&W.matrixWorld.determinantAffine()<0,Tt=Mu(T,O,H,q,W);x.setMaterial(q,wt);let Pt=H.index,Lt=1;if(q.wireframe===!0){if(Pt=Q.getWireframeAttribute(H),Pt===void 0)return;Lt=2}const Qt=H.drawRange,$t=H.attributes.position;let Nt=Qt.start*Lt,oe=(Qt.start+Qt.count)*Lt;Mt!==null&&(Nt=Math.max(Nt,Mt.start*Lt),oe=Math.min(oe,(Mt.start+Mt.count)*Lt)),Pt!==null?(Nt=Math.max(Nt,0),oe=Math.min(oe,Pt.count)):$t!=null&&(Nt=Math.max(Nt,0),oe=Math.min(oe,$t.count));const be=oe-Nt;if(be<0||be===1/0)return;Et.setup(W,q,Tt,H,Pt);let ge,de=vt;if(Pt!==null&&(ge=dt.get(Pt),de=tt,de.setIndex(ge)),W.isMesh)q.wireframe===!0?(x.setLineWidth(q.wireframeLinewidth*ft()),de.setMode(w.LINES)):de.setMode(w.TRIANGLES);else if(W.isLine){let we=q.linewidth;we===void 0&&(we=1),x.setLineWidth(we*ft()),W.isLineSegments?de.setMode(w.LINES):W.isLineLoop?de.setMode(w.LINE_LOOP):de.setMode(w.LINE_STRIP)}else W.isPoints?de.setMode(w.POINTS):W.isSprite&&de.setMode(w.TRIANGLES);if(W.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))de.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const we=W._multiDrawStarts,Ct=W._multiDrawCounts,Oe=W._multiDrawCount,ie=Pt?dt.get(Pt).bytesPerElement:1,Qe=B.get(q).currentProgram.getUniforms();for(let dn=0;dn<Oe;dn++)Qe.setValue(w,"_gl_DrawID",dn),de.render(we[dn]/ie,Ct[dn])}else if(W.isInstancedMesh)de.renderInstances(Nt,be,W.count);else if(H.isInstancedBufferGeometry){const we=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Ct=Math.min(H.instanceCount,we);de.renderInstances(Nt,be,Ct)}else de.render(Nt,be)};function Bo(T,O,H,q){V!==null&&T.isNodeMaterial&&V.setObject(q,T),at===!0&&Rt.setState(T,H,!1),T.transparent===!0&&T.side===_n&&T.forceSinglePass===!1?(T.side=qe,T.needsUpdate=!0,Ur(T,O,q),T.side=ii,T.needsUpdate=!0,Ur(T,O,q),T.side=_n):Ur(T,O,q)}this.compile=function(T,O,H=null){H===null&&(H=T),V!==null&&V.renderStart(T,O,H),M=St.get(H),M.init(O),v.push(M),H.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),T!==H&&T.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),M.setupLights(),V!==null&&V.updateLights(M.state.lightsArray),lt=this.localClippingEnabled,at=Rt.init(this.clippingPlanes,lt),at===!0&&Rt.setGlobalState(this.clippingPlanes,O),V!==null&&Dt.render(M.state.shadowsArray,H,O);const q=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const Mt=W.material;if(Mt)if(Array.isArray(Mt))for(let wt=0;wt<Mt.length;wt++){const Tt=Mt[wt];Bo(Tt,H,O,W),q.add(Tt)}else Bo(Mt,H,O,W),q.add(Mt)}),M=v.pop(),V!==null&&V.renderEnd(),q},this.compileAsync=function(T,O,H=null){const q=this.compile(T,O,H);return new Promise(W=>{function Mt(){if(q.forEach(function(wt){const Pt=B.get(wt).currentProgram;(Pt===void 0||Pt.isReady())&&q.delete(wt)}),q.size===0){W(T);return}setTimeout(Mt,10)}xt.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let _s=null;function Au(T){_s&&_s(T)}function qo(){Qn.stop()}function Wo(){Qn.start()}const Qn=new uu;Qn.setAnimationLoop(Au),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(T){_s=T,Ot.setAnimationLoop(T),T===null?Qn.stop():Qn.start()},Ot.addEventListener("sessionstart",qo),Ot.addEventListener("sessionend",Wo),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;V!==null&&V.renderStart(T,O);const H=Ot.enabled===!0&&Ot.isPresenting===!0,q=_!==null&&(rt===null||H)&&_.begin(C,rt);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Ot.enabled===!0&&Ot.isPresenting===!0&&(_===null||_.isCompositing()===!1)&&(Ot.cameraAutoUpdate===!0&&Ot.updateCamera(O),O=Ot.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,O,rt),M=St.get(T,v.length),M.init(O),M.state.textureUnits=j.getTextureUnits(),v.push(M),ct.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),et.setFromProjectionMatrix(ct,gn,O.reversedDepth),lt=this.localClippingEnabled,at=Rt.init(this.clippingPlanes,lt),U=mt.get(T,R.length),U.init(),R.push(U),Ot.enabled===!0&&Ot.isPresenting===!0){const wt=C.xr.getDepthSensingMesh();wt!==null&&Es(wt,O,-1/0,C.sortObjects)}Es(T,O,0,C.sortObjects),U.finish(),V!==null&&V.updateLights(M.state.lightsArray),C.sortObjects===!0&&U.sort(bt,qt),it=Ot.enabled===!1||Ot.isPresenting===!1||Ot.hasDepthSensing()===!1,it&&zt.addToRenderList(U,T),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),at===!0&&Rt.beginShadows();const W=M.state.shadowsArray;if(Dt.render(W,T,O),at===!0&&Rt.endShadows(),(q&&_.hasRenderPass())===!1){const wt=U.opaque,Tt=U.transmissive;if(M.setupLights(),O.isArrayCamera){const Pt=O.cameras;if(Tt.length>0)for(let Lt=0,Qt=Pt.length;Lt<Qt;Lt++){const $t=Pt[Lt];zo(wt,Tt,T,$t)}it&&zt.render(T);for(let Lt=0,Qt=Pt.length;Lt<Qt;Lt++){const $t=Pt[Lt];Ho(U,T,$t,$t.viewport)}}else Tt.length>0&&zo(wt,Tt,T,O),it&&zt.render(T),Ho(U,T,O)}rt!==null&&G===0&&(j.updateMultisampleRenderTarget(rt),j.updateRenderTargetMipmap(rt)),q&&_.end(C),T.isScene===!0&&T.onAfterRender(C,T,O),Et.resetDefaultState(),J=-1,nt=null,v.pop(),v.length>0?(M=v[v.length-1],j.setTextureUnits(M.state.textureUnits),at===!0&&Rt.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,R.pop(),R.length>0?U=R[R.length-1]:U=null,V!==null&&V.renderEnd()};function Es(T,O,H,q){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)H=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLightProbeGrid)M.pushLightProbeGrid(T);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||T.intersectsFrustum(et)){q&&Bt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ct);const wt=$.update(T),Tt=T.material;Tt.visible&&U.push(T,wt,Tt,H,Bt.z,null,O)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||T.intersectsFrustum(et))){const wt=$.update(T),Tt=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Bt.copy(T.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Bt.copy(wt.boundingSphere.center)),Bt.applyMatrix4(T.matrixWorld).applyMatrix4(ct)),Array.isArray(Tt)){const Pt=wt.groups;for(let Lt=0,Qt=Pt.length;Lt<Qt;Lt++){const $t=Pt[Lt],Nt=Tt[$t.materialIndex];Nt&&Nt.visible&&U.push(T,wt,Nt,H,Bt.z,$t,O)}}else Tt.visible&&U.push(T,wt,Tt,H,Bt.z,null,O)}}const Mt=T.children;for(let wt=0,Tt=Mt.length;wt<Tt;wt++)Es(Mt[wt],O,H,q)}function Ho(T,O,H,q){const{opaque:W,transmissive:Mt,transparent:wt}=T;M.setupLightsView(H),at===!0&&Rt.setGlobalState(C.clippingPlanes,H),q&&x.viewport(Y.copy(q)),W.length>0&&Mr(W,O,H),Mt.length>0&&Mr(Mt,O,H),wt.length>0&&Mr(wt,O,H),x.buffers.depth.setTest(!0),x.buffers.depth.setMask(!0),x.buffers.color.setMask(!0),x.setPolygonOffset(!1)}function zo(T,O,H,q){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[q.id]===void 0){const Nt=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[q.id]=new je(1,1,{generateMipmaps:!0,type:Nt?tn:Je,minFilter:Gn,samples:Math.max(4,E.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ne.workingColorSpace})}const Mt=M.state.transmissionRenderTarget[q.id],wt=q.viewport||Y;Mt.setSize(wt.z*C.transmissionResolutionScale,wt.w*C.transmissionResolutionScale);const Tt=C.getRenderTarget(),Pt=C.getActiveCubeFace(),Lt=C.getActiveMipmapLevel();C.setRenderTarget(Mt),C.getClearColor(te),jt=C.getClearAlpha(),jt<1&&C.setClearColor(16777215,.5),C.clear(),it&&zt.render(H);const Qt=C.toneMapping;C.toneMapping=Sn;const $t=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),M.setupLightsView(q),at===!0&&Rt.setGlobalState(C.clippingPlanes,q),Mr(T,H,q),j.updateMultisampleRenderTarget(Mt),j.updateRenderTargetMipmap(Mt),xt.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let oe=0,be=O.length;oe<be;oe++){const ge=O[oe],{object:de,geometry:we,material:Ct,group:Oe}=ge;if(Ct.side===_n&&de.layers.test(q.layers)){const ie=Ct.side;Ct.side=qe,Ct.needsUpdate=!0,Go(de,H,q,we,Ct,Oe),Ct.side=ie,Ct.needsUpdate=!0,Nt=!0}}Nt===!0&&(j.updateMultisampleRenderTarget(Mt),j.updateRenderTargetMipmap(Mt))}C.setRenderTarget(Tt,Pt,Lt),C.setClearColor(te,jt),$t!==void 0&&(q.viewport=$t),C.toneMapping=Qt}function Mr(T,O,H){const q=O.isScene===!0?O.overrideMaterial:null;for(let W=0,Mt=T.length;W<Mt;W++){const wt=T[W],{object:Tt,geometry:Pt,group:Lt}=wt;let Qt=wt.material;Qt.allowOverride===!0&&q!==null&&(Qt=q),Tt.layers.test(H.layers)&&Go(Tt,O,H,Pt,Qt,Lt)}}function Go(T,O,H,q,W,Mt){V!==null&&W.isNodeMaterial&&V.setObject(T,W),T.onBeforeRender(C,O,H,q,W,Mt),T.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(C,O,H,q,T,Mt),W.transparent===!0&&W.side===_n&&W.forceSinglePass===!1?(W.side=qe,W.needsUpdate=!0,C.renderBufferDirect(H,O,q,W,T,Mt),W.side=ii,W.needsUpdate=!0,C.renderBufferDirect(H,O,q,W,T,Mt),W.side=_n):C.renderBufferDirect(H,O,q,W,T,Mt),T.onAfterRender(C,O,H,q,W,Mt)}function Ur(T,O,H){O.isScene!==!0&&(O=L);const q=B.get(T),W=M.state.lights,Mt=M.state.shadowsArray,wt=W.state.version,Tt=gt.getParameters(T,W.state,Mt,O,H,M.state.lightProbeGridArray),Pt=gt.getProgramCacheKey(Tt);let Lt=q.programs;q.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,q.fog=O.fog;const Qt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;q.envMap=ht.get(T.envMap||q.environment,Qt),q.envMapRotation=q.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Lt===void 0&&(T.addEventListener("dispose",hn),Lt=new Map,q.programs=Lt);let $t=Lt.get(Pt);if($t!==void 0){if(q.currentProgram===$t&&q.lightsStateVersion===wt)return Xo(T,Tt),$t}else Tt.uniforms=gt.getUniforms(T),V!==null&&T.isNodeMaterial&&V.build(T,H,Tt),T.onBeforeCompile(Tt,C),$t=gt.acquireProgram(Tt,Pt),Lt.set(Pt,$t),q.uniforms=Tt.uniforms;const Nt=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Nt.clippingPlanes=Rt.uniform),Xo(T,Tt),q.needsLights=_u(T),q.lightsStateVersion=wt,q.needsLights&&(Nt.ambientLightColor.value=W.state.ambient,Nt.lightProbe.value=W.state.probe,Nt.sunLights.value=W.state.sun,Nt.sunLightShadows.value=W.state.sunShadow,Nt.directionalLights.value=W.state.directional,Nt.directionalLightShadows.value=W.state.directionalShadow,Nt.spotLights.value=W.state.spot,Nt.spotLightShadows.value=W.state.spotShadow,Nt.rectAreaLights.value=W.state.rectArea,Nt.ltc_1.value=W.state.rectAreaLTC1,Nt.ltc_2.value=W.state.rectAreaLTC2,Nt.pointLights.value=W.state.point,Nt.pointLightShadows.value=W.state.pointShadow,Nt.hemisphereLights.value=W.state.hemi,Nt.sunShadowMatrix.value=W.state.sunShadowMatrix,Nt.sunShadowCascade.value=W.state.sunShadowCascade,Nt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Nt.spotLightMatrix.value=W.state.spotLightMatrix,Nt.spotLightMap.value=W.state.spotLightMap,Nt.pointShadowMatrix.value=W.state.pointShadowMatrix),q.lightProbeGrid=M.state.lightProbeGridArray.length>0,q.currentProgram=$t,q.uniformsList=null,$t}function Jo(T){if(T.uniformsList===null){const O=T.currentProgram.getUniforms();T.uniformsList=ls.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function Xo(T,O){const H=B.get(T);H.outputColorSpace=O.outputColorSpace,H.batching=O.batching,H.batchingColor=O.batchingColor,H.instancing=O.instancing,H.instancingColor=O.instancingColor,H.instancingMorph=O.instancingMorph,H.skinning=O.skinning,H.morphTargets=O.morphTargets,H.morphNormals=O.morphNormals,H.morphColors=O.morphColors,H.morphTargetsCount=O.morphTargetsCount,H.numClippingPlanes=O.numClippingPlanes,H.numIntersection=O.numClipIntersection,H.vertexAlphas=O.vertexAlphas,H.vertexTangents=O.vertexTangents,H.toneMapping=O.toneMapping}function Tu(T,O){if(T.length===0)return null;if(T.length===1)return T[0].texture!==null?T[0]:null;S.setFromMatrixPosition(O.matrixWorld);for(let H=0,q=T.length;H<q;H++){const W=T[H];if(W.texture!==null&&W.boundingBox.containsPoint(S))return W}return null}function Mu(T,O,H,q,W){O.isScene!==!0&&(O=L),j.resetTextureUnits();const Mt=O.fog,wt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?O.environment:null,Tt=rt===null?C.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:ne.workingColorSpace,Pt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Lt=ht.get(q.envMap||wt,Pt),Qt=q.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,$t=!!H.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Nt=!!H.morphAttributes.position,oe=!!H.morphAttributes.normal,be=!!H.morphAttributes.color;let ge=Sn;q.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(ge=C.toneMapping);const de=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,we=de!==void 0?de.length:0,Ct=B.get(q),Oe=M.state.lights;if(at===!0&&(lt===!0||T!==nt)){const pe=T===nt&&q.id===J;Rt.setState(q,T,pe)}let ie=!1;q.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==Oe.state.version||Ct.outputColorSpace!==Tt||W.isBatchedMesh&&Ct.batching===!1||!W.isBatchedMesh&&Ct.batching===!0||W.isBatchedMesh&&Ct.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ct.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ct.instancing===!1||!W.isInstancedMesh&&Ct.instancing===!0||W.isSkinnedMesh&&Ct.skinning===!1||!W.isSkinnedMesh&&Ct.skinning===!0||W.isInstancedMesh&&Ct.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ct.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ct.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ct.instancingMorph===!1&&W.morphTexture!==null||Ct.envMap!==Lt||q.fog===!0&&Ct.fog!==Mt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==Rt.numPlanes||Ct.numIntersection!==Rt.numIntersection)||Ct.vertexAlphas!==Qt||Ct.vertexTangents!==$t||Ct.morphTargets!==Nt||Ct.morphNormals!==oe||Ct.morphColors!==be||Ct.toneMapping!==ge||Ct.morphTargetsCount!==we||!!Ct.lightProbeGrid!=M.state.lightProbeGridArray.length>0)&&(ie=!0):(ie=!0,Ct.__version=q.version);let Qe=Ct.currentProgram;ie===!0&&(Qe=Ur(q,O,W),V&&q.isNodeMaterial&&V.onUpdateProgram(q,Qe,Ct));let dn=!1,Ln=!1,ci=!1;const he=Qe.getUniforms(),ve=Ct.uniforms;if(x.useProgram(Qe.program)&&(dn=!0,Ln=!0,ci=!0),q.id!==J&&(J=q.id,Ln=!0),Ct.needsLights){const pe=Tu(M.state.lightProbeGridArray,W);Ct.lightProbeGrid!==pe&&(Ct.lightProbeGrid=pe,Ln=!0)}if(dn||nt!==T){x.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),he.setValue(w,"projectionMatrix",T.projectionMatrix),he.setValue(w,"viewMatrix",T.matrixWorldInverse);const Dn=he.map.cameraPosition;Dn!==void 0&&Dn.setValue(w,pt.setFromMatrixPosition(T.matrixWorld)),E.logarithmicDepthBuffer&&he.setValue(w,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&he.setValue(w,"isOrthographic",T.isOrthographicCamera===!0),nt!==T&&(nt=T,Ln=!0,ci=!0)}if(Ct.needsLights&&(Oe.state.sunShadowMap.length>0&&he.setValue(w,"sunShadowMap",Oe.state.sunShadowMap,j),Oe.state.directionalShadowMap.length>0&&he.setValue(w,"directionalShadowMap",Oe.state.directionalShadowMap,j),Oe.state.spotShadowMap.length>0&&he.setValue(w,"spotShadowMap",Oe.state.spotShadowMap,j),Oe.state.pointShadowMap.length>0&&he.setValue(w,"pointShadowMap",Oe.state.pointShadowMap,j)),W.isSkinnedMesh){he.setOptional(w,W,"bindMatrix"),he.setOptional(w,W,"bindMatrixInverse");const pe=W.skeleton;pe&&(pe.boneTexture===null&&pe.computeBoneTexture(),he.setValue(w,"boneTexture",pe.boneTexture,j))}W.isBatchedMesh&&(he.setOptional(w,W,"batchingTexture"),he.setValue(w,"batchingTexture",W._matricesTexture,j),he.setOptional(w,W,"batchingIdTexture"),he.setValue(w,"batchingIdTexture",W._indirectTexture,j),he.setOptional(w,W,"batchingColorTexture"),W._colorsTexture!==null&&he.setValue(w,"batchingColorTexture",W._colorsTexture,j));const Vn=H.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&I.update(W,H,Qe),(Ln||Ct.receiveShadow!==W.receiveShadow)&&(Ct.receiveShadow=W.receiveShadow,he.setValue(w,"receiveShadow",W.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&O.environment!==null&&(ve.envMapIntensity.value=O.environmentIntensity),ve.dfgLUT!==void 0&&(ve.dfgLUT.value=gS()),Ln){if(he.setValue(w,"toneMappingExposure",C.toneMappingExposure),Ct.needsLights&&Uu(ve,ci),Mt&&q.fog===!0&&Ft.refreshFogUniforms(ve,Mt),Ft.refreshMaterialUniforms(ve,q,Z,X,M.state.transmissionRenderTarget[T.id]),Ct.needsLights&&Ct.lightProbeGrid){const pe=Ct.lightProbeGrid;ve.probesSH.value=pe.texture,ve.probesMin.value.copy(pe.boundingBox.min),ve.probesMax.value.copy(pe.boundingBox.max),ve.probesResolution.value.copy(pe.resolution)}ls.upload(w,Jo(Ct),ve,j)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ls.upload(w,Jo(Ct),ve,j),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&he.setValue(w,"center",W.center),he.setValue(w,"modelViewMatrix",W.modelViewMatrix),he.setValue(w,"normalMatrix",W.normalMatrix),he.setValue(w,"modelMatrix",W.matrixWorld),q.uniformsGroups!==void 0){const pe=q.uniformsGroups;for(let Dn=0,ui=pe.length;Dn<ui;Dn++){const Qo=pe[Dn];st.update(Qo,Qe),st.bind(Qo,Qe)}}return Qe}function Uu(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function _u(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return rt},this.setRenderTargetTextures=function(T,O,H){const q=B.get(T);q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),B.get(T.texture).__webglTexture=O,B.get(T.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:H,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){const H=B.get(T);H.__webglFramebuffer=O,H.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,H=0){rt=T,z=O,G=H;let q=null,W=!1,Mt=!1;if(T){const Tt=B.get(T);if(Tt.__useDefaultFramebuffer!==void 0){x.bindFramebuffer(w.FRAMEBUFFER,Tt.__webglFramebuffer),Y.copy(T.viewport),It.copy(T.scissor),Ut=T.scissorTest,x.viewport(Y),x.scissor(It),x.setScissorTest(Ut),J=-1;return}else if(Tt.__webglFramebuffer===void 0)j.setupRenderTarget(T);else if(Tt.__hasExternalTextures)j.rebindTextures(T,B.get(T.texture).__webglTexture,B.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Qt=T.depthTexture;if(Tt.__boundDepthTexture!==Qt){if(Qt!==null&&B.has(Qt)&&(T.width!==Qt.image.width||T.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");j.setupDepthRenderbuffer(T)}}const Pt=T.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(Mt=!0);const Lt=B.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Lt[O])?q=Lt[O][H]:q=Lt[O],W=!0):T.samples>0&&j.useMultisampledRTT(T)===!1?q=B.get(T).__webglMultisampledFramebuffer:Array.isArray(Lt)?q=Lt[H]:q=Lt,Y.copy(T.viewport),It.copy(T.scissor),Ut=T.scissorTest}else Y.copy(_t).multiplyScalar(Z).floor(),It.copy(Kt).multiplyScalar(Z).floor(),Ut=re;if(H!==0&&(q=k),x.bindFramebuffer(w.FRAMEBUFFER,q)&&x.drawBuffers(T,q),x.viewport(Y),x.scissor(It),x.setScissorTest(Ut),W){const Tt=B.get(T.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+O,Tt.__webglTexture,H)}else if(Mt){const Tt=O;for(let Pt=0;Pt<T.textures.length;Pt++){const Lt=B.get(T.textures[Pt]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+Pt,Lt.__webglTexture,H,Tt)}}else if(T!==null&&H!==0){const Tt=B.get(T.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Tt.__webglTexture,H)}J=-1};function jo(T){const O=B.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=E.textureFormatReadable(T.format),O.__typeReadable=E.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,H,q,W,Mt,wt,Tt=0){if(!(T&&T.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=B.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&wt!==void 0&&(Pt=Pt[wt]),Pt){x.bindFramebuffer(w.FRAMEBUFFER,Pt);try{const Lt=T.textures[Tt],Qt=Lt.format,$t=Lt.type;T.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+Tt);const Nt=jo(Lt);if(Nt.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Nt.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-q&&H>=0&&H<=T.height-W&&w.readPixels(O,H,q,W,yt.convert(Qt),yt.convert($t),Mt)}finally{const Lt=rt!==null?B.get(rt).__webglFramebuffer:null;x.bindFramebuffer(w.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(T,O,H,q,W,Mt,wt,Tt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=B.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&wt!==void 0&&(Pt=Pt[wt]),Pt)if(O>=0&&O<=T.width-q&&H>=0&&H<=T.height-W){x.bindFramebuffer(w.FRAMEBUFFER,Pt);const Lt=T.textures[Tt],Qt=Lt.format,$t=Lt.type;T.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+Tt);const Nt=jo(Lt);if(Nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const oe=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,oe),w.bufferData(w.PIXEL_PACK_BUFFER,Mt.byteLength,w.STREAM_READ),w.readPixels(O,H,q,W,yt.convert(Qt),yt.convert($t),0),w.bindBuffer(w.PIXEL_PACK_BUFFER,null);const be=rt!==null?B.get(rt).__webglFramebuffer:null;x.bindFramebuffer(w.FRAMEBUFFER,be);const ge=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await fh(w,ge,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,oe),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,Mt),w.bindBuffer(w.PIXEL_PACK_BUFFER,null),w.deleteBuffer(oe),w.deleteSync(ge),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,H=0){const q=Math.pow(2,-H),W=Math.floor(T.image.width*q),Mt=Math.floor(T.image.height*q),wt=O!==null?O.x:0,Tt=O!==null?O.y:0;j.setTexture2D(T,0),w.copyTexSubImage2D(w.TEXTURE_2D,H,0,0,wt,Tt,W,Mt),x.unbindTexture()},this.copyTextureToTexture=function(T,O,H=null,q=null,W=0,Mt=0){let wt,Tt,Pt,Lt,Qt,$t,Nt,oe,be;const ge=T.isCompressedTexture?T.mipmaps[Mt]:T.image;if(H!==null)wt=H.max.x-H.min.x,Tt=H.max.y-H.min.y,Pt=H.isBox3?H.max.z-H.min.z:1,Lt=H.min.x,Qt=H.min.y,$t=H.isBox3?H.min.z:0;else{const ve=Math.pow(2,-W);wt=Math.floor(ge.width*ve),Tt=Math.floor(ge.height*ve),T.isDataArrayTexture?Pt=ge.depth:T.isData3DTexture?Pt=Math.floor(ge.depth*ve):Pt=1,Lt=0,Qt=0,$t=0}q!==null?(Nt=q.x,oe=q.y,be=q.z):(Nt=0,oe=0,be=0);const de=yt.convert(O.format),we=yt.convert(O.type);let Ct;O.isData3DTexture?(j.setTexture3D(O,0),Ct=w.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(j.setTexture2DArray(O,0),Ct=w.TEXTURE_2D_ARRAY):(j.setTexture2D(O,0),Ct=w.TEXTURE_2D),x.activeTexture(w.TEXTURE0),x.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,O.flipY),x.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),x.pixelStorei(w.UNPACK_ALIGNMENT,O.unpackAlignment);const Oe=x.getParameter(w.UNPACK_ROW_LENGTH),ie=x.getParameter(w.UNPACK_IMAGE_HEIGHT),Qe=x.getParameter(w.UNPACK_SKIP_PIXELS),dn=x.getParameter(w.UNPACK_SKIP_ROWS),Ln=x.getParameter(w.UNPACK_SKIP_IMAGES);x.pixelStorei(w.UNPACK_ROW_LENGTH,ge.width),x.pixelStorei(w.UNPACK_IMAGE_HEIGHT,ge.height),x.pixelStorei(w.UNPACK_SKIP_PIXELS,Lt),x.pixelStorei(w.UNPACK_SKIP_ROWS,Qt),x.pixelStorei(w.UNPACK_SKIP_IMAGES,$t);const ci=T.isDataArrayTexture||T.isData3DTexture,he=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){const ve=B.get(T),Vn=B.get(O),pe=B.get(ve.__renderTarget),Dn=B.get(Vn.__renderTarget);x.bindFramebuffer(w.READ_FRAMEBUFFER,pe.__webglFramebuffer),x.bindFramebuffer(w.DRAW_FRAMEBUFFER,Dn.__webglFramebuffer);for(let ui=0;ui<Pt;ui++)ci&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,B.get(T).__webglTexture,W,$t+ui),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,B.get(O).__webglTexture,Mt,be+ui)),w.blitFramebuffer(Lt,Qt,wt,Tt,Nt,oe,wt,Tt,w.DEPTH_BUFFER_BIT,w.NEAREST);x.bindFramebuffer(w.READ_FRAMEBUFFER,null),x.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||B.has(T)){const ve=B.get(T),Vn=B.get(O);x.bindFramebuffer(w.READ_FRAMEBUFFER,F),x.bindFramebuffer(w.DRAW_FRAMEBUFFER,K);for(let pe=0;pe<Pt;pe++)ci?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,ve.__webglTexture,W,$t+pe):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,ve.__webglTexture,W),he?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Vn.__webglTexture,Mt,be+pe):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Vn.__webglTexture,Mt),W!==0?w.blitFramebuffer(Lt,Qt,wt,Tt,Nt,oe,wt,Tt,w.COLOR_BUFFER_BIT,w.NEAREST):he?w.copyTexSubImage3D(Ct,Mt,Nt,oe,be+pe,Lt,Qt,wt,Tt):w.copyTexSubImage2D(Ct,Mt,Nt,oe,Lt,Qt,wt,Tt);x.bindFramebuffer(w.READ_FRAMEBUFFER,null),x.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else he?T.isDataTexture||T.isData3DTexture?w.texSubImage3D(Ct,Mt,Nt,oe,be,wt,Tt,Pt,de,we,ge.data):O.isCompressedArrayTexture?w.compressedTexSubImage3D(Ct,Mt,Nt,oe,be,wt,Tt,Pt,de,ge.data):w.texSubImage3D(Ct,Mt,Nt,oe,be,wt,Tt,Pt,de,we,ge):T.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,Mt,Nt,oe,wt,Tt,de,we,ge.data):T.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,Mt,Nt,oe,ge.width,ge.height,de,ge.data):w.texSubImage2D(w.TEXTURE_2D,Mt,Nt,oe,wt,Tt,de,we,ge);x.pixelStorei(w.UNPACK_ROW_LENGTH,Oe),x.pixelStorei(w.UNPACK_IMAGE_HEIGHT,ie),x.pixelStorei(w.UNPACK_SKIP_PIXELS,Qe),x.pixelStorei(w.UNPACK_SKIP_ROWS,dn),x.pixelStorei(w.UNPACK_SKIP_IMAGES,Ln),Mt===0&&O.generateMipmaps&&w.generateMipmap(Ct),x.unbindTexture()},this.initRenderTarget=function(T){B.get(T).__webglFramebuffer===void 0&&j.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?j.setTextureCube(T,0):T.isData3DTexture?j.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?j.setTexture2DArray(T,0):j.setTexture2D(T,0),x.unbindTexture()},this.resetState=function(){z=0,G=0,rt=null,x.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}}const xS=new Ki(-1,1,1,-1,0,1);class vS extends ye{constructor(){super(),this.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Yt([0,2,0,0,2,0],2))}}const yS=new vS;class bS{constructor(t){this._mesh=new me(yS,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,xS)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}const dc=`
  varying vec2 coord;
  void main() {
    coord=uv;
    gl_Position=vec4(position.xy,0.,1.);
  }`,AS=`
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
  }`,TS=`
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
  }`;function MS(i){if(!i.extensions.has("EXT_color_buffer_float"))return null;const t=i.getContext(),e=t.getInternalformatParameter(t.RENDERBUFFER,t.RGBA16F,t.SAMPLES),n=new je(1,1,{type:tn,samples:e.includes(4)?4:0,depthTexture:new Li(1,1,cn)}),r=new je(1,1,{type:tn,depthBuffer:!1,generateMipmaps:!0,minFilter:Gn}),s=new ot,a={value:new ot},o={value:n.texture},l={value:new se},c={value:1},u=new We({vertexShader:dc,fragmentShader:AS,uniforms:{radiance:o,texel:a},toneMapped:!1,depthTest:!1,depthWrite:!1}),d=new We({vertexShader:dc,fragmentShader:TS,uniforms:{radiance:o,texel:a,unproject:l,softness:c,lightField:{value:r.texture},viewDepth:{value:n.depthTexture}},depthTest:!1,depthWrite:!1}),h=new bS(u);function f(g,b){i.getDrawingBufferSize(s);const m=Math.min(1,Math.sqrt(18e5/(s.x*s.y))),p=Math.max(1,Math.round(s.x*m)),A=Math.max(1,Math.round(s.y*m));n.setSize(p,A),r.setSize(Math.ceil(p/4),Math.ceil(A/4)),a.value.set(1/p,1/A),c.value=Math.min(1.9,Math.max(.65,p/930)),l.value.copy(b.projectionMatrixInverse);const y=i.getRenderTarget();try{i.setRenderTarget(n),i.render(g,b),i.setRenderTarget(r),h.material=u,h.render(i)}finally{i.setRenderTarget(y)}h.material=d,h.render(i)}return{render:f,dispose(){h.dispose(),u.dispose(),d.dispose(),r.dispose(),n.dispose()}}}function US(i){const t=new Jn,e=[],n=[],r=new ki({color:3426394,roughness:.31,metalness:.55}),s=new ki({color:9217979,metalness:.84,roughness:.22});n.push(r,s);const a=new No([[.53,-.104],[.584,-.102],[.598,-.09],[.601,-.075],[.601,-.014],[.598,-.005],[.58,0]].map(([u,d])=>new ot(u,d)),100),o=new As(.596,.003,8,100),l=new Eo(.599,100,0,Math.PI*2);for(const[u,d]of i.children.entries()){const h=new Jn,f=d.getWorldPosition(new P);h.position.set(f.x,-.602,f.z),h.rotation.x=.126;const g=new me(a,r),b=new me(o,s);b.position.y=-.003,b.rotation.x=-Math.PI/2;const m=new We({uniforms:{alpha:{value:1},aspect:{value:u?1:1.38}},vertexShader:`varying vec2 p;
        void main(){ p=position.xy/.6; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 p; uniform float aspect; uniform float alpha;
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
        }`});n.push(m);const p=new me(l,m);p.rotation.x=-Math.PI/2,h.add(g,b,p),t.add(h),e.push({object:d,text:u?"真核细胞 · 动物细胞":"原核细胞 · 细菌",point:new P(f.x,.605,f.z)})}for(const u of n)u.transparent=!0;function c(u){t.visible=u>0;for(const d of n)d instanceof We?d.uniforms.alpha.value=u:d.opacity=u}return{stands:t,labels:e,setFade:c,dispose(){t.removeFromParent();for(const u of[l,o,a,...n])u.dispose()}}}const _S={membrane:[10,.127,.58,.47],head:[20,.058,.28,.77],protein:[15,.116,.49,.32],tissue:[11,.119,.46,.23],sugar:[32,.077,.28,.54],chain:[29,.06,.16,.3]},ES=`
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
float bioNoise(vec3 q){return bioSample(q).w;}`,RS=`
varying vec3 bioPosition;
uniform mat3 normalMatrix;
uniform vec4 uBioProfile;
// optical depth, scattering, wetness, transmission through the core
uniform vec4 uBioMedium;
${ES}
`,CS=`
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
`,wS=`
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
`,PS={head:[.77,.62,.62,.19],protein:[1.22,.51,.82,.05],tissue:[1.27,.4,.69,.08],sugar:[.64,.67,.53,.14],chain:[.78,.32,.48,.04],membrane:[.79,.48,.96,.12]};function Ux(i,t){const e=t==="head"||t==="sugar"?"#define BIO_POLAR":t==="membrane"?"#define BIO_SHEET":"";return i.customProgramCacheKey=()=>"atlas-bio-3-"+e,i.onBeforeCompile=n=>{n.uniforms.uBioProfile={value:new Se(..._S[t])},n.uniforms.uBioMedium={value:new Se(...PS[t])},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 bioPosition;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        bioPosition=position;
        #ifdef USE_INSTANCING
          bioPosition=(instanceMatrix*vec4(position,1.)).xyz;
        #endif`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+e+`
`+RS).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+CS).replace("#include <opaque_fragment>",wS+`
#include <opaque_fragment>`)},i}function NS(i){const t=i.clone();return t.onBeforeCompile=i.onBeforeCompile,t.customProgramCacheKey=i.customProgramCacheKey,t}const fc={type:"change"},Vo={type:"start"},xu={type:"end"},ns=new yr,pc=new Un,FS=Math.cos(70*Ye.DEG2RAD),Te=new P,ke=2*Math.PI,ue={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ua=1e-6;class IS extends vf{constructor(t,e=null){super(t,e),this.state=ue.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Pn.ROTATE,MIDDLE:Pn.DOLLY,RIGHT:Pn.PAN},this.touches={ONE:Rn.ROTATE,TWO:Rn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new $e,this._lastTargetPosition=new P,this._quat=new $e().setFromUnitVectors(t.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Wl,this._sphericalDelta=new Wl,this._scale=1,this._panOffset=new P,this._rotateStart=new ot,this._rotateEnd=new ot,this._rotateDelta=new ot,this._panStart=new ot,this._panEnd=new ot,this._panDelta=new ot,this._dollyStart=new ot,this._dollyEnd=new ot,this._dollyDelta=new ot,this._dollyDirection=new P,this._mouse=new ot,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=LS.bind(this),this._onPointerDown=OS.bind(this),this._onPointerUp=VS.bind(this),this._onContextMenu=HS.bind(this),this._onMouseWheel=KS.bind(this),this._onKeyDown=BS.bind(this),this._onTouchStart=qS.bind(this),this._onTouchMove=WS.bind(this),this._onMouseDown=DS.bind(this),this._onMouseMove=kS.bind(this),this._interceptControlDown=zS.bind(this),this._interceptControlUp=GS.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ue.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();const t=this.domElement.getRootNode();t.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),t.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(fc),this.update(),this.state=ue.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){const e=this.object.position;Te.copy(e).sub(this.target),Te.applyQuaternion(this._quat),this._spherical.setFromVector3(Te),this.autoRotate&&this.state===ue.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=ke:n>Math.PI&&(n-=ke),r<-Math.PI?r+=ke:r>Math.PI&&(r-=ke),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Te.setFromSpherical(this._spherical),Te.applyQuaternion(this._quatInverse),e.copy(this.target).add(Te),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Te.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const o=new P(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new P(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Te.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(ns.origin.copy(this.object.position),ns.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ns.direction))<FS?this.object.lookAt(this.target):(pc.setFromNormalAndCoplanarPoint(this.object.up,this.target),ns.intersectPlane(pc,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>ua||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ua||this._lastTargetPosition.distanceToSquared(this.target)>ua?(this.dispatchEvent(fc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ke/60*this.autoRotateSpeed*t:ke/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Te.setFromMatrixColumn(e,0),Te.multiplyScalar(-t),this._panOffset.add(Te)}_panUp(t,e){this.screenSpacePanning===!0?Te.setFromMatrixColumn(e,1):(Te.setFromMatrixColumn(e,0),Te.crossVectors(this.object.up,Te)),Te.multiplyScalar(t),this._panOffset.add(Te)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;Te.copy(r).sub(this.target);let s=Te.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),r=t-n.left,s=e-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(ke*this._rotateDelta.x/e.clientHeight),this._rotateUp(ke*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(ke*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-ke*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(ke*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-ke*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panStart.set(n,r)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),r=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(ke*this._rotateDelta.x/e.clientHeight),this._rotateUp(ke*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ot,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function OS(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function LS(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function VS(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(xu),this.state=ue.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function DS(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Pn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ue.DOLLY;break;case Pn.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ue.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ue.ROTATE}break;case Pn.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ue.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ue.PAN}break;default:this.state=ue.NONE}this.state!==ue.NONE&&this.dispatchEvent(Vo)}function kS(i){switch(this.state){case ue.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ue.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ue.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function KS(i){this.enabled===!1||this.enableZoom===!1||this.state!==ue.NONE||(i.preventDefault(),this.dispatchEvent(Vo),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(xu))}function BS(i){this.enabled!==!1&&this._handleKeyDown(i)}function qS(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Rn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ue.TOUCH_ROTATE;break;case Rn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ue.TOUCH_PAN;break;default:this.state=ue.NONE}break;case 2:switch(this.touches.TWO){case Rn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ue.TOUCH_DOLLY_PAN;break;case Rn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ue.TOUCH_DOLLY_ROTATE;break;default:this.state=ue.NONE}break;default:this.state=ue.NONE}this.state!==ue.NONE&&this.dispatchEvent(Vo)}function WS(i){switch(this._trackPointer(i),this.state){case ue.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ue.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ue.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ue.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ue.NONE}}function HS(i){this.enabled!==!1&&i.preventDefault()}function zS(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function GS(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function JS(i,t){const e=new Vc;e.background=new Xt(1055022);const n=(a,o,l,c,u,d,h)=>{const f=new me(new Ar(c,u),new Mo({color:new Xt(d).multiplyScalar(h),toneMapped:!1}));f.position.set(a,o,l),f.lookAt(0,0,0),e.add(f)};n(-3.8,5.8,3.4,6.4,1.38,16772569,12),n(5.6,1.8,2,1.16,4.4,11658495,8.1),n(-5.2,.5,-3.3,1.1,5,9945087,8),n(.2,4,-5.5,7,1.45,13037311,11),n(.8,-4,2,5,.75,13479423,2.8),n(-3.6,1.9,-4.2,4.55,.46,16755656,11),n(-3.3,2.3,4.9,1.08,.34,15924479,13),n(4,-1.5,-4.6,3.5,.41,16759498,7);const r=new io(i),s=r.fromScene(e,.025);for(const a of e.children)a instanceof me&&(a.geometry.dispose(),a.material.dispose());return r.dispose(),t.environment=s.texture,t.environmentIntensity=.44,s}function XS(i,t,e=!0){const n=JS(i,t);t.add(new $d(14808063,7821193,.25));const r=new $r(16773861,2.04);r.position.set(-5.9,7.1,4.8),e&&(r.castShadow=!0,r.shadow.mapSize.set(1024,1024),r.shadow.intensity=.86,r.shadow.radius=2,r.shadow.normalBias=.005,r.shadow.bias=-24e-5,Object.assign(r.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.1,far:24}),r.shadow.camera.updateProjectionMatrix()),t.add(r);const s=new $r(10475007,.44);s.position.set(6,1,4);const a=new $r(10082047,3.08);a.position.set(2.5,3,-5);const o=new $r(16746674,.65);return o.position.set(-3,-3,-2),t.add(s,a,o),n}function jS(i){i.traverse(t=>{if(!(!(t instanceof me)||!t.material||Array.isArray(t.material))){if(t.material.transparent){t.material.depthWrite=!1,t.receiveShadow=t.material instanceof ki&&t.material.opacity>.3;return}t.castShadow=t.receiveShadow=t.material instanceof ki}})}const ao=[{name:"细胞核、未破碎细胞和大碎片",color:12162031},{name:"线粒体、溶酶体和过氧化物酶体",color:16754016},{name:"微粒体（膜碎片形成的小囊泡）",color:5820099},{name:"游离核糖体",color:16240233},{name:"胞质溶胶中的可溶性蛋白和小分子",color:9160959}],QS=["低速","中速","高速","超高速"],ZS=QS.map((i,t)=>({start:t*6,label:"第"+["一","二","三","四"][t]+"轮",title:i+"离心",rows:[["本轮样品",t?"上一轮转移来的上清液":"动物细胞匀浆"],["沉淀富集",ao[t].name],[t===3?"最终上清液":"上清液 → 下一轮",ao.slice(t+1).map(e=>e.name).join("；")]]})),Do={centrifugation:{duration:24,stages:ZS},cytoskeleton:{duration:16,stages:[{start:0,label:"组装",title:"正端逐步延长",rows:[["看右端","青色标记跟随正端。深、浅蓝两个小球是一对 α/β 微管蛋白，二聚体接到原丝末端，管壁随之延长。"]]},{start:7,label:"帽消退",title:"末端失去稳定",rows:[["看青色标记","新二聚体的补充放缓，β 微管蛋白上的 GTP 水解。稳定帽逐渐消退，此时微管仍接近最长。"]]},{start:9,label:"解聚",title:"原丝外翻，正端回缩",rows:[["看同一端","失去稳定帽后，末端原丝向外弯曲，二聚体从末端脱落。左侧参照段留在原位。"]]},{start:14,label:"解聚后",title:"比较微管长度",rows:[["看右端和周围","管壁回缩，游离二聚体回到周围。重新播放可对照同一根微管的生长与缩短。"]]}]}};function YS(i,t){return i.stages.findLast(e=>t>=e.start)||i.stages[0]}function $S(i){const t=i%6;return i>=22?"保留最终上清液":t<2.7?"颗粒沉降":t<4?"观察管底沉淀":"保留沉淀，转移上清液"}function tx(i,t,e){const n=document.createElement("section"),r=n.attachShadow({mode:"open"});r.innerHTML=`<style>
    :host{display:block;color:#e7f3f5;font:14px/1.5 system-ui,"Microsoft YaHei",sans-serif}
    :host([hidden]){display:none}article{padding:12px 14px;border:1px solid #3b5967;border-radius:9px;background:#0b202bf2}
    nav{display:flex;gap:5px;flex-wrap:wrap}button{border:1px solid #476573;background:#0f2936;color:#c8e0e6;padding:4px 8px;border-radius:5px;cursor:pointer;font:inherit}
    button[aria-current=step]{background:#1d4651;color:#c2fff6;border-color:#79d5c7}
    h2{font-size:16px;margin:9px 0 5px}dl{margin:0}dt{font-size:12px;color:#94d7c9;margin-top:4px}dd{margin:0}
  </style><article><nav aria-label="教学阶段"></nav><h2></h2><dl></dl></article>`,i.append(n);const s=r.querySelector("nav"),a=r.querySelector("h2"),o=r.querySelector("dl"),l=t.stages.map(h=>{const f=document.createElement("button");return f.type="button",f.textContent=h.label,f.onclick=()=>e(h.start),s.append(f),f});let c;const u=t.stages[0].label==="第一轮";function d(h){const f=YS(t,h),g=f.title+(u?" · "+$S(h):"");if(a.textContent!==g&&(a.textContent=g),f!==c){c=f,l.forEach((b,m)=>b.setAttribute("aria-current",t.stages[m]===f?"step":"false")),o.replaceChildren();for(const[b,m]of f.rows){const p=document.createElement("dt"),A=document.createElement("dd");if(p.textContent=b,u&&b!=="本轮样品")for(const y of ao.filter(S=>m.includes(S.name))){const S=document.createElement("div"),U=document.createElement("span");U.style.cssText="display:inline-block;width:.6em;height:.6em;margin-right:.45em;border-radius:50%;background:#"+y.color.toString(16).padStart(6,"0"),S.append(U,y.name),A.append(S)}else A.textContent=m;o.append(p,A)}}}return d(0),{panel:n,update:d}}const ex=(function(){const t=typeof document<"u"&&document.createElement("link").relList;return t&&t.supports&&t.supports("modulepreload")?"modulepreload":"preload"})(),nx=function(i,t){return new URL(i,t).href},mc={},Ke=function(t,e,n){let r=Promise.resolve();if(e&&e.length>0){let c=function(u){return Promise.all(u.map(d=>Promise.resolve(d).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");r=c(e.map(u=>{if(u=nx(u,n),u in mc)return;mc[u]=!0;const d=u.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(n)for(let g=a.length-1;g>=0;g--){const b=a[g];if(b.href===u&&(!d||b.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${h}`))return;const f=document.createElement("link");if(f.rel=d?"stylesheet":ex,d||(f.as="script"),f.crossOrigin="",f.href=u,l&&f.setAttribute("nonce",l),document.head.appendChild(f),d)return new Promise((g,b)=>{f.addEventListener("load",g),f.addEventListener("error",()=>b(new Error(`Unable to preload CSS for ${u}`)))})}))}function s(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return r.then(a=>{for(const o of a||[])o.status==="rejected"&&s(o.reason);return t().catch(s)})},ix=[{id:"prokaryote-eukaryote",no:"01",title:"原核细胞 / 真核细胞",en:"TWO ARCHITECTURES OF LIFE",book:0,sections:["第二节"],accent:"#7ff7e4",summary:"细菌的 DNA 集中在拟核区，周围没有核膜。动物细胞的染色质位于核膜内，线粒体内可见折叠的嵴。两类细胞都有细胞膜和核糖体。",points:["原核细胞没有核膜，DNA 集中在拟核区","真核细胞以核膜、内膜系统和细胞骨架组织区室","核糖体、膜和能量代谢是两者共享的底层机制","细胞壁、荚膜和菌毛构成原核细胞的界面与附着结构"]},{id:"membrane-mosaic",no:"02",title:"细胞质膜的流动镶嵌",en:"A LIQUID MOSAIC",book:2,sections:["第一节","第二节"],accent:"#65e6d8",summary:"膜不是一堵墙，而是一片二维流体：脂质提供流动性，蛋白质提供功能，糖链朝向外侧形成识别层。",points:["磷脂亲水头朝向两侧水相，疏水尾相向埋在膜内","整合膜蛋白穿越脂双层，外周膜蛋白附着在表面","人鼠细胞融合后，原先分居两侧的膜蛋白标记逐渐混合，说明部分膜蛋白可以沿膜侧向移动","磷脂酰丝氨酸主要位于内叶，脂质可侧向扩散但很少自发翻转"]},{id:"transport",no:"03",title:"跨膜运输：通道与泵",en:"CHANNELS, CARRIERS & PUMPS",book:3,sections:["第一节","第二节"],accent:"#8dd7ff",summary:"通道让离子顺梯度快速通过，泵用 ATP 逆梯度建立并维持电化学梯度；两者共同塑造膜电位与次级运输。",points:["通道蛋白形成亲水孔道，离子的净移动方向取决于浓度差和膜电位","钠钾泵利用 ATP 改变朝向，把离子逆电化学梯度转运","神经元的动作电位依靠离子通道迅速开闭，持续工作的钠钾泵维持这些通道所利用的离子梯度","每个循环泵出 3 个 Na⁺、泵入 2 个 K⁺，消耗 1 个 ATP，净移出一个正电荷"]},{id:"endomembrane",no:"04",title:"内膜系统与膜泡运输",en:"THE SECRETORY RIVER",book:4,sections:["第二节"],maps:[{book:4,sections:["第二节"]},{book:5,sections:["第一节","第二节"]}],accent:"#ffb27a",summary:"内质网、高尔基体和溶酶体通过膜泡连成一条动态河流：蛋白质在 ER 合成，在高尔基体修饰分选，最终抵达溶酶体或细胞外。",points:["粗面 ER 合成并初步折叠分泌蛋白和膜蛋白","高尔基体由弯曲扁平膜囊堆叠而成，参与糖基化、分选与包装","COPII/COPI、Rab 与 SNARE 保证膜泡定向运输和融合"]},{id:"mito-chloro",no:"05",title:"线粒体 / 叶绿体",en:"TWO ENERGY CONVERTERS",book:6,sections:["第一节","第二节","第三节"],accent:"#ffb36b",summary:"线粒体把化学能转成质子梯度，叶绿体把光能转成化学能；两者都用膜上的电子传递链和 ATP 合酶完成能量转换。",points:["线粒体内膜折叠成嵴，扩大氧化磷酸化面积","叶绿体类囊体堆叠成基粒，承载光反应","H⁺ 经 F₀F₁ ATP 合酶回流，驱动 ADP + Pi → ATP","F₁ 中央轴旋转驱动催化位点依次改变构象，α₃β₃ 头部由定子固定","两者都有自身 DNA，按内共生学说起源于细菌/蓝细菌"]},{id:"cytoskeleton",no:"06",title:"细胞骨架三纤维",en:"THE LIVING SCAFFOLD",book:7,sections:["第一节","第二节","第三节"],accent:"#9ee7ff",summary:"微丝、微管和中间丝在直径、极性、动力学和力学角色上分工不同，却共同把细胞组织成有张力、可运动、能运输的整体。",points:["微丝直径约 7 nm，有极性，肌球蛋白沿其运动","微管通常由 13 条原丝围成中空管壁，α/β 微管蛋白交替排列","观察右侧正端：α/β 二聚体接入使微管延长；稳定帽消退后，原丝外翻、微管回缩","中间丝直径约 10 nm，无极性，主要承担抗拉力","驱动蛋白向微管正极运动，动力蛋白向负极运动"]},{id:"nucleus",no:"07",title:"细胞核与染色质",en:"THE GENOME, CONTINUOUSLY READ",book:8,sections:["第一节","第二节","第三节","第四节","第五节","第六节"],accent:"#d3a4ff",summary:"核被膜把转录与翻译在空间上分开，核孔控制大分子交换，染色质在核内折叠成动态的三维调控网络。",points:["核孔复合体控制核质交换，核纤层支撑核膜","核孔复合体具有环状支架、胞质丝与核篮；支架不随货物运输旋转","核小体是染色质的基本单位，约 147 bp DNA 缠绕组蛋白八聚体","核仁组织 rRNA 转录、加工与核糖体亚基组装","Ran-GTP 在核内高、Ran-GDP 在胞质高，驱动核质运输的方向性"]},{id:"ribosome",no:"08",title:"核糖体与翻译",en:"THE TRANSLATION MACHINE",book:9,sections:["第一节","第二节"],accent:"#8cf0c8",summary:"核糖体把 mRNA 的碱基序列翻译成蛋白质：小亚基识别 mRNA，大亚基催化肽键形成，tRNA 按密码子递送氨基酸。",points:["原核核糖体为 70S，真核核糖体为 80S","不规则的大小亚基围成结合界面，rRNA 构成肽键形成的催化核心","多核糖体让同一条 mRNA 同时被多个核糖体翻译","A/P/E 位点依次完成氨酰-tRNA 进入、肽键形成和空 tRNA 释放"]},{id:"light-microscopy",no:"09",batch:2,title:"光学显微与荧光成像",en:"LIGHT & FLUORESCENCE MICROSCOPY",book:1,sections:["第一节"],accent:"#8fe8ff",summary:"光穿过样品，被物镜收集、滤片筛选后成像；荧光标记让特定分子从背景中“亮起来”，共聚焦则用点扫描去掉焦外光。",points:["分辨率受衍射极限限制，放大倍数不等于分辨率","荧光滤片把激发光和发射光分开，暗背景上只看见标记分子","共聚焦针孔抑制焦外荧光，超分辨方法进一步突破衍射极限"]},{id:"electron-microscopy",no:"10",batch:2,title:"电子显微镜",en:"ELECTRON MICROSCOPY",book:1,sections:["第一节"],accent:"#aab8ff",summary:"电子束在真空柱中被电磁透镜聚焦，穿过超薄样品或扫描表面；波长更短，使分辨率进入纳米尺度。",points:["TEM 让电子穿透超薄切片，观察细胞内部超微结构","SEM 收集表面二次电子，重建样品表面形貌","样品需固定、脱水、包埋、切片和染色，活细胞不能直接观察"]},{id:"centrifugation",no:"11",batch:2,title:"差速离心与亚细胞分离",en:"DIFFERENTIAL CENTRIFUGATION",book:1,sections:["第二节"],accent:"#ffcf8a",summary:"细胞被破碎后，不同大小和密度的细胞器以不同的速率沉降；逐步提高离心力，就能把细胞核、线粒体、微粒体等依次分离。",points:["低速离心先沉淀细胞核和未破碎细胞","每轮转移上清液，先后富集大细胞器、微粒体和游离核糖体","最终上清液保留可溶性组分；各级沉淀都是富集组分，仍可能混有其他结构"]},{id:"cell-culture",no:"12",batch:2,title:"细胞培养",en:"CELL CULTURE",book:1,sections:["第三节"],accent:"#9ff2c0",summary:"细胞在无菌、恒温、合适培养基和气体环境中贴壁或悬浮生长；培养瓶把“体内环境”压缩成一个可观察、可干预的小系统。",points:["原代细胞更接近体内状态，连续细胞系可长期传代","培养基提供营养、生长因子和缓冲体系，需定期换液","无菌操作、温度和 CO₂ 浓度决定培养是否成功"]},{id:"frap",no:"13",batch:2,title:"FRAP 荧光漂白恢复",en:"FLUORESCENCE RECOVERY AFTER PHOTOBLEACHING",book:1,sections:["第四节"],maps:[{book:1,sections:["第四节"]},{book:2,sections:["第二节"]}],accent:"#71f0d4",summary:"用强激光把一小块荧光区域漂白，再观察周围未漂白分子扩散进来；恢复曲线能报告分子的运动速度与结合状态。",points:["漂白后，邻近区域未漂白的标记分子移入观察区，荧光随之回升","恢复平台与可移动比例有关；有限时间内恢复不足也可能只是交换较慢","人鼠细胞融合实验跟踪两种标记在膜上混合，FRAP 跟踪局部荧光的恢复，两种观察都能提供膜成分侧向移动的证据"]},{id:"fret",no:"14",batch:2,title:"FRET 荧光共振能量转移",en:"FÖRSTER RESONANCE ENERGY TRANSFER",book:1,sections:["第四节"],accent:"#ff9fc9",summary:"两个荧光基团足够靠近时，供体把能量无辐射地传给受体；受体发光明暗变化，可读出纳米尺度的分子邻近与构象变化。",points:["FRET 效率随距离的六次方衰减，作用范围约 1–10 nm","供体发射下降、受体发射增强是经典读出","可构建 FRET 探针检测蛋白互作、钙离子和构象变化","桶状外壳与内部发色团示意一对荧光蛋白标记，并非所有 FRET 染料的形态"]}],rx=["Cell_Wall Plasma_Membrane Pili Nucleoid_DNA Flagellum Ribosomes Nucleus Mitochondria Endoplasmic_Reticulum Golgi_Apparatus Animal_Plasma_Membrane Cytoplasm Lysosome","Phospholipids Membrane_Proteins Cholesterol Carbohydrate_Chains","Phospholipids Ion_Channel ATP_Pump","Endoplasmic_Reticulum Golgi_Apparatus Lysosome","Cristae ATP_Synthase Granum","Microfilament Microtubule Intermediate_Filament","Nuclear_Envelope Nuclear_Pore Chromatin Nucleolus","Messenger_RNA Large_Subunit Small_Subunit Polypeptide","Illuminator Stage Objective_Turret","Electron_Gun Apertures Electromagnetic_Lenses","Control_Panel Chamber Rotor Fraction_Tubes","Culture_Flask Filter_Cap Culture_Medium Pipette","Fluorophores Bleach_ROI Objective_Lens Recovery_Curve","Donor Acceptor Optical_Filters Spectrum_Graph"].map(i=>i.split(" ")),sx={Cell_Wall:[-1.99,1.06,.02],Plasma_Membrane:[-1.99,.11,.38],Pili:[-1.99,-.97,.04],Nucleoid_DNA:[-.73,.07,1.06],Flagellum:[-.73,.97,.27],Ribosomes:[-.73,-.89,.73],Animal_Plasma_Membrane:[.69,1.03,.02],Cytoplasm:[.69,-.14,.43],Mitochondria:[.69,-1.11,.83],Nucleus:[1.88,1,1.06],Endoplasmic_Reticulum:[1.88,.03,.66],Golgi_Apparatus:[1.78,-1.08,.39],Lysosome:[2.23,-.65,.18]},ax=[3,4,4,5,3,3,3.5,3,4.5,4,3.5,3,3.5,3];function ox(i){const t=new Set,e=[];return i.traverse(n=>{const r=n.position.clone(),s=n.quaternion.clone(),a=n.scale.clone(),o=n.visible;if(e.push(()=>{n.position.copy(r),n.quaternion.copy(s),n.scale.copy(a),n.visible=o}),!(n instanceof me||n instanceof Fi||n instanceof lr))return;if(n instanceof Uo){const c=n.count;e.push(()=>{n.count=c})}if(n instanceof Fi){const{start:c,count:u}=n.geometry.drawRange;e.push(()=>n.geometry.setDrawRange(c,u))}const l=Array.isArray(n.material)?n.material:[n.material];for(const c of l){if(t.has(c))continue;t.add(c);const{opacity:u}=c;if(e.push(()=>{c.opacity=u}),c instanceof ki){const d=c.color.clone(),h=c.emissiveIntensity;e.push(()=>{c.color.copy(d),c.emissiveIntensity=h})}}}),()=>{for(const n of e)n()}}class lx extends Jn{seconds=-1;pose;restore;constructor(t,e){super(),this.pose=t,this.restore=e}get demoTime(){return this.seconds}set demoTime(t){this.seconds=t,t<0?this.restore():this.pose(t)}}function cx(i,t,e){switch(t){case"prokaryote-eukaryote":{const n=i.children[0],r=n.rotation.y;return s=>{n.rotation.y=r+.18*Math.sin(s*Math.PI/4)}}case"membrane-mosaic":{const n=e[1],r=n.position.x,s=e[3].children.map((a,o)=>({chain:a,x:a.position.x,angle:a.rotation.z,phase:o*1.3}));return a=>{const o=.05*Math.sin(a);n.position.x=r+o;for(const{chain:l,x:c,angle:u,phase:d}of s)l.position.x=c+(l.userData.anchoredToProtein?o:0),l.rotation.z=u+.076*Math.sin(a)*Math.cos(.63*a+d)}}case"light-microscopy":return n=>{e[2].rotation.y=2*Math.PI/3*Ye.smoothstep(n,1,4),e[1].position.y=.13*Math.sin(n*Math.PI/4)};case"electron-microscopy":{const n=i.getObjectByName("electron-beam");if(!n)throw new Error("Missing electron beam");const r=n.position.y;return s=>{const a=.01+.99*Ye.smoothstep(s,.5,5);n.scale.y=a,n.position.y=r+2.25*(1-a)}}default:return()=>{}}}function ux(i,t,e){const n=rx[t],r=ax[t];if(!n)throw new RangeError("Unknown model index: "+t);const s=new Xe().setFromObject(i),a=r/s.getSize(new P).x;i.name="MAIN_STRUCTURE",i.scale.setScalar(a),i.position.copy(s.getCenter(new P)).multiplyScalar(-a);const o=[],l=[];if(i.traverse(y=>{y.userData.dissection&&o.push(y),y.userData.explodeY&&l.push(y)}),o.length!==n.length)throw new Error(e+": unexpected number of structures");const c=cx(i,e,o),u=o.map((y,S)=>{const{title:U,note:M}=y.userData.dissection;return y.name=n[S],{objectId:y.name,title:U,note:M}});let d=0;i.traverse(y=>{if(!(y===i||y.userData.dissection))if(y.userData.specimen)y.name=y.userData.specimen==="原核细胞"?"PROCARYOTIC_CELL":"EUKARYOTIC_CELL";else{const S=y.parent?.name.split("__")[0]||"Specimen",U=y instanceof me?y.geometry.type.replace("Geometry",""):"Assembly",M=/^[A-Za-z][\w-]+$/.test(y.name)?y.name:S+"__"+U;y.name=M+"_"+ ++d}});const h=new lx(y=>{i.userData.update?.(y,0),c(y)},ox(i));h.name="CELL_"+String(t+1).padStart(2,"0")+"_ROOT",h.add(i),h.updateMatrixWorld(!0);const f=[],g=[];function b(y,S,U,M){const R=y.position.toArray(),v=S.toArray(),_=[0,U],C=[...R,...R],N=y.name+".position";for(let k=1;k<12;k++)_.push(U+(M-U)*k/12),C.push(...y.position.clone().lerp(S,Ye.smoothstep(k/12,0,1)).toArray());_.push(M,3),C.push(...v,...v),f.push(new vs(N,_,C));const V=_.flatMap((k,F)=>C.slice((_.length-1-F)*3,(_.length-F)*3));g.push(new vs(N,_.reverse().map(k=>3-k),V))}o.forEach((y,S)=>{const U=new Xe().setFromObject(y).getCenter(new P);Object.assign(y.userData,{objectId:y.name,displayName:u[S].title,description:u[S].note,labelAnchor:U.toArray()});const M=new Jn;if(M.name="Label_"+y.name,M.position.copy(y.worldToLocal(U.clone())),y.add(M),l.length)return;if(e==="prokaryote-eukaryote"){const[N,V,k]=sx[y.name],F=new P(N,V,U.z),K=y.parent,z=K.worldToLocal(F).sub(K.worldToLocal(U));b(y,y.position.clone().add(z),k,k+1.85);return}const R=U.clone();R.x+=.16*r*(S%2?1:-1),R.y+=(1.9*S/(u.length-1)-.95)*r;const v=y.parent,_=v.worldToLocal(R).sub(v.worldToLocal(U)),C=.88*S/u.length;b(y,y.position.clone().add(_),C+.01,C+1.7)});for(const y of l){const S=y.position.clone();S.y+=y.userData.explodeY;const U=y.userData.explodeY>0?.01:1;b(y,S,U,U+1.95)}const p=Do[e]?.duration??8,A=[new hr("Explode",3,f),new hr("Reassemble",3,g),new hr("Demonstration",p,[new Ts(".demoTime",[0,p],[0,p])])];return{scene:h,animations:A,parts:u}}const hx={"01":()=>Ke(()=>import("./specimen-01.js"),[],import.meta.url),"02":()=>Ke(()=>import("./specimen-02.js"),[],import.meta.url),"03":()=>Ke(()=>import("./specimen-03.js"),[],import.meta.url),"04":()=>Ke(()=>import("./specimen-04.js"),[],import.meta.url),"05":()=>Ke(()=>import("./specimen-05.js"),[],import.meta.url),"06":()=>Ke(()=>import("./specimen-06.js"),[],import.meta.url),"07":()=>Ke(()=>import("./specimen-07.js"),[],import.meta.url),"08":()=>Ke(()=>import("./specimen-08.js"),[],import.meta.url),"09":()=>Ke(()=>import("./specimen-09.js"),[],import.meta.url),10:()=>Ke(()=>import("./specimen-10.js"),[],import.meta.url),11:()=>Ke(()=>import("./specimen-11.js"),[],import.meta.url),12:()=>Ke(()=>import("./specimen-12.js"),[],import.meta.url),13:()=>Ke(()=>import("./specimen-13.js"),[],import.meta.url),14:()=>Ke(()=>import("./specimen-14.js"),[],import.meta.url)},wn=ix.map(({id:i,no:t,title:e})=>({id:"cell_"+t,title:e,route:i,number:t,index:Number(t)-1}));async function dx(i,t){const e=await hx[i.number]();return t()?ux(e.default(),i.index,i.route):null}const fx={cell_01:["左边的细菌把 DNA 集中在拟核区，右边的动物细胞用核膜把染色质围在细胞核内。两者都有细胞膜和核糖体。","展开后依次选择拟核 DNA 和细胞核，比较它们的边界。"],cell_02:["磷脂的亲水头部朝向两侧水环境，疏水尾链相向排列。膜蛋白嵌在其中，外侧的糖链参与细胞识别。","切到侧视，再展开双层，观察尾链和跨膜蛋白。"],cell_03:["通道为特定离子提供顺电化学梯度通过的路径。钠钾泵消耗 ATP，维持膜两侧的离子分布差异。","点选两类膜蛋白，比较孔道与泵的结构。"],cell_04:["蛋白质从内质网进入运输囊泡，经高尔基体加工、分选后去往不同目的地。部分水解酶最终到达溶酶体。","减速播放，跟踪囊泡在膜性结构之间的位置变化。"],cell_05:["线粒体内膜向内折叠成嵴，叶绿体的类囊体叠成基粒。两者都利用膜两侧的质子梯度合成 ATP。","分别放大嵴和基粒，对照膜的折叠与堆叠。"],cell_06:["上方是微丝，中间是中空的微管，下方是绳索状的中间丝。三种纤维分别参与运动、运输和抗拉支撑。","用 0.5 倍速观察微管右端，比较组装与解聚。"],cell_07:["核被膜把细胞核与细胞质分开。核孔调节物质进出，染色质承载遗传信息，核仁参与核糖体亚基的形成。","先隐藏核被膜，再选中染色质和核仁。"],cell_08:["核糖体沿 mRNA 读取密码子。小亚基参与解码，大亚基催化肽键形成，新生肽链从大亚基伸出。","展开后寻找 mRNA，再观察新生肽链从哪一侧伸出。"],cell_09:["物镜收集来自样品的光并形成放大的像。荧光观察时，滤光组件帮助区分激发光和样品发出的荧光。","点选物镜转盘，观察切换物镜时它与样品的相对位置。"],cell_10:["电子枪产生电子束，电磁透镜使电子束会聚，光阑限制通过的电子束范围。沿镜筒可以追踪束流路径。","从正面观察电子枪下方，减速播放束流演示。"],cell_11:["颜色对应不同组分。每轮管底保留本轮富集的沉淀，上清液进入下一管。第四轮结束后保留最终上清液。","拖到 21%、46%、71%，逐次对照前面各管的沉淀。"],cell_12:["培养瓶提供细胞附着的表面，培养基提供营养物质。瓶盖的滤膜允许气体交换，并降低外界颗粒进入的机会。","选择培养基并隐藏，观察瓶底贴壁细胞的排列。"],cell_13:["漂白区的荧光先降低，随后周围未漂白分子交换进入，荧光逐渐恢复。曲线的平台和恢复速度反映不同性质。","对照漂白区和恢复曲线，观察强度从低点回升。"],cell_14:["供体受到激发后，能量可以转移给附近的受体。在其他条件相同时，两者距离增加，转移效率会迅速下降。","减速播放，对照两团荧光的间距与光谱读数。"]},px={Cell_Wall:"细胞壁帮助细菌维持形状、抵抗渗透压。外侧的荚膜是部分细菌具有的附加保护层。",Plasma_Membrane:"细菌的细胞膜位于细胞壁内侧，调节物质进出，也承载多种能量转换所需的蛋白质。",Animal_Plasma_Membrane:"动物细胞的外边界由细胞膜构成，膜上的受体和转运蛋白帮助细胞感受环境、交换物质。",Pili:"菌体表面的短丝状突起可以帮助细菌附着。注意它们的长度和分布与鞭毛不同。",Nucleoid_DNA:"金色长链表示集中的细菌染色体 DNA。拟核区与周围细胞质相连，外围没有核膜。",Flagellum:"细长鞭毛通过基部的旋转马达获得动力，推动细菌在液体中运动。",Ribosomes:"这些细小颗粒代表细菌的 70S 核糖体，负责按 mRNA 的信息合成蛋白质。",Nucleus:"核膜把染色质围在细胞核内。核内颜色更深的核仁参与核糖体亚基的形成。",Mitochondria:"线粒体内膜形成嵴，呼吸链和 ATP 合酶分布在内膜上，参与细胞的能量转换。",Endoplasmic_Reticulum:"内质网形成相互连通的膜性管道和扁囊。粗面区域参与蛋白质合成，光面区域参与脂质合成。",Golgi_Apparatus:"高尔基体由叠放的扁囊组成，接收来自内质网的货物，再加工并分送到不同位置。",Cytoplasm:"细胞质基质是细胞器之间的液态环境，其中含有可溶性分子和酶，许多代谢反应在这里发生。",Lysosome:"溶酶体膜把多种水解酶包在酸性腔内，使细胞能分解并回收受损结构和大分子。",Phospholipids:"两排球状头部朝向水，疏水尾链位于膜内。这个疏水区域限制离子直接穿过膜。",Membrane_Proteins:"跨膜蛋白穿过磷脂双层。有的形成选择性孔道，有的通过构象变化转运分子。",Cholesterol:"胆固醇插在磷脂尾链之间，影响脂质的排列和运动，缓冲温度变化对膜流动性的影响。",Carbohydrate_Chains:"外侧的分支糖链连接脂质或蛋白质，为细胞识别与相互作用提供分子标记。",Ion_Channel:"孔道开放时，特定离子沿电化学梯度通过。净移动方向取决于浓度差和膜电位。",ATP_Pump:"钠钾泵每水解一个 ATP，通常将三个钠离子泵出细胞，同时把两个钾离子泵入细胞。",Cristae:"嵴是线粒体内膜向基质的折叠。它增加了容纳呼吸链和 ATP 合酶的膜面积。",ATP_Synthase:"质子顺电化学梯度通过膜内部分，驱动转子旋转，使催化位点发生构象变化并合成 ATP。",Granum:"多个类囊体像圆盘一样堆叠成基粒。类囊体膜上排列着参与光反应的蛋白质复合体。",Microfilament:"肌动蛋白亚基组成两股相互缠绕的丝，参与调节细胞形态和细胞运动。",Microtubule:"通常有 13 条原丝围成中空管壁。α/β 微管蛋白二聚体在末端的加入与脱落使长度发生改变。",Intermediate_Filament:"多股蛋白纤维组合成绳索状结构，帮助细胞在受到拉伸时维持整体形态。",Nuclear_Envelope:"核被膜包含内外两层膜，外膜与内质网连续。核孔为核质交换提供通道。",Nuclear_Pore:"核孔复合体横跨核被膜。小分子可扩散通过，许多大分子需要借助运输受体进出。",Chromatin:"DNA 缠绕组蛋白形成核小体，再组织成染色质。局部紧密程度影响基因的可访问性。",Nucleolus:"核仁内进行多种核糖体 RNA 的合成、加工以及核糖体亚基的早期组装。",Messenger_RNA:"mRNA 的碱基序列提供翻译模板。核糖体从 5′ 向 3′ 方向依次读取密码子。",Large_Subunit:"大亚基的肽酰转移酶中心催化肽键形成。延长的肽链经过出口通道伸出。",Small_Subunit:"小亚基与 mRNA 结合，帮助检查密码子与 tRNA 反密码子之间的配对。",Polypeptide:"新生肽链按 mRNA 指定的顺序延长，新的氨基酸接到肽链的羧基端。",Illuminator:"光源提供照明。进行荧光观察时，合适波段的激发光使样品中的荧光团发光。",Stage:"载物台承托样品。移动载物台会改变观察区域，样品与物镜的轴向间距影响对焦。",Objective_Turret:"转盘让不同物镜依次进入光路。换到高倍物镜后，通常能看到更小范围的样品。",Electron_Gun:"电子枪位于镜筒上端，为成像提供电子束。电子沿镜筒向下进入后续光学组件。",Apertures:"光阑限制能通过的电子束范围，影响图像的亮度、对比度和部分像差。",Electromagnetic_Lenses:"电磁透镜用磁场改变电子运动方向，使电子束会聚并形成放大的图像。",Control_Panel:"差速离心逐轮改变离心条件，使沉降速率不同的颗粒在不同轮次富集。",Chamber:"离心腔容纳转子和吊桶。上方四支分离管是各轮结果的放大示意。",Rotor:"转子带着吊桶旋转，颗粒向离转轴更远的管底沉降。沉降速率受颗粒大小和密度等因素影响。",Fraction_Tubes:"从左向右追踪同一份样品。每次转移时，已经沉降的组分留在原管底部。",Culture_Flask:"培养瓶底面为贴壁细胞提供附着区域。侧视可以看出细胞与液面的相对位置。",Filter_Cap:"滤膜盖允许气体交换，同时减少外界颗粒进入瓶内的机会。",Culture_Medium:"培养基为细胞提供营养、无机盐及合适的液体环境，覆盖在瓶底细胞上方。",Pipette:"移液管用于转移液体。图中将它与瓶体分开展示，方便辨认细长管尖。",Fluorophores:"用荧光标记可以追踪分子交换。漂白后，未漂白的可移动分子能进入观察区域。",Bleach_ROI:"选定的漂白区是持续测量荧光强度的位置。光漂白使其中部分荧光团失去发光能力。",Objective_Lens:"物镜把照明光聚焦到样品区域，同时收集样品发出的荧光，供成像与测量。",Recovery_Curve:"漂白后曲线上升反映分子交换。平台反映可恢复程度，半恢复时间描述恢复的快慢。",Donor:"受激供体可以发出荧光，也可将能量以非辐射方式转移给附近合适的受体。",Acceptor:"受体获得来自供体的能量后可以发出荧光。受体敏化发光随转移效率改变。",Optical_Filters:"滤光组件按波段区分激发光、供体发光和受体发光，帮助分别观察两路信号。",Spectrum_Graph:"两路读数示意供体和受体的信号变化。比较峰值时，同时观察两者之间距离的变化。"};function oo(i,t){const[e,n]=fx[i];return{text:px[t]||e,tip:n}}const mx="data:image/jpeg;base64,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";function ut(i){const t=document.getElementById(i);if(!t)throw Error("Missing viewer control: "+i);return t}function ir(i,t){if(i==null)throw Error("Missing model data: "+t);return i}const gx=!1,De=ut("stage"),gc={正视:[0,0,1],侧视:[1,0,0],俯视:[0,1,1e-4],"45°":[.8,.55,1],背面:[0,0,-1]},Sx={Demonstration:"过程演示",Explode:"展开",Reassemble:"重新组合"},xx=matchMedia("(prefers-reduced-motion: reduce)");let Me,En,Ii,$i=0;function ys(i,t,e){const n=document.createElement("button");return n.textContent=t,n.onclick=e,i.append(n),n}function ko(){const i=location.hash.slice(1),t=i?"cell_"+i.padStart(2,"0"):new URLSearchParams(location.search).get("id");return wn.find(e=>e.id===t)||wn[0]}function lo(i){ut("catalog").open&&ut("catalog").close(),i!==ko().id&&(location.hash=i.slice(-2))}function Sc(i){const t=wn.indexOf(ko());lo(wn[(t+i+wn.length)%wn.length].id)}function vx(){for(const i of wn){ut("models").add(new Option(i.title,i.id));const t=ys(ut("tiles"),i.title,()=>lo(i.id)),e=new Image;e.decoding="async",e.alt="",e.src=mx,e.style.left=-i.index*100+"%";const n=document.createElement("span");n.append(e),t.prepend(n)}ut("browse").onclick=()=>ut("catalog").showModal(),ut("dismiss").onclick=()=>ut("catalog").close(),ut("catalog").onclick=i=>{i.target===ut("catalog")&&ut("catalog").close()},ut("models").onchange=()=>lo(ut("models").value),ut("next").onclick=()=>Sc(1),ut("prev").onclick=()=>Sc(-1),document.addEventListener("click",i=>{ut("files").contains(i.target)||(ut("files").open=!1)}),window.addEventListener("hashchange",vu)}function yx(i,t){const e={id:i.id,route:i.route,title:i.title,parts:t.parts,clips:t.animations.map(({name:r,duration:s})=>({name:r,duration:s})),teaching:Do[i.route]};ut("downloads").replaceChildren();function n(r,s,a){const o=ys(ut("downloads"),r,async()=>{const l=await a();if(!l)return;const c=document.createElement("a");c.download=i.id+s;const u=URL.createObjectURL(l);c.href=u,c.click(),setTimeout(()=>URL.revokeObjectURL(u),1e4),ut("files").open=!1});o.type="button"}n("保存当前视角",".png",()=>new Promise(r=>Me.domElement.toBlob(r,"image/png"))),n("结构与动画清单",".json",()=>new Blob([JSON.stringify(e,null,2)],{type:"application/json"}))}function bx(){Me=new SS({antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0}),Me.outputColorSpace=Be,Me.shadowMap.enabled=!0,Me.shadowMap.type=rr,Me.setPixelRatio(Math.min(devicePixelRatio,2)),Me.toneMapping=co,Me.toneMappingExposure=Number(ut("exposure").value)/100,De.prepend(Me.domElement),En=new Vc;const i=document.createElement("canvas");i.width=i.height=512;const t=ir(i.getContext("2d"),"2D background"),e=t.createRadialGradient(235,219,14,256,256,268);e.addColorStop(0,"#122637"),e.addColorStop(.54,"#050e1a"),e.addColorStop(.74,"#061522"),e.addColorStop(1,"#091c28"),t.fillStyle=e,t.fillRect(0,0,512,512),En.background=new ed(i),En.background.colorSpace=Be,XS(Me,En);for(const r of En.children)r instanceof Io&&r.layers.enable(2);ut("exposure").oninput=()=>{Me.toneMappingExposure=Number(ut("exposure").value)/100,ut("brightness").value=ut("exposure").value+"%",Ii?.render()},new ResizeObserver(()=>Ii?.resize()).observe(De),Me.domElement.addEventListener("webglcontextlost",r=>{r.preventDefault(),Ko("图形上下文已中断，请重新载入模型。")});let n=performance.now();Me.setAnimationLoop(r=>{const s=Ye.clamp((r-n)/1e3,0,.2);n=r,Ii?.animate(s)})}function Ax(i){const t=new Set,e=new Set;i.traverse(n=>{if((n instanceof me||n instanceof lr||n instanceof Fi)&&(n instanceof Uo&&n.dispose(),n.geometry&&e.add(n.geometry),n.material))for(const r of[n.material].flat())t.add(r)});for(const n of[...t,...e])n.dispose();i.removeFromParent()}function Tx(i,t){const e=t.scene,n=i.index<8?MS(Me):null,r=new Sf(e),s=new Map(t.parts.map(L=>[L.objectId,ir(e.getObjectByName(L.objectId),L.objectId)])),a=new Map(t.animations.map(L=>[L.name,L])),o=L=>ir(a.get(L),L),l=o("Demonstration"),c=Do[i.route],u=i.id==="cell_02"?"overview":c||["cell_01","cell_03","cell_05"].includes(i.id)?"正视":"45°",d=c?ir(s.get(i.id==="cell_11"?"Fraction_Tubes":"Microtubule"),"teaching subject"):e,h=Me.domElement,f=new Map,g=new Map,b=new Map,m=new xf;let p,A,y=null,S=null,U=!1,M=u,R=d,v=null,_=!0,C=!1,N=!1;const V=ut("rotateView"),k=ut("panView");function F(L){C=L,De.dataset.drag=L?"pan":"rotate",V.setAttribute("aria-pressed",String(!L)),k.setAttribute("aria-pressed",String(L)),A&&(A.mouseButtons.LEFT=L?Pn.PAN:Pn.ROTATE,A.touches.ONE=L?Rn.PAN:Rn.ROTATE,A.mouseButtons.RIGHT=Pn.PAN,A.touches.TWO=Rn.DOLLY_PAN)}function K(L){ut("freeView").hidden=ut("viewHelp").hidden=!L,L||F(!1)}V.onclick=()=>F(!1),k.onclick=()=>F(!0),ut("centerView").onclick=()=>{M=u,Z(U&&y?y:e)},K(!1),En.add(e),jS(e);const z=c?tx(ut("process"),c,L=>{S?.getClip()!==l&&lt(l),at(L,!1)}):null,G=[];if(i.id==="cell_11"){const L=d.children.filter(it=>it instanceof me&&it.geometry instanceof As);for(const it of L.sort((ft,w)=>ft.position.x-w.position.x)){const ft=document.createElement("span");ft.className="tube-label",ft.textContent=c.stages[G.length].label,De.append(ft),G.push({node:it,label:ft,point:new P})}}function rt(L,it,ft){const{min:w,max:Vt}=L;for(let xt=0;xt<8;xt++){const E=new P(xt&1?Vt.x:w.x,xt&2?Vt.y:w.y,xt&4?Vt.z:w.z);ft.push(it?E.applyMatrix4(it):E)}return ft}function J(L){const it=[],ft=new se;return L.updateWorldMatrix(!0,!0),L.traverse(w=>{if(!(w instanceof me||w instanceof Fi||w instanceof lr))return;const Vt=w.geometry;if(Vt.boundingBox||Vt.computeBoundingBox(),!(w instanceof Uo))rt(Vt.boundingBox,w.matrixWorld,it);else for(let xt=0;xt<w.count;xt++)w.getMatrixAt(xt,ft),rt(Vt.boundingBox,ft.premultiply(w.matrixWorld),it)}),it}const nt=J(e),Y=r.clipAction(o("Explode"));Y.setLoop(Qa,1),Y.clampWhenFinished=!0,Y.play(),Y.time=Y.getClip().duration,r.update(0);const It=nt.concat(J(e));Y.stop(),e.updateMatrixWorld(!0);const Ut=i.id==="cell_01"?US(ir(e.getObjectByName("MAIN_STRUCTURE"),"cell pair")):null,te=[];if(Ut){let L=function(it,ft,w,Vt){const xt=document.createElement("span");xt.className=Vt?"cell-caption":"cell-caption part-caption",xt.textContent=ft,De.append(xt),te.push({caption:xt,part:it,point:w,assembly:Vt})};En.add(Ut.stands);for(const it of Ut.labels)L(it.object,it.text,it.point,!0);Y.reset().play(),Y.time=Y.getClip().duration,r.update(0);for(const{objectId:it,title:ft}of t.parts){const w=s.get(it),Vt=new Xe().setFromObject(w,!0),xt=Vt.getCenter(new P);xt.y=Vt.min.y-.02,L(w,it==="Nucleus"?"细胞核":re(it,ft),xt,!1)}Y.stop(),e.updateMatrixWorld(!0)}const jt=new Xe().setFromObject(d);i.id==="cell_11"&&(jt.max.y+=jt.getSize(new P).y*.87,e.traverse(L=>{(L instanceof me||L instanceof Fi||L instanceof lr)&&L.layers.set(1)}),d.traverse(L=>{(L instanceof me||L instanceof Fi||L instanceof lr)&&L.layers.set(0)}));const ee=rt(jt,null,[]);let X=null;function Z(L){R=L||e;const it=c&&R===d&&S?.getClip()===l,ft=it?ee:R!==e?J(R):S&&S.getClip()!==l?It:nt,w=Math.max(1,De.clientWidth),Vt=Math.max(1,De.clientHeight),xt=w/Vt;Me.setSize(w,Vt,!1);const E=(M==="overview"?new P(.36,.31,1):new P(...gc[M])).normalize(),x=new P().crossVectors(new P(0,1,0),E).normalize(),D=new P().crossVectors(E,x),B=M==="45°"||M==="overview",j=it?1.24:1.1,ht=B?Math.tan(19*Math.PI/180)/j:0,dt=new Xe,Q=new P;for(const Rt of ft){const Dt=Rt.dot(x),zt=Rt.dot(D),I=Rt.dot(E);dt.min.min(Q.set(Dt-I*ht*xt,zt-I*ht,I)),dt.max.max(Q.set(Dt+I*ht*xt,zt+I*ht,I))}const $=dt.getCenter(new P),gt=x.multiplyScalar($.x).addScaledVector(D,$.y).addScaledVector(E,$.z),Ft=dt.getSize(new P);let mt=Math.max(.025,Ft.y/2,Ft.x/(2*xt))*j;if(X=null,Ut&&R===e&&M==="正视"&&E.z>.9999){gt.set(0,-.04,0);const Rt=Math.max(.91,1.67/xt),Dt=Math.max(1.7,2.82/xt);X={closed:Rt,open:Dt},mt=Rt}const St=Math.max(.02+Ft.z/2,mt/Math.tan(19*Math.PI/180)-(B?$.z:0));p=B?new Ge(38,xt,.01,200):new Ki(-mt*xt,mt*xt,mt,-mt,.01,200),it&&i.id==="cell_11"||p.layers.enable(1),U&&p.layers.set(2),m.layers.mask=p.layers.mask,p.position.copy(gt).addScaledVector(E,St),A?.dispose(),A=new IS(p,h),A.target.copy(gt),A.minDistance=.02,A.maxDistance=Math.max(St*5,15),A.minZoom=.18,A.maxZoom=15,A.zoomToCursor=!ut("freeView").hidden,A.screenSpacePanning=!0,F(C),A.update(),N=!1,v=null,A.addEventListener("change",()=>{if(!N){N=!0;for(const Rt of f.values())Rt.setAttribute("aria-pressed","false")}_=!0});for(const[Rt,Dt]of f)Dt.setAttribute("aria-pressed",String(Rt===M));_=!0}function bt(){const L=De.clientWidth,it=De.clientHeight;if(!(!L||!it)){if(!N){Z(R);return}Me.setSize(L,it,!1),p instanceof Ge?p.aspect=L/it:p.left=-(p.right=p.top*L/it),p.updateProjectionMatrix(),_=!0}}function qt(){for(const[L,it]of b)Array.isArray(L.material)||L.material.dispose(),L.material=it;b.clear()}function _t(L){U=L,y&&y.traverse(it=>{L?it.layers.enable(2):it.layers.disable(2)}),p&&!L&&(p.layers.set(0),i.id==="cell_11"&&S?.getClip()===l&&R===d||p.layers.enable(1),m.layers.mask=p.layers.mask),ut("isolate").textContent=L?"显示整体":"单独查看",ut("isolate").setAttribute("aria-pressed",String(L)),ut("visibility").disabled=!y||L,_=!0}function Kt(L){U&&_t(!1),qt(),y=L;const it=t.parts.find(w=>w.objectId===L?.name);ut("parts").value=it?.objectId||"";const ft=oo(i.id,it?.objectId);ut("note").textContent=ft.text,ut("tip").textContent=ft.tip,ut("focus").disabled=!L?.visible,ut("visibility").disabled=!L,ut("isolate").disabled=!L?.visible,ut("visibility").textContent=L?.visible===!1?"显示结构":"隐藏结构",ut("tag").textContent=it?.title||"",ut("tag").hidden=!L?.visible,L?.visible&&L.traverse(w=>{!(w instanceof me)||!w.material?.emissive||(b.set(w,w.material),w.material=NS(w.material),w.material.emissive.lerp(new Xt(3198926),i.index<8?.16:.45),w.material.emissiveIntensity=Math.max(.6,w.material.emissiveIntensity))}),_=!0}function re(L,it){return L==="Plasma_Membrane"?"细菌细胞膜":L==="Animal_Plasma_Membrane"?"动物细胞膜":it}ut("parts").add(new Option("整体",""));for(const L of t.parts){const it=re(L.objectId,L.title);ut("parts").add(new Option(it,L.objectId))}ut("parts").onchange=()=>{const L=R!==d&&R!==e;Kt(s.get(ut("parts").value)??null),L||!y?Z(y||e):i.id==="cell_11"&&R===d&&y!==d&&Z(e)},ut("focus").onclick=()=>{y&&Z(y)},ut("isolate").onclick=()=>{y&&(_t(!U),Z(U&&y?y:e))},ut("visibility").onclick=()=>{y&&(y.visible=!y.visible,Kt(y),y.visible||Z(e))},h.onpointerdown=L=>{v=L.isPrimary&&L.button===0&&!L.shiftKey&&!L.ctrlKey&&!L.metaKey?{id:L.pointerId,x:L.clientX,y:L.clientY}:null},h.onpointermove=L=>{v&&(L.pointerId!==v.id||Math.hypot(L.clientX-v.x,L.clientY-v.y)>5)&&(v=null)},h.onpointercancel=h.onlostpointercapture=()=>{v=null},h.onpointerup=L=>{const it=v;if(v=null,!it||L.pointerId!==it.id||L.button!==0||Math.hypot(L.clientX-it.x,L.clientY-it.y)>5)return;const ft=h.getBoundingClientRect();m.setFromCamera(new ot((L.clientX-ft.left)/ft.width*2-1,1-(L.clientY-ft.top)/ft.height*2),p);for(const w of m.intersectObject(e,!0)){let Vt=w.object,xt=null;for(;Vt&&Vt.visible;)s.has(Vt.name)&&(xt=Vt),Vt=Vt.parent;if(!Vt&&xt){Kt(xt);return}}};function et(){if(!S)return;const L=S.time,it=S.getClip().duration,ft=Math.round(100*L/it);ut("time").value=String(ft),ut("percent").value=ft+"%",ut("pause").textContent=L>=it?"重播":S.paused?"继续":"暂停",S.getClip()===l&&z?.update(L),_=!0}function at(L,it){S&&(S.time=L,S.paused=it,r.update(0),et())}function lt(L){r.stopAllAction();for(const it of s.values())it.visible=!0;Kt(null),S=r.clipAction(L),S.reset().setLoop(Qa,1),S.clampWhenFinished=!0,S.play(),z&&(z.panel.hidden=L!==l);for(const[it,ft]of g)ft.setAttribute("aria-pressed",String(it===L.name));K(L!==l),ut("playback").hidden=!1,at(0,!1),c&&L===l&&(M=u),Z(L===l?d:e)}for(const L of Object.keys(gc))f.set(L,ys(ut("angles"),L,()=>{M=L,Z(U&&y?y:e)}));for(const[L,it]of Object.entries(Sx))g.set(L,ys(ut("clips"),it,()=>lt(o(L))));ut("pause").onclick=()=>{S&&(S.time>=S.getClip().duration?at(0,!1):(S.paused=!S.paused,et()))},ut("time").oninput=()=>S&&at(Number(ut("time").value)*S.getClip().duration/100,!0),ut("reset").onclick=()=>{r.stopAllAction(),S=null,Kt(null);for(const L of s.values())L.visible=!0;K(!1),ut("playback").hidden=!0;for(const L of g.values())L.setAttribute("aria-pressed","false");z&&(z.panel.hidden=!0),M=u,Z(e)};function ct(){if(e.updateMatrixWorld(!0),p.updateMatrixWorld(),Ut){const L=!S||S.getClip()===l?0:S.getClip()===o("Explode")?S.time/3:1-S.time/3;if(X&&p instanceof Ki){const xt=Ye.lerp(X.closed,X.open,Ye.smoothstep(L,0,.72));p.bottom=-(p.top=xt),p.left=-(p.right=xt*De.clientWidth/Math.max(De.clientHeight,1)),p.updateProjectionMatrix()}const it=-p.getWorldDirection(new P).z,ft=R===e&&M==="正视"&&!U,w=ft&&it>.996&&p.zoom<1.06,Vt=Ye.smoothstep(it,.965,.999)*(1-Ye.smoothstep(p.zoom,1,1.24));Ut.setFade(ft?Vt*(1-Ye.smoothstep(L,0,.19)):0);for(const{caption:xt,point:E,part:x,assembly:D}of te)if(xt.hidden=!w||!D&&(De.clientWidth<315||De.clientHeight<238)||!x.visible||(D?L>.02||!!y:L<.97),!xt.hidden){const B=E.clone().project(p);xt.style.left=(1+B.x)*50+"%",xt.style.top=(1-B.y)*50+"%",xt.classList.toggle("active",x===y)}ut("tag").hidden=!y?.visible||w&&L>=.97&&De.clientWidth>=315&&De.clientHeight>=238}if(y?.visible){const L=new Xe().setFromObject(y).getCenter(new P).project(p);ut("tag").style.left=Ye.clamp((L.x+1)*50,15,85)+"%",ut("tag").style.top=Ye.clamp((1-L.y)*50,15,93)+"%"}G.forEach(({node:L,label:it,point:ft},w)=>{it.hidden=S?.getClip()!==l||!L.parent?.visible||!L.visible,!it.hidden&&(L.getWorldPosition(ft).project(p),it.style.left=(ft.x+1)*50+"%",it.style.top=(1-ft.y)*50+"%",it.classList.toggle("active",w===Math.min(3,Math.floor((S?.time??0)/6))))}),n?n.render(En,p):Me.render(En,p),_=!1}function pt(L){S&&!S.paused&&(r.update(L*Number(ut("rate").value)),et()),_&&ct()}function Bt(){r.stopAllAction(),qt(),A.dispose(),r.uncacheRoot(e),n?.dispose(),Ut?.dispose();for(const{caption:L}of te)L.remove();for(const L of G)L.label.remove();h.onpointerdown=h.onpointerup=h.onpointermove=null,h.onpointercancel=h.onlostpointercapture=null,V.onclick=k.onclick=ut("centerView").onclick=null,K(!1),Ax(e)}return Kt(null),c?(lt(l),xx.matches&&at(0,!0)):Z(e),ct(),{dispose:Bt,animate:pt,resize:bt,render:ct}}function Ko(i){ut("message").textContent=i,ut("message").hidden=!1,ut("retry").hidden=!1}async function vu(){const i=++$i,t=ko();if(location.protocol!=="file:"){const e=new URL("./m.html#"+t.id.slice(-2),location.href);history.replaceState(null,"",e);const n=ut("copyLink"),r=ut("address");n.hidden=!1,n.textContent="复制本机网址",r.hidden=!0,r.value=e.href,n.onclick=async()=>{try{await navigator.clipboard.writeText(e.href),i===$i&&(n.textContent="网址已复制")}catch{if(i!==$i)return;r.hidden=!1,r.select()}}}Ii?.dispose(),Ii=null,Me.clear();for(const e of["parts","process","angles","clips"])ut(e).replaceChildren();for(const e of["focus","visibility","isolate","parts"])ut(e).disabled=!0;for(const e of["tag","retry","playback"])ut(e).hidden=!0;ut("reset").disabled=!0,ut("message").hidden=!1,ut("message").textContent="正在载入模型…",ut("status").textContent="",ut("title").textContent=t.title,ut("counter").textContent=t.id.slice(-2)+" / "+wn.length,ut("models").value=t.id,ut("note").textContent=oo(t.id,void 0).text,ut("tip").textContent=oo(t.id,void 0).tip,document.title=t.title+" · Cell Atlas",Array.from(ut("tiles").children).forEach((e,n)=>e.setAttribute("aria-current",String(wn[n]===t))),ut("downloads").replaceChildren();try{const e=await dx(t,()=>i===$i);if(!e)return;Ii=Tx(t,e),yx(t,e),ut("reset").disabled=ut("parts").disabled=!1,ut("status").textContent="实时建模 · 已载入 "+e.parts.length+" 类结构",ut("message").hidden=!0}catch(e){if(i!==$i)return;console.error(e),Ko("模型未能载入。请重新载入，或使用离线版。")}}ut("retry").onclick=()=>location.reload();try{if(vx(),bx(),vu(),!gx){if("serviceWorker"in navigator&&location.hostname==="127.0.0.1"){const i=ut("cacheState");i.textContent="正在保存 14 个模型，完成后可在此浏览器离线重开…";const t=()=>{i.textContent="模型已保存到此浏览器，可离线重开"},e=setTimeout(()=>{i.textContent="尚未确认离线保存，请保持本地服务运行"},3e4);navigator.serviceWorker.register("./specimen-worker.js").then(()=>navigator.serviceWorker.ready).then(t).catch(()=>{navigator.serviceWorker.controller?.scriptURL.endsWith("/specimen-worker.js")?t():i.textContent="离线保存不可用，请保持本地服务运行"}).finally(()=>clearTimeout(e))}}}catch(i){console.error(i),Ko("模型馆启动失败，请检查浏览器的 WebGL 支持。")}export{Yo as A,br as B,rd as C,_n as D,tu as E,Yt as F,Jn as G,Uo as I,No as L,Ye as M,Ue as O,Ar as P,$e as Q,nu as S,As as T,P as V,iu as a,ot as b,We as c,Xt as d,Mx as e,Wc as f,ki as g,eu as h,Ro as i,me as j,Mo as k,ye as l,Ux as m,qe as n,se as o,md as p,Hc as q,Eo as r,ao as s,Do as t,xn as u,ES as v,Fi as w,$h as x,ii as y};
