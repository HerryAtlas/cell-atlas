(function(){"use strict";const Ht=[{id:"prokaryote-eukaryote",no:"01",title:"原核细胞 / 真核细胞",en:"TWO ARCHITECTURES OF LIFE",book:0,sections:["第二节"],accent:"#7ff7e4",summary:"细菌的 DNA 集中在拟核区，周围没有核膜。动物细胞的染色质位于核膜内，线粒体内可见折叠的嵴。两类细胞都有细胞膜和核糖体。",points:["原核细胞没有核膜，DNA 集中在拟核区","真核细胞以核膜、内膜系统和细胞骨架组织区室","核糖体、膜和能量代谢是两者共享的底层机制","细胞壁、荚膜和菌毛构成原核细胞的界面与附着结构"]},{id:"membrane-mosaic",no:"02",title:"细胞质膜的流动镶嵌",en:"A LIQUID MOSAIC",book:2,sections:["第一节","第二节"],accent:"#65e6d8",summary:"膜不是一堵墙，而是一片二维流体：脂质提供流动性，蛋白质提供功能，糖链朝向外侧形成识别层。",points:["磷脂亲水头朝向两侧水相，疏水尾相向埋在膜内","整合膜蛋白穿越脂双层，外周膜蛋白附着在表面","人鼠细胞融合后，原先分居两侧的膜蛋白标记逐渐混合，说明部分膜蛋白可以沿膜侧向移动","磷脂酰丝氨酸主要位于内叶，脂质可侧向扩散但很少自发翻转"]},{id:"transport",no:"03",title:"跨膜运输：通道与泵",en:"CHANNELS, CARRIERS & PUMPS",book:3,sections:["第一节","第二节"],accent:"#8dd7ff",summary:"通道让离子顺梯度快速通过，泵用 ATP 逆梯度建立并维持电化学梯度；两者共同塑造膜电位与次级运输。",points:["通道蛋白形成亲水孔道，离子的净移动方向取决于浓度差和膜电位","钠钾泵利用 ATP 改变朝向，把离子逆电化学梯度转运","神经元的动作电位依靠离子通道迅速开闭，持续工作的钠钾泵维持这些通道所利用的离子梯度","每个循环泵出 3 个 Na⁺、泵入 2 个 K⁺，消耗 1 个 ATP，净移出一个正电荷"]},{id:"endomembrane",no:"04",title:"内膜系统与膜泡运输",en:"THE SECRETORY RIVER",book:4,sections:["第二节"],maps:[{book:4,sections:["第二节"]},{book:5,sections:["第一节","第二节"]}],accent:"#ffb27a",summary:"内质网、高尔基体和溶酶体通过膜泡连成一条动态河流：蛋白质在 ER 合成，在高尔基体修饰分选，最终抵达溶酶体或细胞外。",points:["粗面 ER 合成并初步折叠分泌蛋白和膜蛋白","高尔基体由弯曲扁平膜囊堆叠而成，参与糖基化、分选与包装","COPII/COPI、Rab 与 SNARE 保证膜泡定向运输和融合"]},{id:"mito-chloro",no:"05",title:"线粒体 / 叶绿体",en:"TWO ENERGY CONVERTERS",book:6,sections:["第一节","第二节","第三节"],accent:"#ffb36b",summary:"线粒体把化学能转成质子梯度，叶绿体把光能转成化学能；两者都用膜上的电子传递链和 ATP 合酶完成能量转换。",points:["线粒体内膜折叠成嵴，扩大氧化磷酸化面积","叶绿体类囊体堆叠成基粒，承载光反应","H⁺ 经 F₀F₁ ATP 合酶回流，驱动 ADP + Pi → ATP","F₁ 中央轴旋转驱动催化位点依次改变构象，α₃β₃ 头部由定子固定","两者都有自身 DNA，按内共生学说起源于细菌/蓝细菌"]},{id:"cytoskeleton",no:"06",title:"细胞骨架三纤维",en:"THE LIVING SCAFFOLD",book:7,sections:["第一节","第二节","第三节"],accent:"#9ee7ff",summary:"微丝、微管和中间丝在直径、极性、动力学和力学角色上分工不同，却共同把细胞组织成有张力、可运动、能运输的整体。",points:["微丝直径约 7 nm，有极性，肌球蛋白沿其运动","微管通常由 13 条原丝围成中空管壁，α/β 微管蛋白交替排列","观察右侧正端：α/β 二聚体接入使微管延长；稳定帽消退后，原丝外翻、微管回缩","中间丝直径约 10 nm，无极性，主要承担抗拉力","驱动蛋白向微管正极运动，动力蛋白向负极运动"]},{id:"nucleus",no:"07",title:"细胞核与染色质",en:"THE GENOME, CONTINUOUSLY READ",book:8,sections:["第一节","第二节","第三节","第四节","第五节","第六节"],accent:"#d3a4ff",summary:"核被膜把转录与翻译在空间上分开，核孔控制大分子交换，染色质在核内折叠成动态的三维调控网络。",points:["核孔复合体控制核质交换，核纤层支撑核膜","核孔复合体具有环状支架、胞质丝与核篮；支架不随货物运输旋转","核小体是染色质的基本单位，约 147 bp DNA 缠绕组蛋白八聚体","核仁组织 rRNA 转录、加工与核糖体亚基组装","Ran-GTP 在核内高、Ran-GDP 在胞质高，驱动核质运输的方向性"]},{id:"ribosome",no:"08",title:"核糖体与翻译",en:"THE TRANSLATION MACHINE",book:9,sections:["第一节","第二节"],accent:"#8cf0c8",summary:"核糖体把 mRNA 的碱基序列翻译成蛋白质：小亚基识别 mRNA，大亚基催化肽键形成，tRNA 按密码子递送氨基酸。",points:["原核核糖体为 70S，真核核糖体为 80S","不规则的大小亚基围成结合界面，rRNA 构成肽键形成的催化核心","多核糖体让同一条 mRNA 同时被多个核糖体翻译","A/P/E 位点依次完成氨酰-tRNA 进入、肽键形成和空 tRNA 释放"]},{id:"light-microscopy",no:"09",batch:2,title:"光学显微与荧光成像",en:"LIGHT & FLUORESCENCE MICROSCOPY",book:1,sections:["第一节"],accent:"#8fe8ff",summary:"光穿过样品，被物镜收集、滤片筛选后成像；荧光标记让特定分子从背景中“亮起来”，共聚焦则用点扫描去掉焦外光。",points:["分辨率受衍射极限限制，放大倍数不等于分辨率","荧光滤片把激发光和发射光分开，暗背景上只看见标记分子","共聚焦针孔抑制焦外荧光，超分辨方法进一步突破衍射极限"]},{id:"electron-microscopy",no:"10",batch:2,title:"电子显微镜",en:"ELECTRON MICROSCOPY",book:1,sections:["第一节"],accent:"#aab8ff",summary:"电子束在真空柱中被电磁透镜聚焦，穿过超薄样品或扫描表面；波长更短，使分辨率进入纳米尺度。",points:["TEM 让电子穿透超薄切片，观察细胞内部超微结构","SEM 收集表面二次电子，重建样品表面形貌","样品需固定、脱水、包埋、切片和染色，活细胞不能直接观察"]},{id:"centrifugation",no:"11",batch:2,title:"差速离心与亚细胞分离",en:"DIFFERENTIAL CENTRIFUGATION",book:1,sections:["第二节"],accent:"#ffcf8a",summary:"细胞被破碎后，不同大小和密度的细胞器以不同的速率沉降；逐步提高离心力，就能把细胞核、线粒体、微粒体等依次分离。",points:["低速离心先沉淀细胞核和未破碎细胞","每轮转移上清液，先后富集大细胞器、微粒体和游离核糖体","最终上清液保留可溶性组分；各级沉淀都是富集组分，仍可能混有其他结构"]},{id:"cell-culture",no:"12",batch:2,title:"细胞培养",en:"CELL CULTURE",book:1,sections:["第三节"],accent:"#9ff2c0",summary:"细胞在无菌、恒温、合适培养基和气体环境中贴壁或悬浮生长；培养瓶把“体内环境”压缩成一个可观察、可干预的小系统。",points:["原代细胞更接近体内状态，连续细胞系可长期传代","培养基提供营养、生长因子和缓冲体系，需定期换液","无菌操作、温度和 CO₂ 浓度决定培养是否成功"]},{id:"frap",no:"13",batch:2,title:"FRAP 荧光漂白恢复",en:"FLUORESCENCE RECOVERY AFTER PHOTOBLEACHING",book:1,sections:["第四节"],maps:[{book:1,sections:["第四节"]},{book:2,sections:["第二节"]}],accent:"#71f0d4",summary:"用强激光把一小块荧光区域漂白，再观察周围未漂白分子扩散进来；恢复曲线能报告分子的运动速度与结合状态。",points:["漂白后，邻近区域未漂白的标记分子移入观察区，荧光随之回升","恢复平台与可移动比例有关；有限时间内恢复不足也可能只是交换较慢","人鼠细胞融合实验跟踪两种标记在膜上混合，FRAP 跟踪局部荧光的恢复，两种观察都能提供膜成分侧向移动的证据"]},{id:"fret",no:"14",batch:2,title:"FRET 荧光共振能量转移",en:"FÖRSTER RESONANCE ENERGY TRANSFER",book:1,sections:["第四节"],accent:"#ff9fc9",summary:"两个荧光基团足够靠近时，供体把能量无辐射地传给受体；受体发光明暗变化，可读出纳米尺度的分子邻近与构象变化。",points:["FRET 效率随距离的六次方衰减，作用范围约 1–10 nm","供体发射下降、受体发射增强是经典读出","可构建 FRET 探针检测蛋白互作、钙离子和构象变化","桶状外壳与内部发色团示意一对荧光蛋白标记，并非所有 FRET 染料的形态"]}];function tr(i){return Ht.find(e=>e.id===i)||Ht[0]}const ma="186",Nh=0,Kl=1,Dh=2,nr=1,Uh=2,bs=3,hi=0,nn=1,Ft=2,Bn=0,Es=1,mn=2,Zl=3,Jl=4,Fh=5,Wi=100,Oh=101,Bh=102,zh=103,kh=104,Gh=200,Hh=201,Vh=202,Wh=203,Ql=204,jl=205,Xh=206,qh=207,Yh=208,$h=209,Kh=210,Zh=211,Jh=212,Qh=213,jh=214,ga=0,xa=1,_a=2,ws=3,va=4,Ma=5,ya=6,Sa=7,ec=0,ed=1,td=2,zn=0,ba=1,Ea=2,wa=3,Ts=4,Ta=5,Aa=6,Ra=7,tc=300,Si=301,Xi=302,Ca=303,Pa=304,ir=306,Ia=1e3,ni=1001,La=1002,Kt=1003,nd=1004,sr=1005,Jt=1006,Na=1007,bi=1008,gn=1009,nc=1010,ic=1011,As=1012,Da=1013,kn=1014,Pn=1015,hn=1016,Ua=1017,Fa=1018,Rs=1020,sc=35902,rc=35899,ac=1021,oc=1022,In=1023,ii=1026,Ei=1027,Oa=1028,Ba=1029,wi=1030,za=1031,ka=1033,rr=33776,ar=33777,or=33778,lr=33779,Ga=35840,Ha=35841,Va=35842,Wa=35843,Xa=36196,qa=37492,Ya=37496,$a=37488,Ka=37489,cr=37490,Za=37491,Ja=37808,Qa=37809,ja=37810,eo=37811,to=37812,no=37813,io=37814,so=37815,ro=37816,ao=37817,oo=37818,lo=37819,co=37820,uo=37821,ho=36492,fo=36494,po=36495,mo=36283,go=36284,ur=36285,xo=36286,id=3200,_o=0,sd=1,di="",xn="srgb",hr="srgb-linear",dr="linear",yt="srgb",vo=7680,rd=519,ad=512,od=513,ld=514,Mo=515,cd=516,ud=517,yo=518,hd=519,dd=35044,lc="300 es",Gn=2e3,Cs=2001;function fd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function pd(){const i=fr("canvas");return i.style.display="block",i}const cc={};function uc(...i){const e="THREE."+i.shift();console.log(e,...i)}function hc(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function it(...i){i=hc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function gt(...i){i=hc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function qi(...i){const e=i.join(" ");e in cc||(cc[e]=!0,it(...i))}function md(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const gd={[ga]:xa,[_a]:ya,[va]:Sa,[ws]:Ma,[xa]:ga,[ya]:_a,[Sa]:va,[Ma]:ws};class Ti{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let dc=1234567;const Ps=Math.PI/180,Is=180/Math.PI;function Ai(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]).toLowerCase()}function lt(i,e,t){return Math.max(e,Math.min(t,i))}function So(i,e){return(i%e+e)%e}function xd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function _d(i,e,t){return i!==e?(t-i)/(e-i):0}function Ls(i,e,t){return(1-t)*i+t*e}function vd(i,e,t,n){return Ls(i,e,1-Math.exp(-t*n))}function Md(i,e=1){return e-Math.abs(So(i,e*2)-e)}function yd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Sd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function bd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ed(i,e){return i+Math.random()*(e-i)}function wd(i){return i*(.5-Math.random())}function Td(i){i!==void 0&&(dc=i);let e=dc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ad(i){return i*Ps}function Rd(i){return i*Is}function Cd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Pd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Id(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ld(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),d=a((e+n)/2),m=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*d,l*m,l*u,o*c);break;case"YZY":i.set(l*u,o*d,l*m,o*c);break;case"ZXZ":i.set(l*m,l*u,o*d,o*c);break;case"XZX":i.set(o*d,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*d,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*d,o*c);break;default:it("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function sn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const Bt={DEG2RAD:Ps,RAD2DEG:Is,generateUUID:Ai,clamp:lt,euclideanModulo:So,mapLinear:xd,inverseLerp:_d,lerp:Ls,damp:vd,pingpong:Md,smoothstep:yd,smootherstep:Sd,randInt:bd,randFloat:Ed,randFloatSpread:wd,seededRandom:Td,degToRad:Ad,radToDeg:Rd,isPowerOfTwo:Cd,ceilPowerOfTwo:Pd,floorPowerOfTwo:Id,setQuaternionFromProperEuler:Ld,normalize:sn,denormalize:Yi},Hl=class Hl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Hl.prototype.isVector2=!0;let pe=Hl;class Ri{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],d=n[s+2],m=n[s+3],u=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(m!==x||l!==u||c!==f||d!==g){let h=l*u+c*f+d*g+m*x;h<0&&(u=-u,f=-f,g=-g,x=-x,h=-h);let p=1-o;if(h<.9995){const M=Math.acos(h),y=Math.sin(M);p=Math.sin(p*M)/y,o=Math.sin(o*M)/y,l=l*p+u*o,c=c*p+f*o,d=d*p+g*o,m=m*p+x*o}else{l=l*p+u*o,c=c*p+f*o,d=d*p+g*o,m=m*p+x*o;const M=1/Math.sqrt(l*l+c*c+d*d+m*m);l*=M,c*=M,d*=M,m*=M}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],d=n[s+3],m=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+d*m+l*f-c*u,e[t+1]=l*g+d*u+c*m-o*f,e[t+2]=c*g+d*f+o*u-l*m,e[t+3]=d*g-o*m-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(s/2),m=o(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*d*m+c*f*g,this._y=c*f*m-u*d*g,this._z=c*d*g+u*f*m,this._w=c*d*m-u*f*g;break;case"YXZ":this._x=u*d*m+c*f*g,this._y=c*f*m-u*d*g,this._z=c*d*g-u*f*m,this._w=c*d*m+u*f*g;break;case"ZXY":this._x=u*d*m-c*f*g,this._y=c*f*m+u*d*g,this._z=c*d*g+u*f*m,this._w=c*d*m-u*f*g;break;case"ZYX":this._x=u*d*m-c*f*g,this._y=c*f*m+u*d*g,this._z=c*d*g-u*f*m,this._w=c*d*m+u*f*g;break;case"YZX":this._x=u*d*m+c*f*g,this._y=c*f*m+u*d*g,this._z=c*d*g-u*f*m,this._w=c*d*m-u*f*g;break;case"XZY":this._x=u*d*m-c*f*g,this._y=c*f*m-u*d*g,this._z=c*d*g+u*f*m,this._w=c*d*m+u*f*g;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],m=t[10],u=n+o+m;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>m){const f=2*Math.sqrt(1+n-o-m);this._w=(d-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>m){const f=2*Math.sqrt(1+o-n-m);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+m-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-n*c,this._z=r*d+a*c+n*l-s*o,this._w=a*d-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Vl=class Vl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),d=2*(o*t-r*s),m=2*(r*n-a*t);return this.x=t+l*c+a*m-o*d,this.y=n+l*d+o*c-r*m,this.z=s+l*m+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bo.copy(this).projectOnVector(e),this.sub(bo)}reflect(e){return this.sub(bo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vl.prototype.isVector3=!0;let D=Vl;const bo=new D,fc=new Ri,Wl=class Wl{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],m=n[7],u=n[2],f=n[5],g=n[8],x=s[0],h=s[3],p=s[6],M=s[1],y=s[4],v=s[7],T=s[2],b=s[5],A=s[8];return r[0]=a*x+o*M+l*T,r[3]=a*h+o*y+l*b,r[6]=a*p+o*v+l*A,r[1]=c*x+d*M+m*T,r[4]=c*h+d*y+m*b,r[7]=c*p+d*v+m*A,r[2]=u*x+f*M+g*T,r[5]=u*h+f*y+g*b,r[8]=u*p+f*v+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-n*r*d+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],m=d*a-o*c,u=o*l-d*r,f=c*r-a*l,g=t*m+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=m*x,e[1]=(s*c-d*n)*x,e[2]=(o*n-s*a)*x,e[3]=u*x,e[4]=(d*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return qi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Eo.makeScale(e,t)),this}rotate(e){return qi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Eo.makeRotation(-e)),this}translate(e,t){return qi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Eo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Wl.prototype.isMatrix3=!0;let rt=Wl;const Eo=new rt,pc=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mc=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nd(){const i={enabled:!0,workingColorSpace:hr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===yt&&(s.r=si(s.r),s.g=si(s.g),s.b=si(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===yt&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===di?dr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return qi("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return qi("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[hr]:{primaries:e,whitePoint:n,transfer:dr,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:e,whitePoint:n,transfer:yt,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),i}const pt=Nd();function si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $i(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ki;class Dd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ki===void 0&&(Ki=fr("canvas")),Ki.width=e.width,Ki.height=e.height;const s=Ki.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ki}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=fr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=si(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(si(t[n]/255)*255):t[n]=si(t[n]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ud=0;class wo{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=Ai(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(To(s[a].image)):r.push(To(s[a]))}else r=To(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function To(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Dd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}let Fd=0;const Ao=new D;class rn extends Ti{constructor(e=rn.DEFAULT_IMAGE,t=rn.DEFAULT_MAPPING,n=ni,s=ni,r=Jt,a=bi,o=In,l=gn,c=rn.DEFAULT_ANISOTROPY,d=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Ai(),this.name="",this.source=new wo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ao).x}get height(){return this.source.getSize(Ao).y}get depth(){return this.source.getSize(Ao).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ia:e.x=e.x-Math.floor(e.x);break;case ni:e.x=e.x<0?0:1;break;case La:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ia:e.y=e.y-Math.floor(e.y);break;case ni:e.y=e.y<0?0:1;break;case La:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}rn.DEFAULT_IMAGE=null,rn.DEFAULT_MAPPING=tc,rn.DEFAULT_ANISOTROPY=1;const Xl=class Xl{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],d=l[4],m=l[8],u=l[1],f=l[5],g=l[9],x=l[2],h=l[6],p=l[10];if(Math.abs(d-u)<.01&&Math.abs(m-x)<.01&&Math.abs(g-h)<.01){if(Math.abs(d+u)<.1&&Math.abs(m+x)<.1&&Math.abs(g+h)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,v=(f+1)/2,T=(p+1)/2,b=(d+u)/4,A=(m+x)/4,_=(g+h)/4;return y>v&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=b/n,r=A/n):v>T?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=_/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=A/r,s=_/r),this.set(n,s,r,t),this}let M=Math.sqrt((h-g)*(h-g)+(m-x)*(m-x)+(u-d)*(u-d));return Math.abs(M)<.001&&(M=1),this.x=(h-g)/M,this.y=(m-x)/M,this.z=(u-d)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Xl.prototype.isVector4=!0;let Dt=Xl;class Od extends Ti{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:n.depth},r=new rn(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new wo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class an extends Od{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class gc extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bd extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const da=class da{constructor(e,t,n,s,r,a,o,l,c,d,m,u,f,g,x,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,d,m,u,f,g,x,h)}set(e,t,n,s,r,a,o,l,c,d,m,u,f,g,x,h){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=d,p[10]=m,p[14]=u,p[3]=f,p[7]=g,p[11]=x,p[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new da().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Zi.setFromMatrixColumn(e,0).length(),r=1/Zi.setFromMatrixColumn(e,1).length(),a=1/Zi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){const u=a*d,f=a*m,g=o*d,x=o*m;t[0]=l*d,t[4]=-l*m,t[8]=c,t[1]=f+g*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const u=l*d,f=l*m,g=c*d,x=c*m;t[0]=u+x*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*m,t[5]=a*d,t[9]=-o,t[2]=f*o-g,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){const u=l*d,f=l*m,g=c*d,x=c*m;t[0]=u-x*o,t[4]=-a*m,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*d,t[9]=x-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const u=a*d,f=a*m,g=o*d,x=o*m;t[0]=l*d,t[4]=g*c-f,t[8]=u*c+x,t[1]=l*m,t[5]=x*c+u,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const u=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*d,t[4]=x-u*m,t[8]=g*m+f,t[1]=m,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=f*m+g,t[10]=u-x*m}else if(e.order==="XZY"){const u=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*d,t[4]=-m,t[8]=c*d,t[1]=u*m+x,t[5]=a*d,t[9]=f*m-g,t[2]=g*m-f,t[6]=o*d,t[10]=x*m+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zd,e,kd)}lookAt(e,t,n){const s=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),fi.crossVectors(n,_n),fi.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),fi.crossVectors(n,_n)),fi.normalize(),pr.crossVectors(_n,fi),s[0]=fi.x,s[4]=pr.x,s[8]=_n.x,s[1]=fi.y,s[5]=pr.y,s[9]=_n.y,s[2]=fi.z,s[6]=pr.z,s[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],m=n[5],u=n[9],f=n[13],g=n[2],x=n[6],h=n[10],p=n[14],M=n[3],y=n[7],v=n[11],T=n[15],b=s[0],A=s[4],_=s[8],S=s[12],E=s[1],P=s[5],U=s[9],R=s[13],L=s[2],C=s[6],O=s[10],k=s[14],F=s[3],B=s[7],G=s[11],W=s[15];return r[0]=a*b+o*E+l*L+c*F,r[4]=a*A+o*P+l*C+c*B,r[8]=a*_+o*U+l*O+c*G,r[12]=a*S+o*R+l*k+c*W,r[1]=d*b+m*E+u*L+f*F,r[5]=d*A+m*P+u*C+f*B,r[9]=d*_+m*U+u*O+f*G,r[13]=d*S+m*R+u*k+f*W,r[2]=g*b+x*E+h*L+p*F,r[6]=g*A+x*P+h*C+p*B,r[10]=g*_+x*U+h*O+p*G,r[14]=g*S+x*R+h*k+p*W,r[3]=M*b+y*E+v*L+T*F,r[7]=M*A+y*P+v*C+T*B,r[11]=M*_+y*U+v*O+T*G,r[15]=M*S+y*R+v*k+T*W,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],m=e[6],u=e[10],f=e[14],g=e[3],x=e[7],h=e[11],p=e[15],M=l*f-c*u,y=o*f-c*m,v=o*u-l*m,T=a*f-c*d,b=a*u-l*d,A=a*m-o*d;return t*(x*M-h*y+p*v)-n*(g*M-h*T+p*b)+s*(g*y-x*T+p*A)-r*(g*v-x*b+h*A)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return t*(a*d-o*c)-n*(r*d-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],m=e[9],u=e[10],f=e[11],g=e[12],x=e[13],h=e[14],p=e[15],M=t*o-n*a,y=t*l-s*a,v=t*c-r*a,T=n*l-s*o,b=n*c-r*o,A=s*c-r*l,_=d*x-m*g,S=d*h-u*g,E=d*p-f*g,P=m*h-u*x,U=m*p-f*x,R=u*p-f*h,L=M*R-y*U+v*P+T*E-b*S+A*_;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/L;return e[0]=(o*R-l*U+c*P)*C,e[1]=(s*U-n*R-r*P)*C,e[2]=(x*A-h*b+p*T)*C,e[3]=(u*b-m*A-f*T)*C,e[4]=(l*E-a*R-c*S)*C,e[5]=(t*R-s*E+r*S)*C,e[6]=(h*v-g*A-p*y)*C,e[7]=(d*A-u*v+f*y)*C,e[8]=(a*U-o*E+c*_)*C,e[9]=(n*E-t*U-r*_)*C,e[10]=(g*b-x*v+p*M)*C,e[11]=(m*v-d*b-f*M)*C,e[12]=(o*S-a*P-l*_)*C,e[13]=(t*P-n*S+s*_)*C,e[14]=(x*y-g*T-h*M)*C,e[15]=(d*T-m*y+u*M)*C,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,d=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+n,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,d=a+a,m=o+o,u=r*c,f=r*d,g=r*m,x=a*d,h=a*m,p=o*m,M=l*c,y=l*d,v=l*m,T=n.x,b=n.y,A=n.z;return s[0]=(1-(x+p))*T,s[1]=(f+v)*T,s[2]=(g-y)*T,s[3]=0,s[4]=(f-v)*b,s[5]=(1-(u+p))*b,s[6]=(h+M)*b,s[7]=0,s[8]=(g+y)*A,s[9]=(h-M)*A,s[10]=(1-(u+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Zi.set(s[0],s[1],s[2]).length();const o=Zi.set(s[4],s[5],s[6]).length(),l=Zi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ln.copy(this);const c=1/a,d=1/o,m=1/l;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=d,Ln.elements[5]*=d,Ln.elements[6]*=d,Ln.elements[8]*=m,Ln.elements[9]*=m,Ln.elements[10]*=m,t.setFromRotationMatrix(Ln),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Gn,l=!1){const c=this.elements,d=2*r/(t-e),m=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s);let g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===Gn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Cs)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=m,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Gn,l=!1){const c=this.elements,d=2/(t-e),m=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s);let g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===Gn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Cs)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=m,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};da.prototype.isMatrix4=!0;let vt=da;const Zi=new D,Ln=new vt,zd=new D(0,0,0),kd=new D(1,1,1),fi=new D,pr=new D,_n=new D,xc=new vt,_c=new Ri;class yn{constructor(e=0,t=0,n=0,s=yn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],m=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-m,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-lt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _c.setFromEuler(this),this.setFromQuaternion(_c,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}yn.DEFAULT_ORDER="XYZ";class Ro{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Gd=0;const vc=new D,Ji=new Ri,ri=new vt,mr=new D,Ns=new D,Hd=new D,Vd=new Ri,Mc=new D(1,0,0),yc=new D(0,1,0),Sc=new D(0,0,1),bc={type:"added"},Wd={type:"removed"},Qi={type:"childadded",child:null},Co={type:"childremoved",child:null};class Tt extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tt.DEFAULT_UP.clone();const e=new D,t=new yn,n=new Ri,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new vt},normalMatrix:{value:new rt}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=Tt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ji.setFromAxisAngle(e,t),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(e,t){return Ji.setFromAxisAngle(e,t),this.quaternion.premultiply(Ji),this}rotateX(e){return this.rotateOnAxis(Mc,e)}rotateY(e){return this.rotateOnAxis(yc,e)}rotateZ(e){return this.rotateOnAxis(Sc,e)}translateOnAxis(e,t){return vc.copy(e).applyQuaternion(this.quaternion),this.position.add(vc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mc,e)}translateY(e){return this.translateOnAxis(yc,e)}translateZ(e){return this.translateOnAxis(Sc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mr.copy(e):mr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(Ns,mr,this.up):ri.lookAt(mr,Ns,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),Ji.setFromRotationMatrix(ri),this.quaternion.premultiply(Ji.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bc),Qi.child=e,this.dispatchEvent(Qi),Qi.child=null):gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wd),Co.child=e,this.dispatchEvent(Co),Co.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bc),Qi.child=e,this.dispatchEvent(Qi),Qi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,e,Hd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,Vd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const m=l[c];r(e.shapes,m)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),m=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),m.length>0&&(n.shapes=m),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Tt.DEFAULT_UP=new D(0,1,0),Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Be extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Xd={type:"move"};class Po{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const h=t.getJointPose(x,n),p=this._getHandJoint(c,x);h!==null&&(p.matrix.fromArray(h.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=h.radius),p.visible=h!==null}const d=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],u=d.position.distanceTo(m.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Be;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Ec={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},gr={h:0,s:0,l:0};function Io(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class ke{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=pt.workingColorSpace){if(e=So(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Io(a,r,e+1/3),this.g=Io(a,r,e),this.b=Io(a,r,e-1/3)}return pt.colorSpaceToWorking(this,s),this}setStyle(e,t=xn){function n(r){r!==void 0&&parseFloat(r)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xn){const n=Ec[e.toLowerCase()];return n!==void 0?this.setHex(n,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=si(e.r),this.g=si(e.g),this.b=si(e.b),this}copyLinearToSRGB(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xn){return pt.workingToColorSpace(jt.copy(this),e),Math.round(lt(jt.r*255,0,255))*65536+Math.round(lt(jt.g*255,0,255))*256+Math.round(lt(jt.b*255,0,255))}getHexString(e=xn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(jt.copy(this),t);const n=jt.r,s=jt.g,r=jt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const d=(o+a)/2;if(o===a)l=0,c=0;else{const m=a-o;switch(c=d<=.5?m/(a+o):m/(2-a-o),a){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=xn){pt.workingToColorSpace(jt.copy(this),e);const t=jt.r,n=jt.g,s=jt.b;return e!==xn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(gr);const n=Ls(pi.h,gr.h,t),s=Ls(pi.s,gr.s,t),r=Ls(pi.l,gr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const jt=new ke;ke.NAMES=Ec;class Lo{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ke(e),this.density=t}clone(){return new Lo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class No extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Nn=new D,ai=new D,Do=new D,oi=new D,ji=new D,es=new D,wc=new D,Uo=new D,Fo=new D,Oo=new D,Bo=new Dt,zo=new Dt,ko=new Dt;class Dn{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Nn.subVectors(e,t),s.cross(Nn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Nn.subVectors(s,t),ai.subVectors(n,t),Do.subVectors(e,t);const a=Nn.dot(Nn),o=Nn.dot(ai),l=Nn.dot(Do),c=ai.dot(ai),d=ai.dot(Do),m=a*c-o*o;if(m===0)return r.set(0,0,0),null;const u=1/m,f=(c*l-o*d)*u,g=(a*d-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oi.x),l.addScaledVector(a,oi.y),l.addScaledVector(o,oi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Bo.setScalar(0),zo.setScalar(0),ko.setScalar(0),Bo.fromBufferAttribute(e,t),zo.fromBufferAttribute(e,n),ko.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Bo,r.x),a.addScaledVector(zo,r.y),a.addScaledVector(ko,r.z),a}static isFrontFacing(e,t,n,s){return Nn.subVectors(n,t),ai.subVectors(e,t),Nn.cross(ai).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Nn.cross(ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Dn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Dn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Dn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Dn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Dn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;ji.subVectors(s,n),es.subVectors(r,n),Uo.subVectors(e,n);const l=ji.dot(Uo),c=es.dot(Uo);if(l<=0&&c<=0)return t.copy(n);Fo.subVectors(e,s);const d=ji.dot(Fo),m=es.dot(Fo);if(d>=0&&m<=d)return t.copy(s);const u=l*m-d*c;if(u<=0&&l>=0&&d<=0)return a=l/(l-d),t.copy(n).addScaledVector(ji,a);Oo.subVectors(e,r);const f=ji.dot(Oo),g=es.dot(Oo);if(g>=0&&f<=g)return t.copy(r);const x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(es,o);const h=d*g-f*m;if(h<=0&&m-d>=0&&f-g>=0)return wc.subVectors(r,s),o=(m-d)/(m-d+(f-g)),t.copy(s).addScaledVector(wc,o);const p=1/(h+x+u);return a=x*p,o=u*p,t.copy(n).addScaledVector(ji,a).addScaledVector(es,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class on{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Un):Un.fromBufferAttribute(r,a),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xr.copy(n.boundingBox)),xr.applyMatrix4(e.matrixWorld),this.union(xr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ds),_r.subVectors(this.max,Ds),ts.subVectors(e.a,Ds),ns.subVectors(e.b,Ds),is.subVectors(e.c,Ds),mi.subVectors(ns,ts),gi.subVectors(is,ns),Ci.subVectors(ts,is);let t=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-Ci.z,Ci.y,mi.z,0,-mi.x,gi.z,0,-gi.x,Ci.z,0,-Ci.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-Ci.y,Ci.x,0];return!Go(t,ts,ns,is,_r)||(t=[1,0,0,0,1,0,0,0,1],!Go(t,ts,ns,is,_r))?!1:(vr.crossVectors(mi,gi),t=[vr.x,vr.y,vr.z],Go(t,ts,ns,is,_r))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const li=[new D,new D,new D,new D,new D,new D,new D,new D],Un=new D,xr=new on,ts=new D,ns=new D,is=new D,mi=new D,gi=new D,Ci=new D,Ds=new D,_r=new D,vr=new D,Pi=new D;function Go(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Pi.fromArray(i,r);const o=s.x*Math.abs(Pi.x)+s.y*Math.abs(Pi.y)+s.z*Math.abs(Pi.z),l=e.dot(Pi),c=t.dot(Pi),d=n.dot(Pi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const kt=new D,Mr=new pe;let qd=0;class dn extends Ti{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=dd,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Mr.fromBufferAttribute(this,t),Mr.applyMatrix3(e),this.setXY(t,Mr.x,Mr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Yi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=sn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Yi(t,this.array)),t}setX(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Yi(t,this.array)),t}setY(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Yi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Yi(t,this.array)),t}setW(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),n=sn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),n=sn(n,this.array),s=sn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),n=sn(n,this.array),s=sn(s,this.array),r=sn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class Tc extends dn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Ac extends dn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class je extends dn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Yd=new on,Us=new D,Ho=new D;class Ii{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Yd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Us.subVectors(e,this.center);const t=Us.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Us,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ho.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Us.copy(e.center).add(Ho)),this.expandByPoint(Us.copy(e.center).sub(Ho))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let $d=0;const Sn=new vt,Vo=new Tt,ss=new D,vn=new on,Fs=new on,Yt=new D;class Ct extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fd(e)?Ac:Tc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,t,n){return Sn.makeTranslation(e,t,n),this.applyMatrix4(Sn),this}scale(e,t,n){return Sn.makeScale(e,t,n),this.applyMatrix4(Sn),this}lookAt(e){return Vo.lookAt(e),Vo.updateMatrix(),this.applyMatrix4(Vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ss).negate(),this.translate(ss.x,ss.y,ss.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new je(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new on);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(vn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Fs.setFromBufferAttribute(o),this.morphTargetsRelative?(Yt.addVectors(vn.min,Fs.min),vn.expandByPoint(Yt),Yt.addVectors(vn.max,Fs.max),vn.expandByPoint(Yt)):(vn.expandByPoint(Fs.min),vn.expandByPoint(Fs.max))}vn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Yt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Yt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Yt.fromBufferAttribute(o,c),l&&(ss.fromBufferAttribute(e,c),Yt.add(ss)),s=Math.max(s,n.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new dn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[];for(let _=0;_<n.count;_++)o[_]=new D,l[_]=new D;const c=new D,d=new D,m=new D,u=new pe,f=new pe,g=new pe,x=new D,h=new D;function p(_,S,E){c.fromBufferAttribute(n,_),d.fromBufferAttribute(n,S),m.fromBufferAttribute(n,E),u.fromBufferAttribute(r,_),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,E),d.sub(c),m.sub(c),f.sub(u),g.sub(u);const P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(x.copy(d).multiplyScalar(g.y).addScaledVector(m,-f.y).multiplyScalar(P),h.copy(m).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(P),o[_].add(x),o[S].add(x),o[E].add(x),l[_].add(h),l[S].add(h),l[E].add(h))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let _=0,S=M.length;_<S;++_){const E=M[_],P=E.start,U=E.count;for(let R=P,L=P+U;R<L;R+=3)p(e.getX(R+0),e.getX(R+1),e.getX(R+2))}const y=new D,v=new D,T=new D,b=new D;function A(_){T.fromBufferAttribute(s,_),b.copy(T);const S=o[_];y.copy(S),y.sub(T.multiplyScalar(T.dot(S))).normalize(),v.crossVectors(b,S);const P=v.dot(l[_])<0?-1:1;a.setXYZW(_,y.x,y.y,y.z,P)}for(let _=0,S=M.length;_<S;++_){const E=M[_],P=E.start,U=E.count;for(let R=P,L=P+U;R<L;R+=3)A(e.getX(R+0)),A(e.getX(R+1)),A(e.getX(R+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new dn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,d=new D,m=new D;if(e)for(let u=0,f=e.count;u<f;u+=3){const g=e.getX(u+0),x=e.getX(u+1),h=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,h),d.subVectors(a,r),m.subVectors(s,r),d.cross(m),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,h),o.add(d),l.add(d),c.add(d),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(h,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),d.subVectors(a,r),m.subVectors(s,r),d.cross(m),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,m=o.normalized,u=new c.constructor(l.length*d);let f=0,g=0;for(let x=0,h=l.length;x<h;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*d;for(let p=0;p<d;p++)u[g++]=c[f++]}return new dn(u,d,m)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ct,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let d=0,m=c.length;d<m;d++){const u=c[d],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let m=0,u=c.length;m<u;m++){const f=c[m];d.push(f.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(t))}const r=e.morphAttributes;for(const c in r){const d=[],m=r[c];for(let u=0,f=m.length;u<f;u++)d.push(m[u].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,d=a.length;c<d;c++){const m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Wo=new D,Kd=new D,Zd=new rt;class xi{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Wo.subVectors(n,t).cross(Kd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Wo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Zd.getNormalMatrix(e),s=this.coplanarPoint(Wo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Jd=0;class Li extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Ai(),this.name="",this.type="Material",this.blending=Es,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ql,this.blendDst=jl,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vo,this.stencilZFail=vo,this.stencilZPass=vo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new xi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pe().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const ci=new D,Xo=new D,yr=new D,Sr=new D;class br{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Xo.copy(e).add(t).multiplyScalar(.5),yr.copy(t).sub(e).normalize(),Sr.copy(this.origin).sub(Xo);const r=e.distanceTo(t)*.5,a=-this.direction.dot(yr),o=Sr.dot(this.direction),l=-Sr.dot(yr),c=Sr.lengthSq(),d=Math.abs(1-a*a);let m,u,f,g;if(d>0)if(m=a*l-o,u=a*o-l,g=r*d,m>=0)if(u>=-g)if(u<=g){const x=1/d;m*=x,u*=x,f=m*(m+a*u+2*o)+u*(a*m+u+2*l)+c}else u=r,m=Math.max(0,-(a*u+o)),f=-m*m+u*(u+2*l)+c;else u=-r,m=Math.max(0,-(a*u+o)),f=-m*m+u*(u+2*l)+c;else u<=-g?(m=Math.max(0,-(-a*r+o)),u=m>0?-r:Math.min(Math.max(-r,-l),r),f=-m*m+u*(u+2*l)+c):u<=g?(m=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(m=Math.max(0,-(a*r+o)),u=m>0?r:Math.min(Math.max(-r,-l),r),f=-m*m+u*(u+2*l)+c);else u=a>0?-r:r,m=Math.max(0,-(a*u+o)),f=-m*m+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Xo).addScaledVector(yr,u),f}intersectSphere(e,t){if(e.radius<0)return null;ci.subVectors(e.center,this.origin);const n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,d=1/this.direction.y,m=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),d>=0?(r=(e.min.y-u.y)*d,a=(e.max.y-u.y)*d):(r=(e.max.y-u.y)*d,a=(e.min.y-u.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(e.min.z-u.z)*m,l=(e.max.z-u.z)*m):(o=(e.max.z-u.z)*m,l=(e.min.z-u.z)*m),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,m=e.x-a.x,u=e.y-a.y,f=e.z-a.z,g=t.x-a.x,x=t.y-a.y,h=t.z-a.z,p=n.x-a.x,M=n.y-a.y,y=n.z-a.z,v=Math.abs(l),T=Math.abs(c),b=Math.abs(d);let A,_,S,E,P,U,R,L,C,O,k,F;if(v>=T&&v>=b?(S=l,U=m,C=g,F=p,l>=0?(A=c,_=d,E=u,P=f,R=x,L=h,O=M,k=y):(A=d,_=c,E=f,P=u,R=h,L=x,O=y,k=M)):T>=b?(S=c,U=u,C=x,F=M,c>=0?(A=d,_=l,E=f,P=m,R=h,L=g,O=y,k=p):(A=l,_=d,E=m,P=f,R=g,L=h,O=p,k=y)):(S=d,U=f,C=h,F=y,d>=0?(A=l,_=c,E=m,P=u,R=g,L=x,O=p,k=M):(A=c,_=l,E=u,P=m,R=x,L=g,O=M,k=p)),S===0)return null;const B=A/S,G=_/S,W=1/S,ne=E-B*U,le=P-G*U,Te=R-B*C,Ce=L-G*C,be=O-B*F,K=k-G*F,ie=be*Ce-K*Te,me=ne*K-le*be,Ie=Te*le-Ce*ne;if(s){if(ie<0||me<0||Ie<0)return null}else if((ie<0||me<0||Ie<0)&&(ie>0||me>0||Ie>0))return null;const Se=ie+me+Ie;if(Se===0)return null;const ae=W*(ie*U+me*C+Ie*F);return(Se>0?ae<0:ae>0)?null:this.at(ae/Se,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Vt extends Li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Rc=new vt,Ni=new br,Er=new Ii,Cc=new D,wr=new D,Tr=new D,Ar=new D,qo=new D,Rr=new D,Pc=new D,Cr=new D;class Wt extends Tt{constructor(e=new Ct,t=new Vt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Rr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const d=o[l],m=r[l];d!==0&&(qo.fromBufferAttribute(m,e),a?Rr.addScaledVector(qo,d):Rr.addScaledVector(qo.sub(t),d))}t.add(Rr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Er.copy(n.boundingSphere),Er.applyMatrix4(r),Ni.copy(e.ray).recast(e.near),!(Er.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(Er,Cc)===null||Ni.origin.distanceToSquared(Cc)>(e.far-e.near)**2))&&(Rc.copy(r).invert(),Ni.copy(e.ray).applyMatrix4(Rc),!(n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ni)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,m=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){const h=u[g],p=a[h.materialIndex],M=Math.max(h.start,f.start),y=Math.min(o.count,Math.min(h.start+h.count,f.start+f.count));for(let v=M,T=y;v<T;v+=3){const b=o.getX(v),A=o.getX(v+1),_=o.getX(v+2);s=Pr(this,p,e,n,c,d,m,b,A,_),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=h.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let h=g,p=x;h<p;h+=3){const M=o.getX(h),y=o.getX(h+1),v=o.getX(h+2);s=Pr(this,a,e,n,c,d,m,M,y,v),s&&(s.faceIndex=Math.floor(h/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){const h=u[g],p=a[h.materialIndex],M=Math.max(h.start,f.start),y=Math.min(l.count,Math.min(h.start+h.count,f.start+f.count));for(let v=M,T=y;v<T;v+=3){const b=v,A=v+1,_=v+2;s=Pr(this,p,e,n,c,d,m,b,A,_),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=h.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let h=g,p=x;h<p;h+=3){const M=h,y=h+1,v=h+2;s=Pr(this,a,e,n,c,d,m,M,y,v),s&&(s.faceIndex=Math.floor(h/3),t.push(s))}}}}function Qd(i,e,t,n,s,r,a,o){let l;if(e.side===nn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===hi,o),l===null)return null;Cr.copy(o),Cr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Cr);return c<t.near||c>t.far?null:{distance:c,point:Cr.clone(),object:i}}function Pr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,wr),i.getVertexPosition(l,Tr),i.getVertexPosition(c,Ar);const d=Qd(i,e,t,n,wr,Tr,Ar,Pc);if(d){const m=new D;Dn.getBarycoord(Pc,wr,Tr,Ar,m),s&&(d.uv=Dn.getInterpolatedAttribute(s,o,l,c,m,new pe)),r&&(d.uv1=Dn.getInterpolatedAttribute(r,o,l,c,m,new pe)),a&&(d.normal=Dn.getInterpolatedAttribute(a,o,l,c,m,new D),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new D,materialIndex:0};Dn.getNormal(wr,Tr,Ar,u.normal),d.face=u,d.barycoord=m}return d}class Ic extends rn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Kt,d=Kt,m,u){super(null,a,o,l,c,d,s,r,m,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Lc extends dn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const rs=new vt,Nc=new vt,Ir=[],Dc=new on,jd=new vt,Os=new Wt,Bs=new Ii;class bn extends Wt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Lc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,jd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new on),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rs),Dc.copy(e.boundingBox).applyMatrix4(rs),this.boundingBox.union(Dc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ii),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rs),Bs.copy(e.boundingSphere).applyMatrix4(rs),this.boundingSphere.union(Bs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Os.geometry=this.geometry,Os.material=this.material,Os.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bs.copy(this.boundingSphere),Bs.applyMatrix4(n),e.ray.intersectsSphere(Bs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,rs),Nc.multiplyMatrices(n,rs),Os.matrixWorld=Nc,Os.raycast(e,Ir);for(let a=0,o=Ir.length;a<o;a++){const l=Ir[a];l.instanceId=r,l.object=this,t.push(l)}Ir.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Lc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ic(new Float32Array(s*this.count),s,this.count,Oa,Pn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Di=new Ii,ef=new pe(.5,.5),Lr=new D;class Yo{constructor(e=new xi,t=new xi,n=new xi,s=new xi,r=new xi,a=new xi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Gn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],m=r[5],u=r[6],f=r[7],g=r[8],x=r[9],h=r[10],p=r[11],M=r[12],y=r[13],v=r[14],T=r[15];if(s[0].setComponents(c-a,f-d,p-g,T-M).normalize(),s[1].setComponents(c+a,f+d,p+g,T+M).normalize(),s[2].setComponents(c+o,f+m,p+x,T+y).normalize(),s[3].setComponents(c-o,f-m,p-x,T-y).normalize(),n)s[4].setComponents(l,u,h,v).normalize(),s[5].setComponents(c-l,f-u,p-h,T-v).normalize();else if(s[4].setComponents(c-l,f-u,p-h,T-v).normalize(),t===Gn)s[5].setComponents(c+l,f+u,p+h,T+v).normalize();else if(t===Cs)s[5].setComponents(l,u,h,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(e){Di.center.set(0,0,0);const t=ef.distanceTo(e.center);return Di.radius=.7071067811865476+t,Di.applyMatrix4(e.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Lr.x=s.normal.x>0?e.max.x:e.min.x,Lr.y=s.normal.y>0?e.max.y:e.min.y,Lr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Lr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class $o extends Li{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Nr=new D,Dr=new D,Uc=new vt,zs=new br,Ur=new Ii,Ko=new D,Fc=new D;class Oc extends Tt{constructor(e=new Ct,t=new $o){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Nr.fromBufferAttribute(t,s-1),Dr.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Nr.distanceTo(Dr);e.setAttribute("lineDistance",new je(n,1))}else it("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ur.copy(n.boundingSphere),Ur.applyMatrix4(s),Ur.radius+=r,e.ray.intersectsSphere(Ur)===!1)return;Uc.copy(s).invert(),zs.copy(e.ray).applyMatrix4(Uc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,d=n.index,u=n.attributes.position;if(d!==null){const f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=f,h=g-1;x<h;x+=c){const p=d.getX(x),M=d.getX(x+1),y=Fr(this,e,zs,l,p,M,x);y&&t.push(y)}if(this.isLineLoop){const x=d.getX(g-1),h=d.getX(f),p=Fr(this,e,zs,l,x,h,g-1);p&&t.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=f,h=g-1;x<h;x+=c){const p=Fr(this,e,zs,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){const x=Fr(this,e,zs,l,g-1,f,g-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Fr(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(Nr.fromBufferAttribute(o,s),Dr.fromBufferAttribute(o,r),t.distanceSqToSegment(Nr,Dr,Ko,Fc)>n)return;Ko.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Ko);if(!(c<e.near||c>e.far))return{distance:c,point:Fc.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Bc=new D,zc=new D;class tf extends Oc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Bc.fromBufferAttribute(t,s),zc.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Bc.distanceTo(zc);e.setAttribute("lineDistance",new je(n,1))}else it("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class kc extends Li{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Gc=new vt,Zo=new br,Or=new Ii,Br=new D;class nf extends Tt{constructor(e=new Ct,t=new kc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere),Or.applyMatrix4(s),Or.radius+=r,e.ray.intersectsSphere(Or)===!1)return;Gc.copy(s).invert(),Zo.copy(e.ray).applyMatrix4(Gc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,m=n.attributes.position;if(c!==null){const u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=u,x=f;g<x;g++){const h=c.getX(g);Br.fromBufferAttribute(m,h),Hc(Br,h,l,s,e,t,this)}}else{const u=Math.max(0,a.start),f=Math.min(m.count,a.start+a.count);for(let g=u,x=f;g<x;g++)Br.fromBufferAttribute(m,g),Hc(Br,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Hc(i,e,t,n,s,r,a){const o=Zo.distanceSqToPoint(i);if(o<t){const l=new D;Zo.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Vc extends rn{constructor(e=[],t=Si,n,s,r,a,o,l,c,d){super(e,t,n,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ks extends rn{constructor(e,t,n=kn,s,r,a,o=Kt,l=Kt,c,d=ii,m=1){if(d!==ii&&d!==Ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:m};super(u,s,r,a,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class sf extends ks{constructor(e,t=kn,n=Si,s,r,a=Kt,o=Kt,l,c=ii){const d={width:e,height:e,depth:1},m=[d,d,d,d,d,d];super(e,e,t,n,s,r,a,o,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Wc extends rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class En extends Ct{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],d=[],m=[];let u=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(d,3)),this.setAttribute("uv",new je(m,2));function g(x,h,p,M,y,v,T,b,A,_,S){const E=v/A,P=T/_,U=v/2,R=T/2,L=b/2,C=A+1,O=_+1;let k=0,F=0;const B=new D;for(let G=0;G<O;G++){const W=G*P-R;for(let ne=0;ne<C;ne++){const le=ne*E-U;B[x]=le*M,B[h]=W*y,B[p]=L,c.push(B.x,B.y,B.z),B[x]=0,B[h]=0,B[p]=b>0?1:-1,d.push(B.x,B.y,B.z),m.push(ne/A),m.push(1-G/_),k+=1}}for(let G=0;G<_;G++)for(let W=0;W<A;W++){const ne=u+W+C*G,le=u+W+C*(G+1),Te=u+(W+1)+C*(G+1),Ce=u+(W+1)+C*G;l.push(ne,le,Ce),l.push(le,Te,Ce),F+=6}o.addGroup(f,F,S),f+=F,u+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new En(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class zr extends Ct{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],d=t/2,m=Math.PI/2*e,u=t,f=2*m+u,g=n*2+r,x=s+1,h=new D,p=new D;for(let M=0;M<=g;M++){let y=0,v=0,T=0,b=0;if(M<=n){const S=M/n,E=S*Math.PI/2;v=-d-e*Math.cos(E),T=e*Math.sin(E),b=-e*Math.cos(E),y=S*m}else if(M<=n+r){const S=(M-n)/r;v=-d+S*t,T=e,b=0,y=m+S*u}else{const S=(M-n-r)/n,E=S*Math.PI/2;v=d+e*Math.sin(E),T=e*Math.cos(E),b=e*Math.sin(E),y=m+u+S*m}const A=Math.max(0,Math.min(1,y/f));let _=0;M===0?_=.5/s:M===g&&(_=-.5/s);for(let S=0;S<=s;S++){const E=S/s,P=E*Math.PI*2,U=Math.sin(P),R=Math.cos(P);p.x=-T*R,p.y=v,p.z=T*U,o.push(p.x,p.y,p.z),h.set(-T*R,b,T*U),h.normalize(),l.push(h.x,h.y,h.z),c.push(E+_,A)}if(M>0){const S=(M-1)*x;for(let E=0;E<s;E++){const P=S+E,U=S+E+1,R=M*x+E,L=M*x+E+1;a.push(P,U,R),a.push(U,L,R)}}}this.setIndex(a),this.setAttribute("position",new je(o,3)),this.setAttribute("normal",new je(l,3)),this.setAttribute("uv",new je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zr(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class kr extends Ct{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new D,d=new pe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let m=0,u=3;m<=t;m++,u+=3){const f=n+m/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(a[u]/e+1)/2,d.y=(a[u+1]/e+1)/2,l.push(d.x,d.y)}for(let m=1;m<=t;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new je(a,3)),this.setAttribute("normal",new je(o,3)),this.setAttribute("uv",new je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class st extends Ct{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const d=[],m=[],u=[],f=[];let g=0;const x=[],h=n/2;let p=0;M(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(d),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(u,3)),this.setAttribute("uv",new je(f,2));function M(){const v=new D,T=new D;let b=0;const A=(t-e)/n;for(let _=0;_<=r;_++){const S=[],E=_/r,P=E*(t-e)+e;for(let U=0;U<=s;U++){const R=U/s,L=R*l+o,C=Math.sin(L),O=Math.cos(L);T.x=P*C,T.y=-E*n+h,T.z=P*O,m.push(T.x,T.y,T.z),v.set(C,A,O).normalize(),u.push(v.x,v.y,v.z),f.push(R,1-E),S.push(g++)}x.push(S)}for(let _=0;_<s;_++)for(let S=0;S<r;S++){const E=x[S][_],P=x[S+1][_],U=x[S+1][_+1],R=x[S][_+1];(e>0||S!==0)&&(d.push(E,P,R),b+=3),(t>0||S!==r-1)&&(d.push(P,U,R),b+=3)}c.addGroup(p,b,0),p+=b}function y(v){const T=g,b=new pe,A=new D;let _=0;const S=v===!0?e:t,E=v===!0?1:-1;for(let U=1;U<=s;U++)m.push(0,h*E,0),u.push(0,E,0),f.push(.5,.5),g++;const P=g;for(let U=0;U<=s;U++){const L=U/s*l+o,C=Math.cos(L),O=Math.sin(L);A.x=S*O,A.y=h*E,A.z=S*C,m.push(A.x,A.y,A.z),u.push(0,E,0),b.x=C*.5+.5,b.y=O*.5*E+.5,f.push(b.x,b.y),g++}for(let U=0;U<s;U++){const R=T+U,L=P+U;v===!0?d.push(L,L+1,R):d.push(L+1,L,R),_+=3}c.addGroup(p,_,v===!0?1:2),p+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new st(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Jo extends st{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Jo(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Qo extends Ct{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),d(),this.setAttribute("position",new je(r,3)),this.setAttribute("normal",new je(r.slice(),3)),this.setAttribute("uv",new je(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const y=new D,v=new D,T=new D;for(let b=0;b<t.length;b+=3)f(t[b+0],y),f(t[b+1],v),f(t[b+2],T),l(y,v,T,M)}function l(M,y,v,T){const b=T+1,A=[];for(let _=0;_<=b;_++){A[_]=[];const S=M.clone().lerp(v,_/b),E=y.clone().lerp(v,_/b),P=b-_;for(let U=0;U<=P;U++)U===0&&_===b?A[_][U]=S:A[_][U]=S.clone().lerp(E,U/P)}for(let _=0;_<b;_++)for(let S=0;S<2*(b-_)-1;S++){const E=Math.floor(S/2);S%2===0?(u(A[_][E+1]),u(A[_+1][E]),u(A[_][E])):(u(A[_][E+1]),u(A[_+1][E+1]),u(A[_+1][E]))}}function c(M){const y=new D;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(M),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function d(){const M=new D;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];const v=h(M)/2/Math.PI+.5,T=p(M)/Math.PI+.5;a.push(v,1-T)}g(),m()}function m(){for(let M=0;M<a.length;M+=6){const y=a[M+0],v=a[M+2],T=a[M+4],b=Math.max(y,v,T),A=Math.min(y,v,T);b>.9&&A<.1&&(y<.2&&(a[M+0]+=1),v<.2&&(a[M+2]+=1),T<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function f(M,y){const v=M*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function g(){const M=new D,y=new D,v=new D,T=new D,b=new pe,A=new pe,_=new pe;for(let S=0,E=0;S<r.length;S+=9,E+=6){M.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),b.set(a[E+0],a[E+1]),A.set(a[E+2],a[E+3]),_.set(a[E+4],a[E+5]),T.copy(M).add(y).add(v).divideScalar(3);const P=h(T);x(b,E+0,M,P),x(A,E+2,y,P),x(_,E+4,v,P)}}function x(M,y,v,T){T<0&&M.x===1&&(a[y]=M.x-1),v.x===0&&v.z===0&&(a[y]=T/2/Math.PI+.5)}function h(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qo(e.vertices,e.indices,e.radius,e.detail)}}class Hn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){it("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const d=n[s],u=n[s+1]-d,f=(a-d)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new pe:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new D,s=[],r=[],a=[],o=new D,l=new vt;for(let f=0;f<=e;f++){const g=f/e;s[f]=this.getTangentAt(g,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE;const d=Math.abs(s[0].x),m=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),m<=c&&(c=m,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(lt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(lt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class jo extends Hn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new pe){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const d=Math.cos(this.aRotation),m=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*d-f*m+this.aX,c=u*m+f*d+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class rf extends jo{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function el(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,d,m){let u=(a-r)/c-(o-r)/(c+d)+(o-a)/d,f=(o-a)/d-(l-a)/(d+m)+(l-o)/m;u*=d,f*=d,s(a,o,u,f)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const Xc=new D,qc=new D,tl=new el,nl=new el,il=new el;class wn extends Hn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,d;this.closed||o>0?c=s[(o-1)%r]:(qc.subVectors(s[0],s[1]).add(s[0]),c=qc);const m=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(Xc.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Xc),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(m),f),x=Math.pow(m.distanceToSquared(u),f),h=Math.pow(u.distanceToSquared(d),f);x<1e-4&&(x=1),g<1e-4&&(g=x),h<1e-4&&(h=x),tl.initNonuniformCatmullRom(c.x,m.x,u.x,d.x,g,x,h),nl.initNonuniformCatmullRom(c.y,m.y,u.y,d.y,g,x,h),il.initNonuniformCatmullRom(c.z,m.z,u.z,d.z,g,x,h)}else this.curveType==="catmullrom"&&(tl.initCatmullRom(c.x,m.x,u.x,d.x,this.tension),nl.initCatmullRom(c.y,m.y,u.y,d.y,this.tension),il.initCatmullRom(c.z,m.z,u.z,d.z,this.tension));return n.set(tl.calc(l),nl.calc(l),il.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Yc(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function af(i,e){const t=1-i;return t*t*e}function of(i,e){return 2*(1-i)*i*e}function lf(i,e){return i*i*e}function Gs(i,e,t,n){return af(i,e)+of(i,t)+lf(i,n)}function cf(i,e){const t=1-i;return t*t*t*e}function uf(i,e){const t=1-i;return 3*t*t*i*e}function hf(i,e){return 3*(1-i)*i*i*e}function df(i,e){return i*i*i*e}function Hs(i,e,t,n,s){return cf(i,e)+uf(i,t)+hf(i,n)+df(i,s)}class $c extends Hn{constructor(e=new pe,t=new pe,n=new pe,s=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new pe){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Hs(e,s.x,r.x,a.x,o.x),Hs(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ff extends Hn{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Hs(e,s.x,r.x,a.x,o.x),Hs(e,s.y,r.y,a.y,o.y),Hs(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Kc extends Hn{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class pf extends Hn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Zc extends Hn{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Gs(e,s.x,r.x,a.x),Gs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Jc extends Hn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Gs(e,s.x,r.x,a.x),Gs(e,s.y,r.y,a.y),Gs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Qc extends Hn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],d=s[a>s.length-2?s.length-1:a+1],m=s[a>s.length-3?s.length-1:a+2];return n.set(Yc(o,l.x,c.x,d.x,m.x),Yc(o,l.y,c.y,d.y,m.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new pe().fromArray(s))}return this}}var Gr=Object.freeze({__proto__:null,ArcCurve:rf,CatmullRomCurve3:wn,CubicBezierCurve:$c,CubicBezierCurve3:ff,EllipseCurve:jo,LineCurve:Kc,LineCurve3:pf,QuadraticBezierCurve:Zc,QuadraticBezierCurve3:Jc,SplineCurve:Qc});class mf extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gr[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const d=l[c];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Gr[s.type]().fromJSON(s))}return this}}class jc extends mf{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Kc(this.currentPoint.clone(),new pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Zc(this.currentPoint.clone(),new pe(e,t),new pe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new $c(this.currentPoint.clone(),new pe(e,t),new pe(n,s),new pe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Qc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new jo(e,t,n,s,r,a,o,l);if(this.curves.length>0){const m=c.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(c);const d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Hr extends jc{constructor(e){super(e),this.uuid=Ai(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new jc().fromJSON(s))}return this}}function gf(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=eu(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=yf(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let d=o,m=l;for(let u=t;u<s;u+=t){const f=i[u],g=i[u+1];f<o&&(o=f),g<l&&(l=g),f>d&&(d=f),g>m&&(m=g)}c=Math.max(d-o,m-l),c=c!==0?32767/c:0}return Vs(r,a,t,o,l,c,0),a}function eu(i,e,t,n,s){let r;if(s===Lf(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=su(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=su(a/n|0,i[a],i[a+1],r);return r&&as(r,r.next)&&(qs(r),r=r.next),r}function Ui(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(as(t,t.next)||Ot(t.prev,t,t.next)===0)){if(qs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Vs(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Tf(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?_f(i,n,s,r):xf(i)){e.push(l.i,i.i,c.i),qs(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=vf(Ui(i),e),Vs(i,e,t,n,s,r,2)):a===2&&Mf(i,e,t,n,s,r):Vs(Ui(i),e,t,n,s,r,1);break}}}function xf(i){const e=i.prev,t=i,n=i.next;if(Ot(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,d=Math.min(s,r,a),m=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c);let g=n.next;for(;g!==e;){if(g.x>=d&&g.x<=u&&g.y>=m&&g.y<=f&&Ws(s,o,r,l,a,c,g.x,g.y)&&Ot(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function _f(i,e,t,n){const s=i.prev,r=i,a=i.next;if(Ot(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,d=s.y,m=r.y,u=a.y,f=Math.min(o,l,c),g=Math.min(d,m,u),x=Math.max(o,l,c),h=Math.max(d,m,u),p=sl(f,g,e,t,n),M=sl(x,h,e,t,n);let y=i.prevZ,v=i.nextZ;for(;y&&y.z>=p&&v&&v.z<=M;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=h&&y!==s&&y!==a&&Ws(o,d,l,m,c,u,y.x,y.y)&&Ot(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=f&&v.x<=x&&v.y>=g&&v.y<=h&&v!==s&&v!==a&&Ws(o,d,l,m,c,u,v.x,v.y)&&Ot(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=h&&y!==s&&y!==a&&Ws(o,d,l,m,c,u,y.x,y.y)&&Ot(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=M;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=h&&v!==s&&v!==a&&Ws(o,d,l,m,c,u,v.x,v.y)&&Ot(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function vf(i,e){let t=i;do{const n=t.prev,s=t.next.next;!as(n,s)&&nu(n,t,t.next,s)&&Xs(n,s)&&Xs(s,n)&&(e.push(n.i,t.i,s.i),qs(t),qs(t.next),t=i=s),t=t.next}while(t!==i);return Ui(t)}function Mf(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Cf(a,o)){let l=iu(a,o);a=Ui(a,a.next),l=Ui(l,l.next),Vs(a,e,t,n,s,r,0),Vs(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function yf(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=eu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Rf(c))}s.sort(Sf);for(let r=0;r<s.length;r++)t=bf(s[r],t);return t}function Sf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function bf(i,e){const t=Ef(i,e);if(!t)return e;const n=iu(t,i);return Ui(n,n.next),Ui(t,t.next)}function Ef(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(as(i,t))return t;do{if(as(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const m=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(m<=n&&m>r&&(r=m,a=t.x<t.next.x?t:t.next,m===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let d=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&tu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const m=Math.abs(s-t.y)/(n-t.x);Xs(t,i)&&(m<d||m===d&&(t.x>a.x||t.x===a.x&&wf(a,t)))&&(a=t,d=m)}t=t.next}while(t!==o);return a}function wf(i,e){return Ot(i.prev,i,e.prev)<0&&Ot(e.next,i,i.next)<0}function Tf(i,e,t,n){let s=i;do s.z===0&&(s.z=sl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Af(s)}function Af(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function sl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Rf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function tu(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ws(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&tu(i,e,t,n,s,r,a,o)}function Cf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Pf(i,e)&&(Xs(i,e)&&Xs(e,i)&&If(i,e)&&(Ot(i.prev,i,e.prev)||Ot(i,e.prev,e))||as(i,e)&&Ot(i.prev,i,i.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function as(i,e){return i.x===e.x&&i.y===e.y}function nu(i,e,t,n){const s=Wr(Ot(i,e,t)),r=Wr(Ot(i,e,n)),a=Wr(Ot(t,n,i)),o=Wr(Ot(t,n,e));return!!(s!==r&&a!==o||s===0&&Vr(i,t,e)||r===0&&Vr(i,n,e)||a===0&&Vr(t,i,n)||o===0&&Vr(t,e,n))}function Vr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Wr(i){return i>0?1:i<0?-1:0}function Pf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&nu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Xs(i,e){return Ot(i.prev,i,i.next)<0?Ot(i,e,i.next)>=0&&Ot(i,i.prev,e)>=0:Ot(i,e,i.prev)<0||Ot(i,i.next,e)<0}function If(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function iu(i,e){const t=rl(i.i,i.x,i.y),n=rl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function su(i,e,t,n){const s=rl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function qs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function rl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Lf(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Nf{static triangulate(e,t,n=2){return gf(e,t,n)}}class os{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return os.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];ru(e),au(n,e);let a=e.length;t.forEach(ru);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,au(n,t[l]);const o=Nf.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function ru(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function au(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class ls extends Ct{constructor(e=new Hr([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new je(s,3)),this.setAttribute("uv",new je(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,m=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,h=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Df;let y,v=!1,T,b,A,_;if(p){y=p.getSpacedPoints(d),v=!0,u=!1;const J=p.isCatmullRomCurve3?p.closed:!1;T=p.computeFrenetFrames(d,J),b=new D,A=new D,_=new D}u||(h=0,f=0,g=0,x=0);const S=o.extractPoints(c);let E=S.shape;const P=S.holes;if(!os.isClockWise(E)){E=E.reverse();for(let J=0,Z=P.length;J<Z;J++){const z=P[J];os.isClockWise(z)&&(P[J]=z.reverse())}}function R(J){const z=10000000000000001e-36;let _e=J[0];for(let ve=1;ve<=J.length;ve++){const He=ve%J.length,ze=J[He],We=ze.x-_e.x,Ze=ze.y-_e.y,H=We*We+Ze*Ze,nt=Math.max(Math.abs(ze.x),Math.abs(ze.y),Math.abs(_e.x),Math.abs(_e.y)),fe=z*nt*nt;if(H<=fe){J.splice(He,1),ve--;continue}_e=ze}}R(E),P.forEach(R);const L=P.length,C=E;for(let J=0;J<L;J++){const Z=P[J];E=E.concat(Z)}function O(J,Z,z){return Z||gt("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(Z,z)}const k=E.length;function F(J,Z,z){let _e,ve,He;const ze=J.x-Z.x,We=J.y-Z.y,Ze=z.x-J.x,H=z.y-J.y,nt=ze*ze+We*We,fe=ze*H-We*Ze;if(Math.abs(fe)>Number.EPSILON){const N=Math.sqrt(nt),w=Math.sqrt(Ze*Ze+H*H),V=Z.x-We/N,Y=Z.y+ze/N,Q=z.x-H/w,xe=z.y+Ze/w,Ee=((Q-V)*H-(xe-Y)*Ze)/(ze*H-We*Ze);_e=V+ze*Ee-J.x,ve=Y+We*Ee-J.y;const te=_e*_e+ve*ve;if(te<=2)return new pe(_e,ve);He=Math.sqrt(te/2)}else{let N=!1;ze>Number.EPSILON?Ze>Number.EPSILON&&(N=!0):ze<-Number.EPSILON?Ze<-Number.EPSILON&&(N=!0):Math.sign(We)===Math.sign(H)&&(N=!0),N?(_e=-We,ve=ze,He=Math.sqrt(nt)):(_e=ze,ve=We,He=Math.sqrt(nt/2))}return new pe(_e/He,ve/He)}const B=[];for(let J=0,Z=C.length,z=Z-1,_e=J+1;J<Z;J++,z++,_e++)z===Z&&(z=0),_e===Z&&(_e=0),B[J]=F(C[J],C[z],C[_e]);const G=[];let W,ne=B.concat();for(let J=0,Z=L;J<Z;J++){const z=P[J];W=[];for(let _e=0,ve=z.length,He=ve-1,ze=_e+1;_e<ve;_e++,He++,ze++)He===ve&&(He=0),ze===ve&&(ze=0),W[_e]=F(z[_e],z[He],z[ze]);G.push(W),ne=ne.concat(W)}let le;if(h===0)le=os.triangulateShape(C,P);else{const J=[],Z=[];for(let z=0;z<h;z++){const _e=z/h,ve=f*Math.cos(_e*Math.PI/2),He=g*Math.sin(_e*Math.PI/2)+x;for(let ze=0,We=C.length;ze<We;ze++){const Ze=O(C[ze],B[ze],He);me(Ze.x,Ze.y,-ve),_e===0&&J.push(Ze)}for(let ze=0,We=L;ze<We;ze++){const Ze=P[ze];W=G[ze];const H=[];for(let nt=0,fe=Ze.length;nt<fe;nt++){const N=O(Ze[nt],W[nt],He);me(N.x,N.y,-ve),_e===0&&H.push(N)}_e===0&&Z.push(H)}}le=os.triangulateShape(J,Z)}const Te=le.length,Ce=g+x;for(let J=0;J<k;J++){const Z=u?O(E[J],ne[J],Ce):E[J];v?(A.copy(T.normals[0]).multiplyScalar(Z.x),b.copy(T.binormals[0]).multiplyScalar(Z.y),_.copy(y[0]).add(A).add(b),me(_.x,_.y,_.z)):me(Z.x,Z.y,0)}for(let J=1;J<=d;J++)for(let Z=0;Z<k;Z++){const z=u?O(E[Z],ne[Z],Ce):E[Z];v?(A.copy(T.normals[J]).multiplyScalar(z.x),b.copy(T.binormals[J]).multiplyScalar(z.y),_.copy(y[J]).add(A).add(b),me(_.x,_.y,_.z)):me(z.x,z.y,m/d*J)}for(let J=h-1;J>=0;J--){const Z=J/h,z=f*Math.cos(Z*Math.PI/2),_e=g*Math.sin(Z*Math.PI/2)+x;for(let ve=0,He=C.length;ve<He;ve++){const ze=O(C[ve],B[ve],_e);me(ze.x,ze.y,m+z)}for(let ve=0,He=P.length;ve<He;ve++){const ze=P[ve];W=G[ve];for(let We=0,Ze=ze.length;We<Ze;We++){const H=O(ze[We],W[We],_e);v?me(H.x,H.y+y[d-1].y,y[d-1].x+z):me(H.x,H.y,m+z)}}}be(),K();function be(){const J=s.length/3;if(u){let Z=0,z=k*Z;for(let _e=0;_e<Te;_e++){const ve=le[_e];Ie(ve[2]+z,ve[1]+z,ve[0]+z)}Z=d+h*2,z=k*Z;for(let _e=0;_e<Te;_e++){const ve=le[_e];Ie(ve[0]+z,ve[1]+z,ve[2]+z)}}else{for(let Z=0;Z<Te;Z++){const z=le[Z];Ie(z[2],z[1],z[0])}for(let Z=0;Z<Te;Z++){const z=le[Z];Ie(z[0]+k*d,z[1]+k*d,z[2]+k*d)}}n.addGroup(J,s.length/3-J,0)}function K(){const J=s.length/3;let Z=0;ie(C,Z),Z+=C.length;for(let z=0,_e=P.length;z<_e;z++){const ve=P[z];ie(ve,Z),Z+=ve.length}n.addGroup(J,s.length/3-J,1)}function ie(J,Z){let z=J.length;for(;--z>=0;){const _e=z;let ve=z-1;ve<0&&(ve=J.length-1);for(let He=0,ze=d+h*2;He<ze;He++){const We=k*He,Ze=k*(He+1),H=Z+_e+We,nt=Z+ve+We,fe=Z+ve+Ze,N=Z+_e+Ze;Se(H,nt,fe,N)}}}function me(J,Z,z){l.push(J),l.push(Z),l.push(z)}function Ie(J,Z,z){ae(J),ae(Z),ae(z);const _e=s.length/3,ve=M.generateTopUV(n,s,_e-3,_e-2,_e-1);Ae(ve[0]),Ae(ve[1]),Ae(ve[2])}function Se(J,Z,z,_e){ae(J),ae(Z),ae(_e),ae(Z),ae(z),ae(_e);const ve=s.length/3,He=M.generateSideWallUV(n,s,ve-6,ve-3,ve-2,ve-1);Ae(He[0]),Ae(He[1]),Ae(He[3]),Ae(He[1]),Ae(He[2]),Ae(He[3])}function ae(J){s.push(l[J*3+0]),s.push(l[J*3+1]),s.push(l[J*3+2])}function Ae(J){r.push(J.x),r.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Uf(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Gr[s.type]().fromJSON(s)),new ls(n,e.options)}}const Df={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],d=e[s*3+1];return[new pe(r,a),new pe(o,l),new pe(c,d)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],d=e[n*3+1],m=e[n*3+2],u=e[s*3],f=e[s*3+1],g=e[s*3+2],x=e[r*3],h=e[r*3+1],p=e[r*3+2];return Math.abs(o-d)<Math.abs(a-c)?[new pe(a,1-l),new pe(c,1-m),new pe(u,1-g),new pe(x,1-p)]:[new pe(o,1-l),new pe(d,1-m),new pe(f,1-g),new pe(h,1-p)]}};function Uf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class al extends Qo{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new al(e.radius,e.detail)}}class ln extends Ct{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=lt(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],d=1/t,m=new D,u=new pe,f=new D,g=new D,x=new D;let h=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:h=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-h,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:h=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-h,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let M=0;M<=t;M++){const y=n+M*d*s,v=Math.sin(y),T=Math.cos(y);for(let b=0;b<=e.length-1;b++){m.x=e[b].x*v,m.y=e[b].y,m.z=e[b].x*T,a.push(m.x,m.y,m.z),u.x=M/t,u.y=b/(e.length-1),o.push(u.x,u.y);const A=l[3*b+0]*v,_=l[3*b+1],S=l[3*b+0]*T;c.push(A,_,S)}}for(let M=0;M<t;M++)for(let y=0;y<e.length-1;y++){const v=y+M*e.length,T=v,b=v+e.length,A=v+e.length+1,_=v+1;r.push(T,b,_),r.push(A,_,b)}this.setIndex(r),this.setAttribute("position",new je(a,3)),this.setAttribute("uv",new je(o,2)),this.setAttribute("normal",new je(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ln(e.points,e.segments,e.phiStart,e.phiLength)}}class Fi extends Ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,d=l+1,m=e/o,u=t/l,f=[],g=[],x=[],h=[];for(let p=0;p<d;p++){const M=p*u-a;for(let y=0;y<c;y++){const v=y*m-r;g.push(v,-M,0),x.push(0,0,1),h.push(y/o),h.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){const y=M+c*p,v=M+c*(p+1),T=M+1+c*(p+1),b=M+1+c*p;f.push(y,v,b),f.push(v,T,b)}this.setIndex(f),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Pt extends Ct{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const d=[],m=new D,u=new D,f=[],g=[],x=[],h=[];for(let p=0;p<=n;p++){const M=[],y=p/n,v=a+y*o,T=e*Math.cos(v),b=Math.sqrt(e*e-T*T);let A=0;p===0&&a===0?A=.5/t:p===n&&l===Math.PI&&(A=-.5/t);for(let _=0;_<=t;_++){const S=_/t,E=s+S*r;m.x=-b*Math.cos(E),m.y=T,m.z=b*Math.sin(E),g.push(m.x,m.y,m.z),u.copy(m).normalize(),x.push(u.x,u.y,u.z),h.push(S+A,1-y),M.push(c++)}d.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){const y=d[p][M+1],v=d[p][M],T=d[p+1][M],b=d[p+1][M+1];(p!==0||a>0)&&f.push(y,v,b),(p!==n-1||l<Math.PI)&&f.push(v,T,b)}this.setIndex(f),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Oi extends Ct{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],d=[],m=[],u=new D,f=new D,g=new D;for(let x=0;x<=n;x++){const h=a+x/n*o;for(let p=0;p<=s;p++){const M=p/s*r;f.x=(e+t*Math.cos(h))*Math.cos(M),f.y=(e+t*Math.cos(h))*Math.sin(M),f.z=t*Math.sin(h),c.push(f.x,f.y,f.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),g.subVectors(f,u).normalize(),d.push(g.x,g.y,g.z),m.push(p/s),m.push(x/n)}}for(let x=1;x<=n;x++)for(let h=1;h<=s;h++){const p=(s+1)*x+h-1,M=(s+1)*(x-1)+h-1,y=(s+1)*(x-1)+h,v=(s+1)*x+h;l.push(p,M,v),l.push(M,y,v)}this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(d,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Vn extends Ct{constructor(e=new Jc(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new D,l=new D,c=new pe;let d=new D;const m=[],u=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(u,3)),this.setAttribute("uv",new je(f,2));function x(){for(let y=0;y<t;y++)h(y);h(r===!1?t:0),M(),p()}function h(y){d=e.getPointAt(y/t,d);const v=a.normals[y],T=a.binormals[y];for(let b=0;b<=s;b++){const A=b/s*Math.PI*2,_=Math.sin(A),S=-Math.cos(A);l.x=S*v.x+_*T.x,l.y=S*v.y+_*T.y,l.z=S*v.z+_*T.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=d.x+n*l.x,o.y=d.y+n*l.y,o.z=d.z+n*l.z,m.push(o.x,o.y,o.z)}}function p(){for(let y=1;y<=t;y++)for(let v=1;v<=s;v++){const T=(s+1)*(y-1)+(v-1),b=(s+1)*y+(v-1),A=(s+1)*y+v,_=(s+1)*(y-1)+v;g.push(T,b,_),g.push(b,A,_)}}function M(){for(let y=0;y<=t;y++)for(let v=0;v<=s;v++)c.x=y/t,c.y=v/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Vn(new Gr[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function cs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(ou(s))s.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(ou(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function cn(i){const e={};for(let t=0;t<i.length;t++){const n=cs(i[t]);for(const s in n)e[s]=n[s]}return e}function ou(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ff(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function lu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}const Ys={clone:cs,merge:cn};var Of=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $t extends Li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Of,this.fragmentShader=Bf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cs(e.uniforms),this.uniformsGroups=Ff(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ke().setHex(s.value);break;case"v2":this.uniforms[n].value=new pe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Dt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new rt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new vt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class cu extends $t{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ui extends Li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_o,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class us extends ui{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class zf extends Li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=id,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class kf extends Li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class uu extends Tt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class hu extends uu{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const ol=new vt,du=new D,fu=new D;class Gf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yo,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;du.setFromMatrixPosition(e.matrixWorld),t.position.copy(du),fu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ol.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ol,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Cs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ol)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Xr=new D,qr=new Ri,Wn=new D;class pu extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Xr,qr,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xr,qr,Wn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Xr,qr,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xr,qr,Wn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const _i=new D,mu=new pe,gu=new pe;class Tn extends pu{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Is*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ps*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Is*2*Math.atan(Math.tan(Ps*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_i.x,_i.y).multiplyScalar(-e/_i.z),_i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_i.x,_i.y).multiplyScalar(-e/_i.z)}getViewSize(e,t){return this.getViewBounds(e,mu,gu),t.subVectors(gu,mu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ps*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class $s extends pu{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Hf extends Gf{constructor(){super(new $s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class hs extends uu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new Hf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const ds=-90,fs=1;class Vf extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Tn(ds,fs,e,t);s.layers=this.layers,this.add(s);const r=new Tn(ds,fs,e,t);r.layers=this.layers,this.add(r);const a=new Tn(ds,fs,e,t);a.layers=this.layers,this.add(a);const o=new Tn(ds,fs,e,t);o.layers=this.layers,this.add(o);const l=new Tn(ds,fs,e,t);l.layers=this.layers,this.add(l);const c=new Tn(ds,fs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Cs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,d]=this.children,m=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;e.isWebGLRenderer===!0?h=e.state.buffers.depth.getReversed():h=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(m,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Wf extends Tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Xf{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=qf.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function qf(){this._document.hidden===!1&&this.reset()}const xu=new vt;class _u{constructor(e,t,n=0,s=1/0){this.ray=new br(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ro,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):gt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return xu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xu),this}intersectObject(e,t=!0,n=[]){return ll(e,this,n,t),n.sort(vu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ll(e[s],this,n,t);return n.sort(vu),n}}function vu(i,e){return i.distance-e.distance}function ll(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)ll(r[a],e,t,!0)}}class Yf{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,it("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const ql=class ql{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){const r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};ql.prototype.isMatrix2=!0;let Mu=ql;class $f extends tf{constructor(e=10,t=10,n=4473924,s=8947848){n=new ke(n),s=new ke(s);const r=t/2,a=e/t,o=e/2,l=[],c=[];for(let u=0,f=0,g=-o;u<=t;u++,g+=a){l.push(-o,0,g,o,0,g),l.push(g,0,-o,g,0,o);const x=u===r?n:s;x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3}const d=new Ct;d.setAttribute("position",new je(l,3)),d.setAttribute("color",new je(c,3));const m=new $o({vertexColors:!0,toneMapped:!1});super(d,m),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}function yu(i,e,t,n){const s=Kf(n);switch(t){case ac:return i*e;case Oa:return i*e/s.components*s.byteLength;case Ba:return i*e/s.components*s.byteLength;case wi:return i*e*2/s.components*s.byteLength;case za:return i*e*2/s.components*s.byteLength;case oc:return i*e*3/s.components*s.byteLength;case In:return i*e*4/s.components*s.byteLength;case ka:return i*e*4/s.components*s.byteLength;case rr:case ar:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case or:case lr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ha:case Wa:return Math.max(i,16)*Math.max(e,8)/4;case Ga:case Va:return Math.max(i,8)*Math.max(e,8)/2;case Xa:case qa:case $a:case Ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ya:case cr:case Za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ja:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case eo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case to:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case no:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case io:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case so:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ro:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ao:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case oo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case lo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case co:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case uo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ho:case fo:case po:return Math.ceil(i/4)*Math.ceil(e/4)*16;case mo:case go:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ur:case xo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Kf(i){switch(i){case gn:case nc:return{byteLength:1,components:1};case As:case ic:case hn:return{byteLength:2,components:1};case Ua:case Fa:return{byteLength:2,components:4};case kn:case Da:case Pn:return{byteLength:4,components:1};case sc:case rc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ma}})),typeof window<"u"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ma);function Su(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Zf(i){const e=new WeakMap;function t(o,l){const c=o.array,d=o.usage,m=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,d),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:m}}function n(o,l,c){const d=l.array,m=l.updateRanges;if(i.bindBuffer(c,o),m.length===0)i.bufferSubData(c,0,d);else{m.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<m.length;f++){const g=m[u],x=m[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,m[u]=x)}m.length=u+1;for(let f=0,g=m.length;f<g;f++){const x=m[f];i.bufferSubData(c,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Jf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qf=`#ifdef USE_ALPHAHASH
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
#endif`,jf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ep=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,np=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ip=`#ifdef USE_AOMAP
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
#endif`,sp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rp=`#ifdef USE_BATCHING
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
#endif`,ap=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,op=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,up=`#ifdef USE_IRIDESCENCE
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
#endif`,hp=`#ifdef USE_BUMPMAP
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
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_p=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Mp=`#define PI 3.141592653589793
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
} // validated`,yp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sp=`vec3 transformedNormal = objectNormal;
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
#endif`,bp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ep=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ap="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Pp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Lp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Np=`#ifdef USE_ENVMAP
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
#endif`,Dp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Up=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Op=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bp=`#ifdef USE_GRADIENTMAP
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
}`,zp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Vp=`#ifdef USE_ENVMAP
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
#endif`,Wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$p=`PhysicalMaterial material;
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
#endif`,Kp=`uniform sampler2D dfgLUT;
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
}`,Zp=`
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
#endif`,Jp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jp=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,e0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,t0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,s0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,o0=`#if defined( USE_POINTS_UV )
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
#endif`,l0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,c0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,u0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,h0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,d0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f0=`#ifdef USE_MORPHTARGETS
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
#endif`,p0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,g0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,x0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,M0=`#ifdef USE_NORMALMAP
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
#endif`,y0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,S0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,b0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,w0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,T0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,A0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,C0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,I0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,L0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,N0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,F0=`float getShadowMask() {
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
}`,O0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B0=`#ifdef USE_SKINNING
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
#endif`,z0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,k0=`#ifdef USE_SKINNING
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
#endif`,G0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,W0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,X0=`#ifdef USE_TRANSMISSION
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
#endif`,q0=`#ifdef USE_TRANSMISSION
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
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ct={alphahash_fragment:Jf,alphahash_pars_fragment:Qf,alphamap_fragment:jf,alphamap_pars_fragment:ep,alphatest_fragment:tp,alphatest_pars_fragment:np,aomap_fragment:ip,aomap_pars_fragment:sp,batching_pars_vertex:rp,batching_vertex:ap,begin_vertex:op,beginnormal_vertex:lp,bsdfs:cp,iridescence_fragment:up,bumpmap_pars_fragment:hp,clipping_planes_fragment:dp,clipping_planes_pars_fragment:fp,clipping_planes_pars_vertex:pp,clipping_planes_vertex:mp,color_fragment:gp,color_pars_fragment:xp,color_pars_vertex:_p,color_vertex:vp,common:Mp,cube_uv_reflection_fragment:yp,defaultnormal_vertex:Sp,displacementmap_pars_vertex:bp,displacementmap_vertex:Ep,emissivemap_fragment:wp,emissivemap_pars_fragment:Tp,colorspace_fragment:Ap,colorspace_pars_fragment:Rp,envmap_fragment:Cp,envmap_common_pars_fragment:Pp,envmap_pars_fragment:Ip,envmap_pars_vertex:Lp,envmap_physical_pars_fragment:Vp,envmap_vertex:Np,fog_vertex:Dp,fog_pars_vertex:Up,fog_fragment:Fp,fog_pars_fragment:Op,gradientmap_pars_fragment:Bp,lightmap_pars_fragment:zp,lights_lambert_fragment:kp,lights_lambert_pars_fragment:Gp,lights_pars_begin:Hp,lights_toon_fragment:Wp,lights_toon_pars_fragment:Xp,lights_phong_fragment:qp,lights_phong_pars_fragment:Yp,lights_physical_fragment:$p,lights_physical_pars_fragment:Kp,lights_fragment_begin:Zp,lights_fragment_maps:Jp,lights_fragment_end:Qp,lightprobes_pars_fragment:jp,logdepthbuf_fragment:e0,logdepthbuf_pars_fragment:t0,logdepthbuf_pars_vertex:n0,logdepthbuf_vertex:i0,map_fragment:s0,map_pars_fragment:r0,map_particle_fragment:a0,map_particle_pars_fragment:o0,metalnessmap_fragment:l0,metalnessmap_pars_fragment:c0,morphinstance_vertex:u0,morphcolor_vertex:h0,morphnormal_vertex:d0,morphtarget_pars_vertex:f0,morphtarget_vertex:p0,normal_fragment_begin:m0,normal_fragment_maps:g0,normal_pars_fragment:x0,normal_pars_vertex:_0,normal_vertex:v0,normalmap_pars_fragment:M0,clearcoat_normal_fragment_begin:y0,clearcoat_normal_fragment_maps:S0,clearcoat_pars_fragment:b0,iridescence_pars_fragment:E0,opaque_fragment:w0,packing:T0,premultiplied_alpha_fragment:A0,project_vertex:R0,dithering_fragment:C0,dithering_pars_fragment:P0,roughnessmap_fragment:I0,roughnessmap_pars_fragment:L0,shadowmap_pars_fragment:N0,shadowmap_pars_vertex:D0,shadowmap_vertex:U0,shadowmask_pars_fragment:F0,skinbase_vertex:O0,skinning_pars_vertex:B0,skinning_vertex:z0,skinnormal_vertex:k0,specularmap_fragment:G0,specularmap_pars_fragment:H0,tonemapping_fragment:V0,tonemapping_pars_fragment:W0,transmission_fragment:X0,transmission_pars_fragment:q0,uv_pars_fragment:Y0,uv_pars_vertex:$0,uv_vertex:K0,worldpos_vertex:Z0,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},Ue={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new D},probesMax:{value:new D},probesResolution:{value:new D}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Xn={basic:{uniforms:cn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:cn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:cn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:cn([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:cn([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new ke(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:cn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:cn([Ue.points,Ue.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:cn([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:cn([Ue.common,Ue.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:cn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:cn([Ue.sprite,Ue.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:cn([Ue.common,Ue.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:cn([Ue.lights,Ue.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Xn.physical={uniforms:cn([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};const Yr={r:0,b:0,g:0},J0=new vt,bu=new rt;bu.set(-1,0,0,0,1,0,0,0,1);function Q0(i,e,t,n,s,r){const a=new ke(0);let o=s===!0?0:1,l,c,d=null,m=0,u=null;function f(M){let y=M.isScene===!0?M.background:null;if(y&&y.isTexture){const v=M.backgroundBlurriness>0;y=e.get(y,v)}return y}function g(M){let y=!1;const v=f(M);v===null?h(a,o):v&&v.isColor&&(h(v,1),y=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(M,y){const v=f(y);v&&(v.isCubeTexture||v.mapping===ir)?(c===void 0&&(c=new Wt(new En(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:cs(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,b,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(J0.makeRotationFromEuler(y.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(bu),c.material.toneMapped=pt.getTransfer(v.colorSpace)!==yt,(d!==v||m!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=v,m=v.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Wt(new Fi(2,2),new $t({name:"BackgroundMaterial",uniforms:cs(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=pt.getTransfer(v.colorSpace)!==yt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||m!==v.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=v,m=v.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function h(M,y){M.getRGB(Yr,lu(i)),t.buffers.color.setClear(Yr.r,Yr.g,Yr.b,y,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),o=y,h(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,h(a,o)},render:g,addToRenderList:x,dispose:p}}function j0(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(P,U,R,L,C){let O=!1;const k=m(P,L,R,U);r!==k&&(r=k,c(r.object)),O=f(P,L,R,C),O&&g(P,L,R,C),C!==null&&e.update(C,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,v(P,U,R,L),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function d(P){return i.deleteVertexArray(P)}function m(P,U,R,L){const C=L.wireframe===!0;let O=n[U.id];O===void 0&&(O={},n[U.id]=O);const k=P.isInstancedMesh===!0?P.id:0;let F=O[k];F===void 0&&(F={},O[k]=F);let B=F[R.id];B===void 0&&(B={},F[R.id]=B);let G=B[C];return G===void 0&&(G=u(l()),B[C]=G),G}function u(P){const U=[],R=[],L=[];for(let C=0;C<t;C++)U[C]=0,R[C]=0,L[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:R,attributeDivisors:L,object:P,attributes:{},index:null}}function f(P,U,R,L){const C=r.attributes,O=U.attributes;let k=0;const F=R.getAttributes();for(const B in F)if(F[B].location>=0){const W=C[B];let ne=O[B];if(ne===void 0&&(B==="instanceMatrix"&&P.instanceMatrix&&(ne=P.instanceMatrix),B==="instanceColor"&&P.instanceColor&&(ne=P.instanceColor)),W===void 0||W.attribute!==ne||ne&&W.data!==ne.data)return!0;k++}return r.attributesNum!==k||r.index!==L}function g(P,U,R,L){const C={},O=U.attributes;let k=0;const F=R.getAttributes();for(const B in F)if(F[B].location>=0){let W=O[B];W===void 0&&(B==="instanceMatrix"&&P.instanceMatrix&&(W=P.instanceMatrix),B==="instanceColor"&&P.instanceColor&&(W=P.instanceColor));const ne={};ne.attribute=W,W&&W.data&&(ne.data=W.data),C[B]=ne,k++}r.attributes=C,r.attributesNum=k,r.index=L}function x(){const P=r.newAttributes;for(let U=0,R=P.length;U<R;U++)P[U]=0}function h(P){p(P,0)}function p(P,U){const R=r.newAttributes,L=r.enabledAttributes,C=r.attributeDivisors;R[P]=1,L[P]===0&&(i.enableVertexAttribArray(P),L[P]=1),C[P]!==U&&(i.vertexAttribDivisor(P,U),C[P]=U)}function M(){const P=r.newAttributes,U=r.enabledAttributes;for(let R=0,L=U.length;R<L;R++)U[R]!==P[R]&&(i.disableVertexAttribArray(R),U[R]=0)}function y(P,U,R,L,C,O,k){k===!0?i.vertexAttribIPointer(P,U,R,C,O):i.vertexAttribPointer(P,U,R,L,C,O)}function v(P,U,R,L){x();const C=L.attributes,O=R.getAttributes(),k=U.defaultAttributeValues;for(const F in O){const B=O[F];if(B.location>=0){let G=C[F];if(G===void 0&&(F==="instanceMatrix"&&P.instanceMatrix&&(G=P.instanceMatrix),F==="instanceColor"&&P.instanceColor&&(G=P.instanceColor)),G!==void 0){const W=G.normalized,ne=G.itemSize,le=e.get(G);if(le===void 0)continue;const Te=le.buffer,Ce=le.type,be=le.bytesPerElement,K=Ce===i.INT||Ce===i.UNSIGNED_INT||G.gpuType===Da;if(G.isInterleavedBufferAttribute){const ie=G.data,me=ie.stride,Ie=G.offset;if(ie.isInstancedInterleavedBuffer){for(let Se=0;Se<B.locationSize;Se++)p(B.location+Se,ie.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Se=0;Se<B.locationSize;Se++)h(B.location+Se);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let Se=0;Se<B.locationSize;Se++)y(B.location+Se,ne/B.locationSize,Ce,W,me*be,(Ie+ne/B.locationSize*Se)*be,K)}else{if(G.isInstancedBufferAttribute){for(let ie=0;ie<B.locationSize;ie++)p(B.location+ie,G.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let ie=0;ie<B.locationSize;ie++)h(B.location+ie);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let ie=0;ie<B.locationSize;ie++)y(B.location+ie,ne/B.locationSize,Ce,W,ne*be,ne/B.locationSize*ie*be,K)}}else if(k!==void 0){const W=k[F];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(B.location,W);break;case 3:i.vertexAttrib3fv(B.location,W);break;case 4:i.vertexAttrib4fv(B.location,W);break;default:i.vertexAttrib1fv(B.location,W)}}}}M()}function T(){S();for(const P in n){const U=n[P];for(const R in U){const L=U[R];for(const C in L){const O=L[C];for(const k in O)d(O[k].object),delete O[k];delete L[C]}}delete n[P]}}function b(P){if(n[P.id]===void 0)return;const U=n[P.id];for(const R in U){const L=U[R];for(const C in L){const O=L[C];for(const k in O)d(O[k].object),delete O[k];delete L[C]}}delete n[P.id]}function A(P){for(const U in n){const R=n[U];for(const L in R){const C=R[L];if(C[P.id]===void 0)continue;const O=C[P.id];for(const k in O)d(O[k].object),delete O[k];delete C[P.id]}}}function _(P){for(const U in n){const R=n[U],L=P.isInstancedMesh===!0?P.id:0,C=R[L];if(C!==void 0){for(const O in C){const k=C[O];for(const F in k)d(k[F].object),delete k[F];delete C[O]}delete R[L],Object.keys(R).length===0&&delete n[U]}}}function S(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:S,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfObject:_,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:h,disableUnusedAttributes:M}}function em(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),t.update(c,n,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let u=0;for(let f=0;f<d;f++)u+=c[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function tm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==In&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const _=A===hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==gn&&A!==Pn&&!_&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(it("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const m=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),h=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:m,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:h,maxAttributes:p,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:v,maxSamples:T,samples:b}}function nm(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new xi,o=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){const f=m.length!==0||u||n!==0||s;return s=u,n=m.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,u){t=d(m,u,0)},this.setState=function(m,u,f){const g=m.clippingPlanes,x=m.clipIntersection,h=m.clipShadows,p=i.get(m);if(!s||g===null||g.length===0||r&&!h)r?d(null):c();else{const M=r?0:n,y=M*4;let v=p.clippingState||null;l.value=v,v=d(g,u,y,f);for(let T=0;T!==y;++T)v[T]=t[T];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(m,u,f,g){const x=m!==null?m.length:0;let h=null;if(x!==0){if(h=l.value,g!==!0||h===null){const p=f+x*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(h===null||h.length<p)&&(h=new Float32Array(p));for(let y=0,v=f;y!==x;++y,v+=4)a.copy(m[y]).applyMatrix4(M,o),a.normal.toArray(h,v),h[v+3]=a.constant}l.value=h,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,h}}const ps=4,im=6,sm=20,rm=256,Ks=new $s,Eu=new ke;let cl=null,ul=0,hl=0,dl=!1;const am=new D,Bi=new D;class fl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=am}=r;cl=this._renderer.getRenderTarget(),ul=this._renderer.getActiveCubeFace(),hl=this._renderer.getActiveMipmapLevel(),dl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Au(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(cl,ul,hl),this._renderer.xr.enabled=dl,e.scissorTest=!1,ms(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Si||e.mapping===Xi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),cl=this._renderer.getRenderTarget(),ul=this._renderer.getActiveCubeFace(),hl=this._renderer.getActiveMipmapLevel(),dl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Jt,minFilter:Jt,generateMipmaps:!1,type:hn,format:In,colorSpace:hr,depthBuffer:!1},s=wu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wu(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=om(r)),this._blurMaterial=cm(r,e,t),this._ggxMaterial=lm(r,e,t)}return s}_compileMaterial(e){const t=new Wt(new Ct,e);this._renderer.compile(t,Ks)}_sceneToCubeUV(e,t,n,s,r){const l=new Tn(90,1,t,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],m=this._renderer,u=m.autoClear,f=m.toneMapping;m.getClearColor(Eu),m.toneMapping=zn,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(s),m.clearDepth(),m.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Wt(new En,new Vt({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1})));const x=this._backgroundBox,h=x.material;let p=!1;const M=e.background;M?M.isColor&&(h.color.copy(M),e.background=null,p=!0):(h.color.copy(Eu),p=!0);for(let y=0;y<6;y++){const v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+d[y],r.y,r.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+d[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+d[y]));const T=this._cubeSize;ms(s,v*T,y>2?T:0,T,T),m.setRenderTarget(s),p&&m.render(x,l),m.render(e,l)}m.toneMapping=f,m.autoClear=u,e.background=M}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Si||e.mapping===Xi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Au()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tu());const r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;ms(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Ks)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const l=a.uniforms,c=n/(this._lodMeshes.length-1),d=t/(this._lodMeshes.length-1),m=Math.sqrt(c*c-d*d),u=c*1.25,f=m*u,{_lodMax:g}=this,x=this._sizeLods[n],h=3*x*(n>g-ps?n-g+ps:0),p=4*(this._cubeSize-x);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=g-t,ms(r,h,p,3*x,2*x),s.setRenderTarget(r),s.render(o,Ks),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-n,ms(e,h,p,3*x,2*x),s.setRenderTarget(e),s.render(o,Ks)}_blur(e,t,n,s){const r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,n,a),this._blurPass(r,e,n,n,a)}_blurPass(e,t,n,s,r){const a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;const c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;const d=this._sizeLods[s],m=3*d*(s>this._lodMax-ps?s-this._lodMax+ps:0),u=4*(this._cubeSize-d);ms(t,m,u,3*d,2*d),a.setRenderTarget(t),a.render(l,Ks)}}function om(i){const e=[],t=[];let n=i;const s=i-ps+1+im;for(let r=0;r<s;r++){const a=Math.pow(2,n);e.push(a);const o=1/(a-2),l=-o,c=1+o,d=[l,l,c,l,c,c,l,l,c,c,l,c],m=6,u=6,f=3,g=new Float32Array(f*u*m),x=new Float32Array(f*u*m);for(let p=0;p<m;p++){const M=p%3*2/3-1,y=p>2?0:-1,v=[M,y,0,M+2/3,y,0,M+2/3,y+1,0,M,y,0,M+2/3,y+1,0,M,y+1,0];g.set(v,f*u*p);for(let T=0;T<u;T++){const b=d[T*2]*2-1,A=d[T*2+1]*2-1;p===0?Bi.set(1,A,b):p===1?Bi.set(-b,1,-A):p===2?Bi.set(-b,A,1):p===3?Bi.set(-1,A,-b):p===4?Bi.set(-b,-1,A):Bi.set(b,A,-1),Bi.toArray(x,(p*u+T)*f)}}const h=new Ct;h.setAttribute("position",new dn(g,f)),h.setAttribute("outputDirection",new dn(x,f)),t.push(new Wt(h,null)),n>ps&&n--}return{lodMeshes:t,sizeLods:e}}function wu(i,e,t){const n=new an(i,e,t);return n.texture.mapping=ir,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ms(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function lm(i,e,t){return new $t({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:rm,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:$r(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function cm(i,e,t){return new $t({name:"SphericalGaussianBlur",defines:{SAMPLES:sm,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:$r(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Tu(){return new $t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$r(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Au(){return new $t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$r(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function $r(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class Ru extends an{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Vc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new En(5,5,5),r=new $t({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:Bn});r.uniforms.tEquirect.value=t;const a=new Wt(s,r),o=t.minFilter;return t.minFilter===bi&&(t.minFilter=Jt),new Vf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}function um(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){const f=u.mapping;if(f===Ca||f===Pa)if(e.has(u)){const g=e.get(u).texture;return o(g,u.mapping)}else{const g=u.image;if(g&&g.height>0){const x=new Ru(g.height);return x.fromEquirectangularTexture(i,u),e.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){const f=u.mapping,g=f===Ca||f===Pa,x=f===Si||f===Xi;if(g||x){let h=t.get(u);const p=h!==void 0?h.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new fl(i)),h=g?n.fromEquirectangular(u,h):n.fromCubemap(u,h),h.texture.pmremVersion=u.pmremVersion,t.set(u,h),h.texture;if(h!==void 0)return h.texture;{const M=u.image;return g&&M&&M.height>0||x&&M&&l(M)?(n===null&&(n=new fl(i)),h=g?n.fromEquirectangular(u):n.fromCubemap(u),h.texture.pmremVersion=u.pmremVersion,t.set(u,h),u.addEventListener("dispose",d),h.texture):null}}}return u}function o(u,f){return f===Ca?u.mapping=Si:f===Pa&&(u.mapping=Xi),u}function l(u){let f=0;const g=6;for(let x=0;x<g;x++)u[x]!==void 0&&f++;return f===g}function c(u){const f=u.target;f.removeEventListener("dispose",c);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(u){const f=u.target;f.removeEventListener("dispose",d);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function m(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function hm(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&qi("WebGLRenderer: "+n+" extension not supported."),s}}}function dm(i,e,t,n){const s={},r=new WeakMap;function a(m){const u=m.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete s[u.id];const f=r.get(u);f&&(e.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(m,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function l(m){const u=m.attributes;for(const f in u)e.update(u[f],i.ARRAY_BUFFER)}function c(m){const u=[],f=m.index,g=m.attributes.position;let x=0;if(g===void 0)return;if(f!==null){const M=f.array;x=f.version;for(let y=0,v=M.length;y<v;y+=3){const T=M[y+0],b=M[y+1],A=M[y+2];u.push(T,b,b,A,A,T)}}else{const M=g.array;x=g.version;for(let y=0,v=M.length/3-1;y<v;y+=3){const T=y+0,b=y+1,A=y+2;u.push(T,b,b,A,A,T)}}const h=new(g.count>=65535?Ac:Tc)(u,1);h.version=x;const p=r.get(m);p&&e.remove(p),r.set(m,h)}function d(m){const u=r.get(m);if(u){const f=m.index;f!==null&&u.version<f.version&&c(m)}else c(m);return r.get(m)}return{get:o,update:l,getWireframeAttribute:d}}function fm(i,e,t){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,u){i.drawElements(n,u,r,m*a),t.update(u,n,1)}function c(m,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,m*a,f),t.update(u,n,f))}function d(m,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,m,0,f);let x=0;for(let h=0;h<f;h++)x+=u[h];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function pm(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:gt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function mm(i,e,t){const n=new WeakMap,s=new Dt;function r(a,o,l){const c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=d!==void 0?d.length:0;let u=n.get(o);if(u===void 0||u.count!==m){let S=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let y=0;f===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let v=o.attributes.position.count*y,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const b=new Float32Array(v*T*4*m),A=new gc(b,v,T,m);A.type=Pn,A.needsUpdate=!0;const _=y*4;for(let E=0;E<m;E++){const P=h[E],U=p[E],R=M[E],L=v*T*4*E;for(let C=0;C<P.count;C++){const O=C*_;f===!0&&(s.fromBufferAttribute(P,C),b[L+O+0]=s.x,b[L+O+1]=s.y,b[L+O+2]=s.z,b[L+O+3]=0),g===!0&&(s.fromBufferAttribute(U,C),b[L+O+4]=s.x,b[L+O+5]=s.y,b[L+O+6]=s.z,b[L+O+7]=0),x===!0&&(s.fromBufferAttribute(R,C),b[L+O+8]=s.x,b[L+O+9]=s.y,b[L+O+10]=s.z,b[L+O+11]=R.itemSize===4?s.w:1)}}u={count:m,texture:A,size:new pe(v,T)},n.set(o,u),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function gm(i,e,t,n,s){let r=new WeakMap;function a(c){const d=s.render.frame,m=c.geometry,u=e.get(c,m);if(r.get(u)!==d&&(e.update(u),r.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==d&&(f.update(),r.set(f,d))}return u}function o(){r=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}const xm={[ba]:"LINEAR_TONE_MAPPING",[Ea]:"REINHARD_TONE_MAPPING",[wa]:"CINEON_TONE_MAPPING",[Ts]:"ACES_FILMIC_TONE_MAPPING",[Aa]:"AGX_TONE_MAPPING",[Ra]:"NEUTRAL_TONE_MAPPING",[Ta]:"CUSTOM_TONE_MAPPING"};function _m(i,e,t,n,s,r){const a=new an(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null;const c=new Ct;c.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new je([0,2,0,0,2,0],2));const d=new cu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new Wt(c,d),u=new $s(-1,1,1,-1,0,1);let f=null,g=null,x=!1,h,p=null,M=[],y=!1;this.setSize=function(v,T){a.setSize(v,T),o!==null&&o.setSize(v,T),l!==null&&l.setSize(v,T);for(let b=0;b<M.length;b++){const A=M[b];A.setSize&&A.setSize(v,T)}},this.setEffects=function(v){M=v,y=M.length>0&&M[0].isRenderPass===!0;const T=a.width,b=a.height;M.length>0&&o===null&&(o=new an(T,b,{type:hn,depthBuffer:!1,stencilBuffer:!1}),l=new an(T,b,{type:hn,depthBuffer:!1,stencilBuffer:!1}));for(let A=0;A<M.length;A++){const _=M[A];_.setSize&&_.setSize(T,b)}},this.begin=function(v,T){if(x||v.toneMapping===zn&&M.length===0)return!1;if(p=T,T!==null){const b=T.width,A=T.height;(a.width!==b||a.height!==A)&&this.setSize(b,A)}return y===!1&&v.setRenderTarget(a),h=v.toneMapping,v.toneMapping=zn,!0},this.hasRenderPass=function(){return y},this.end=function(v,T){v.toneMapping=h,x=!0;let b=a,A=o;for(let _=0;_<M.length;_++){const S=M[_];S.enabled!==!1&&(S.render(v,A,b,T),S.needsSwap!==!1&&(b=A,A=A===o?l:o))}if(f!==v.outputColorSpace||g!==v.toneMapping){f=v.outputColorSpace,g=v.toneMapping,d.defines={},pt.getTransfer(f)===yt&&(d.defines.SRGB_TRANSFER="");const _=xm[g];_&&(d.defines[_]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=b.texture,v.setRenderTarget(p),v.render(m,u),p=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),d.dispose()}}const Cu=new rn,pl=new ks(1,1),Pu=new gc,Iu=new Bd,Lu=new Vc,Nu=[],Du=[],Uu=new Float32Array(16),Fu=new Float32Array(9),Ou=new Float32Array(4);function gs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Nu[s];if(r===void 0&&(r=new Float32Array(s),Nu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Kr(i,e){let t=Du[e];t===void 0&&(t=new Int32Array(e),Du[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function vm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Mm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function ym(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function Sm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function bm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;Ou.set(n),i.uniformMatrix2fv(this.addr,!1,Ou),qt(t,n)}}function Em(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;Fu.set(n),i.uniformMatrix3fv(this.addr,!1,Fu),qt(t,n)}}function wm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;Uu.set(n),i.uniformMatrix4fv(this.addr,!1,Uu),qt(t,n)}}function Tm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Am(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function Rm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function Cm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function Pm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Im(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function Lm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function Nm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function Dm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(pl.compareFunction=t.isReversedDepthBuffer()?yo:Mo,r=pl):r=Cu,t.setTexture2D(e||r,s)}function Um(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Iu,s)}function Fm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Lu,s)}function Om(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Pu,s)}function Bm(i){switch(i){case 5126:return vm;case 35664:return Mm;case 35665:return ym;case 35666:return Sm;case 35674:return bm;case 35675:return Em;case 35676:return wm;case 5124:case 35670:return Tm;case 35667:case 35671:return Am;case 35668:case 35672:return Rm;case 35669:case 35673:return Cm;case 5125:return Pm;case 36294:return Im;case 36295:return Lm;case 36296:return Nm;case 35678:case 36198:case 36298:case 36306:case 35682:return Dm;case 35679:case 36299:case 36307:return Um;case 35680:case 36300:case 36308:case 36293:return Fm;case 36289:case 36303:case 36311:case 36292:return Om}}function zm(i,e){i.uniform1fv(this.addr,e)}function km(i,e){const t=gs(e,this.size,2);i.uniform2fv(this.addr,t)}function Gm(i,e){const t=gs(e,this.size,3);i.uniform3fv(this.addr,t)}function Hm(i,e){const t=gs(e,this.size,4);i.uniform4fv(this.addr,t)}function Vm(i,e){const t=gs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Wm(i,e){const t=gs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Xm(i,e){const t=gs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function qm(i,e){i.uniform1iv(this.addr,e)}function Ym(i,e){i.uniform2iv(this.addr,e)}function $m(i,e){i.uniform3iv(this.addr,e)}function Km(i,e){i.uniform4iv(this.addr,e)}function Zm(i,e){i.uniform1uiv(this.addr,e)}function Jm(i,e){i.uniform2uiv(this.addr,e)}function Qm(i,e){i.uniform3uiv(this.addr,e)}function jm(i,e){i.uniform4uiv(this.addr,e)}function eg(i,e,t){const n=this.cache,s=e.length,r=Kr(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=pl:a=Cu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function tg(i,e,t){const n=this.cache,s=e.length,r=Kr(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Iu,r[a])}function ng(i,e,t){const n=this.cache,s=e.length,r=Kr(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Lu,r[a])}function ig(i,e,t){const n=this.cache,s=e.length,r=Kr(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Pu,r[a])}function sg(i){switch(i){case 5126:return zm;case 35664:return km;case 35665:return Gm;case 35666:return Hm;case 35674:return Vm;case 35675:return Wm;case 35676:return Xm;case 5124:case 35670:return qm;case 35667:case 35671:return Ym;case 35668:case 35672:return $m;case 35669:case 35673:return Km;case 5125:return Zm;case 36294:return Jm;case 36295:return Qm;case 36296:return jm;case 35678:case 36198:case 36298:case 36306:case 35682:return eg;case 35679:case 36299:case 36307:return tg;case 35680:case 36300:case 36308:case 36293:return ng;case 36289:case 36303:case 36311:case 36292:return ig}}class rg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Bm(t.type)}}class ag{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sg(t.type)}}class og{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const ml=/(\w+)(\])?(\[|\.)?/g;function Bu(i,e){i.seq.push(e),i.map[e.id]=e}function lg(i,e,t){const n=i.name,s=n.length;for(ml.lastIndex=0;;){const r=ml.exec(n),a=ml.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Bu(t,c===void 0?new rg(o,i,e):new ag(o,i,e));break}else{let m=t.map[o];m===void 0&&(m=new og(o),Bu(t,m)),t=m}}}class Zr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);lg(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function zu(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const cg=37297;let ug=0;function hg(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const ku=new rt;function dg(i){pt._getMatrix(ku,pt.workingColorSpace,i);const e=`mat3( ${ku.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case dr:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Gu(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+hg(i.getShaderSource(e),o)}else return r}function fg(i,e){const t=dg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const pg={[ba]:"Linear",[Ea]:"Reinhard",[wa]:"Cineon",[Ts]:"ACESFilmic",[Aa]:"AgX",[Ra]:"Neutral",[Ta]:"Custom"};function mg(i,e){const t=pg[e];return t===void 0?(it("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Jr=new D;function gg(){pt.getLuminanceCoefficients(Jr);const i=Jr.x.toFixed(4),e=Jr.y.toFixed(4),t=Jr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zs).join(`
`)}function _g(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function vg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Zs(i){return i!==""}function Hu(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Vu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Mg=/^[ \t]*#include +<([\w\d./]+)>/gm;function gl(i){return i.replace(Mg,Sg)}const yg=new Map;function Sg(i,e){let t=ct[e];if(t===void 0){const n=yg.get(e);if(n!==void 0)t=ct[n],it('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return gl(t)}const bg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wu(i){return i.replace(bg,Eg)}function Eg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xu(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const wg={[nr]:"SHADOWMAP_TYPE_PCF",[bs]:"SHADOWMAP_TYPE_VSM"};function Tg(i){return wg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Ag={[Si]:"ENVMAP_TYPE_CUBE",[Xi]:"ENVMAP_TYPE_CUBE",[ir]:"ENVMAP_TYPE_CUBE_UV"};function Rg(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Ag[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const Cg={[Xi]:"ENVMAP_MODE_REFRACTION"};function Pg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Cg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Ig={[ec]:"ENVMAP_BLENDING_MULTIPLY",[ed]:"ENVMAP_BLENDING_MIX",[td]:"ENVMAP_BLENDING_ADD"};function Lg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ig[i.combine]||"ENVMAP_BLENDING_NONE"}function Ng(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Dg(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Tg(t),c=Rg(t),d=Pg(t),m=Lg(t),u=Ng(t),f=xg(t),g=_g(r),x=s.createProgram();let h,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Zs).join(`
`),h.length>0&&(h+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Zs).join(`
`),p.length>0&&(p+=`
`)):(h=[Xu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zs).join(`
`),p=[Xu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+m:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zn?"#define TONE_MAPPING":"",t.toneMapping!==zn?ct.tonemapping_pars_fragment:"",t.toneMapping!==zn?mg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,fg("linearToOutputTexel",t.outputColorSpace),gg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Zs).join(`
`)),a=gl(a),a=Hu(a,t),a=Vu(a,t),o=gl(o),o=Hu(o,t),o=Vu(o,t),a=Wu(a),o=Wu(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,h=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,p=["#define varying in",t.glslVersion===lc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=M+h+a,v=M+p+o,T=zu(s,s.VERTEX_SHADER,y),b=zu(s,s.FRAGMENT_SHADER,v);s.attachShader(x,T),s.attachShader(x,b),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(P){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(x)||"",R=s.getShaderInfoLog(T)||"",L=s.getShaderInfoLog(b)||"",C=U.trim(),O=R.trim(),k=L.trim();let F=!0,B=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,b);else{const G=Gu(s,T,"vertex"),W=Gu(s,b,"fragment");gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+C+`
`+G+`
`+W)}else C!==""?it("WebGLProgram: Program Info Log:",C):(O===""||k==="")&&(B=!1);B&&(P.diagnostics={runnable:F,programLog:C,vertexShader:{log:O,prefix:h},fragmentShader:{log:k,prefix:p}})}s.deleteShader(T),s.deleteShader(b),_=new Zr(s,x),S=vg(s,x)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(x,cg)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ug++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=b,this}let Ug=0;class Fg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Og(e),t.set(e,n)),n}}class Og{constructor(e){this.id=Ug++,this.code=e,this.usedTimes=0}}function Bg(i){return i===wi||i===cr||i===ur}function zg(i,e,t,n,s,r){const a=new Ro,o=new Fg,l=new Set,c=[],d=new Map,m=n.logarithmicDepthBuffer;let u=n.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function x(_,S,E,P,U,R){const L=P.fog,C=U.geometry,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,F=e.get(_.envMap||O,k),B=F&&F.mapping===ir?F.image.height:null,G=f[_.type];_.precision!==null&&(u=n.getMaxPrecision(_.precision),u!==_.precision&&it("WebGLProgram.getParameters:",_.precision,"not supported, using",u,"instead."));const W=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,ne=W!==void 0?W.length:0;let le=0;C.morphAttributes.position!==void 0&&(le=1),C.morphAttributes.normal!==void 0&&(le=2),C.morphAttributes.color!==void 0&&(le=3);let Te,Ce,be,K;if(G){const Et=Xn[G];Te=Et.vertexShader,Ce=Et.fragmentShader}else{Te=_.vertexShader,Ce=_.fragmentShader;const Et=o.getVertexShaderStage(_),Mt=o.getFragmentShaderStage(_);o.update(_,Et,Mt),be=Et.id,K=Mt.id}const ie=i.getRenderTarget(),me=i.state.buffers.depth.getReversed(),Ie=U.isInstancedMesh===!0,Se=U.isBatchedMesh===!0,ae=!!_.map,Ae=!!_.matcap,J=!!F,Z=!!_.aoMap,z=!!_.lightMap,_e=!!_.bumpMap&&_.wireframe===!1,ve=!!_.normalMap,He=!!_.displacementMap,ze=!!_.emissiveMap,We=!!_.metalnessMap,Ze=!!_.roughnessMap,H=_.anisotropy>0,nt=_.clearcoat>0,fe=_.dispersion>0,N=_.retroreflectivity>0,w=_.iridescence>0,V=_.sheen>0,Y=_.transmission>0,Q=H&&!!_.anisotropyMap,xe=nt&&!!_.clearcoatMap,Ee=nt&&!!_.clearcoatNormalMap,te=nt&&!!_.clearcoatRoughnessMap,de=w&&!!_.iridescenceMap,Me=w&&!!_.iridescenceThicknessMap,ce=V&&!!_.sheenColorMap,ge=V&&!!_.sheenRoughnessMap,se=!!_.specularMap,Re=!!_.specularColorMap,De=!!_.specularIntensityMap,Ge=Y&&!!_.transmissionMap,X=Y&&!!_.thicknessMap,we=!!_.gradientMap,ue=!!_.alphaMap,$=_.alphaTest>0,he=!!_.alphaHash,oe=!!_.extensions;let Ne=zn;_.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Ne=i.toneMapping);const Le={shaderID:G,shaderType:_.type,shaderName:_.name,vertexShader:Te,fragmentShader:Ce,defines:_.defines,customVertexShaderID:be,customFragmentShaderID:K,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:u,batching:Se,batchingColor:Se&&U._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&U.instanceColor!==null,instancingMorph:Ie&&U.morphTexture!==null,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ae,matcap:Ae,envMap:J,envMapMode:J&&F.mapping,envMapCubeUVHeight:B,aoMap:Z,lightMap:z,bumpMap:_e,normalMap:ve,displacementMap:He,emissiveMap:ze,normalMapObjectSpace:ve&&_.normalMapType===sd,normalMapTangentSpace:ve&&_.normalMapType===_o,packedNormalMap:ve&&_.normalMapType===_o&&Bg(_.normalMap.format),metalnessMap:We,roughnessMap:Ze,anisotropy:H,anisotropyMap:Q,clearcoat:nt,clearcoatMap:xe,clearcoatNormalMap:Ee,clearcoatRoughnessMap:te,dispersion:fe,retroreflection:N,iridescence:w,iridescenceMap:de,iridescenceThicknessMap:Me,sheen:V,sheenColorMap:ce,sheenRoughnessMap:ge,specularMap:se,specularColorMap:Re,specularIntensityMap:De,transmission:Y,transmissionMap:Ge,thicknessMap:X,gradientMap:we,opaque:_.transparent===!1&&_.blending===Es&&_.alphaToCoverage===!1,alphaMap:ue,alphaTest:$,alphaHash:he,combine:_.combine,mapUv:ae&&g(_.map.channel),aoMapUv:Z&&g(_.aoMap.channel),lightMapUv:z&&g(_.lightMap.channel),bumpMapUv:_e&&g(_.bumpMap.channel),normalMapUv:ve&&g(_.normalMap.channel),displacementMapUv:He&&g(_.displacementMap.channel),emissiveMapUv:ze&&g(_.emissiveMap.channel),metalnessMapUv:We&&g(_.metalnessMap.channel),roughnessMapUv:Ze&&g(_.roughnessMap.channel),anisotropyMapUv:Q&&g(_.anisotropyMap.channel),clearcoatMapUv:xe&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:Ee&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:de&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:ge&&g(_.sheenRoughnessMap.channel),specularMapUv:se&&g(_.specularMap.channel),specularColorMapUv:Re&&g(_.specularColorMap.channel),specularIntensityMapUv:De&&g(_.specularIntensityMap.channel),transmissionMapUv:Ge&&g(_.transmissionMap.channel),thicknessMapUv:X&&g(_.thicknessMap.channel),alphaMapUv:ue&&g(_.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(ve||H),vertexNormals:!!C.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!C.attributes.uv&&(ae||ue),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||C.attributes.normal===void 0&&ve===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:me,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:le,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:R.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ne,decodeVideoTexture:ae&&_.map.isVideoTexture===!0&&pt.getTransfer(_.map.colorSpace)===yt,decodeVideoTextureEmissive:ze&&_.emissiveMap.isVideoTexture===!0&&pt.getTransfer(_.emissiveMap.colorSpace)===yt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ft,flipSided:_.side===nn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:oe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&_.extensions.multiDraw===!0||Se)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Le.vertexUv1s=l.has(1),Le.vertexUv2s=l.has(2),Le.vertexUv3s=l.has(3),l.clear(),Le}function h(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const E in _.defines)S.push(E),S.push(_.defines[E]);return _.isRawShaderMaterial===!1&&(p(S,_),M(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function p(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function M(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){const S=f[_.type];let E;if(S){const P=Xn[S];E=Ys.clone(P.uniforms)}else E=_.uniforms;return E}function v(_,S){let E=d.get(S);return E!==void 0?++E.usedTimes:(E=new Dg(i,S,_,s),c.push(E),d.set(S,E)),E}function T(_){if(--_.usedTimes===0){const S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),d.delete(_.cacheKey),_.destroy()}}function b(_){o.remove(_)}function A(){o.dispose()}return{getParameters:x,getProgramCacheKey:h,getUniforms:y,acquireProgram:v,releaseProgram:T,releaseShaderCache:b,programs:c,dispose:A}}function kg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Gg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function qu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Yu(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,x,h,p){let M=i[e];return M===void 0?(M={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:h,group:p},i[e]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=g,M.materialVariant=a(u),M.groupOrder=x,M.renderOrder=u.renderOrder,M.z=h,M.group=p),e++,M}function l(u,f,g,x,h,p,M){M.reversedDepth===!0&&(h=-h);const y=o(u,f,g,x,h,p);g.transmission>0?n.push(y):g.transparent===!0?s.push(y):t.push(y)}function c(u,f,g,x,h,p){const M=o(u,f,g,x,h,p);g.transmission>0?n.unshift(M):g.transparent===!0?s.unshift(M):t.unshift(M)}function d(u,f){t.length>1&&t.sort(u||Gg),n.length>1&&n.sort(f||qu),s.length>1&&s.sort(f||qu)}function m(){for(let u=e,f=i.length;u<f;u++){const g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:m,sort:d}}function Hg(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Yu,i.set(n,[a])):s>=r.length?(a=new Yu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Vg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new ke};break;case"SpotLight":t={position:new D,direction:new D,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Wg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Xg=0;function qg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Yg(i){const e=new Vg,t=Wg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const s=new D,r=new vt,a=new vt;function o(c){let d=0,m=0,u=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let f=0,g=0,x=0,h=0,p=0,M=0,y=0,v=0,T=0,b=0,A=0,_=0,S=0,E=0;c.sort(qg);for(let U=0,R=c.length;U<R;U++){const L=c[U],C=L.color,O=L.intensity,k=L.distance;let F=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===wi?F=L.shadow.map.texture:F=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)d+=C.r*O,m+=C.g*O,u+=C.b*O;else if(L.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(L.sh.coefficients[B],O);E++}else if(L.isSunLight){const B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const G=L.shadow,W=t.get(L);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[g]=W,n.sunShadowMap[g]=F;const ne=G.getViewportCount();for(let le=0;le<ne;le++)n.sunShadowMatrix[x+le]=G.getMatrix(le),n.sunShadowCascade[x+le]=G._cascadeData[le];x+=ne,g++}n.sun[f]=B,f++}else if(L.isDirectionalLight){const B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const G=L.shadow,W=t.get(L);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize=G.mapSize,n.directionalShadow[h]=W,n.directionalShadowMap[h]=F,n.directionalShadowMatrix[h]=L.shadow.matrix,T++}n.directional[h]=B,h++}else if(L.isSpotLight){const B=e.get(L);B.position.setFromMatrixPosition(L.matrixWorld),B.color.copy(C).multiplyScalar(O),B.distance=k,B.coneCos=Math.cos(L.angle),B.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),B.decay=L.decay,n.spot[M]=B;const G=L.shadow;if(L.map&&(n.spotLightMap[_]=L.map,_++,G.updateMatrices(L),L.castShadow&&S++),n.spotLightMatrix[M]=G.matrix,L.castShadow){const W=t.get(L);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize=G.mapSize,n.spotShadow[M]=W,n.spotShadowMap[M]=F,A++}M++}else if(L.isRectAreaLight){const B=e.get(L);B.color.copy(C).multiplyScalar(O),B.halfWidth.set(L.width*.5,0,0),B.halfHeight.set(0,L.height*.5,0),n.rectArea[y]=B,y++}else if(L.isPointLight){const B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),B.distance=L.distance,B.decay=L.decay,L.castShadow){const G=L.shadow,W=t.get(L);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize=G.mapSize,W.shadowCameraNear=G.camera.near,W.shadowCameraFar=G.camera.far,n.pointShadow[p]=W,n.pointShadowMap[p]=F,n.pointShadowMatrix[p]=L.shadow.matrix,b++}n.point[p]=B,p++}else if(L.isHemisphereLight){const B=e.get(L);B.skyColor.copy(L.color).multiplyScalar(O),B.groundColor.copy(L.groundColor).multiplyScalar(O),n.hemi[v]=B,v++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ue.LTC_FLOAT_1,n.rectAreaLTC2=Ue.LTC_FLOAT_2):(n.rectAreaLTC1=Ue.LTC_HALF_1,n.rectAreaLTC2=Ue.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=m,n.ambient[2]=u;const P=n.hash;(P.sunLength!==f||P.directionalLength!==h||P.pointLength!==p||P.spotLength!==M||P.rectAreaLength!==y||P.hemiLength!==v||P.numSunShadows!==g||P.numDirectionalShadows!==T||P.numPointShadows!==b||P.numSpotShadows!==A||P.numSpotMaps!==_||P.numLightProbes!==E)&&(n.sun.length=f,n.directional.length=h,n.spot.length=M,n.rectArea.length=y,n.point.length=p,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=A,n.spotShadowMap.length=A,n.spotLightMatrix.length=A+_-S,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,P.sunLength=f,P.directionalLength=h,P.pointLength=p,P.spotLength=M,P.rectAreaLength=y,P.hemiLength=v,P.numSunShadows=g,P.numDirectionalShadows=T,P.numPointShadows=b,P.numSpotShadows=A,P.numSpotMaps=_,P.numLightProbes=E,n.version=Xg++)}function l(c,d){let m=0,u=0,f=0,g=0,x=0,h=0;const p=d.matrixWorldInverse;for(let M=0,y=c.length;M<y;M++){const v=c[M];if(v.isSunLight){const T=n.sun[m];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(p),m++}else if(v.isDirectionalLight){const T=n.directional[u];T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),u++}else if(v.isSpotLight){const T=n.spot[g];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),g++}else if(v.isRectAreaLight){const T=n.rectArea[x];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){const T=n.point[f];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){const T=n.hemi[h];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(p),h++}}}return{setup:o,setupView:l,state:n}}function $u(i){const e=new Yg(i),t=[],n=[],s=[];function r(u){m.camera=u,t.length=0,n.length=0,s.length=0}function a(u){t.push(u)}function o(u){n.push(u)}function l(u){s.push(u)}function c(){e.setup(t)}function d(u){e.setupView(t,u)}const m={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:m,setupLights:c,setupLightsView:d,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function $g(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new $u(i),e.set(s,[o])):r>=a.length?(o=new $u(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Kg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zg=`uniform sampler2D shadow_pass;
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
}`,Jg=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],Qg=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Ku=new vt,Js=new D,xl=new D;function jg(i,e,t){let n=new Yo;const s=new pe,r=new pe,a=new Dt,o=new zf,l=new kf,c={},d=t.maxTextureSize,m={[hi]:nn,[nn]:hi,[Ft]:Ft},u=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:Kg,fragmentShader:Zg}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ct;g.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Wt(g,u),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nr;let p=this.type;this.render=function(b,A,_){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||b.length===0)return;this.type===Uh&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=nr);const S=i.getRenderTarget(),E=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Bn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const R=p!==this.type;R&&A.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(C=>C.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,C=b.length;L<C;L++){const O=b[L],k=O.shadow;if(k===void 0){it("WebGLShadowMap:",O,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const F=k.getFrameExtents();s.multiply(F),r.copy(k.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/F.x),s.x=r.x*F.x,k.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/F.y),s.y=r.y*F.y,k.mapSize.y=r.y));const B=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=B,k.map===null||R===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===bs){if(O.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new an(s.x,s.y,{format:wi,type:hn,minFilter:Jt,magFilter:Jt,generateMipmaps:!1}),k.map.texture.name=O.name+".shadowMap",k.map.depthTexture=new ks(s.x,s.y,Pn),k.map.depthTexture.name=O.name+".shadowMapDepth",k.map.depthTexture.format=ii,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Kt,k.map.depthTexture.magFilter=Kt}else O.isPointLight?(k.map=new Ru(s.x),k.map.depthTexture=new sf(s.x,kn)):(k.map=new an(s.x,s.y),k.map.depthTexture=new ks(s.x,s.y,kn)),k.map.depthTexture.name=O.name+".shadowMap",k.map.depthTexture.format=ii,this.type===nr?(k.map.depthTexture.compareFunction=B?yo:Mo,k.map.depthTexture.minFilter=Jt,k.map.depthTexture.magFilter=Jt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Kt,k.map.depthTexture.magFilter=Kt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);const G=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();O.isPointLight!==!0&&k.updateMatrices(O,_);for(let W=0;W<G;W++){const ne=k.getCamera(W);if(O.isPointLight){const le=k.camera,Te=k.matrix,Ce=O.distance||le.far;Ce!==le.far&&(le.far=Ce,le.updateProjectionMatrix()),Js.setFromMatrixPosition(O.matrixWorld),le.position.copy(Js),xl.copy(le.position),xl.add(Jg[W]),le.up.copy(Qg[W]),le.lookAt(xl),le.updateMatrixWorld(),Te.makeTranslation(-Js.x,-Js.y,-Js.z),Ku.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Ku,le.coordinateSystem,le.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,W),i.clear();else{W===0&&(i.setRenderTarget(k.map),i.clear());const le=k.getViewport(W);a.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),U.viewport(a)}n=k.getFrustum(W),v(A,_,ne,O,this.type)}k.isPointLightShadow!==!0&&this.type===bs&&M(k,_),k.needsUpdate=!1}p=this.type,h.needsUpdate=!1,i.setRenderTarget(S,E,P)};function M(b,A){const _=e.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new an(s.x,s.y,{format:wi,type:hn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(A,null,_,u,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(A,null,_,f,x,null)}function y(b,A,_,S){let E=null;const P=_.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)E=P;else if(E=_.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const U=E.uuid,R=A.uuid;let L=c[U];L===void 0&&(L={},c[U]=L);let C=L[R];C===void 0&&(C=E.clone(),L[R]=C,A.addEventListener("dispose",T)),E=C}if(E.visible=A.visible,E.wireframe=A.wireframe,S===bs?E.side=A.shadowSide!==null?A.shadowSide:A.side:E.side=A.shadowSide!==null?A.shadowSide:m[A.side],E.alphaMap=A.alphaMap,E.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,E.map=A.map,E.clipShadows=A.clipShadows,E.clippingPlanes=A.clippingPlanes,E.clipIntersection=A.clipIntersection,E.displacementMap=A.displacementMap,E.displacementScale=A.displacementScale,E.displacementBias=A.displacementBias,E.wireframeLinewidth=A.wireframeLinewidth,E.linewidth=A.linewidth,_.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const U=i.properties.get(E);U.light=_}return E}function v(b,A,_,S,E){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&E===bs)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,b.matrixWorld);const R=e.update(b),L=b.material;if(Array.isArray(L)){const C=R.groups;for(let O=0,k=C.length;O<k;O++){const F=C[O],B=L[F.materialIndex];if(B&&B.visible){const G=y(b,B,S,E);b.onBeforeShadow(i,b,A,_,R,G,F),i.renderBufferDirect(_,null,R,G,b,F),b.onAfterShadow(i,b,A,_,R,G,F)}}}else if(L.visible){const C=y(b,L,S,E);b.onBeforeShadow(i,b,A,_,R,C,null),i.renderBufferDirect(_,null,R,C,b,null),b.onAfterShadow(i,b,A,_,R,C,null)}}const U=b.children;for(let R=0,L=U.length;R<L;R++)v(U[R],A,_,S,E)}function T(b){b.target.removeEventListener("dispose",T);for(const _ in c){const S=c[_],E=b.target.uuid;E in S&&(S[E].dispose(),delete S[E])}}}function e1(i,e){function t(){let X=!1;const we=new Dt;let ue=null;const $=new Dt(0,0,0,0);return{setMask:function(he){ue!==he&&!X&&(i.colorMask(he,he,he,he),ue=he)},setLocked:function(he){X=he},setClear:function(he,oe,Ne,Le,Et){Et===!0&&(he*=Le,oe*=Le,Ne*=Le),we.set(he,oe,Ne,Le),$.equals(we)===!1&&(i.clearColor(he,oe,Ne,Le),$.copy(we))},reset:function(){X=!1,ue=null,$.set(-1,0,0,0)}}}function n(){let X=!1,we=!1,ue=null,$=null,he=null;return{setReversed:function(oe){if(we!==oe){const Ne=e.get("EXT_clip_control");oe?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),we=oe;const Le=he;he=null,this.setClear(Le)}},getReversed:function(){return we},setTest:function(oe){oe?ie(i.DEPTH_TEST):me(i.DEPTH_TEST)},setMask:function(oe){ue!==oe&&!X&&(i.depthMask(oe),ue=oe)},setFunc:function(oe){if(we&&(oe=gd[oe]),$!==oe){switch(oe){case ga:i.depthFunc(i.NEVER);break;case xa:i.depthFunc(i.ALWAYS);break;case _a:i.depthFunc(i.LESS);break;case ws:i.depthFunc(i.LEQUAL);break;case va:i.depthFunc(i.EQUAL);break;case Ma:i.depthFunc(i.GEQUAL);break;case ya:i.depthFunc(i.GREATER);break;case Sa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}$=oe}},setLocked:function(oe){X=oe},setClear:function(oe){he!==oe&&(he=oe,we&&(oe=1-oe),i.clearDepth(oe))},reset:function(){X=!1,ue=null,$=null,he=null,we=!1}}}function s(){let X=!1,we=null,ue=null,$=null,he=null,oe=null,Ne=null,Le=null,Et=null;return{setTest:function(Mt){X||(Mt?ie(i.STENCIL_TEST):me(i.STENCIL_TEST))},setMask:function(Mt){we!==Mt&&!X&&(i.stencilMask(Mt),we=Mt)},setFunc:function(Mt,On,ei){(ue!==Mt||$!==On||he!==ei)&&(i.stencilFunc(Mt,On,ei),ue=Mt,$=On,he=ei)},setOp:function(Mt,On,ei){(oe!==Mt||Ne!==On||Le!==ei)&&(i.stencilOp(Mt,On,ei),oe=Mt,Ne=On,Le=ei)},setLocked:function(Mt){X=Mt},setClear:function(Mt){Et!==Mt&&(i.clearStencil(Mt),Et=Mt)},reset:function(){X=!1,we=null,ue=null,$=null,he=null,oe=null,Ne=null,Le=null,Et=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let d={},m={},u={},f=new WeakMap,g=[],x=null,h=!1,p=null,M=null,y=null,v=null,T=null,b=null,A=null,_=new ke(0,0,0),S=0,E=!1,P=null,U=null,R=null,L=null,C=null;const O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,F=0;const B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(B)[1]),k=F>=1):B.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),k=F>=2);let G=null,W={};const ne=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),Te=new Dt().fromArray(ne),Ce=new Dt().fromArray(le);function be(X,we,ue,$){const he=new Uint8Array(4),oe=i.createTexture();i.bindTexture(X,oe),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ne=0;Ne<ue;Ne++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(we,0,i.RGBA,1,1,$,0,i.RGBA,i.UNSIGNED_BYTE,he):i.texImage2D(we+Ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,he);return oe}const K={};K[i.TEXTURE_2D]=be(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(i.DEPTH_TEST),a.setFunc(ws),_e(!1),ve(Kl),ie(i.CULL_FACE),Z(Bn);function ie(X){d[X]!==!0&&(i.enable(X),d[X]=!0)}function me(X){d[X]!==!1&&(i.disable(X),d[X]=!1)}function Ie(X,we){return u[X]!==we?(i.bindFramebuffer(X,we),u[X]=we,X===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=we),X===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=we),!0):!1}function Se(X,we){let ue=g,$=!1;if(X){ue=f.get(we),ue===void 0&&(ue=[],f.set(we,ue));const he=X.textures;if(ue.length!==he.length||ue[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,Ne=he.length;oe<Ne;oe++)ue[oe]=i.COLOR_ATTACHMENT0+oe;ue.length=he.length,$=!0}}else ue[0]!==i.BACK&&(ue[0]=i.BACK,$=!0);$&&i.drawBuffers(ue)}function ae(X){return x!==X?(i.useProgram(X),x=X,!0):!1}const Ae={[Wi]:i.FUNC_ADD,[Oh]:i.FUNC_SUBTRACT,[Bh]:i.FUNC_REVERSE_SUBTRACT};Ae[zh]=i.MIN,Ae[kh]=i.MAX;const J={[Gh]:i.ZERO,[Hh]:i.ONE,[Vh]:i.SRC_COLOR,[Ql]:i.SRC_ALPHA,[Kh]:i.SRC_ALPHA_SATURATE,[Yh]:i.DST_COLOR,[Xh]:i.DST_ALPHA,[Wh]:i.ONE_MINUS_SRC_COLOR,[jl]:i.ONE_MINUS_SRC_ALPHA,[$h]:i.ONE_MINUS_DST_COLOR,[qh]:i.ONE_MINUS_DST_ALPHA,[Zh]:i.CONSTANT_COLOR,[Jh]:i.ONE_MINUS_CONSTANT_COLOR,[Qh]:i.CONSTANT_ALPHA,[jh]:i.ONE_MINUS_CONSTANT_ALPHA};function Z(X,we,ue,$,he,oe,Ne,Le,Et,Mt){if(X===Bn){h===!0&&(me(i.BLEND),h=!1);return}if(h===!1&&(ie(i.BLEND),h=!0),X!==Fh){if(X!==p||Mt!==E){if((M!==Wi||T!==Wi)&&(i.blendEquation(i.FUNC_ADD),M=Wi,T=Wi),Mt)switch(X){case Es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mn:i.blendFunc(i.ONE,i.ONE);break;case Zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:gt("WebGLState: Invalid blending: ",X);break}else switch(X){case Es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zl:gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jl:gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:gt("WebGLState: Invalid blending: ",X);break}y=null,v=null,b=null,A=null,_.set(0,0,0),S=0,p=X,E=Mt}return}he=he||we,oe=oe||ue,Ne=Ne||$,(we!==M||he!==T)&&(i.blendEquationSeparate(Ae[we],Ae[he]),M=we,T=he),(ue!==y||$!==v||oe!==b||Ne!==A)&&(i.blendFuncSeparate(J[ue],J[$],J[oe],J[Ne]),y=ue,v=$,b=oe,A=Ne),(Le.equals(_)===!1||Et!==S)&&(i.blendColor(Le.r,Le.g,Le.b,Et),_.copy(Le),S=Et),p=X,E=!1}function z(X,we){X.side===Ft?me(i.CULL_FACE):ie(i.CULL_FACE);let ue=X.side===nn;we&&(ue=!ue),_e(ue),X.blending===Es&&X.transparent===!1?Z(Bn):Z(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),a.setFunc(X.depthFunc),a.setTest(X.depthTest),a.setMask(X.depthWrite),r.setMask(X.colorWrite);const $=X.stencilWrite;o.setTest($),$&&(o.setMask(X.stencilWriteMask),o.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),o.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),ze(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):me(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(X){P!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),P=X)}function ve(X){X!==Nh?(ie(i.CULL_FACE),X!==U&&(X===Kl?i.cullFace(i.BACK):X===Dh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):me(i.CULL_FACE),U=X}function He(X){X!==R&&(k&&i.lineWidth(X),R=X)}function ze(X,we,ue){X?(ie(i.POLYGON_OFFSET_FILL),(L!==we||C!==ue)&&(L=we,C=ue,a.getReversed()&&(we=-we),i.polygonOffset(we,ue))):me(i.POLYGON_OFFSET_FILL)}function We(X){X?ie(i.SCISSOR_TEST):me(i.SCISSOR_TEST)}function Ze(X){X===void 0&&(X=i.TEXTURE0+O-1),G!==X&&(i.activeTexture(X),G=X)}function H(X,we,ue){ue===void 0&&(G===null?ue=i.TEXTURE0+O-1:ue=G);let $=W[ue];$===void 0&&($={type:void 0,texture:void 0},W[ue]=$),($.type!==X||$.texture!==we)&&(G!==ue&&(i.activeTexture(ue),G=ue),i.bindTexture(X,we||K[X]),$.type=X,$.texture=we)}function nt(){const X=W[G];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function fe(){try{i.compressedTexImage2D(...arguments)}catch(X){gt("WebGLState:",X)}}function N(){try{i.compressedTexImage3D(...arguments)}catch(X){gt("WebGLState:",X)}}function w(){try{i.texSubImage2D(...arguments)}catch(X){gt("WebGLState:",X)}}function V(){try{i.texSubImage3D(...arguments)}catch(X){gt("WebGLState:",X)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(X){gt("WebGLState:",X)}}function Q(){try{i.compressedTexSubImage3D(...arguments)}catch(X){gt("WebGLState:",X)}}function xe(){try{i.texStorage2D(...arguments)}catch(X){gt("WebGLState:",X)}}function Ee(){try{i.texStorage3D(...arguments)}catch(X){gt("WebGLState:",X)}}function te(){try{i.texImage2D(...arguments)}catch(X){gt("WebGLState:",X)}}function de(){try{i.texImage3D(...arguments)}catch(X){gt("WebGLState:",X)}}function Me(X){return m[X]!==void 0?m[X]:i.getParameter(X)}function ce(X,we){m[X]!==we&&(i.pixelStorei(X,we),m[X]=we)}function ge(X){Te.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),Te.copy(X))}function se(X){Ce.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),Ce.copy(X))}function Re(X,we){let ue=c.get(we);ue===void 0&&(ue=new WeakMap,c.set(we,ue));let $=ue.get(X);$===void 0&&($=i.getUniformBlockIndex(we,X.name),ue.set(X,$))}function De(X,we){const $=c.get(we).get(X);l.get(we)!==$&&(i.uniformBlockBinding(we,$,X.__bindingPointIndex),l.set(we,$))}function Ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},m={},G=null,W={},u={},f=new WeakMap,g=[],x=null,h=!1,p=null,M=null,y=null,v=null,T=null,b=null,A=null,_=new ke(0,0,0),S=0,E=!1,P=null,U=null,R=null,L=null,C=null,Te.set(0,0,i.canvas.width,i.canvas.height),Ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:me,bindFramebuffer:Ie,drawBuffers:Se,useProgram:ae,setBlending:Z,setMaterial:z,setFlipSided:_e,setCullFace:ve,setLineWidth:He,setPolygonOffset:ze,setScissorTest:We,activeTexture:Ze,bindTexture:H,unbindTexture:nt,compressedTexImage2D:fe,compressedTexImage3D:N,texImage2D:te,texImage3D:de,pixelStorei:ce,getParameter:Me,updateUBOMapping:Re,uniformBlockBinding:De,texStorage2D:xe,texStorage3D:Ee,texSubImage2D:w,texSubImage3D:V,compressedTexSubImage2D:Y,compressedTexSubImage3D:Q,scissor:ge,viewport:se,reset:Ge}}function t1(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pe,d=new WeakMap,m=new Set;let u;const f=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(N,w){return g?new OffscreenCanvas(N,w):fr("canvas")}function h(N,w,V){let Y=1;const Q=fe(N);if((Q.width>V||Q.height>V)&&(Y=V/Math.max(Q.width,Q.height)),Y<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const xe=Math.floor(Y*Q.width),Ee=Math.floor(Y*Q.height);u===void 0&&(u=x(xe,Ee));const te=w?x(xe,Ee):u;return te.width=xe,te.height=Ee,te.getContext("2d").drawImage(N,0,0,xe,Ee),it("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+xe+"x"+Ee+")."),te}else return"data"in N&&it("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),N;return N}function p(N){return N.generateMipmaps}function M(N){i.generateMipmap(N)}function y(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(N,w,V,Y,Q,xe=!1){if(N!==null){if(i[N]!==void 0)return i[N];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Ee;Y&&(Ee=e.get("EXT_texture_norm16"),Ee||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=w;if(w===i.RED&&(V===i.FLOAT&&(te=i.R32F),V===i.HALF_FLOAT&&(te=i.R16F),V===i.UNSIGNED_BYTE&&(te=i.R8),V===i.UNSIGNED_SHORT&&Ee&&(te=Ee.R16_EXT),V===i.SHORT&&Ee&&(te=Ee.R16_SNORM_EXT)),w===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(te=i.R8UI),V===i.UNSIGNED_SHORT&&(te=i.R16UI),V===i.UNSIGNED_INT&&(te=i.R32UI),V===i.BYTE&&(te=i.R8I),V===i.SHORT&&(te=i.R16I),V===i.INT&&(te=i.R32I)),w===i.RG&&(V===i.FLOAT&&(te=i.RG32F),V===i.HALF_FLOAT&&(te=i.RG16F),V===i.UNSIGNED_BYTE&&(te=i.RG8),V===i.UNSIGNED_SHORT&&Ee&&(te=Ee.RG16_EXT),V===i.SHORT&&Ee&&(te=Ee.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(te=i.RG8UI),V===i.UNSIGNED_SHORT&&(te=i.RG16UI),V===i.UNSIGNED_INT&&(te=i.RG32UI),V===i.BYTE&&(te=i.RG8I),V===i.SHORT&&(te=i.RG16I),V===i.INT&&(te=i.RG32I)),w===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(te=i.RGB8UI),V===i.UNSIGNED_SHORT&&(te=i.RGB16UI),V===i.UNSIGNED_INT&&(te=i.RGB32UI),V===i.BYTE&&(te=i.RGB8I),V===i.SHORT&&(te=i.RGB16I),V===i.INT&&(te=i.RGB32I)),w===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),V===i.UNSIGNED_INT&&(te=i.RGBA32UI),V===i.BYTE&&(te=i.RGBA8I),V===i.SHORT&&(te=i.RGBA16I),V===i.INT&&(te=i.RGBA32I)),w===i.RGB&&(V===i.UNSIGNED_SHORT&&Ee&&(te=Ee.RGB16_EXT),V===i.SHORT&&Ee&&(te=Ee.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),w===i.RGBA){const de=xe?dr:pt.getTransfer(Q);V===i.FLOAT&&(te=i.RGBA32F),V===i.HALF_FLOAT&&(te=i.RGBA16F),V===i.UNSIGNED_BYTE&&(te=de===yt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&Ee&&(te=Ee.RGBA16_EXT),V===i.SHORT&&Ee&&(te=Ee.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function T(N,w){let V;return N?w===null||w===kn||w===Rs?V=i.DEPTH24_STENCIL8:w===Pn?V=i.DEPTH32F_STENCIL8:w===As&&(V=i.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===kn||w===Rs?V=i.DEPTH_COMPONENT24:w===Pn?V=i.DEPTH_COMPONENT32F:w===As&&(V=i.DEPTH_COMPONENT16),V}function b(N,w){return p(N)===!0||N.isFramebufferTexture&&N.minFilter!==Kt&&N.minFilter!==Jt?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function A(N){const w=N.target;w.removeEventListener("dispose",A),S(w),w.isVideoTexture&&d.delete(w),w.isHTMLTexture&&m.delete(w)}function _(N){const w=N.target;w.removeEventListener("dispose",_),P(w)}function S(N){const w=n.get(N);if(w.__webglInit===void 0)return;const V=N.source,Y=f.get(V);if(Y){const Q=Y[w.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&E(N),Object.keys(Y).length===0&&f.delete(V)}n.remove(N)}function E(N){const w=n.get(N);i.deleteTexture(w.__webglTexture);const V=N.source,Y=f.get(V);delete Y[w.__cacheKey],a.memory.textures--}function P(N){const w=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(w.__webglFramebuffer[Y]))for(let Q=0;Q<w.__webglFramebuffer[Y].length;Q++)i.deleteFramebuffer(w.__webglFramebuffer[Y][Q]);else i.deleteFramebuffer(w.__webglFramebuffer[Y]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[Y])}else{if(Array.isArray(w.__webglFramebuffer))for(let Y=0;Y<w.__webglFramebuffer.length;Y++)i.deleteFramebuffer(w.__webglFramebuffer[Y]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Y=0;Y<w.__webglColorRenderbuffer.length;Y++)w.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[Y]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const V=N.textures;for(let Y=0,Q=V.length;Y<Q;Y++){const xe=n.get(V[Y]);xe.__webglTexture&&(i.deleteTexture(xe.__webglTexture),a.memory.textures--),n.remove(V[Y])}n.remove(N)}let U=0;function R(){U=0}function L(){return U}function C(N){U=N}function O(){const N=U;return N>=s.maxTextures&&it("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,N}function k(N){const w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function F(N,w){const V=n.get(N);if(N.isVideoTexture&&H(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&V.__version!==N.version){const Y=N.image;if(Y===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{me(V,N,w);return}}else N.isExternalTexture&&(V.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+w)}function B(N,w){const V=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&V.__version!==N.version){me(V,N,w);return}else N.isExternalTexture&&(V.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+w)}function G(N,w){const V=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&V.__version!==N.version){me(V,N,w);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+w)}function W(N,w){const V=n.get(N);if(N.isCubeDepthTexture!==!0&&N.version>0&&V.__version!==N.version){Ie(V,N,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+w)}const ne={[Ia]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[La]:i.MIRRORED_REPEAT},le={[Kt]:i.NEAREST,[nd]:i.NEAREST_MIPMAP_NEAREST,[sr]:i.NEAREST_MIPMAP_LINEAR,[Jt]:i.LINEAR,[Na]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},Te={[ad]:i.NEVER,[hd]:i.ALWAYS,[od]:i.LESS,[Mo]:i.LEQUAL,[ld]:i.EQUAL,[yo]:i.GEQUAL,[cd]:i.GREATER,[ud]:i.NOTEQUAL};function Ce(N,w){if(w.type===Pn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Jt||w.magFilter===Na||w.magFilter===sr||w.magFilter===bi||w.minFilter===Jt||w.minFilter===Na||w.minFilter===sr||w.minFilter===bi)&&it("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,ne[w.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,ne[w.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,ne[w.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,le[w.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,le[w.minFilter]),w.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Te[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Kt||w.minFilter!==sr&&w.minFilter!==bi||w.type===Pn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function be(N,w){let V=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",A));const Y=w.source;let Q=f.get(Y);Q===void 0&&(Q={},f.set(Y,Q));const xe=k(w);if(xe!==N.__cacheKey){Q[xe]===void 0&&(Q[xe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),Q[xe].usedTimes++;const Ee=Q[N.__cacheKey];Ee!==void 0&&(Q[N.__cacheKey].usedTimes--,Ee.usedTimes===0&&E(w)),N.__cacheKey=xe,N.__webglTexture=Q[xe].texture}return V}function K(N,w,V){return Math.floor(Math.floor(N/V)/w)}function ie(N,w,V,Y){const xe=N.updateRanges;if(xe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,V,Y,w.data);else{xe.sort((ce,ge)=>ce.start-ge.start);let Ee=0;for(let ce=1;ce<xe.length;ce++){const ge=xe[Ee],se=xe[ce],Re=ge.start+ge.count,De=K(se.start,w.width,4),Ge=K(ge.start,w.width,4);se.start<=Re+1&&De===Ge&&K(se.start+se.count-1,w.width,4)===De?ge.count=Math.max(ge.count,se.start+se.count-ge.start):(++Ee,xe[Ee]=se)}xe.length=Ee+1;const te=t.getParameter(i.UNPACK_ROW_LENGTH),de=t.getParameter(i.UNPACK_SKIP_PIXELS),Me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let ce=0,ge=xe.length;ce<ge;ce++){const se=xe[ce],Re=Math.floor(se.start/4),De=Math.ceil(se.count/4),Ge=Re%w.width,X=Math.floor(Re/w.width),we=De,ue=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,X),t.texSubImage2D(i.TEXTURE_2D,0,Ge,X,we,ue,V,Y,w.data)}N.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,te),t.pixelStorei(i.UNPACK_SKIP_PIXELS,de),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me)}}function me(N,w,V){let Y=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Y=i.TEXTURE_3D);const Q=be(N,w),xe=w.source;t.bindTexture(Y,N.__webglTexture,i.TEXTURE0+V);const Ee=n.get(xe);if(xe.version!==Ee.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const ue=pt.getPrimaries(pt.workingColorSpace),$=w.colorSpace===di?null:pt.getPrimaries(w.colorSpace),he=w.colorSpace===di||ue===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let de=h(w.image,!1,s.maxTextureSize);de=nt(w,de);const Me=r.convert(w.format,w.colorSpace),ce=r.convert(w.type);let ge=v(w.internalFormat,Me,ce,w.normalized,w.colorSpace,w.isVideoTexture);Ce(Y,w);let se;const Re=w.mipmaps,De=w.isVideoTexture!==!0,Ge=Ee.__version===void 0||Q===!0,X=xe.dataReady,we=b(w,de);if(w.isDepthTexture)ge=T(w.format===Ei,w.type),Ge&&(De?t.texStorage2D(i.TEXTURE_2D,1,ge,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,ge,de.width,de.height,0,Me,ce,null));else if(w.isDataTexture)if(Re.length>0){De&&Ge&&t.texStorage2D(i.TEXTURE_2D,we,ge,Re[0].width,Re[0].height);for(let ue=0,$=Re.length;ue<$;ue++)se=Re[ue],De?X&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,se.width,se.height,Me,ce,se.data):t.texImage2D(i.TEXTURE_2D,ue,ge,se.width,se.height,0,Me,ce,se.data);w.generateMipmaps=!1}else De?(Ge&&t.texStorage2D(i.TEXTURE_2D,we,ge,de.width,de.height),X&&ie(w,de,Me,ce)):t.texImage2D(i.TEXTURE_2D,0,ge,de.width,de.height,0,Me,ce,de.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){De&&Ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,ge,Re[0].width,Re[0].height,de.depth);for(let ue=0,$=Re.length;ue<$;ue++)if(se=Re[ue],w.format!==In)if(Me!==null)if(De){if(X)if(w.layerUpdates.size>0){const he=yu(se.width,se.height,w.format,w.type);for(const oe of w.layerUpdates){const Ne=se.data.subarray(oe*he/se.data.BYTES_PER_ELEMENT,(oe+1)*he/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,oe,se.width,se.height,1,Me,Ne)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,se.width,se.height,de.depth,Me,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,ge,se.width,se.height,de.depth,0,se.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else De?X&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,se.width,se.height,de.depth,Me,ce,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,ge,se.width,se.height,de.depth,0,Me,ce,se.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{De&&Ge&&t.texStorage2D(i.TEXTURE_2D,we,ge,Re[0].width,Re[0].height);for(let ue=0,$=Re.length;ue<$;ue++)se=Re[ue],w.format!==In?Me!==null?De?X&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,se.width,se.height,Me,se.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,ge,se.width,se.height,0,se.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?X&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,se.width,se.height,Me,ce,se.data):t.texImage2D(i.TEXTURE_2D,ue,ge,se.width,se.height,0,Me,ce,se.data)}else if(w.isDataArrayTexture)if(De){if(Ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,ge,de.width,de.height,de.depth),X)if(w.layerUpdates.size>0){const ue=yu(de.width,de.height,w.format,w.type);for(const $ of w.layerUpdates){const he=de.data.subarray($*ue/de.data.BYTES_PER_ELEMENT,($+1)*ue/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,de.width,de.height,1,Me,ce,he)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Me,ce,de.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ge,de.width,de.height,de.depth,0,Me,ce,de.data);else if(w.isData3DTexture)De?(Ge&&t.texStorage3D(i.TEXTURE_3D,we,ge,de.width,de.height,de.depth),X&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Me,ce,de.data)):t.texImage3D(i.TEXTURE_3D,0,ge,de.width,de.height,de.depth,0,Me,ce,de.data);else if(w.isFramebufferTexture){if(Ge)if(De)t.texStorage2D(i.TEXTURE_2D,we,ge,de.width,de.height);else{let ue=de.width,$=de.height;for(let he=0;he<we;he++)t.texImage2D(i.TEXTURE_2D,he,ge,ue,$,0,Me,ce,null),ue>>=1,$>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){const ue=i.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),de.parentNode!==ue){ue.appendChild(de),m.add(w),ue.onpaint=$=>{const he=$.changedElements;for(const oe of m)he.includes(oe.image)&&(oe.needsUpdate=!0)},ue.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,de);else{const he=i.RGBA,oe=i.RGBA,Ne=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,he,oe,Ne,de)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Re.length>0){if(De&&Ge){const ue=fe(Re[0]);t.texStorage2D(i.TEXTURE_2D,we,ge,ue.width,ue.height)}for(let ue=0,$=Re.length;ue<$;ue++)se=Re[ue],De?X&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Me,ce,se):t.texImage2D(i.TEXTURE_2D,ue,ge,Me,ce,se);w.generateMipmaps=!1}else if(De){if(Ge){const ue=fe(de);t.texStorage2D(i.TEXTURE_2D,we,ge,ue.width,ue.height)}X&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,ce,de)}else t.texImage2D(i.TEXTURE_2D,0,ge,Me,ce,de);p(w)&&M(Y),Ee.__version=xe.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function Ie(N,w,V){if(w.image.length!==6)return;const Y=be(N,w),Q=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+V);const xe=n.get(Q);if(Q.version!==xe.__version||Y===!0){t.activeTexture(i.TEXTURE0+V);const Ee=pt.getPrimaries(pt.workingColorSpace),te=w.colorSpace===di?null:pt.getPrimaries(w.colorSpace),de=w.colorSpace===di||Ee===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);const Me=w.isCompressedTexture||w.image[0].isCompressedTexture,ce=w.image[0]&&w.image[0].isDataTexture,ge=[];for(let oe=0;oe<6;oe++)!Me&&!ce?ge[oe]=h(w.image[oe],!0,s.maxCubemapSize):ge[oe]=ce?w.image[oe].image:w.image[oe],ge[oe]=nt(w,ge[oe]);const se=ge[0],Re=r.convert(w.format,w.colorSpace),De=r.convert(w.type),Ge=v(w.internalFormat,Re,De,w.normalized,w.colorSpace),X=w.isVideoTexture!==!0,we=xe.__version===void 0||Y===!0,ue=Q.dataReady;let $=b(w,se);Ce(i.TEXTURE_CUBE_MAP,w);let he;if(Me){X&&we&&t.texStorage2D(i.TEXTURE_CUBE_MAP,$,Ge,se.width,se.height);for(let oe=0;oe<6;oe++){he=ge[oe].mipmaps;for(let Ne=0;Ne<he.length;Ne++){const Le=he[Ne];w.format!==In?Re!==null?X?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ne,0,0,Le.width,Le.height,Re,Le.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ne,Ge,Le.width,Le.height,0,Le.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ne,0,0,Le.width,Le.height,Re,De,Le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ne,Ge,Le.width,Le.height,0,Re,De,Le.data)}}}else{if(he=w.mipmaps,X&&we){he.length>0&&$++;const oe=fe(ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,$,Ge,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(ce){X?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,ge[oe].width,ge[oe].height,Re,De,ge[oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Ge,ge[oe].width,ge[oe].height,0,Re,De,ge[oe].data);for(let Ne=0;Ne<he.length;Ne++){const Et=he[Ne].image[oe].image;X?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ne+1,0,0,Et.width,Et.height,Re,De,Et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ne+1,Ge,Et.width,Et.height,0,Re,De,Et.data)}}else{X?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Re,De,ge[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Ge,Re,De,ge[oe]);for(let Ne=0;Ne<he.length;Ne++){const Le=he[Ne];X?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ne+1,0,0,Re,De,Le.image[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ne+1,Ge,Re,De,Le.image[oe])}}}p(w)&&M(i.TEXTURE_CUBE_MAP),xe.__version=Q.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function Se(N,w,V,Y,Q,xe){const Ee=r.convert(V.format,V.colorSpace),te=r.convert(V.type),de=v(V.internalFormat,Ee,te,V.normalized,V.colorSpace),Me=n.get(w),ce=n.get(V);if(ce.__renderTarget=w,!Me.__hasExternalTextures){const ge=Math.max(1,w.width>>xe),se=Math.max(1,w.height>>xe);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,xe,de,ge,se,w.depth,0,Ee,te,null):t.texImage2D(Q,xe,de,ge,se,0,Ee,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),Ze(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,Q,ce.__webglTexture,0,We(w)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,Q,ce.__webglTexture,xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(N,w,V){if(i.bindRenderbuffer(i.RENDERBUFFER,N),w.depthBuffer){const Y=w.depthTexture,Q=Y&&Y.isDepthTexture?Y.type:null,xe=T(w.stencilBuffer,Q),Ee=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ze(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,We(w),xe,w.width,w.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,We(w),xe,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,xe,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,N)}else{const Y=w.textures;for(let Q=0;Q<Y.length;Q++){const xe=Y[Q],Ee=r.convert(xe.format,xe.colorSpace),te=r.convert(xe.type),de=v(xe.internalFormat,Ee,te,xe.normalized,xe.colorSpace);Ze(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,We(w),de,w.width,w.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,We(w),de,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,de,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ae(N,w,V){const Y=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Q=n.get(w.depthTexture);if(Q.__renderTarget=w,(!Q.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),Y){if(Q.__webglInit===void 0&&(Q.__webglInit=!0,w.depthTexture.addEventListener("dispose",A)),Q.__webglTexture===void 0){Q.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Ce(i.TEXTURE_CUBE_MAP,w.depthTexture);const Me=r.convert(w.depthTexture.format),ce=r.convert(w.depthTexture.type);let ge;w.depthTexture.format===ii?ge=i.DEPTH_COMPONENT24:w.depthTexture.format===Ei&&(ge=i.DEPTH24_STENCIL8);for(let se=0;se<6;se++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,ge,w.width,w.height,0,Me,ce,null)}}else F(w.depthTexture,0);const xe=Q.__webglTexture,Ee=We(w),te=Y?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,de=w.depthTexture.format===Ei?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===ii)Ze(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,te,xe,0,Ee):i.framebufferTexture2D(i.FRAMEBUFFER,de,te,xe,0);else if(w.depthTexture.format===Ei)Ze(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,te,xe,0,Ee):i.framebufferTexture2D(i.FRAMEBUFFER,de,te,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function J(N){const w=n.get(N),V=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){const Y=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Y){const Q=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Y.removeEventListener("dispose",Q)};Y.addEventListener("dispose",Q),w.__depthDisposeCallback=Q}w.__boundDepthTexture=Y}if(N.depthTexture&&!w.__autoAllocateDepthBuffer)if(V)for(let Y=0;Y<6;Y++)Ae(w.__webglFramebuffer[Y],N,Y);else{const Y=N.texture.mipmaps;Y&&Y.length>0?Ae(w.__webglFramebuffer[0],N,0):Ae(w.__webglFramebuffer,N,0)}else if(V){w.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[Y]),w.__webglDepthbuffer[Y]===void 0)w.__webglDepthbuffer[Y]=i.createRenderbuffer(),ae(w.__webglDepthbuffer[Y],N,!1);else{const Q=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=w.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,xe)}}else{const Y=N.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ae(w.__webglDepthbuffer,N,!1);else{const Q=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,xe)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Z(N,w,V){const Y=n.get(N);w!==void 0&&Se(Y.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&J(N)}function z(N){const w=N.texture,V=n.get(N),Y=n.get(w);N.addEventListener("dispose",_);const Q=N.textures,xe=N.isWebGLCubeRenderTarget===!0,Ee=Q.length>1;if(Ee||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=w.version,a.memory.textures++),xe){V.__webglFramebuffer=[];for(let te=0;te<6;te++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[te]=[];for(let de=0;de<w.mipmaps.length;de++)V.__webglFramebuffer[te][de]=i.createFramebuffer()}else V.__webglFramebuffer[te]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let te=0;te<w.mipmaps.length;te++)V.__webglFramebuffer[te]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let te=0,de=Q.length;te<de;te++){const Me=n.get(Q[te]);Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&Ze(N)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let te=0;te<Q.length;te++){const de=Q[te];V.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[te]);const Me=r.convert(de.format,de.colorSpace),ce=r.convert(de.type),ge=v(de.internalFormat,Me,ce,de.normalized,de.colorSpace,N.isXRRenderTarget===!0),se=We(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,ge,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,V.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),ae(V.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xe){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Ce(i.TEXTURE_CUBE_MAP,w);for(let te=0;te<6;te++)if(w.mipmaps&&w.mipmaps.length>0)for(let de=0;de<w.mipmaps.length;de++)Se(V.__webglFramebuffer[te][de],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,de);else Se(V.__webglFramebuffer[te],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);p(w)&&M(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let te=0,de=Q.length;te<de;te++){const Me=Q[te],ce=n.get(Me);let ge=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ge=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,ce.__webglTexture),Ce(ge,Me),Se(V.__webglFramebuffer,N,Me,i.COLOR_ATTACHMENT0+te,ge,0),p(Me)&&M(ge)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(te=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,Y.__webglTexture),Ce(te,w),w.mipmaps&&w.mipmaps.length>0)for(let de=0;de<w.mipmaps.length;de++)Se(V.__webglFramebuffer[de],N,w,i.COLOR_ATTACHMENT0,te,de);else Se(V.__webglFramebuffer,N,w,i.COLOR_ATTACHMENT0,te,0);p(w)&&M(te),t.unbindTexture()}N.depthBuffer&&J(N)}function _e(N){const w=N.textures;for(let V=0,Y=w.length;V<Y;V++){const Q=w[V];if(p(Q)){const xe=y(N),Ee=n.get(Q).__webglTexture;t.bindTexture(xe,Ee),M(xe),t.unbindTexture()}}}const ve=[],He=[];function ze(N){if(N.samples>0){if(Ze(N)===!1){const w=N.textures,V=N.width,Y=N.height;let Q=i.COLOR_BUFFER_BIT;const xe=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(N),te=w.length>1;if(te)for(let Me=0;Me<w.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);const de=N.texture.mipmaps;de&&de.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Me=0;Me<w.length;Me++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Me]);const ce=n.get(w[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ce,0)}i.blitFramebuffer(0,0,V,Y,0,0,V,Y,Q,i.NEAREST),l===!0&&(ve.length=0,He.length=0,ve.push(i.COLOR_ATTACHMENT0+Me),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&(ve.push(xe),He.push(xe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,He)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ve))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let Me=0;Me<w.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Me]);const ce=n.get(w[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){const w=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function We(N){return Math.min(s.maxSamples,N.samples)}function Ze(N){const w=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function H(N){const w=a.render.frame;d.get(N)!==w&&(d.set(N,w),N.update())}function nt(N,w){const V=N.colorSpace,Y=N.format,Q=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||V!==hr&&V!==di&&(pt.getTransfer(V)===yt?(Y!==In||Q!==gn)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):gt("WebGLTextures: Unsupported texture color space:",V)),w}function fe(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=R,this.getTextureUnits=L,this.setTextureUnits=C,this.setTexture2D=F,this.setTexture2DArray=B,this.setTexture3D=G,this.setTextureCube=W,this.rebindTextures=Z,this.setupRenderTarget=z,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=J,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Ze,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function n1(i,e){function t(n,s=di){let r;const a=pt.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===Ua)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===sc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===rc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nc)return i.BYTE;if(n===ic)return i.SHORT;if(n===As)return i.UNSIGNED_SHORT;if(n===Da)return i.INT;if(n===kn)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===hn)return i.HALF_FLOAT;if(n===ac)return i.ALPHA;if(n===oc)return i.RGB;if(n===In)return i.RGBA;if(n===ii)return i.DEPTH_COMPONENT;if(n===Ei)return i.DEPTH_STENCIL;if(n===Oa)return i.RED;if(n===Ba)return i.RED_INTEGER;if(n===wi)return i.RG;if(n===za)return i.RG_INTEGER;if(n===ka)return i.RGBA_INTEGER;if(n===rr||n===ar||n===or||n===lr)if(a===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ga||n===Ha||n===Va||n===Wa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ga)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xa||n===qa||n===Ya||n===$a||n===Ka||n===cr||n===Za)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xa||n===qa)return a===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ya)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===$a)return r.COMPRESSED_R11_EAC;if(n===Ka)return r.COMPRESSED_SIGNED_R11_EAC;if(n===cr)return r.COMPRESSED_RG11_EAC;if(n===Za)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ja||n===Qa||n===ja||n===eo||n===to||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===uo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ja)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qa)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ja)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===eo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===to)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===no)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===io)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===so)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ro)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ao)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===lo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===co)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===uo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ho||n===fo||n===po)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ho)return a===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===po)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mo||n===go||n===ur||n===xo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===mo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===go)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ur)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const i1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s1=`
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

}`;class r1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Wc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new $t({vertexShader:i1,fragmentShader:s1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Wt(new Fi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class a1 extends Ti{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,m=null,u=null,f=null,g=null;const x=typeof XRWebGLBinding<"u",h=new r1,p={},M=t.getContextAttributes();let y=null,v=null;const T=[],b=[],A=new pe;let _=null,S=null;const E=new Tn;E.viewport=new Dt;const P=new Tn;P.viewport=new Dt;const U=[E,P],R=new Wf;let L=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ie=T[K];return ie===void 0&&(ie=new Po,T[K]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(K){let ie=T[K];return ie===void 0&&(ie=new Po,T[K]=ie),ie.getGripSpace()},this.getHand=function(K){let ie=T[K];return ie===void 0&&(ie=new Po,T[K]=ie),ie.getHandSpace()};function O(K){const ie=b.indexOf(K.inputSource);if(ie===-1)return;const me=T[ie];me!==void 0&&(me.update(K.inputSource,K.frame,c||a),me.dispatchEvent({type:K.type,data:K.inputSource}))}function k(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",F);for(let K=0;K<T.length;K++){const ie=b[K];ie!==null&&(b[K]=null,T[K].disconnect(ie))}L=null,C=null,h.reset();for(const K in p)delete p[K];if(e.setRenderTarget(y),f=null,u=null,m=null,s=null,v=null,be.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(A.width,A.height,!1),S!==null){const K=S.camera;K.fov=S.fov,K.zoom=S.zoom,K.updateProjectionMatrix(),S=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return m===null&&x&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",k),s.addEventListener("inputsourceschange",F),M.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Ie=null,Se=null;M.depth&&(Se=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=M.stencil?Ei:ii,Ie=M.stencil?Rs:kn);const ae={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};m=this.getBinding(),u=m.createProjectionLayer(ae),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new an(u.textureWidth,u.textureHeight,{format:In,type:gn,depthTexture:new ks(u.textureWidth,u.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const me={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new an(f.framebufferWidth,f.framebufferHeight,{format:In,type:gn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),be.setContext(s),be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function F(K){for(let ie=0;ie<K.removed.length;ie++){const me=K.removed[ie],Ie=b.indexOf(me);Ie>=0&&(b[Ie]=null,T[Ie].disconnect(me))}for(let ie=0;ie<K.added.length;ie++){const me=K.added[ie];let Ie=b.indexOf(me);if(Ie===-1){for(let ae=0;ae<T.length;ae++)if(ae>=b.length){b.push(me),Ie=ae;break}else if(b[ae]===null){b[ae]=me,Ie=ae;break}if(Ie===-1)break}const Se=T[Ie];Se&&Se.connect(me)}}const B=new D,G=new D;function W(K,ie,me){B.setFromMatrixPosition(ie.matrixWorld),G.setFromMatrixPosition(me.matrixWorld);const Ie=B.distanceTo(G),Se=ie.projectionMatrix.elements,ae=me.projectionMatrix.elements,Ae=Se[14]/(Se[10]-1),J=Se[14]/(Se[10]+1),Z=(Se[9]+1)/Se[5],z=(Se[9]-1)/Se[5],_e=(Se[8]-1)/Se[0],ve=(ae[8]+1)/ae[0],He=Ae*_e,ze=Ae*ve,We=Ie/(-_e+ve),Ze=We*-_e;if(ie.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ze),K.translateZ(We),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Se[10]===-1)K.projectionMatrix.copy(ie.projectionMatrix),K.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const H=Ae+We,nt=J+We,fe=He-Ze,N=ze+(Ie-Ze),w=Z*J/nt*H,V=z*J/nt*H;K.projectionMatrix.makePerspective(fe,N,w,V,H,nt),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ne(K,ie){ie===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ie.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ie=K.near,me=K.far;h.texture!==null&&(h.depthNear>0&&(ie=h.depthNear),h.depthFar>0&&(me=h.depthFar)),R.near=P.near=E.near=ie,R.far=P.far=E.far=me,(L!==R.near||C!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),L=R.near,C=R.far),R.layers.mask=K.layers.mask|6,E.layers.mask=R.layers.mask&-5,P.layers.mask=R.layers.mask&-3;const Ie=K.parent,Se=R.cameras;ne(R,Ie);for(let ae=0;ae<Se.length;ae++)ne(Se[ae],Ie);Se.length===2?W(R,E,P):R.projectionMatrix.copy(E.projectionMatrix),S===null&&K.isPerspectiveCamera&&(S={camera:K,fov:K.fov,zoom:K.zoom}),le(K,R,Ie)};function le(K,ie,me){me===null?K.matrix.copy(ie.matrixWorld):(K.matrix.copy(me.matrixWorld),K.matrix.invert(),K.matrix.multiply(ie.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ie.projectionMatrix),K.projectionMatrixInverse.copy(ie.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Is*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(R)},this.getCameraTexture=function(K){return p[K]};let Te=null;function Ce(K,ie){if(d=ie.getViewerPose(c||a),g=ie,d!==null){const me=d.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let Ie=!1;me.length!==R.cameras.length&&(R.cameras.length=0,Ie=!0);for(let J=0;J<me.length;J++){const Z=me[J];let z=null;if(f!==null)z=f.getViewport(Z);else{const ve=m.getViewSubImage(u,Z);z=ve.viewport,J===0&&(e.setRenderTargetTextures(v,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(v))}let _e=U[J];_e===void 0&&(_e=new Tn,_e.layers.enable(J),_e.viewport=new Dt,U[J]=_e),_e.matrix.fromArray(Z.transform.matrix),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.projectionMatrix.fromArray(Z.projectionMatrix),_e.projectionMatrixInverse.copy(_e.projectionMatrix).invert(),_e.viewport.set(z.x,z.y,z.width,z.height),J===0&&(R.matrix.copy(_e.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Ie===!0&&R.cameras.push(_e)}const Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){m=n.getBinding();const J=m.getDepthInformation(me[0]);J&&J.isValid&&J.texture&&h.init(J,s.renderState)}if(Se&&Se.includes("camera-access")&&x){e.state.unbindTexture(),m=n.getBinding();for(let J=0;J<me.length;J++){const Z=me[J].camera;if(Z){let z=p[Z];z||(z=new Wc,p[Z]=z);const _e=m.getCameraImage(Z);z.sourceTexture=_e}}}}for(let me=0;me<T.length;me++){const Ie=b[me],Se=T[me];Ie!==null&&Se!==void 0&&Se.update(Ie,ie,c||a)}Te&&Te(K,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}const be=new Su;be.setAnimationLoop(Ce),this.setAnimationLoop=function(K){Te=K},this.dispose=function(){}}}const o1=new vt,Zu=new rt;Zu.set(-1,0,0,0,1,0,0,0,1);function l1(i,e){function t(h,p){h.matrixAutoUpdate===!0&&h.updateMatrix(),p.value.copy(h.matrix)}function n(h,p){p.color.getRGB(h.fogColor.value,lu(i)),p.isFog?(h.fogNear.value=p.near,h.fogFar.value=p.far):p.isFogExp2&&(h.fogDensity.value=p.density)}function s(h,p,M,y,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(h,p):p.isMeshLambertMaterial?(r(h,p),p.envMap&&(h.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(h,p),m(h,p)):p.isMeshPhongMaterial?(r(h,p),d(h,p),p.envMap&&(h.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(h,p),u(h,p),p.isMeshPhysicalMaterial&&f(h,p,v)):p.isMeshMatcapMaterial?(r(h,p),g(h,p)):p.isMeshDepthMaterial?r(h,p):p.isMeshDistanceMaterial?(r(h,p),x(h,p)):p.isMeshNormalMaterial?r(h,p):p.isLineBasicMaterial?(a(h,p),p.isLineDashedMaterial&&o(h,p)):p.isPointsMaterial?l(h,p,M,y):p.isSpriteMaterial?c(h,p):p.isShadowMaterial?(h.color.value.copy(p.color),h.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(h,p){h.opacity.value=p.opacity,p.color&&h.diffuse.value.copy(p.color),p.emissive&&h.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(h.map.value=p.map,t(p.map,h.mapTransform)),p.alphaMap&&(h.alphaMap.value=p.alphaMap,t(p.alphaMap,h.alphaMapTransform)),p.bumpMap&&(h.bumpMap.value=p.bumpMap,t(p.bumpMap,h.bumpMapTransform),h.bumpScale.value=p.bumpScale,p.side===nn&&(h.bumpScale.value*=-1)),p.normalMap&&(h.normalMap.value=p.normalMap,t(p.normalMap,h.normalMapTransform),h.normalScale.value.copy(p.normalScale),p.side===nn&&h.normalScale.value.negate()),p.displacementMap&&(h.displacementMap.value=p.displacementMap,t(p.displacementMap,h.displacementMapTransform),h.displacementScale.value=p.displacementScale,h.displacementBias.value=p.displacementBias),p.emissiveMap&&(h.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,h.emissiveMapTransform)),p.specularMap&&(h.specularMap.value=p.specularMap,t(p.specularMap,h.specularMapTransform)),p.alphaTest>0&&(h.alphaTest.value=p.alphaTest);const M=e.get(p),y=M.envMap,v=M.envMapRotation;y&&(h.envMap.value=y,h.envMapRotation.value.setFromMatrix4(o1.makeRotationFromEuler(v)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&h.envMapRotation.value.premultiply(Zu),h.reflectivity.value=p.reflectivity,h.ior.value=p.ior,h.refractionRatio.value=p.refractionRatio),p.lightMap&&(h.lightMap.value=p.lightMap,h.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,h.lightMapTransform)),p.aoMap&&(h.aoMap.value=p.aoMap,h.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,h.aoMapTransform))}function a(h,p){h.diffuse.value.copy(p.color),h.opacity.value=p.opacity,p.map&&(h.map.value=p.map,t(p.map,h.mapTransform))}function o(h,p){h.dashSize.value=p.dashSize,h.totalSize.value=p.dashSize+p.gapSize,h.scale.value=p.scale}function l(h,p,M,y){h.diffuse.value.copy(p.color),h.opacity.value=p.opacity,h.size.value=p.size*M,h.scale.value=y*.5,p.map&&(h.map.value=p.map,t(p.map,h.uvTransform)),p.alphaMap&&(h.alphaMap.value=p.alphaMap,t(p.alphaMap,h.alphaMapTransform)),p.alphaTest>0&&(h.alphaTest.value=p.alphaTest)}function c(h,p){h.diffuse.value.copy(p.color),h.opacity.value=p.opacity,h.rotation.value=p.rotation,p.map&&(h.map.value=p.map,t(p.map,h.mapTransform)),p.alphaMap&&(h.alphaMap.value=p.alphaMap,t(p.alphaMap,h.alphaMapTransform)),p.alphaTest>0&&(h.alphaTest.value=p.alphaTest)}function d(h,p){h.specular.value.copy(p.specular),h.shininess.value=Math.max(p.shininess,1e-4)}function m(h,p){p.gradientMap&&(h.gradientMap.value=p.gradientMap)}function u(h,p){h.metalness.value=p.metalness,p.metalnessMap&&(h.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,h.metalnessMapTransform)),h.roughness.value=p.roughness,p.roughnessMap&&(h.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,h.roughnessMapTransform)),p.envMap&&(h.envMapIntensity.value=p.envMapIntensity)}function f(h,p,M){h.ior.value=p.ior,p.sheen>0&&(h.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),h.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(h.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,h.sheenColorMapTransform)),p.sheenRoughnessMap&&(h.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,h.sheenRoughnessMapTransform))),p.clearcoat>0&&(h.clearcoat.value=p.clearcoat,h.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(h.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,h.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(h.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&h.clearcoatNormalScale.value.negate())),p.dispersion>0&&(h.dispersion.value=p.dispersion),p.retroreflectivity>0&&(h.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(h.iridescence.value=p.iridescence,h.iridescenceIOR.value=p.iridescenceIOR,h.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(h.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,h.iridescenceMapTransform)),p.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),p.transmission>0&&(h.transmission.value=p.transmission,h.transmissionSamplerMap.value=M.texture,h.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(h.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,h.transmissionMapTransform)),h.thickness.value=p.thickness,p.thicknessMap&&(h.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=p.attenuationDistance,h.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(h.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(h.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=p.specularIntensity,h.specularColor.value.copy(p.specularColor),p.specularColorMap&&(h.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,h.specularColorMapTransform)),p.specularIntensityMap&&(h.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,h.specularIntensityMapTransform))}function g(h,p){p.matcap&&(h.matcap.value=p.matcap)}function x(h,p){const M=e.get(p).light;h.referencePosition.value.setFromMatrixPosition(M.matrixWorld),h.nearDistance.value=M.shadow.camera.near,h.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function c1(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,T){const b=T.program;n.uniformBlockBinding(v,b)}function c(v,T){let b=s[v.id];b===void 0&&(h(v),b=d(v),s[v.id]=b,v.addEventListener("dispose",M));const A=T.program;n.updateUBOMapping(v,A);const _=e.render.frame;r[v.id]!==_&&(u(v),r[v.id]=_)}function d(v){const T=m();v.__bindingPointIndex=T;const b=i.createBuffer(),A=v.__size,_=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,A,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,b),b}function m(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return gt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){const T=s[v.id],b=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let _=0,S=b.length;_<S;_++){const E=b[_];if(Array.isArray(E))for(let P=0,U=E.length;P<U;P++)f(E[P],_,P,A);else f(E,_,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,T,b,A){if(x(v,T,b,A)===!0){const _=v.__offset,S=v.value;if(Array.isArray(S)){let E=0;for(let P=0;P<S.length;P++){const U=S[P],R=p(U);g(U,v.__data,E),typeof U!="number"&&typeof U!="boolean"&&!U.isMatrix3&&!ArrayBuffer.isView(U)&&(E+=R.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(S,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,v.__data)}}function g(v,T,b){typeof v=="number"||typeof v=="boolean"?T[0]=v:v.isMatrix3?(T[0]=v.elements[0],T[1]=v.elements[1],T[2]=v.elements[2],T[3]=0,T[4]=v.elements[3],T[5]=v.elements[4],T[6]=v.elements[5],T[7]=0,T[8]=v.elements[6],T[9]=v.elements[7],T[10]=v.elements[8],T[11]=0):ArrayBuffer.isView(v)?T.set(new v.constructor(v.buffer,v.byteOffset,T.length)):v.toArray(T,b)}function x(v,T,b,A){const _=v.value,S=T+"_"+b;if(A[S]===void 0)return typeof _=="number"||typeof _=="boolean"?A[S]=_:ArrayBuffer.isView(_)?A[S]=_.slice():A[S]=_.clone(),!0;{const E=A[S];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return A[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function h(v){const T=v.uniforms;let b=0;const A=16;for(let S=0,E=T.length;S<E;S++){const P=Array.isArray(T[S])?T[S]:[T[S]];for(let U=0,R=P.length;U<R;U++){const L=P[U],C=Array.isArray(L.value)?L.value:[L.value];for(let O=0,k=C.length;O<k;O++){const F=C[O],B=p(F),G=b%A,W=G%B.boundary,ne=G+W;b+=W,ne!==0&&A-ne<B.storage&&(b+=A-ne),L.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=b,b+=B.storage}}}const _=b%A;return _>0&&(b+=A-_),v.__size=b,v.__cache={},this}function p(v){const T={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(T.boundary=4,T.storage=4):v.isVector2?(T.boundary=8,T.storage=8):v.isVector3||v.isColor?(T.boundary=16,T.storage=12):v.isVector4?(T.boundary=16,T.storage=16):v.isMatrix3?(T.boundary=48,T.storage=48):v.isMatrix4?(T.boundary=64,T.storage=64):v.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(T.boundary=16,T.storage=v.byteLength):it("WebGLRenderer: Unsupported uniform value type.",v),T}function M(v){const T=v.target;T.removeEventListener("dispose",M);const b=a.indexOf(T.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function y(){for(const v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:y}}const u1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let qn=null;function h1(){return qn===null&&(qn=new Ic(u1,16,16,wi,hn),qn.name="DFG_LUT",qn.minFilter=Jt,qn.magFilter=Jt,qn.wrapS=ni,qn.wrapT=ni,qn.generateMipmaps=!1,qn.needsUpdate=!0),qn}class Ju{constructor(e={}){const{canvas:t=pd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:u=!1,outputBufferType:f=gn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const x=f,h=new Set([ka,za,Ba]),p=new Set([gn,kn,As,Rs,Ua,Fa]),M=new Uint32Array(4),y=new Int32Array(4),v=new D;let T=null,b=null;const A=[],_=[];let S=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let P=!1,U=null,R=null,L=null,C=null;this._outputColorSpace=xn;let O=0,k=0,F=null,B=-1,G=null;const W=new Dt,ne=new Dt;let le=null;const Te=new ke(0);let Ce=0,be=t.width,K=t.height,ie=1,me=null,Ie=null;const Se=new Dt(0,0,be,K),ae=new Dt(0,0,be,K);let Ae=!1;const J=new Yo;let Z=!1,z=!1;const _e=new vt,ve=new D,He=new Dt,ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let We=!1;function Ze(){return F===null?ie:1}let H=n;function nt(I,q){return t.getContext(I,q)}let fe,N,w,V,Y,Q,xe,Ee,te,de,Me,ce,ge,se,Re,De,Ge,X,we,ue,$,he,oe;try{const I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ma}`),t.addEventListener("webglcontextlost",Et,!1),t.addEventListener("webglcontextrestored",Mt,!1),t.addEventListener("webglcontextcreationerror",On,!1),H===null){const q="webgl2";if(H=nt(q,I),H===null)throw nt(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ne()}catch(I){throw t.removeEventListener("webglcontextlost",Et,!1),t.removeEventListener("webglcontextrestored",Mt,!1),t.removeEventListener("webglcontextcreationerror",On,!1),gt("WebGLRenderer: "+I.message),I}function Ne(){fe=new hm(H),fe.init(),$=new n1(H,fe),N=new tm(H,fe,e,$),w=new e1(H,fe),N.reversedDepthBuffer&&u&&w.buffers.depth.setReversed(!0),R=H.createFramebuffer(),L=H.createFramebuffer(),C=H.createFramebuffer(),V=new pm(H),Y=new kg,Q=new t1(H,fe,w,Y,N,$,V),xe=new um(E),Ee=new Zf(H),he=new j0(H,Ee),te=new dm(H,Ee,V,he),de=new gm(H,te,Ee,he,V),X=new mm(H,N,Q),Re=new nm(Y),Me=new zg(E,xe,fe,N,he,Re),ce=new l1(E,Y),ge=new Hg,se=new $g(fe),Ge=new Q0(E,xe,w,de,g,l),De=new jg(E,de,N),oe=new c1(H,V,N,w),we=new em(H,fe,V),ue=new fm(H,fe,V),V.programs=Me.programs,E.capabilities=N,E.extensions=fe,E.properties=Y,E.renderLists=ge,E.shadowMap=De,E.state=w,E.info=V}x!==gn&&(S=new _m(x,t.width,t.height,o,s,r));const Le=new a1(E,H);this.xr=Le,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const I=fe.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=fe.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(I){I!==void 0&&(ie=I,this.setSize(be,K,!1))},this.getSize=function(I){return I.set(be,K)},this.setSize=function(I,q,re=!0){if(Le.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}be=I,K=q,t.width=Math.floor(I*ie),t.height=Math.floor(q*ie),re===!0&&(t.style.width=I+"px",t.style.height=q+"px"),S!==null&&S.setSize(t.width,t.height),this.setViewport(0,0,I,q)},this.getDrawingBufferSize=function(I){return I.set(be*ie,K*ie).floor()},this.setDrawingBufferSize=function(I,q,re){be=I,K=q,ie=re,t.width=Math.floor(I*re),t.height=Math.floor(q*re),this.setViewport(0,0,I,q)},this.setEffects=function(I){if(x===gn){gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let q=0;q<I.length;q++)if(I[q].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(W)},this.getViewport=function(I){return I.copy(Se)},this.setViewport=function(I,q,re,j){I.isVector4?Se.set(I.x,I.y,I.z,I.w):Se.set(I,q,re,j),w.viewport(W.copy(Se).multiplyScalar(ie).round())},this.getScissor=function(I){return I.copy(ae)},this.setScissor=function(I,q,re,j){I.isVector4?ae.set(I.x,I.y,I.z,I.w):ae.set(I,q,re,j),w.scissor(ne.copy(ae).multiplyScalar(ie).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(I){w.setScissorTest(Ae=I)},this.setOpaqueSort=function(I){me=I},this.setTransparentSort=function(I){Ie=I},this.getClearColor=function(I){return I.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor(...arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha(...arguments)},this.clear=function(I=!0,q=!0,re=!0){let j=0;if(I){let ee=!1;if(F!==null){const Oe=F.texture.format;ee=h.has(Oe)}if(ee){const Oe=F.texture.type,Xe=p.has(Oe),Fe=Ge.getClearColor(),$e=Ge.getClearAlpha(),Je=Fe.r,ut=Fe.g,ft=Fe.b;Xe?(M[0]=Je,M[1]=ut,M[2]=ft,M[3]=$e,H.clearBufferuiv(H.COLOR,0,M)):(y[0]=Je,y[1]=ut,y[2]=ft,y[3]=$e,H.clearBufferiv(H.COLOR,0,y))}else j|=H.COLOR_BUFFER_BIT}q&&(j|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(j|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&H.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),U=I},this.dispose=function(){t.removeEventListener("webglcontextlost",Et,!1),t.removeEventListener("webglcontextrestored",Mt,!1),t.removeEventListener("webglcontextcreationerror",On,!1),Ge.dispose(),ge.dispose(),se.dispose(),Y.dispose(),xe.dispose(),de.dispose(),he.dispose(),oe.dispose(),Me.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",Eh),Le.removeEventListener("sessionend",wh),Vi.stop()};function Et(I){I.preventDefault(),uc("WebGLRenderer: Context Lost."),P=!0}function Mt(){uc("WebGLRenderer: Context Restored."),P=!1;const I=V.autoReset,q=De.enabled,re=De.autoUpdate,j=De.needsUpdate,ee=De.type;Ne(),V.autoReset=I,De.enabled=q,De.autoUpdate=re,De.needsUpdate=j,De.type=ee}function On(I){gt("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ei(I){const q=I.target;q.removeEventListener("dispose",ei),vx(q)}function vx(I){Mx(I),Y.remove(I)}function Mx(I){const q=Y.get(I).programs;q!==void 0&&(q.forEach(function(re){Me.releaseProgram(re)}),I.isShaderMaterial&&Me.releaseShaderCache(I))}this.renderBufferDirect=function(I,q,re,j,ee,Oe){q===null&&(q=ze);const Xe=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Fe=bx(I,q,re,j,ee);w.setMaterial(j,Xe);let $e=re.index,Je=1;if(j.wireframe===!0){if($e=te.getWireframeAttribute(re),$e===void 0)return;Je=2}const ut=re.drawRange,ft=re.attributes.position;let Ke=ut.start*Je,St=(ut.start+ut.count)*Je;Oe!==null&&(Ke=Math.max(Ke,Oe.start*Je),St=Math.min(St,(Oe.start+Oe.count)*Je)),$e!==null?(Ke=Math.max(Ke,0),St=Math.min(St,$e.count)):ft!=null&&(Ke=Math.max(Ke,0),St=Math.min(St,ft.count));const Gt=St-Ke;if(Gt<0||Gt===1/0)return;he.setup(ee,j,Fe,re,$e);let Ut,Rt=we;if($e!==null&&(Ut=Ee.get($e),Rt=ue,Rt.setIndex(Ut)),ee.isMesh)j.wireframe===!0?(w.setLineWidth(j.wireframeLinewidth*Ze()),Rt.setMode(H.LINES)):Rt.setMode(H.TRIANGLES);else if(ee.isLine){let tn=j.linewidth;tn===void 0&&(tn=1),w.setLineWidth(tn*Ze()),ee.isLineSegments?Rt.setMode(H.LINES):ee.isLineLoop?Rt.setMode(H.LINE_LOOP):Rt.setMode(H.LINE_STRIP)}else ee.isPoints?Rt.setMode(H.POINTS):ee.isSprite&&Rt.setMode(H.TRIANGLES);if(ee.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))Rt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{const tn=ee._multiDrawStarts,Ve=ee._multiDrawCounts,un=ee._multiDrawCount,_t=$e?Ee.get($e).bytesPerElement:1,Cn=Y.get(j).currentProgram.getUniforms();for(let ti=0;ti<un;ti++)Cn.setValue(H,"_gl_DrawID",ti),Rt.render(tn[ti]/_t,Ve[ti])}else if(ee.isInstancedMesh)Rt.renderInstances(Ke,Gt,ee.count);else if(re.isInstancedBufferGeometry){const tn=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Ve=Math.min(re.instanceCount,tn);Rt.renderInstances(Ke,Gt,Ve)}else Rt.render(Ke,Gt)};function bh(I,q,re,j){U!==null&&I.isNodeMaterial&&U.setObject(j,I),Z===!0&&Re.setState(I,re,!1),I.transparent===!0&&I.side===Ft&&I.forceSinglePass===!1?(I.side=nn,I.needsUpdate=!0,pa(I,q,j),I.side=hi,I.needsUpdate=!0,pa(I,q,j),I.side=Ft):pa(I,q,j)}this.compile=function(I,q,re=null){re===null&&(re=I),U!==null&&U.renderStart(I,q,re),b=se.get(re),b.init(q),_.push(b),re.traverseVisible(function(ee){ee.isLight&&ee.layers.test(q.layers)&&(b.pushLight(ee),ee.castShadow&&b.pushShadow(ee))}),I!==re&&I.traverseVisible(function(ee){ee.isLight&&ee.layers.test(q.layers)&&(b.pushLight(ee),ee.castShadow&&b.pushShadow(ee))}),b.setupLights(),U!==null&&U.updateLights(b.state.lightsArray),z=this.localClippingEnabled,Z=Re.init(this.clippingPlanes,z),Z===!0&&Re.setGlobalState(this.clippingPlanes,q),U!==null&&De.render(b.state.shadowsArray,re,q);const j=new Set;return I.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;const Oe=ee.material;if(Oe)if(Array.isArray(Oe))for(let Xe=0;Xe<Oe.length;Xe++){const Fe=Oe[Xe];bh(Fe,re,q,ee),j.add(Fe)}else bh(Oe,re,q,ee),j.add(Oe)}),b=_.pop(),U!==null&&U.renderEnd(),j},this.compileAsync=function(I,q,re=null){const j=this.compile(I,q,re);return new Promise(ee=>{function Oe(){if(j.forEach(function(Xe){const $e=Y.get(Xe).currentProgram;($e===void 0||$e.isReady())&&j.delete(Xe)}),j.size===0){ee(I);return}setTimeout(Oe,10)}fe.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let Yl=null;function yx(I){Yl&&Yl(I)}function Eh(){Vi.stop()}function wh(){Vi.start()}const Vi=new Su;Vi.setAnimationLoop(yx),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(I){Yl=I,Le.setAnimationLoop(I),I===null?Vi.stop():Vi.start()},Le.addEventListener("sessionstart",Eh),Le.addEventListener("sessionend",wh),this.render=function(I,q){if(q!==void 0&&q.isCamera!==!0){gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;U!==null&&U.renderStart(I,q);const re=Le.enabled===!0&&Le.isPresenting===!0,j=S!==null&&(F===null||re)&&S.begin(E,F);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Le.enabled===!0&&Le.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(Le.cameraAutoUpdate===!0&&Le.updateCamera(q),q=Le.getCamera()),I.isScene===!0&&I.onBeforeRender(E,I,q,F),b=se.get(I,_.length),b.init(q),b.state.textureUnits=Q.getTextureUnits(),_.push(b),_e.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),J.setFromProjectionMatrix(_e,Gn,q.reversedDepth),z=this.localClippingEnabled,Z=Re.init(this.clippingPlanes,z),T=ge.get(I,A.length),T.init(),A.push(T),Le.enabled===!0&&Le.isPresenting===!0){const Xe=E.xr.getDepthSensingMesh();Xe!==null&&$l(Xe,q,-1/0,E.sortObjects)}$l(I,q,0,E.sortObjects),T.finish(),U!==null&&U.updateLights(b.state.lightsArray),E.sortObjects===!0&&T.sort(me,Ie),We=Le.enabled===!1||Le.isPresenting===!1||Le.hasDepthSensing()===!1,We&&Ge.addToRenderList(T,I),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Z===!0&&Re.beginShadows();const ee=b.state.shadowsArray;if(De.render(ee,I,q),Z===!0&&Re.endShadows(),(j&&S.hasRenderPass())===!1){const Xe=T.opaque,Fe=T.transmissive;if(b.setupLights(),q.isArrayCamera){const $e=q.cameras;if(Fe.length>0)for(let Je=0,ut=$e.length;Je<ut;Je++){const ft=$e[Je];Ah(Xe,Fe,I,ft)}We&&Ge.render(I);for(let Je=0,ut=$e.length;Je<ut;Je++){const ft=$e[Je];Th(T,I,ft,ft.viewport)}}else Fe.length>0&&Ah(Xe,Fe,I,q),We&&Ge.render(I),Th(T,I,q)}F!==null&&k===0&&(Q.updateMultisampleRenderTarget(F),Q.updateRenderTargetMipmap(F)),j&&S.end(E),I.isScene===!0&&I.onAfterRender(E,I,q),he.resetDefaultState(),B=-1,G=null,_.pop(),_.length>0?(b=_[_.length-1],Q.setTextureUnits(b.state.textureUnits),Z===!0&&Re.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,A.pop(),A.length>0?T=A[A.length-1]:T=null,U!==null&&U.renderEnd()};function $l(I,q,re,j){if(I.visible===!1)return;if(I.layers.test(q.layers)){if(I.isGroup)re=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(q);else if(I.isLightProbeGrid)b.pushLightProbeGrid(I);else if(I.isLight)b.pushLight(I),I.castShadow&&b.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||I.intersectsFrustum(J)){j&&He.setFromMatrixPosition(I.matrixWorld).applyMatrix4(_e);const Xe=de.update(I),Fe=I.material;Fe.visible&&T.push(I,Xe,Fe,re,He.z,null,q)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||I.intersectsFrustum(J))){const Xe=de.update(I),Fe=I.material;if(j&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),He.copy(I.boundingSphere.center)):(Xe.boundingSphere===null&&Xe.computeBoundingSphere(),He.copy(Xe.boundingSphere.center)),He.applyMatrix4(I.matrixWorld).applyMatrix4(_e)),Array.isArray(Fe)){const $e=Xe.groups;for(let Je=0,ut=$e.length;Je<ut;Je++){const ft=$e[Je],Ke=Fe[ft.materialIndex];Ke&&Ke.visible&&T.push(I,Xe,Ke,re,He.z,ft,q)}}else Fe.visible&&T.push(I,Xe,Fe,re,He.z,null,q)}}const Oe=I.children;for(let Xe=0,Fe=Oe.length;Xe<Fe;Xe++)$l(Oe[Xe],q,re,j)}function Th(I,q,re,j){const{opaque:ee,transmissive:Oe,transparent:Xe}=I;b.setupLightsView(re),Z===!0&&Re.setGlobalState(E.clippingPlanes,re),j&&w.viewport(W.copy(j)),ee.length>0&&fa(ee,q,re),Oe.length>0&&fa(Oe,q,re),Xe.length>0&&fa(Xe,q,re),w.buffers.depth.setTest(!0),w.buffers.depth.setMask(!0),w.buffers.color.setMask(!0),w.setPolygonOffset(!1)}function Ah(I,q,re,j){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[j.id]===void 0){const Ke=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[j.id]=new an(1,1,{generateMipmaps:!0,type:Ke?hn:gn,minFilter:bi,samples:Math.max(4,N.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}const Oe=b.state.transmissionRenderTarget[j.id],Xe=j.viewport||W;Oe.setSize(Xe.z*E.transmissionResolutionScale,Xe.w*E.transmissionResolutionScale);const Fe=E.getRenderTarget(),$e=E.getActiveCubeFace(),Je=E.getActiveMipmapLevel();E.setRenderTarget(Oe),E.getClearColor(Te),Ce=E.getClearAlpha(),Ce<1&&E.setClearColor(16777215,.5),E.clear(),We&&Ge.render(re);const ut=E.toneMapping;E.toneMapping=zn;const ft=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),b.setupLightsView(j),Z===!0&&Re.setGlobalState(E.clippingPlanes,j),fa(I,re,j),Q.updateMultisampleRenderTarget(Oe),Q.updateRenderTargetMipmap(Oe),fe.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let St=0,Gt=q.length;St<Gt;St++){const Ut=q[St],{object:Rt,geometry:tn,material:Ve,group:un}=Ut;if(Ve.side===Ft&&Rt.layers.test(j.layers)){const _t=Ve.side;Ve.side=nn,Ve.needsUpdate=!0,Rh(Rt,re,j,tn,Ve,un),Ve.side=_t,Ve.needsUpdate=!0,Ke=!0}}Ke===!0&&(Q.updateMultisampleRenderTarget(Oe),Q.updateRenderTargetMipmap(Oe))}E.setRenderTarget(Fe,$e,Je),E.setClearColor(Te,Ce),ft!==void 0&&(j.viewport=ft),E.toneMapping=ut}function fa(I,q,re){const j=q.isScene===!0?q.overrideMaterial:null;for(let ee=0,Oe=I.length;ee<Oe;ee++){const Xe=I[ee],{object:Fe,geometry:$e,group:Je}=Xe;let ut=Xe.material;ut.allowOverride===!0&&j!==null&&(ut=j),Fe.layers.test(re.layers)&&Rh(Fe,q,re,$e,ut,Je)}}function Rh(I,q,re,j,ee,Oe){U!==null&&ee.isNodeMaterial&&U.setObject(I,ee),I.onBeforeRender(E,q,re,j,ee,Oe),I.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),ee.onBeforeRender(E,q,re,j,I,Oe),ee.transparent===!0&&ee.side===Ft&&ee.forceSinglePass===!1?(ee.side=nn,ee.needsUpdate=!0,E.renderBufferDirect(re,q,j,ee,I,Oe),ee.side=hi,ee.needsUpdate=!0,E.renderBufferDirect(re,q,j,ee,I,Oe),ee.side=Ft):E.renderBufferDirect(re,q,j,ee,I,Oe),I.onAfterRender(E,q,re,j,ee,Oe)}function pa(I,q,re){q.isScene!==!0&&(q=ze);const j=Y.get(I),ee=b.state.lights,Oe=b.state.shadowsArray,Xe=ee.state.version,Fe=Me.getParameters(I,ee.state,Oe,q,re,b.state.lightProbeGridArray),$e=Me.getProgramCacheKey(Fe);let Je=j.programs;j.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?q.environment:null,j.fog=q.fog;const ut=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;j.envMap=xe.get(I.envMap||j.environment,ut),j.envMapRotation=j.environment!==null&&I.envMap===null?q.environmentRotation:I.envMapRotation,Je===void 0&&(I.addEventListener("dispose",ei),Je=new Map,j.programs=Je);let ft=Je.get($e);if(ft!==void 0){if(j.currentProgram===ft&&j.lightsStateVersion===Xe)return Ph(I,Fe),ft}else Fe.uniforms=Me.getUniforms(I),U!==null&&I.isNodeMaterial&&U.build(I,re,Fe),I.onBeforeCompile(Fe,E),ft=Me.acquireProgram(Fe,$e),Je.set($e,ft),j.uniforms=Fe.uniforms;const Ke=j.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ke.clippingPlanes=Re.uniform),Ph(I,Fe),j.needsLights=wx(I),j.lightsStateVersion=Xe,j.needsLights&&(Ke.ambientLightColor.value=ee.state.ambient,Ke.lightProbe.value=ee.state.probe,Ke.sunLights.value=ee.state.sun,Ke.sunLightShadows.value=ee.state.sunShadow,Ke.directionalLights.value=ee.state.directional,Ke.directionalLightShadows.value=ee.state.directionalShadow,Ke.spotLights.value=ee.state.spot,Ke.spotLightShadows.value=ee.state.spotShadow,Ke.rectAreaLights.value=ee.state.rectArea,Ke.ltc_1.value=ee.state.rectAreaLTC1,Ke.ltc_2.value=ee.state.rectAreaLTC2,Ke.pointLights.value=ee.state.point,Ke.pointLightShadows.value=ee.state.pointShadow,Ke.hemisphereLights.value=ee.state.hemi,Ke.sunShadowMatrix.value=ee.state.sunShadowMatrix,Ke.sunShadowCascade.value=ee.state.sunShadowCascade,Ke.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Ke.spotLightMatrix.value=ee.state.spotLightMatrix,Ke.spotLightMap.value=ee.state.spotLightMap,Ke.pointShadowMatrix.value=ee.state.pointShadowMatrix),j.lightProbeGrid=b.state.lightProbeGridArray.length>0,j.currentProgram=ft,j.uniformsList=null,ft}function Ch(I){if(I.uniformsList===null){const q=I.currentProgram.getUniforms();I.uniformsList=Zr.seqWithValue(q.seq,I.uniforms)}return I.uniformsList}function Ph(I,q){const re=Y.get(I);re.outputColorSpace=q.outputColorSpace,re.batching=q.batching,re.batchingColor=q.batchingColor,re.instancing=q.instancing,re.instancingColor=q.instancingColor,re.instancingMorph=q.instancingMorph,re.skinning=q.skinning,re.morphTargets=q.morphTargets,re.morphNormals=q.morphNormals,re.morphColors=q.morphColors,re.morphTargetsCount=q.morphTargetsCount,re.numClippingPlanes=q.numClippingPlanes,re.numIntersection=q.numClipIntersection,re.vertexAlphas=q.vertexAlphas,re.vertexTangents=q.vertexTangents,re.toneMapping=q.toneMapping}function Sx(I,q){if(I.length===0)return null;if(I.length===1)return I[0].texture!==null?I[0]:null;v.setFromMatrixPosition(q.matrixWorld);for(let re=0,j=I.length;re<j;re++){const ee=I[re];if(ee.texture!==null&&ee.boundingBox.containsPoint(v))return ee}return null}function bx(I,q,re,j,ee){q.isScene!==!0&&(q=ze),Q.resetTextureUnits();const Oe=q.fog,Xe=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?q.environment:null,Fe=F===null?E.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:pt.workingColorSpace,$e=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Je=xe.get(j.envMap||Xe,$e),ut=j.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,ft=!!re.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ke=!!re.morphAttributes.position,St=!!re.morphAttributes.normal,Gt=!!re.morphAttributes.color;let Ut=zn;j.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Ut=E.toneMapping);const Rt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,tn=Rt!==void 0?Rt.length:0,Ve=Y.get(j),un=b.state.lights;if(Z===!0&&(z===!0||I!==G)){const Nt=I===G&&j.id===B;Re.setState(j,I,Nt)}let _t=!1;j.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==un.state.version||Ve.outputColorSpace!==Fe||ee.isBatchedMesh&&Ve.batching===!1||!ee.isBatchedMesh&&Ve.batching===!0||ee.isBatchedMesh&&Ve.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&Ve.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&Ve.instancing===!1||!ee.isInstancedMesh&&Ve.instancing===!0||ee.isSkinnedMesh&&Ve.skinning===!1||!ee.isSkinnedMesh&&Ve.skinning===!0||ee.isInstancedMesh&&Ve.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Ve.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Ve.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Ve.instancingMorph===!1&&ee.morphTexture!==null||Ve.envMap!==Je||j.fog===!0&&Ve.fog!==Oe||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==Re.numPlanes||Ve.numIntersection!==Re.numIntersection)||Ve.vertexAlphas!==ut||Ve.vertexTangents!==ft||Ve.morphTargets!==Ke||Ve.morphNormals!==St||Ve.morphColors!==Gt||Ve.toneMapping!==Ut||Ve.morphTargetsCount!==tn||!!Ve.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(_t=!0):(_t=!0,Ve.__version=j.version);let Cn=Ve.currentProgram;_t===!0&&(Cn=pa(j,q,ee),U&&j.isNodeMaterial&&U.onUpdateProgram(j,Cn,Ve));let ti=!1,vi=!1,ys=!1;const wt=Cn.getUniforms(),zt=Ve.uniforms;if(w.useProgram(Cn.program)&&(ti=!0,vi=!0,ys=!0),j.id!==B&&(B=j.id,vi=!0),Ve.needsLights){const Nt=Sx(b.state.lightProbeGridArray,ee);Ve.lightProbeGrid!==Nt&&(Ve.lightProbeGrid=Nt,vi=!0)}if(ti||G!==I){w.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),wt.setValue(H,"projectionMatrix",I.projectionMatrix),wt.setValue(H,"viewMatrix",I.matrixWorldInverse);const yi=wt.map.cameraPosition;yi!==void 0&&yi.setValue(H,ve.setFromMatrixPosition(I.matrixWorld)),N.logarithmicDepthBuffer&&wt.setValue(H,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&wt.setValue(H,"isOrthographic",I.isOrthographicCamera===!0),G!==I&&(G=I,vi=!0,ys=!0)}if(Ve.needsLights&&(un.state.sunShadowMap.length>0&&wt.setValue(H,"sunShadowMap",un.state.sunShadowMap,Q),un.state.directionalShadowMap.length>0&&wt.setValue(H,"directionalShadowMap",un.state.directionalShadowMap,Q),un.state.spotShadowMap.length>0&&wt.setValue(H,"spotShadowMap",un.state.spotShadowMap,Q),un.state.pointShadowMap.length>0&&wt.setValue(H,"pointShadowMap",un.state.pointShadowMap,Q)),ee.isSkinnedMesh){wt.setOptional(H,ee,"bindMatrix"),wt.setOptional(H,ee,"bindMatrixInverse");const Nt=ee.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),wt.setValue(H,"boneTexture",Nt.boneTexture,Q))}ee.isBatchedMesh&&(wt.setOptional(H,ee,"batchingTexture"),wt.setValue(H,"batchingTexture",ee._matricesTexture,Q),wt.setOptional(H,ee,"batchingIdTexture"),wt.setValue(H,"batchingIdTexture",ee._indirectTexture,Q),wt.setOptional(H,ee,"batchingColorTexture"),ee._colorsTexture!==null&&wt.setValue(H,"batchingColorTexture",ee._colorsTexture,Q));const Mi=re.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&X.update(ee,re,Cn),(vi||Ve.receiveShadow!==ee.receiveShadow)&&(Ve.receiveShadow=ee.receiveShadow,wt.setValue(H,"receiveShadow",ee.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&q.environment!==null&&(zt.envMapIntensity.value=q.environmentIntensity),zt.dfgLUT!==void 0&&(zt.dfgLUT.value=h1()),vi){if(wt.setValue(H,"toneMappingExposure",E.toneMappingExposure),Ve.needsLights&&Ex(zt,ys),Oe&&j.fog===!0&&ce.refreshFogUniforms(zt,Oe),ce.refreshMaterialUniforms(zt,j,ie,K,b.state.transmissionRenderTarget[I.id]),Ve.needsLights&&Ve.lightProbeGrid){const Nt=Ve.lightProbeGrid;zt.probesSH.value=Nt.texture,zt.probesMin.value.copy(Nt.boundingBox.min),zt.probesMax.value.copy(Nt.boundingBox.max),zt.probesResolution.value.copy(Nt.resolution)}Zr.upload(H,Ch(Ve),zt,Q)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Zr.upload(H,Ch(Ve),zt,Q),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&wt.setValue(H,"center",ee.center),wt.setValue(H,"modelViewMatrix",ee.modelViewMatrix),wt.setValue(H,"normalMatrix",ee.normalMatrix),wt.setValue(H,"modelMatrix",ee.matrixWorld),j.uniformsGroups!==void 0){const Nt=j.uniformsGroups;for(let yi=0,Ss=Nt.length;yi<Ss;yi++){const Lh=Nt[yi];oe.update(Lh,Cn),oe.bind(Lh,Cn)}}return Cn}function Ex(I,q){I.ambientLightColor.needsUpdate=q,I.lightProbe.needsUpdate=q,I.sunLights.needsUpdate=q,I.sunLightShadows.needsUpdate=q,I.directionalLights.needsUpdate=q,I.directionalLightShadows.needsUpdate=q,I.pointLights.needsUpdate=q,I.pointLightShadows.needsUpdate=q,I.spotLights.needsUpdate=q,I.spotLightShadows.needsUpdate=q,I.rectAreaLights.needsUpdate=q,I.hemisphereLights.needsUpdate=q}function wx(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(I,q,re){const j=Y.get(I);j.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Y.get(I.texture).__webglTexture=q,Y.get(I.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:re,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,q){const re=Y.get(I);re.__webglFramebuffer=q,re.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(I,q=0,re=0){F=I,O=q,k=re;let j=null,ee=!1,Oe=!1;if(I){const Fe=Y.get(I);if(Fe.__useDefaultFramebuffer!==void 0){w.bindFramebuffer(H.FRAMEBUFFER,Fe.__webglFramebuffer),W.copy(I.viewport),ne.copy(I.scissor),le=I.scissorTest,w.viewport(W),w.scissor(ne),w.setScissorTest(le),B=-1;return}else if(Fe.__webglFramebuffer===void 0)Q.setupRenderTarget(I);else if(Fe.__hasExternalTextures)Q.rebindTextures(I,Y.get(I.texture).__webglTexture,Y.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const ut=I.depthTexture;if(Fe.__boundDepthTexture!==ut){if(ut!==null&&Y.has(ut)&&(I.width!==ut.image.width||I.height!==ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Q.setupDepthRenderbuffer(I)}}const $e=I.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Oe=!0);const Je=Y.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Je[q])?j=Je[q][re]:j=Je[q],ee=!0):I.samples>0&&Q.useMultisampledRTT(I)===!1?j=Y.get(I).__webglMultisampledFramebuffer:Array.isArray(Je)?j=Je[re]:j=Je,W.copy(I.viewport),ne.copy(I.scissor),le=I.scissorTest}else W.copy(Se).multiplyScalar(ie).floor(),ne.copy(ae).multiplyScalar(ie).floor(),le=Ae;if(re!==0&&(j=R),w.bindFramebuffer(H.FRAMEBUFFER,j)&&w.drawBuffers(I,j),w.viewport(W),w.scissor(ne),w.setScissorTest(le),ee){const Fe=Y.get(I.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+q,Fe.__webglTexture,re)}else if(Oe){const Fe=q;for(let $e=0;$e<I.textures.length;$e++){const Je=Y.get(I.textures[$e]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+$e,Je.__webglTexture,re,Fe)}}else if(I!==null&&re!==0){const Fe=Y.get(I.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Fe.__webglTexture,re)}B=-1};function Ih(I){const q=Y.get(I);return(q.__readFormat!==I.format||q.__readType!==I.type)&&(q.__readFormat=I.format,q.__readType=I.type,q.__formatReadable=N.textureFormatReadable(I.format),q.__typeReadable=N.textureTypeReadable(I.type)),q}this.readRenderTargetPixels=function(I,q,re,j,ee,Oe,Xe,Fe=0){if(!(I&&I.isWebGLRenderTarget)){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $e=Y.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Xe!==void 0&&($e=$e[Xe]),$e){w.bindFramebuffer(H.FRAMEBUFFER,$e);try{const Je=I.textures[Fe],ut=Je.format,ft=Je.type;I.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Fe);const Ke=Ih(Je);if(Ke.__formatReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ke.__typeReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=I.width-j&&re>=0&&re<=I.height-ee&&H.readPixels(q,re,j,ee,$.convert(ut),$.convert(ft),Oe)}finally{const Je=F!==null?Y.get(F).__webglFramebuffer:null;w.bindFramebuffer(H.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(I,q,re,j,ee,Oe,Xe,Fe=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $e=Y.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Xe!==void 0&&($e=$e[Xe]),$e)if(q>=0&&q<=I.width-j&&re>=0&&re<=I.height-ee){w.bindFramebuffer(H.FRAMEBUFFER,$e);const Je=I.textures[Fe],ut=Je.format,ft=Je.type;I.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Fe);const Ke=Ih(Je);if(Ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const St=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,St),H.bufferData(H.PIXEL_PACK_BUFFER,Oe.byteLength,H.STREAM_READ),H.readPixels(q,re,j,ee,$.convert(ut),$.convert(ft),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);const Gt=F!==null?Y.get(F).__webglFramebuffer:null;w.bindFramebuffer(H.FRAMEBUFFER,Gt);const Ut=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await md(H,Ut,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,St),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Oe),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(St),H.deleteSync(Ut),Oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,q=null,re=0){const j=Math.pow(2,-re),ee=Math.floor(I.image.width*j),Oe=Math.floor(I.image.height*j),Xe=q!==null?q.x:0,Fe=q!==null?q.y:0;Q.setTexture2D(I,0),H.copyTexSubImage2D(H.TEXTURE_2D,re,0,0,Xe,Fe,ee,Oe),w.unbindTexture()},this.copyTextureToTexture=function(I,q,re=null,j=null,ee=0,Oe=0){let Xe,Fe,$e,Je,ut,ft,Ke,St,Gt;const Ut=I.isCompressedTexture?I.mipmaps[Oe]:I.image;if(re!==null)Xe=re.max.x-re.min.x,Fe=re.max.y-re.min.y,$e=re.isBox3?re.max.z-re.min.z:1,Je=re.min.x,ut=re.min.y,ft=re.isBox3?re.min.z:0;else{const zt=Math.pow(2,-ee);Xe=Math.floor(Ut.width*zt),Fe=Math.floor(Ut.height*zt),I.isDataArrayTexture?$e=Ut.depth:I.isData3DTexture?$e=Math.floor(Ut.depth*zt):$e=1,Je=0,ut=0,ft=0}j!==null?(Ke=j.x,St=j.y,Gt=j.z):(Ke=0,St=0,Gt=0);const Rt=$.convert(q.format),tn=$.convert(q.type);let Ve;q.isData3DTexture?(Q.setTexture3D(q,0),Ve=H.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Q.setTexture2DArray(q,0),Ve=H.TEXTURE_2D_ARRAY):(Q.setTexture2D(q,0),Ve=H.TEXTURE_2D),w.activeTexture(H.TEXTURE0),w.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,q.flipY),w.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),w.pixelStorei(H.UNPACK_ALIGNMENT,q.unpackAlignment);const un=w.getParameter(H.UNPACK_ROW_LENGTH),_t=w.getParameter(H.UNPACK_IMAGE_HEIGHT),Cn=w.getParameter(H.UNPACK_SKIP_PIXELS),ti=w.getParameter(H.UNPACK_SKIP_ROWS),vi=w.getParameter(H.UNPACK_SKIP_IMAGES);w.pixelStorei(H.UNPACK_ROW_LENGTH,Ut.width),w.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ut.height),w.pixelStorei(H.UNPACK_SKIP_PIXELS,Je),w.pixelStorei(H.UNPACK_SKIP_ROWS,ut),w.pixelStorei(H.UNPACK_SKIP_IMAGES,ft);const ys=I.isDataArrayTexture||I.isData3DTexture,wt=q.isDataArrayTexture||q.isData3DTexture;if(I.isDepthTexture){const zt=Y.get(I),Mi=Y.get(q),Nt=Y.get(zt.__renderTarget),yi=Y.get(Mi.__renderTarget);w.bindFramebuffer(H.READ_FRAMEBUFFER,Nt.__webglFramebuffer),w.bindFramebuffer(H.DRAW_FRAMEBUFFER,yi.__webglFramebuffer);for(let Ss=0;Ss<$e;Ss++)ys&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Y.get(I).__webglTexture,ee,ft+Ss),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Y.get(q).__webglTexture,Oe,Gt+Ss)),H.blitFramebuffer(Je,ut,Xe,Fe,Ke,St,Xe,Fe,H.DEPTH_BUFFER_BIT,H.NEAREST);w.bindFramebuffer(H.READ_FRAMEBUFFER,null),w.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(ee!==0||I.isRenderTargetTexture||Y.has(I)){const zt=Y.get(I),Mi=Y.get(q);w.bindFramebuffer(H.READ_FRAMEBUFFER,L),w.bindFramebuffer(H.DRAW_FRAMEBUFFER,C);for(let Nt=0;Nt<$e;Nt++)ys?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,zt.__webglTexture,ee,ft+Nt):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,zt.__webglTexture,ee),wt?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Mi.__webglTexture,Oe,Gt+Nt):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Mi.__webglTexture,Oe),ee!==0?H.blitFramebuffer(Je,ut,Xe,Fe,Ke,St,Xe,Fe,H.COLOR_BUFFER_BIT,H.NEAREST):wt?H.copyTexSubImage3D(Ve,Oe,Ke,St,Gt+Nt,Je,ut,Xe,Fe):H.copyTexSubImage2D(Ve,Oe,Ke,St,Je,ut,Xe,Fe);w.bindFramebuffer(H.READ_FRAMEBUFFER,null),w.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else wt?I.isDataTexture||I.isData3DTexture?H.texSubImage3D(Ve,Oe,Ke,St,Gt,Xe,Fe,$e,Rt,tn,Ut.data):q.isCompressedArrayTexture?H.compressedTexSubImage3D(Ve,Oe,Ke,St,Gt,Xe,Fe,$e,Rt,Ut.data):H.texSubImage3D(Ve,Oe,Ke,St,Gt,Xe,Fe,$e,Rt,tn,Ut):I.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Oe,Ke,St,Xe,Fe,Rt,tn,Ut.data):I.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Oe,Ke,St,Ut.width,Ut.height,Rt,Ut.data):H.texSubImage2D(H.TEXTURE_2D,Oe,Ke,St,Xe,Fe,Rt,tn,Ut);w.pixelStorei(H.UNPACK_ROW_LENGTH,un),w.pixelStorei(H.UNPACK_IMAGE_HEIGHT,_t),w.pixelStorei(H.UNPACK_SKIP_PIXELS,Cn),w.pixelStorei(H.UNPACK_SKIP_ROWS,ti),w.pixelStorei(H.UNPACK_SKIP_IMAGES,vi),Oe===0&&q.generateMipmaps&&H.generateMipmap(Ve),w.unbindTexture()},this.initRenderTarget=function(I){Y.get(I).__webglFramebuffer===void 0&&Q.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Q.setTextureCube(I,0):I.isData3DTexture?Q.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Q.setTexture2DArray(I,0):Q.setTexture2D(I,0),w.unbindTexture()},this.resetState=function(){O=0,k=0,F=null,w.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}}function Qu(i,e){const t=new No;t.background=new ke(1055022);const n=(a,o,l,c,d,m,u)=>{const f=new Wt(new Fi(c,d),new Vt({color:new ke(m).multiplyScalar(u),toneMapped:!1}));f.position.set(a,o,l),f.lookAt(0,0,0),t.add(f)};n(-3.8,5.8,3.4,6.4,1.38,16772569,12),n(5.6,1.8,2,1.16,4.4,11658495,8.1),n(-5.2,.5,-3.3,1.1,5,9945087,8),n(.2,4,-5.5,7,1.45,13037311,11),n(.8,-4,2,5,.75,13479423,2.8),n(-3.6,1.9,-4.2,4.55,.46,16755656,11),n(-3.3,2.3,4.9,1.08,.34,15924479,13),n(4,-1.5,-4.6,3.5,.41,16759498,7);const s=new fl(i),r=s.fromScene(t,.025);for(const a of t.children)a instanceof Wt&&(a.geometry.dispose(),a.material.dispose());return s.dispose(),e.environment=r.texture,e.environmentIntensity=.44,r}function d1(i,e,t=!0){const n=Qu(i,e);e.add(new hu(14808063,7821193,.25));const s=new hs(16773861,2.04);s.position.set(-5.9,7.1,4.8),t&&(s.castShadow=!0,s.shadow.mapSize.set(1024,1024),s.shadow.intensity=.86,s.shadow.radius=2,s.shadow.normalBias=.005,s.shadow.bias=-24e-5,Object.assign(s.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.1,far:24}),s.shadow.camera.updateProjectionMatrix()),e.add(s);const r=new hs(10475007,.44);r.position.set(6,1,4);const a=new hs(10082047,3.08);a.position.set(2.5,3,-5);const o=new hs(16746674,.65);return o.position.set(-3,-3,-2),e.add(r,a,o),n}const Qr={正视:[.06,-.12,0],侧视:[0,-Math.PI/2,0],俯视:[Math.PI/2,0,0]};function _l(i,e){const t=i.clone(!0);e.matrixWorld.clone().invert().multiply(i.matrixWorld).decompose(t.position,t.quaternion,t.scale);const s=new Be;s.add(t);const r=new on().setFromObject(t);return t.position.sub(r.getCenter(new D)),s}function f1(i,e){const t=i.getObjectByName("phospholipid-bilayer");if(t?.children[0]?.userData.explodeY){const s=new Be;for(const r of t.children[0].children){const a=new bn(r.geometry,r.material,1),o=new vt;if(r.getMatrixAt(0,o),a.setMatrixAt(0,o),r.instanceColor){const l=new ke;r.getColorAt(0,l),a.setColorAt(0,l)}s.add(a)}return s.updateMatrixWorld(!0),_l(s,s)}let n;return i.traverse(s=>{s.userData.representative&&(n=s)}),_l(n||i,e)}function p1(i,e,t){const n=i.clone(!0);n.updateMatrixWorld(!0);const s=new Map;let r=n;n.traverse(u=>{e&&u.userData.specimen===e&&(r=u)}),r.traverse(u=>{u.userData.dissection&&s.set(u.userData.dissection.title,u)});const a=[];function o(u,f,g,x,h,p){const M=u.parent,y=u.position.clone(),v=M.worldToLocal(f.clone()),T=M.worldToLocal(g.clone()).addScaledVector(y.clone().sub(v),x);a.push({node:u,origin:y,target:T,scale:u.scale.clone(),factor:x,delay:h,duration:p})}const l=new on().setFromObject(r),c=l.getCenter(new D),d=t.map(u=>new on().setFromObject(s.get(u)).getSize(new D).y);t.forEach((u,f)=>{const g=s.get(u);if(g.userData.partIndex=f,!e)return;const x=new on().setFromObject(g),h=x.getCenter(new D),p=x.getSize(new D),M=e==="真核细胞",y=t.length-1-f,v=M?new D(c.x+.14*(y-3),l.min.y+.38+p.y/2+d.slice(f+1).reduce((A,_)=>A+_+.27,0),c.z):new D(c.x+(f%2-.5)*4.85,l.min.y+1.28+(2-Math.floor(f/2))*3,c.z),T=1,b=.5*f/Math.max(1,t.length-1);if(o(g,h,v,T,b,.5),u==="细胞质基质"||u==="拟核 DNA")for(const A of r.children.filter(_=>_.isMesh&&!_.userData.dissection))o(A,h,v,T,b,.5)}),e||n.traverse(u=>{const f=u.userData.explodeY;if(!f)return;const g=u.getWorldPosition(new D),x=g.clone();x.y+=f,o(u,g,x,1,f>0?0:.39,.61)});function m(u){for(const f of a){const g=Bt.smoothstep(u,f.delay,f.delay+f.duration);f.node.position.lerpVectors(f.origin,f.target,g),f.node.scale.copy(f.scale).multiplyScalar(Bt.lerp(1,f.factor,g))}}return{model:n,seek:m}}function Qs(i,e){const t=document.createElement("button");return t.type="button",t.textContent=i,t.addEventListener("click",e),t}function m1(i,e){const t=Qs("结构分解",J);t.className="cm-dissect-open",t.setAttribute("aria-haspopup","dialog");const n=document.createElement("dialog");n.className="ca-dissection",n.setAttribute("aria-label","模型结构分解"),n.innerHTML=`
    <div class="cad-sheet">
      <header class="cad-head"><div><small>CELL ATLAS　/　模型馆</small><h2></h2></div><button type="button" class="cad-close">返回模型　×</button></header>
      <div class="cad-body">
        <section class="cad-main">
          <div class="cad-toolbar">
            <div class="cad-modes" aria-label="模型显示方式"></div>
            <div class="cad-motion" role="group" aria-label="视角控制">
              <button type="button" aria-pressed="true" title="用鼠标左键或单指拖动旋转">旋转</button>
              <button type="button" aria-pressed="false" title="单指或左键拖动平移，也可直接用右键或双指拖动">平移</button>
              <button type="button" title="恢复初始视角，保留当前分解进度">回正</button>
            </div>
          </div>
          <div class="cad-stage"><div class="cad-floor"></div></div><div class="cad-identities" hidden><span>原核细胞</span><span>真核细胞</span></div>
          <label class="cad-scrub" hidden>分解进度<input type="range" min="0" max="100" value="0" step="1"><output>0%</output></label>
          <div class="cad-controls"><span>三视图</span><div class="cad-angles" aria-label="观察角度"></div></div>
          <div class="cad-caption" aria-live="polite"><h3></h3><p></p></div>
        </section>
        <aside class="cad-rail"><div class="cad-rail-head"><h3>结构分解</h3><div class="cad-subjects"></div></div><div class="cad-parts"></div></aside>
      </div>
    </div>`,i.append(t,n);const s=fe=>n.querySelector(fe),r=s(".cad-stage"),a=new No,o=new $s(-1,1,1,-1,.01,220);o.position.z=90;const l=new Be;a.add(l,new hu(15398655,4864610,.68));const c=new hs(16773605,1.7);c.position.set(4,6,7);const d=new hs(10731007,1.1);d.position.set(-5,3,-4),a.add(c,d);let m,u,f,g,x,h,p;const M=[],y=s(".cad-scrub"),v=y.querySelector("input"),T=new pe;let b,A,_;function S(){cancelAnimationFrame(A),A=null}function E(fe){b.seek(fe),v.value=Math.round(fe*100),y.querySelector("output").value=v.value+"%"}function P(){if(S(),C="展开",!b){me();return}const fe=matchMedia("(prefers-reduced-motion: reduce)").matches;if(E(fe?1:0),me(),fe)return;let N;function w(V){N??=V;const Y=Math.min(1,(V-N)/3400);E(Y),K(),Y<1?A=requestAnimationFrame(w):A=null}A=requestAnimationFrame(w)}v.addEventListener("input",()=>{b&&(S(),E(Number(v.value)/100),K())});let U=[],R=[],L=0,C="整体",O="正视";const k=new yn,F=new _u,B=new yn,G=new Map,W=new pe;let ne=1,le=!1,Te;function Ce(){W.set(0,0),ne=1}function be(fe,N,w,V,Y,Q=!1){l.clear(),l.rotation.copy(V),l.add(fe);const xe=new on().setFromObject(l),Ee=xe.getSize(new D),te=xe.getCenter(new D),de=N/w,Me=Math.max(Ee.y,Ee.x/de,.01)*Y/(Q?2*ne:2);Q&&(te.x-=2*Me*W.x,te.y+=2*Me*W.y),o.left=-Me*de,o.right=Me*de,o.top=Me,o.bottom=-Me,o.position.set(te.x,te.y,te.z+90),o.updateProjectionMatrix(),m.getSize(T),(T.x!==N||T.y!==w)&&m.setSize(N,w,!1),m.render(a,o)}function K(){if(!m||!n.open||!U.length)return;const fe=C==="整体"?f:C==="展开"?g:U[L].model;be(fe,Math.max(1,r.clientWidth),Math.max(1,r.clientHeight),k,1.1,!0)}function ie(fe,N){for(const w of s(fe).children)w.setAttribute("aria-pressed",String(w.textContent===N))}function me(){y.hidden=!(b&&C==="展开");const fe=C==="整体"?f:C==="展开"?g:U[L].model;if(s(".cad-identities").hidden=!(C==="整体"&&R.length===2&&(O==="正视"||O==="斜视")),_!==fe){Ce();const w=C==="展开"&&b;w&&b.seek(1);for(const V of s(".cad-angles").children)be(fe,136,66,new yn(...Qr[V.textContent]),1.1),V.querySelector("img").src=m.domElement.toDataURL();w&&b.seek(Number(v.value)/100),_=fe}r.classList.toggle("cad-mounted",C!=="单件"&&R.length===2),ie(".cad-modes",C),ie(".cad-angles",O),ie(".cad-subjects",p.userData.specimen),Array.from(s(".cad-parts").children).forEach((w,V)=>w.setAttribute("aria-pressed",String(V===L&&C==="单件")));const N=U[L];s(".cad-caption h3").textContent=C==="整体"?h.title:C==="展开"?(p.userData.specimen||h.title)+" · 展开":N.title,s(".cad-caption p").textContent=C==="整体"?h.summary:C==="展开"&&h.id==="membrane-mosaic"?"上下两个叶层沿膜法线分开，紫色膜蛋白和金色胆固醇留在中间。观察朝向细胞外的糖链，连在脂质上的随外侧叶层上移，连在膜蛋白上的留在原处。":C==="展开"&&b?"展开按顺序平移各部件，保留原有大小与朝向。拖动进度可以停在中间观察。":C==="展开"?"各结构已分开并独立缩放，便于辨认。点选部件可查看其形态与功能。":N.note,K()}function Ie(){const fe=C==="单件"?U[L]:null;n.dispatchEvent(new CustomEvent("dissectionchange",{bubbles:!0,detail:fe?{title:fe.title,note:fe.note,specimen:p.userData.specimen||h.title}:null}))}function Se(fe){S(),L=fe,C="单件",me(),Ie()}function ae(fe){S(),p=fe;const N=[];if(p.traverse(xe=>{xe.userData.dissection&&N.push(xe)}),p.userData.specimen==="真核细胞"){const xe=["细胞膜","细胞核（含核仁）","内质网","高尔基体","线粒体","溶酶体","细胞质基质"];N.sort((Ee,te)=>xe.indexOf(Ee.userData.dissection.title)-xe.indexOf(te.userData.dissection.title))}U=N.map(xe=>({...xe.userData.dissection,model:f1(xe,x)})),L=0,b=h.id==="membrane-mosaic"||p.userData.specimen?p1(f,p.userData.specimen,U.map(xe=>xe.title)):null,g=b?.model||new Be;const V=U.length>4?3:2,Y=Math.ceil(U.length/V),Q=U.map((xe,Ee)=>{if(!b){const Me=xe.model.clone(!0),ce=new on().setFromObject(Me).getSize(new D);Me.scale.setScalar(Math.min(2.4/Math.max(ce.x,ce.z,.01),1.55/Math.max(ce.y,.01)));const ge=Math.floor(Ee/V),se=Math.min(V,U.length-ge*V);Me.position.set((Ee%V-(se-1)/2)*3,((Y-1)/2-ge)*2.05,.34*Math.cos(Ee*2)),Me.userData.partIndex=Ee,g.add(Me)}const te=Qs(xe.title,()=>Se(Ee));be(xe.model,160,88,new yn(.14,-.19,0),1.18);const de=document.createElement("img");return de.alt="",de.src=m.domElement.toDataURL(),te.prepend(de),te});s(".cad-parts").replaceChildren(...Q),C==="展开"?P():me()}function Ae(fe){Ce(),O=fe,k.set(...Qr[fe]),me()}function J(){if(n.open||t.hidden)return;if({model:x,spec:h}=e(),x.updateWorldMatrix(!0,!0),f=_l(x,x),R=x.children.filter(w=>w.userData.specimen),r.classList.toggle("cad-mounted",R.length===2),R.length===2){const w=f.children[0].children.filter(V=>V.userData.specimen);f.updateMatrixWorld(!0);for(const[V,Y]of w.entries()){const Q=new on().setFromObject(Y,!0);Y.position.y-=1.78+Q.min.y,Y.position.x+=V?-.24:.24;const xe=Y.children.find(ce=>["细胞膜","荚膜与细胞壁"].includes(ce.userData.dissection?.title));Y.updateWorldMatrix(!0,!0);const Ee=new on().setFromObject(xe,!0).getCenter(new D),te=V?2.25:2.38,de=[[0,-.23],[te-.06,-.23],[te,-.18],[te,-.035],[te-.04,0],[0,0]],Me=new Wt(new ln(de.map(([ce,ge])=>new pe(ce,ge)),96),new ui({color:1055524,metalness:.18,roughness:.55}));Me.position.set(Ee.x,-1.87,Ee.z),f.add(Me),M.push(Me)}}const fe=R.at(-1)||x;s(".cad-head h2").textContent=h.title,s(".cad-subjects").replaceChildren(...R.map(w=>Qs(w.userData.specimen,()=>{C="展开",ae(w),Ie()}))),C="整体";const N=["membrane-mosaic","prokaryote-eukaryote"].includes(h.id);O=N?"斜视":"正视",k.set(...h.id==="membrane-mosaic"?[.31,-.38,.065]:N?[.19,-.1,.01]:Qr[O]),Te=O,B.copy(k),ze(!1),n.showModal();try{m=new Ju({antialias:!0,alpha:!0}),m.setClearColor(398366,0),m.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),m.toneMapping=Ts,m.toneMappingExposure=1.08,u=Qu(m,a),r.append(m.domElement),ae(fe)}catch(w){throw z(),w}}function Z(){S(),b=null,G.clear(),l.clear(),U=[],R=[],_=null,f=g=x=p=null,s(".cad-parts").replaceChildren(),s(".cad-subjects").replaceChildren();for(const fe of M.splice(0))fe.geometry.dispose(),fe.material.dispose();a.environment=null,u?.dispose(),u=null,m&&(m.domElement.remove(),m.dispose(),m.forceContextLoss(),m=null)}function z(){n.open&&(n.close(),C="整体",Ie()),Z()}s(".cad-close").addEventListener("click",z),n.addEventListener("cancel",fe=>{fe.preventDefault(),z()}),n.addEventListener("keydown",fe=>fe.stopPropagation());for(const fe of["整体","展开","单件"])s(".cad-modes").append(Qs(fe,()=>{fe==="展开"?P():(S(),C=fe,me()),Ie()}));for(const fe of Object.keys(Qr)){const N=Qs(fe,()=>Ae(fe)),w=document.createElement("img");w.alt="",N.prepend(w),s(".cad-angles").append(N)}const[_e,ve,He]=s(".cad-motion").children;function ze(fe){le=fe,_e.setAttribute("aria-pressed",String(!fe)),ve.setAttribute("aria-pressed",String(fe)),r.classList.toggle("cad-panning",fe)}_e.onclick=()=>ze(!1),ve.onclick=()=>ze(!0),He.onclick=()=>{Ce(),O=Te,k.copy(B),me()};function We(){O&&(O="",s(".cad-identities").hidden=!0,ie(".cad-angles",O)),K()}function Ze(fe,N,w){const V=r.getBoundingClientRect(),Y=new pe(V.left+V.width/2,V.top+V.height/2),Q=Bt.clamp(ne*w,.18,15)/ne;W.multiplyScalar(Q).addScaledVector(fe.clone().sub(Y),-Q/V.height).addScaledVector(N.clone().sub(Y),1/V.height),ne*=Q}r.addEventListener("contextmenu",fe=>fe.preventDefault()),r.addEventListener("wheel",fe=>{fe.preventDefault();const N=fe.deltaY*(fe.deltaMode===1?16:fe.deltaMode===2?r.clientHeight:1),w=new pe(fe.clientX,fe.clientY);Ze(w,w,Math.exp(-N*.0015)),We()},{passive:!1}),r.addEventListener("pointerdown",fe=>{if(![0,2].includes(fe.button)||G.size>=2)return;const N=new pe(fe.clientX,fe.clientY),w=fe.button===2||fe.shiftKey;if(G.set(fe.pointerId,{point:N,pan:le||w,moved:!1,pick:!w}),G.size>1)for(const V of G.values())V.pick=!1;r.setPointerCapture(fe.pointerId)}),r.addEventListener("pointermove",fe=>{const N=G.get(fe.pointerId);if(!N)return;const w=new pe(fe.clientX,fe.clientY);if(G.size===2){const V=Array.from(G.values()).find(xe=>xe!==N).point,Y=Math.max(1,N.point.distanceTo(V)),Q=Math.max(1,w.distanceTo(V));Ze(N.point.clone().lerp(V,.5),w.clone().lerp(V,.5),Q/Y)}else{if(!N.moved&&N.point.distanceTo(w)<4)return;N.pan?Ze(N.point,w,1):(k.y+=(w.x-N.point.x)*.008,k.x+=(w.y-N.point.y)*.008)}N.moved=!0,N.point.copy(w),We()}),r.addEventListener("pointerup",fe=>{const N=G.get(fe.pointerId);if(G.delete(fe.pointerId),!N?.pick||N.moved||C!=="展开"||Math.hypot(fe.clientX-N.point.x,fe.clientY-N.point.y)>=4)return;const w=r.getBoundingClientRect();F.setFromCamera(new pe((fe.clientX-w.left)/w.width*2-1,1-(fe.clientY-w.top)/w.height*2),o);let V=F.intersectObjects(g.children,!0)[0]?.object;for(;V&&V.userData.partIndex===void 0;)V=V.parent;V&&Se(V.userData.partIndex)});const H=fe=>G.delete(fe.pointerId);r.addEventListener("pointercancel",H),r.addEventListener("lostpointercapture",H);const nt=new ResizeObserver(K);return nt.observe(r),{open:J,close:z,get visible(){return n.open},setAvailable(fe){t.hidden=!fe,!fe&&n.open&&z()},dispose(){z(),nt.disconnect(),n.remove(),t.remove()}}}const jr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class xs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const g1=new $s(-1,1,1,-1,0,1);class x1 extends Ct{constructor(){super(),this.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new je([0,2,0,0,2,0],2))}}const _1=new x1;class vl{constructor(e){this._mesh=new Wt(_1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,g1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class v1 extends xs{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof $t?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ys.clone(e.uniforms),this.material=new $t({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new vl(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class ju extends xs{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class M1 extends xs{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class y1{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new pe);this._width=n.width,this._height=n.height,t=new an(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:hn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new v1(jr),this.copyPass.material.blending=Bn,this.timer=new Xf}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ju!==void 0&&(a instanceof ju?n=!0:a instanceof M1&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new pe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class S1 extends xs{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ke}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const b1={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ke(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class _s extends xs{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new pe(e.x,e.y):new pe(256,256),this.clearColor=new ke(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new an(r,a,{type:hn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const m=new an(r,a,{type:hn,depthBuffer:!1});m.texture.name="UnrealBloomPass.h"+d,m.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(m);const u=new an(r,a,{type:hn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+d,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}const o=b1;this.highPassUniforms=Ys.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new $t({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new pe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ys.clone(jr.uniforms),this.blendMaterial=new $t({uniforms:this.copyUniforms,vertexShader:jr.vertexShader,fragmentShader:jr.fragmentShader,premultipliedAlpha:!0,blending:mn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ke,this._oldClearAlpha=1,this._basic=new Vt,this._fsQuad=new vl(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new pe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=_s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=_s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);const s=[],r=[];for(let a=1;a<e;a+=2){const o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new $t({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new pe(.5,.5)},direction:{value:new pe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new $t({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}_s.BlurDirectionX=new pe(1,0),_s.BlurDirectionY=new pe(0,1);const ea={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class E1 extends xs{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ys.clone(ea.uniforms),this.material=new cu({name:ea.name,uniforms:this.uniforms,vertexShader:ea.vertexShader,fragmentShader:ea.fragmentShader}),this._fsQuad=new vl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},pt.getTransfer(this._outputColorSpace)===yt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ba?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ea?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===wa?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ts?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Aa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ra?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ta&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const ta=[{name:"细胞核、未破碎细胞和大碎片",color:12162031},{name:"线粒体、溶酶体和过氧化物酶体",color:16754016},{name:"微粒体（膜碎片形成的小囊泡）",color:5820099},{name:"游离核糖体",color:16240233},{name:"胞质溶胶中的可溶性蛋白和小分子",color:9160959}],Ml={centrifugation:{duration:24,stages:["低速","中速","高速","超高速"].map((i,e)=>({start:e*6,label:"第"+["一","二","三","四"][e]+"轮",title:i+"离心",rows:[["本轮样品",e?"上一轮转移来的上清液":"动物细胞匀浆"],["沉淀富集",ta[e].name],[e===3?"最终上清液":"上清液 → 下一轮",ta.slice(e+1).map(t=>t.name).join("；")]]}))},cytoskeleton:{duration:16,stages:[{start:0,label:"组装",title:"正端逐步延长",rows:[["看右端","青色标记跟随正端。深、浅蓝两个小球是一对 α/β 微管蛋白，二聚体接到原丝末端，管壁随之延长。"]]},{start:7,label:"帽消退",title:"末端失去稳定",rows:[["看青色标记","新二聚体的补充放缓，β 微管蛋白上的 GTP 水解。稳定帽逐渐消退，此时微管仍接近最长。"]]},{start:9,label:"解聚",title:"原丝外翻，正端回缩",rows:[["看同一端","失去稳定帽后，末端原丝向外弯曲，二聚体从末端脱落。左侧参照段留在原位。"]]},{start:14,label:"解聚后",title:"比较微管长度",rows:[["看右端和周围","管壁回缩，游离二聚体回到周围。重新播放可对照同一根微管的生长与缩短。"]]}]}};function w1(i,e){return i.stages.findLast(t=>e>=t.start)||i.stages[0]}function T1(i){const e=i%6;return i>=22?"保留最终上清液":e<2.7?"颗粒沉降":e<4?"观察管底沉淀":"保留沉淀，转移上清液"}function A1(i,e,t){const n=document.createElement("section"),s=n.attachShadow({mode:"open"});s.innerHTML=`<style>
    :host{display:block;color:#e7f3f5;font:14px/1.5 system-ui,"Microsoft YaHei",sans-serif}
    :host([hidden]){display:none}article{padding:12px 14px;border:1px solid #3b5967;border-radius:9px;background:#0b202bf2}
    nav{display:flex;gap:5px;flex-wrap:wrap}button{border:1px solid #476573;background:#0f2936;color:#c8e0e6;padding:4px 8px;border-radius:5px;cursor:pointer;font:inherit}
    button[aria-current=step]{background:#1d4651;color:#c2fff6;border-color:#79d5c7}
    h2{font-size:16px;margin:9px 0 5px}dl{margin:0}dt{font-size:12px;color:#94d7c9;margin-top:4px}dd{margin:0}
  </style><article><nav aria-label="教学阶段"></nav><h2></h2><dl></dl></article>`,i.append(n);const r=s.querySelector("nav"),a=s.querySelector("h2"),o=s.querySelector("dl"),l=e.stages.map(u=>{const f=document.createElement("button");return f.type="button",f.textContent=u.label,f.onclick=()=>t(u.start),r.append(f),f});let c;const d=e.stages[0].label==="第一轮";function m(u){const f=w1(e,u),g=f.title+(d?" · "+T1(u):"");if(a.textContent!==g&&(a.textContent=g),f!==c){c=f,l.forEach((x,h)=>x.setAttribute("aria-current",e.stages[h]===f?"step":"false")),o.replaceChildren();for(const[x,h]of f.rows){const p=document.createElement("dt"),M=document.createElement("dd");if(p.textContent=x,d&&x!=="本轮样品")for(const y of ta.filter(v=>h.includes(v.name))){const v=document.createElement("div"),T=document.createElement("span");T.style.cssText="display:inline-block;width:.6em;height:.6em;margin-right:.45em;border-radius:50%;background:#"+y.color.toString(16).padStart(6,"0"),v.append(T,y.name),M.append(v)}else M.textContent=h;o.append(p,M)}}}return m(0),{panel:n,update:m}}const R1={membrane:[10,.127,.58,.47],head:[20,.058,.28,.77],protein:[15,.116,.49,.32],tissue:[11,.119,.46,.23],sugar:[32,.077,.28,.54],chain:[29,.06,.16,.3]},eh=`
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
float bioNoise(vec3 q){return bioSample(q).w;}`,C1=`
varying vec3 bioPosition;
uniform mat3 normalMatrix;
uniform vec4 uBioProfile;
// optical depth, scattering, wetness, transmission through the core
uniform vec4 uBioMedium;
${eh}
`,P1=`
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
`,I1=`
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
`,L1={head:[.77,.62,.62,.19],protein:[1.22,.51,.82,.05],tissue:[1.27,.4,.69,.08],sugar:[.64,.67,.53,.14],chain:[.78,.32,.48,.04],membrane:[.79,.48,.96,.12]};function xt(i,e){const t=e==="head"||e==="sugar"?"#define BIO_POLAR":e==="membrane"?"#define BIO_SHEET":"";return i.customProgramCacheKey=()=>"atlas-bio-3-"+t,i.onBeforeCompile=n=>{n.uniforms.uBioProfile={value:new Dt(...R1[e])},n.uniforms.uBioMedium={value:new Dt(...L1[e])},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 bioPosition;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        bioPosition=position;
        #ifdef USE_INSTANCING
          bioPosition=(instanceMatrix*vec4(position,1.)).xyz;
        #endif`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+t+`
`+C1).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+P1).replace("#include <opaque_fragment>",I1+`
#include <opaque_fragment>`)},i}const js=new D;function An(i,e,t,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;js.copy(e),js[n]=0,js.normalize();const c=.5*a/(a+o),d=1-js.angleTo(i)/l;return Math.sign(js[t])===1?d*c:o/(a+o)+c+c*(1-d)}class yl extends En{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new D,c=new D,d=new D(e,t,n).divideScalar(2).subScalar(r),m=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,g=m.length/6,x=new D,h=.5/a;for(let p=0,M=0;p<m.length;p+=3,M+=2)switch(l.fromArray(m,p),c.copy(l),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),m[p+0]=d.x*Math.sign(l.x)+c.x*r,m[p+1]=d.y*Math.sign(l.y)+c.y*r,m[p+2]=d.z*Math.sign(l.z)+c.z*r,u[p+0]=c.x,u[p+1]=c.y,u[p+2]=c.z,Math.floor(p/g)){case 0:x.set(1,0,0),f[M+0]=An(x,c,"z","y",r,n),f[M+1]=1-An(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),f[M+0]=1-An(x,c,"z","y",r,n),f[M+1]=1-An(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),f[M+0]=1-An(x,c,"x","z",r,e),f[M+1]=An(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[M+0]=1-An(x,c,"x","z",r,e),f[M+1]=1-An(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[M+0]=1-An(x,c,"x","y",r,e),f[M+1]=1-An(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),f[M+0]=An(x,c,"x","y",r,e),f[M+1]=1-An(x,c,"y","x",r,t);break}}static fromJSON(e){return new yl(e.width,e.height,e.depth,e.segments,e.radius)}}function N1(i=1,e=.12,t=0){const n=new Pt(i,40,28),s=n.attributes.position;for(let r=0;r<s.count;r++){const a=s.getX(r)/i,o=s.getY(r)/i,l=s.getZ(r)/i,c=Math.sin(a*4.1+t)*Math.cos(o*3.3-l*2.7)+.4*Math.sin(l*9+o*5+t)*Math.cos(a*7-o*2),d=1+e*c;s.setXYZ(r,a*i*d,o*i*d,l*i*d)}return n.computeVertexNormals(),n}function D1(i,e,t,n=.15,s=0){const r=new Pt(1,40,20),a=r.attributes.position;for(let o=0;o<a.count;o++){const l=a.getX(o),c=a.getY(o),d=a.getZ(o),m=1+.065*Math.sin(l*5+s)*Math.cos(d*6);a.setXYZ(o,l*i*m,c*t+n*(l*l+.4*d*d)+t*.3*Math.sin(l*5+d*3+s),d*e*m)}return r.computeVertexNormals(),r}function zi(i,e,t,n=48){return new ln([new pe(e,-t/2),new pe(i,-t/2),new pe(i,t/2),new pe(e,t/2),new pe(e,-t/2)],n)}function It(i,e,t,n,s=[1,1,1],r=""){const a=new bn(new Pt(t,12,8),new ui({color:n,roughness:.62,metalness:.02}),e.length),o=new Tt;return o.scale.set(...s),e.forEach((l,c)=>{o.position.fromArray(l),o.updateMatrix(),a.setMatrixAt(c,o.matrix)}),a.name=r,i.add(a),a}function na(i,{width:e,depth:t,y:n=0,half:s=.23,spacing:r=.22,holes:a=[],ellipse:o=!1,mosaic:l=!1,transport:c=!1}){const d=new Be;d.name="phospholipid-bilayer",d.position.y=n;const m=[],u=Math.floor(e/r),f=Math.floor(t/r);for(let v=0;v<=u;v++)for(let T=0;T<=f;T++){const b=-e/2+v*e/u+Math.sin(v*7+T*11)*r*.08,A=-t/2+T*t/f+Math.cos(v*9-T*4)*r*.08;c&&A>0&&a.slice(0,2).some(([_,,S])=>Math.abs(b-_)<S+.08*A)||o&&(b/(e/2))**2+(A/(t/2))**2>1||a.some(([_,S,E])=>Math.hypot(b-_,A-S)<E)||m.push([b,A])}const g=l||c,x=g?r*.488:Math.min(r*.411,s*.63),h=s-x*.61,p=x*(l?.137:c?.16:.206),M=new wn([new D(0,h,0),new D(-.07*x,h*.78,.065*x),new D(-.038*x,h*.53,-.035*x),new D(-.13*x,h*.27,.06*x),new D(-.08*x,.012,0)]),y=new wn([new D(0,h,0),new D(-x*.034,h*.82,.01),new D(.022*x,h*.55,-.01),new D(x*.51,h*.32,.02),new D(x*.62,.013,.012)]);for(const v of l?[[1],[-1]]:[[-1,1]]){const T=[],b=[],A=[],_=l?new Be:d;l&&(_.userData.explodeY=v[0]*1.35,d.add(_));for(const[E,P]of m)for(const U of v)T.push([E,U*s,P]),b.push([E-x*.45,P,U]),A.push([E+x*.45,P,U]);const S=It(_,T,x,l?4431574:4235167,[1,l?1:.85,1],"polar-heads");if(g){S.material.dispose(),S.geometry.dispose(),S.geometry=new Pt(x,22,15),S.material=new us({color:16777215,roughness:.192,metalness:.013,clearcoat:.95,clearcoatRoughness:.129,ior:1.38,vertexColors:!0});const E=S.geometry.attributes.position,P=new Float32Array(E.count*3),U=new ke;for(let O=0;O<E.count;O++){const k=Math.abs(E.getY(O)/x);U.setRGB(.46+.54*k,.6+.4*k,.65+.35*k).toArray(P,O*3)}S.geometry.setAttribute("color",new dn(P,3));const R=new ke(c?747118:939656),L=new ke(c?6673349:7851245),C=new Tt;T.forEach(([O,k,F],B)=>{const G=.38+.086*Math.cos(B*2.63)+.068*Math.sin(F*9)+.036*Math.sign(k),W=.978+.034*Math.cos(2.39*B);C.position.set(O,k+x*.143*Math.sin(3.8*O+2.1*F+.6*Math.cos(B)),F),C.scale.set(W,.95+.061*Math.sin(B*1.31),W),C.updateMatrix(),S.setMatrixAt(B,C.matrix),S.setColorAt(B,U.copy(R).lerp(L,G))})}else S.material.roughness=.32,S.material.metalness=.09,S.material.color.setHex(2849927);xt(S.material,"head");for(const[E,P,U]of[[b,M,"saturated-tails"],[A,y,"kinked-tails"]]){const R=new bn(new Vn(P,g?15:6,p,g?8:5,!1),new ui({color:g?16777215:2583929,roughness:g?.38:.7,metalness:.07}),E.length),L=new ke;if(g){const O=R.geometry.attributes.position;for(let k=0;k<O.count;k++){const F=R.geometry.attributes.uv.getX(k),B=P.getPointAt(F),G=(1-.16*F)*(.97+.057*Math.cos(34*F)),W=new D().fromBufferAttribute(O,k).sub(B).multiplyScalar(G).add(B);O.setXYZ(k,W.x,W.y,W.z)}R.geometry.computeVertexNormals(),xt(R.material,"chain")}const C=new Tt;E.forEach(([O,k,F],B)=>{if(C.position.set(O,0,k),C.rotation.x=F<0?Math.PI:0,g){const G=.66*Math.sin(B*2.3+.9*Math.sign(F))+.11*Math.cos(O*4.7+k*3.1),W=(U==="kinked-tails"?1:-1)*x*.45;C.position.set(O+W*(Math.cos(G)-1),0,k-F*W*Math.sin(G)),C.rotation.set(F<0?Math.PI:0,G,0),C.scale.y=1+.034*Math.sin(B*2.835)+.018*F*Math.sin(3.8*O+2.1*k);const ne=Math.max(Math.abs(k*2/t),Math.abs(O*2/e)),le=.091+.909*Bt.smoothstep(ne,.76,1),Te=U==="kinked-tails";L.set(c?Te?4624028:7524300:Te?4490666:8236748),R.setColorAt(B,L.multiplyScalar(le))}C.updateMatrix(),R.setMatrixAt(B,C.matrix)}),R.name=U,_.add(R)}}return d.userData.leafletHalfThickness=s,d.userData.lipidCount=m.length*2,i.add(d),d}const Ye=Math.PI*2;function qe(i,e={}){return new ui({color:i,roughness:e.roughness??.36,metalness:e.metalness??.18,transparent:e.transparent??!1,opacity:e.opacity??1,emissive:e.emissive??0,emissiveIntensity:e.emissiveIntensity??1,side:e.side??hi})}function ia(i,e=1.6){return new ui({color:i,emissive:i,emissiveIntensity:e,roughness:.28,metalness:.1,transparent:!0,opacity:.92})}function Zt(i,e=.18,t={}){return new us({color:i,transparent:!0,opacity:e,roughness:.16,metalness:.05,clearcoat:1,clearcoatRoughness:.2,ior:1.33,side:Ft,depthWrite:!1,...t})}function ye(i,e,t,n,s,r){const a=new Wt(i,e);return t&&a.position.set(t[0],t[1],t[2]),n&&a.rotation.set(n[0],n[1],n[2]),r&&a.scale.set(r[0],r[1],r[2]),s.add(a),a}function Qe(i,e,t,n,s={}){const r=s.glass?Zt(t,s.opacity??.3):s.glow?ia(t,s.glow):qe(t,s);return ye(new Pt(e,s.segments??24,s.rings??16),r,n,null,i,s.scale)}function ki(i,e,t,n,s,r=null,a={}){return ye(new zr(e,t,6,14),a.glass?Zt(n,a.opacity??.2):qe(n,a),s,r,i,a.scale)}function et(i,e,t,n,s,r,a=null,o={}){const l=o.glass?Zt(s,o.opacity??.2):o.glow?ia(s,o.glow):qe(s,o),c=Math.min(e,t,n)*.16;return ye(new yl(e,t,n,2,c),l,r,a,i)}function bt(i,e,t,n,s=[1,1,1],r=0,a={}){const o=ye(N1(e,a.strength??.1,r),a.glass?Zt(t,a.opacity??.2):qe(t,{roughness:.65,metalness:.02,...a}),n,null,i,s);if(a.glass||xt(o.material,e>.5?"tissue":"protein"),a.granular){const l=o.geometry.attributes.position,c=[];for(let d=3;d<26;d+=2)for(let m=d%3;m<40;m+=3){const u=d*41+m;c.push([l.getX(u)*.985,l.getY(u)*.985,l.getZ(u)*.985])}It(o,c,e*.045,t,[1,1,1],"molecular-surface-relief")}return o}function Sl(i,e,t,n,s,r,a=.15,o=0){return ye(D1(e,t,n,a,o),xt(qe(s,{roughness:.49,metalness:.02,transparent:!0,opacity:.89}),"tissue"),r,null,i)}function mt(i,e,t,n,s,r=null,a={}){return ye(new Oi(e,t,12,40,a.arc??Ye),a.glow?ia(n,a.glow):qe(n,a),s,r,i)}function ht(i,e,t,n,s={}){const r=new wn(e.map(o=>new D(...o)),!1,"catmullrom",.4),a=new Vn(r,s.segments??64,t,8,!1);return ye(a,s.glow?ia(n,s.glow):qe(n,s),null,null,i)}function at(i,e,t){const n=new Be;return n.userData.dissection={title:e,note:t},i.add(n),n}function Pe(i,e,t,n=""){i.userData.labels||(i.userData.labels=[]),i.userData.labels.push({text:e,sub:n,position:new D(...t)})}function fn(i){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function bl(i,e){return i.userData.distance=e,i}function El(i,e,t,n,s,r=[0,0,0]){const a=new Be;a.position.set(...s),a.rotation.set(...r);const o=Array.from({length:34},(c,d)=>{const m=d%17/16,u=d<17?m:(33-d)/16,f=d<17?-1:1;return new pe(e*u,f*t*(.17+.4*(1-u*u)))}),l=new ln(o,48);return ye(l,Zt(n,.275,{roughness:.08,clearcoatRoughness:.11,ior:1.52,iridescence:.24,iridescenceIOR:1.35,iridescenceThicknessRange:[135,330]}),null,null,a),mt(a,e+.015,.018,12582128,[0,t/2,0],[Math.PI/2,0,0],{transparent:!0,opacity:.5}),mt(a,e+.015,.018,12582128,[0,-t/2,0],[Math.PI/2,0,0],{transparent:!0,opacity:.5}),i.add(a),a}function wl(i,e,t,n,s,r=[0,0,0]){const a=new Be;return a.position.set(...s),a.rotation.set(...r),et(a,e+.12,t+.12,.055,662304,[0,0,0],null,{metalness:.45}),et(a,e,t,.045,n,[0,0,.01],null,{glow:.45}),i.add(a),a}function Tl(i,e,t,n,s,r=[0,0,0],a=.2){return ye(new st(e*.55,e,t,16,1,!0),new Vt({color:n,transparent:!0,opacity:a,side:Ft,depthWrite:!1,blending:mn}),s,r,i)}function th(i){return new $t({uniforms:{tint:{value:new ke(i)}},transparent:!0,depthWrite:!1,blending:mn,vertexShader:`varying vec3 n; varying vec3 eye; varying vec3 local;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        n = normalMatrix * normal; eye = -mv.xyz; local = position;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`${eh}
      uniform mat3 normalMatrix;
      uniform vec3 tint; varying vec3 n; varying vec3 eye; varying vec3 local;
      void main() {
        vec3 normal = normalize(n), view = isOrthographic ? vec3(0.,0.,1.) : normalize(eye);
        float facing = clamp(abs(dot(normal,view)),0.,1.);
        float grazing = 1.-facing;
        float span=max(length(dFdx(local)),length(dFdy(local)));
        // Trace pigment below the surface along the refracted view ray.
        // The transpose of the normal matrix returns the transmitted
        // direction to the rotating shell's local coordinate system.
        vec3 ray=normalize(transpose(normalMatrix)*refract(-view,normal,1./1.36));
        vec4 macro=bioSample(local*6.9);
        float coarse=macro.w;
        float fine=1.-smoothstep(.009,.03,span);
        float pin=1.-smoothstep(.004,.013,span);
        float depth=.034+.052*coarse;
        vec3 sub=local+ray*depth;
        vec4 ridges=bioSample(local*21.8+coarse*1.47);
        float cells=ridges.w;
        vec4 micro=bioSample(local*61.+cells*1.7);
        float grain=micro.w;
        float body=bioNoise(sub*19.+coarse*2.);
        float fleck=bioNoise(sub*54.+body*.82);
        vec4 grit=bioSample(local*131.+grain*.8);
        vec3 slope=macro.xyz+.97*ridges.xyz+micro.xyz*.86*fine+grit.xyz*.7*pin;
        vec3 grad=normalMatrix*slope;
        grad*=length(slope)/max(.0001,length(grad));
        vec3 nm=normalize(normal-.13*(grad-normal*dot(normal,grad)));
        vec3 reflection=reflect(-view,nm);
        float window=pow(max(0.,dot(reflection,normalize(vec3(-.57,.74,.16)))),18.);
        float strip=pow(max(0.,dot(reflection,normalize(vec3(.61,.66,-.68)))),22.);
        float rim=grazing*grazing;
        float particles=smoothstep(.69,.93,fleck)*fine+.64*smoothstep(.7,.92,grit.w)*pin;
        float seam=1.-smoothstep(.018,.107+span*5.,abs(cells-.54));
        vec3 film=mix(vec3(.75,.097,.34),tint,smoothstep(-.52,.38,nm.y+.25*(coarse-.5)));
        vec3 ice=mix(film,vec3(.82,.95,1.),.22+.58*window);
        float density=(.63+.44*coarse+.38*body)*(.07+.25*rim);
        float wet=(.28+.49*grain)*window+.54*strip+.57*rim;
        float pores=particles*(.135+wet*.72)+.032*seam*fine;
        vec3 transmitted=film*(density+pores)*(.28+.63*body);
        vec3 glint=ice*wet*(.14+.71*cells+.51*pores);
        gl_FragColor=vec4(transmitted+glint,.45);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function sa(i,e,t){const n=i.attributes.position,s=i.attributes.normal,r=[],a=new ke(e);for(let o=0;o<n.count;o++){const l=n.getX(o),c=n.getY(o),d=n.getZ(o),m=.68*Math.sin(3*c+4*d)+.53*Math.cos(5*l+3*c),u=Math.sin(7*l+2*c+m)*Math.cos(6*c-3*d)+.43*Math.sin(15*d+8*l+4*c+m),f=.5+.5*Math.sin(35*l+13*c)*Math.cos(23*d-19*c),g=t*(u+.22*f);n.setXYZ(o,l+g*s.getX(o),c+g*s.getY(o),d+g*s.getZ(o));const x=.69+.17*u+.24*f;r.push(a.r*x,a.g*x,a.b*(x+.08*f))}return i.setAttribute("color",new je(r,3)),i.computeVertexNormals(),i}function ra(i=1){const e=new us({vertexColors:!0,roughness:.345,metalness:.014,clearcoat:.46,clearcoatRoughness:.23,ior:1.39,side:Ft,transparent:i<1,opacity:i,depthWrite:i===1});return xt(e,"membrane")}function Al(i,e,t,n){const s=e.getIndex(),r=e.getAttribute("position"),a=new D,o=new D,l=new D;function c(T){a.fromBufferAttribute(r,s.getX(T*3)),o.fromBufferAttribute(r,s.getX(T*3+1)).sub(a),l.fromBufferAttribute(r,s.getX(T*3+2)).sub(a)}const d=new Float32Array(s.count/3),m=new D,u=new D(0,0,1);let f=0;for(let T=0;T<d.length;T++)c(T),f+=m.crossVectors(o,l).length(),d[T]=f;const g=fn(8703+t),x=new ui({roughness:.24,metalness:.034,transparent:!0,depthWrite:!1,opacity:.48}),h=new bn(new al(1,0),x,t),p=new Tt,M=new ke,y=new ke(10403299),v=new ke(13796279);for(let T=0;T<t;T++){let b=0,A=d.length-1;const _=g()*f;for(;b<A;){const R=b+A>>1;d[R]<_?b=R+1:A=R}c(b);const S=Math.sqrt(g()),E=g(),P=p.position.copy(a).addScaledVector(o,S*(1-E)).addScaledVector(l,S*E);m.crossVectors(o,l).normalize();const U=n*(.42+1.24*g()**3);p.quaternion.setFromUnitVectors(u,m),p.rotateZ(Ye*g()),p.scale.set(U*(1+.73*g()),U*.91,U*(.32+.47*g())),p.updateMatrix(),h.setMatrixAt(T,p.matrix),M.copy(v).lerp(y,Bt.clamp(.42+.31*P.y+.17*g(),0,1)),h.setColorAt(T,M.multiplyScalar(.42+1.35*g()))}h.name="hydrated-surface-grain",h.raycast=()=>{},i.add(h)}function Rl(i,e,t,n,s,r,a,o){const c=new Pt(e,112,56,0,Ye,t,Math.PI-t);c.rotateX(Math.PI/2-n);const d=sa(c,s,a);ye(d,ra(o),null,null,i),e>1.5?Al(i,d,2450,.018):e>.94&&Al(i,d,540,.011);const m=Array.from({length:112},(f,g)=>new D().fromBufferAttribute(d.attributes.position,g)),u=new wn(m,!0);return ye(new Vn(u,176,e*(e>1.5?.01:.014),8,!0),qe(r,{roughness:.27,metalness:.08}),null,null,i),d}function U1(i,e){const t=new Be;t.userData.specimen="原核细胞",t.rotation.set(.08,-.1,.21),t.position.set(-3.13,-.21,0);const n=at(t,"荚膜与细胞壁","半透明荚膜覆盖在细胞壁外。向内看，细胞壁支撑杆状外形；这幅剖面保留了后半侧的壁层。"),s=at(t,"细胞膜","细胞壁内侧的薄膜包围细胞质，并选择性地运输物质。"),r=at(t,"菌毛","密布于表面的短突起可参与黏附。它们比伸出一端的运动鞭毛短得多。"),a=24,o=80,l=42,c=C=>new zr(C,1.94,a,o,l).rotateZ(Math.PI/2);function d(C,O,k,F,B){const G=sa(c(O),k,.012),W=G.attributes.position,ne=[],le=[],Te=a*2+l,Ce=[];for(let K=0;K<=Te;K++){const ie=K*(o+1),me=W.getX(ie),Se=Math.min(1,Math.sin(Math.PI*K/Te)*2.8)*(1.155+.071*Math.sin(3.7*me)),ae=.26+.105*Math.sin(me*2.1);for(let Ae=0;Ae<=o;Ae++){const J=ie+Ae,Z=Math.PI/2+Se-ae-2*Se*Ae/o,z=W.getY(J),_e=W.getZ(J);if(W.setXYZ(J,W.getX(J),z*Math.cos(Z)+_e*Math.sin(Z),-z*Math.sin(Z)+_e*Math.cos(Z)),K===Te||Ae===o)continue;const ve=J+o+1;K!==0&&Ce.push(J,J+1,ve),K!==Te-1&&Ce.push(J+1,ve+1,ve)}ne.push(new D().fromBufferAttribute(W,ie)),K!==0&&K!==Te&&le.push(new D().fromBufferAttribute(W,ie+o))}G.setIndex(Ce),G.computeVertexNormals(),ye(G,ra(F),null,null,C),C===n&&Al(C,G,1680,.014);const be=new wn(ne.concat(le.reverse()),!0);ye(new Vn(be,256,.014,8,!0),qe(B,{roughness:.22,opacity:.77,transparent:!0}),null,null,C)}d(n,1.01,4936584,.53,12563690),d(s,.94,8538230,.38,16230086);const m=sa(c(1.066),9344204,.009);ye(m,ra(.032),null,null,n).raycast=()=>{},ye(m,th(11919359),null,null,n).raycast=()=>{};const u=at(t,"拟核 DNA","金色长链在拟核区内反复盘曲，周围没有核膜。"),f=[];for(let C=0;C<1056;C++){const O=C*Ye/1056,k=40*O+2.2*Math.sin(5*O)+.82*Math.sin(13*O)+.44*Math.sin(23*O),F=.28+.052*Math.sin(7*O)+.058*Math.cos(19*O);f.push(new D(Math.asin(.965*Math.cos(O))+.148*Math.sin(k+2*O+1.2*Math.sin(5*O))+.051*Math.sin(3*k+11*O),.14*Math.sin(3*O)+F*Math.cos(k)+.069*Math.sin(2*k+7*O)+.074*Math.cos(13*O),.32*Math.sin(O)+F*Math.sin(k)+.063*Math.cos(3*k-5*O)))}const g=new wn(f,!0);g.arcLengthDivisions=3e3;const x=new Vn(g,1820,.016,8,!0),h=[];for(let C=0;C<x.attributes.position.count;C++){const O=x.attributes.position.getZ(C),k=.31+1.11*Bt.smoothstep(O,-.46,.44);h.push(k,.86*k+.16*O,.58*k)}x.setAttribute("color",new je(h,3));const p=qe(16752664,{roughness:.26,metalness:.085,emissive:14903296,emissiveIntensity:.24});p.vertexColors=!0,ye(x,xt(p,"chain"),null,null,u);const M=fn(19),y=[],v=[];for(let C=0;C<693;C++){const O=M()*Ye,k=(M()-.5)*3.99,F=Bt.clamp(k,-.97,.97),B=Math.sqrt(1.047**2-(k-F)**2),G=new D(k,Math.cos(O)*B,Math.sin(O)*B);if(G.z>.52-.21*G.y&&Math.abs(k)<1.76||(y.push(G.toArray()),C%4||k<-1.94))continue;const W=G.clone().sub(new D(F,0,0)).normalize(),ne=G.clone().addScaledVector(W,.15+.18*M());ne.x+=.068*Math.sin(O*3)+.03;const le=G.clone().lerp(ne,.56).add(new D(.023*Math.sin(k*8),-.024*Math.sin(O),.024*Math.cos(O)));ht(r,[G.toArray(),le.toArray(),ne.toArray()],.016,11444683,{roughness:.32,segments:7}),v.push(ne.toArray())}It(r,v,.026,13675737),It(n,y,.013,14793169);const T=new Be;T.position.set(-1.99,.05,.18);const b=new ln([[.059,-.19],[.082,-.136],[.095,-.077],[.175,-.012],[.184,.03],[.131,.075],[.087,.175],[.048,.18]].map(([C,O])=>new pe(C,O)),36);ye(b,xt(qe(6901157,{roughness:.26}),"protein"),null,[0,0,-Math.PI/2],T);for(const[C,O]of[[-.068,.108],[.017,.179],[.094,.13]])mt(T,O,.014,9427455,[C,0,0],[0,Math.PI/2,0],{roughness:.24});Qe(T,.07,10481663,[0,0,0],{glow:.8,segments:8,rings:6});const A=at(t,"鞭毛","长丝与基部马达相连，旋转时可推动细菌。");A.add(T);const _=at(t,"70S 核糖体","大小亚基一同读取 mRNA 并合成蛋白质。"),S=[],E=[];for(let C=0;C<108;C++){const O=M()*Ye,k=(M()-.5)*3.4,F=(.55+.28*M())*Math.sqrt(1-Math.max(0,Math.abs(k)-.97)**2),B=F*Math.cos(O),G=F*Math.sin(O);S.push([k,B,G]),E.push([k+.034*Math.cos(C),B+.036*Math.sin(C),G+.012])}It(_,S,.036,13990023),It(_,E,.026,16761205);const P=[];for(let C=0;C<=64;C+=1){const O=C/64,k=O*Ye*1.12,F=Math.min(1,O*5);P.push([-1.99-O*1.43,.05+Math.sin(k)*.29*F,.18+(Math.cos(k)-1)*.26*F])}const U=ht(A,P,.054,7903700,{roughness:.26,segments:90}),R=U.geometry.attributes.position;for(let C=0;C<R.count;C++){const O=U.geometry.attributes.uv.getX(C),k=U.geometry.parameters.path.getPointAt(O),F=new D().fromBufferAttribute(R,C).sub(k);k.addScaledVector(F,1.45-.55*O+.48*Math.exp(-O*22)),R.setXYZ(C,k.x,k.y,k.z)}U.geometry.computeVertexNormals(),xt(U.material,"chain"),i.add(t);const L=S.reduce((C,O)=>O[2]-O[1]*.4>C[2]-C[1]*.4?O:C);if(e==="prokaryote"){t.position.set(0,0,0);const C=[["拟核 DNA",[-.38,.16,.21],"橙色长链是折叠的染色体 DNA。它集中在拟核区，周围没有核膜与细胞质相隔。"],["鞭毛",P[48],"沿着细胞一端看，伸出表面的长丝是鞭毛。在这类细菌中，基部的马达带动鞭毛旋转，推动细胞在液体中游动。"],["细胞壁与荚膜",[1.32,.91,.32],"从外向内看，这个细菌模型的最外层是荚膜，有助于黏附和保护。它下面的细胞壁维持细胞形状，帮助抵抗渗透压。并非所有细菌都有荚膜。"],["70S 核糖体",L,"细胞质中的小颗粒是核糖体。它们读取信使 RNA，按顺序连接氨基酸，合成蛋白质。70S 指核糖体的沉降系数。"]];for(const[O,k,F]of C)Pe(i,O,new D(...k).applyQuaternion(t.quaternion).toArray()),i.userData.labels.at(-1).explanation=F}else{const C=(O,k,F)=>{Pe(i,O,new D(...k).applyQuaternion(t.quaternion).add(t.position).toArray(),F)};C("原核细胞",[.85,1.04,0],"PROKARYOTE"),C("拟核 DNA",[-.38,.16,.21],"NUCLEOID"),C("70S 核糖体",L,"RIBOSOME"),C("细胞壁 / 荚膜",[-.46,.95,.36],"CELL WALL / CAPSULE"),C("鞭毛",P[20],"FLAGELLUM")}}function F1(i){const e=new Be;if(e.userData.focusedCell=i==="prokaryote"||i==="eukaryote",i!=="eukaryote"&&U1(e,i),i==="prokaryote")return bl(e,9.6);const t=i==="eukaryote",n=new Be;n.userData.specimen="真核细胞",t||n.position.set(2.85,.1,0);function s(F){const B=new Be;return B.name=F,t&&(B.userData.pick={structure:F}),n.add(B),B}const r=s("细胞核"),a=s("线粒体"),o=s("内膜系统");r.userData.dissection={title:"细胞核（含核仁）",note:"双层核膜包围染色质，内部的核仁参与核糖体亚基的形成。"},a.userData.dissection={title:"线粒体",note:"橙色细胞器内膜折叠成嵴，为氧化磷酸化提供表面。"},t&&(r.position.set(-.4,.38,0),a.position.set(.03,.06,.02),o.position.set(-.08,-.14,0)),r.position.add(new D(-.12,.16,-.29));const l=at(n,"细胞膜","半透明外层围出细胞边界，选择性地交换物质。"),c=at(o,"内质网","青蓝色膜片上可见核糖体，粗面内质网参与分泌蛋白的合成。"),d=at(o,"高尔基体","扁平膜囊成叠排列，对运来的蛋白质进行加工和分选。"),m=at(n,"细胞质基质","剖面上细胞器之间的区域是细胞质基质，许多代谢反应在这里进行。底层切片显示它与细胞器的位置关系。"),u=new Be;l.add(u),u.scale.set(1.04,.91,1);const f=Rl(u,2.1,1.19,.49,6502512,12749242,.047,.73);ye(f,th(11722751),null,null,u);const g=new Pt(1.92,80,42),x=F=>-.48-.218*F*F+.17*F,h=g.attributes.position;for(let F=0;F<h.count;F++)h.setZ(F,x(h.getZ(F)));g.computeVertexNormals();const p=ye(sa(g,4208219,.028),ra(.94),null,null,m,[1,.87,1]),M=[],y=fn(725);for(let F=0;F<340;F++){const B=y()*Ye,G=Math.sqrt(y())*1.9;M.push([G*Math.cos(B),G*Math.sin(B),x(Math.sqrt(1.92**2-G*G))+.018])}It(p,M,.025,12548500);const v=new Be;v.position.set(.2,.25,.05),r.add(v),Rl(v,.96,1.19,.35,8537517,14131950,.016,1);const T=new Be;v.add(T),Rl(T,.903,1.18,.35,6039421,11957711,.012,1),bt(r,.35,9840535,[.29,.3,.26],[1,.96,1],3,{granular:!0,roughness:.4});for(let F=0;F<46;F++){const B=F*2.39996,G=1-2*(F+.5)/46,W=Math.sqrt(1-G*G),ne=new D(W*Math.cos(B),G,W*Math.sin(B));if(ne.y*Math.sin(.35)+ne.z*Math.cos(.35)>.28)continue;ye(new Oi(.048,.015,6,14),qe(13802712),ne.clone().multiplyScalar(.962).toArray(),null,v).quaternion.setFromUnitVectors(new D(0,0,1),ne)}for(let F=0;F<4;F++){const B=[];for(let G=0;G<=120;G++){const W=G/120*Ye+F*1.51,ne=F*2.4,le=.53+.115*Math.sin((3+F)*W+ne)+.064*Math.cos(11*W-ne)+.035*Math.sin(17*W+ne);B.push([le*Math.cos(W)+.072*Math.cos(9*W+ne),le*Math.sin(W),-.18+.27*Math.sin(3*W+F)+.07*Math.cos(11*W)])}ht(v,B,.013,F%2?12150215:9981359,{roughness:.45,segments:142}),It(v,B.filter((G,W)=>W%5===1),.032,F%2?13274589:8733858,[1,.86,1])}function b(){const F=new Be,B=ae=>.49*ae*ae+.009*Math.cos(ae*14),G=ae=>1+.4*(ae/.54)**2,W=Math.acos(.22),ne=new Pt(1,64,28,0,Ye,W,Math.PI-W);ne.rotateX(Math.PI/2);const le=ne.attributes.position;for(let ae=0;ae<le.count;ae++){const Ae=.54*le.getX(ae),J=G(Ae);le.setXYZ(ae,Ae,.252*le.getY(ae)*J+B(Ae),.307*le.getZ(ae)*J)}ne.computeVertexNormals();const Te=xt(qe(15229732,{roughness:.35,metalness:.035,side:Ft,emissive:12071949,emissiveIntensity:.19}),"tissue");ye(ne,Te,null,null,F);const Ce=Array.from({length:64},(ae,Ae)=>new D().fromBufferAttribute(le,Ae)),be=new wn(Ce,!0);ye(new Vn(be,96,.014,7,!0),qe(16751691,{roughness:.39}),null,null,F);const K=[];for(const ae of[1,-1])for(let Ae=0;Ae<144;Ae++){const J=Math.PI*Ae/144,Z=ae*.495*Math.cos(J),z=.206*Math.sin(J)*G(Z);let _e=0;for(let ve=0;ve<3;ve++){const He=ae*((ve-1)*.264+.066),ze=(Z-He)/(.036+.004*Math.cos(ve+ae));_e+=(1.28+.17*Math.sin(ve*5+ae))*Math.exp(-Math.pow(ze,4))}K.push(new D(Z+.012*_e,B(Z)+ae*z*(1-_e),.051*G(Z)+.012*Math.cos(J*8)))}const ie=new wn(K,!0);ie.arcLengthDivisions=960,ye(new Vn(ie,320,.013,7,!0),qe(16761950,{roughness:.33}),null,null,F);const me=new Fi(1,1,320,6),Ie=[];for(let ae=0;ae<me.attributes.position.count;ae++){const Ae=ie.getPointAt(me.attributes.uv.getX(ae)),J=me.attributes.uv.getY(ae),Z=Math.sqrt(Math.max(0,1-(Ae.x/.54)**2-((Ae.y-B(Ae.x))/(.252*G(Ae.x)))**2));me.attributes.position.setXYZ(ae,Ae.x,Ae.y,Bt.lerp(Ae.z,-.292*Z*G(Ae.x),J)),Ie.push(1-.77*J,.97-.82*J,.74-.57*J)}me.setAttribute("color",new je(Ie,3)),me.computeVertexNormals();const Se=xt(qe(16483116,{roughness:.41,side:Ft}),"tissue");return Se.vertexColors=!0,ye(me,Se,null,null,F),F}const A=b();for(const[F,B,G,W,ne,le]of[[1.31,.84,-.18,-.75,-.51,.81],[1.07,-.66,1.16,.59,-.75,1.11],[-1.41,-.18,.98,-1.02,-.68,1.02]]){const Te=G<0?A:A.clone();Te.userData.representative=G<0,Te.position.set(F,B,G),Te.rotation.set(ne,-.085,W,"ZYX"),Te.scale.setScalar(le),a.add(Te)}const _=[],S=[],E=v.position.clone().add(r.position).sub(o.position),P=18,U=100,R=new D;for(let F=0;F<6;F++){const B=new Pt(1,P,U),G=B.attributes.position,W=[];for(let le=0;le<=U;le++){const Te=le/U,Ce=(Te-.5)*(3.97-.09*F)+.08*Math.sin(F*1.4),be=Math.sin(Math.PI/2*Math.min(1,Math.min(Te,1-Te)*16)),K=.03*Math.sin(6*Ce+.56*F)+.014*Math.cos(11*Ce-.44*F),ie=.063-.127*F-(.351-.018*F)*Math.cos(Ce)+K,me=1.08-.056*F+.046*Math.sin(5*Ce+.84*F),Ie=(.203-.009*F+.033*Math.cos(4*Ce-.76*F))*be;for(let Se=0;Se<=P;Se++){const ae=Ye*(Se/P-.5),Ae=Math.cos(ae),J=Math.sin(ae),Z=me+Ie*Ae;let z=.064+1.035*Z*Math.sin(Ce),_e=-.145+Z*Math.cos(Ce);const ve=ie+(.04+.034*Ae*Ae)*J*be-.077*(Z-me),He=z-E.x,ze=_e-E.z,We=Math.sqrt(Math.max(0,.985**2-(ve-E.y)**2)),Ze=Math.max(1,We/Math.hypot(He,ze));z=E.x+He*Ze,_e=E.z+ze*Ze,G.setXYZ(le*(P+1)+Se,z,ve,_e);const H=Bt.smoothstep(Ae,.46,1),nt=.62+.2*J+.1*Math.cos(3*Ce+2*F);W.push(.014*nt+.064*H,.19*nt+.131*H,.32*nt+.16*H)}}B.computeVertexNormals(),F===0&&R.fromBufferAttribute(G,34*(P+1)+P/2),B.setAttribute("color",new je(W,3));const ne=xt(qe(16777215,{metalness:.05,roughness:.38,emissive:1069937,emissiveIntensity:.19}),"tissue");ne.vertexColors=!0,ye(B,ne,null,null,c);for(let le=0;le<32;le++){const Te=4+Math.floor((le+y())*92/32),Ce=8+Math.floor(y()*8),be=Te*(P+1)+Ce,K=new D().fromBufferAttribute(G,be),ie=new D().fromBufferAttribute(B.attributes.normal,be);_.push(K.addScaledVector(ie,.02).toArray()),S.push(K.addScaledVector(ie,.022).toArray())}}It(c,_,.025,10274509),It(c,S,.016,16764057),t&&d.position.set(.08,.14,.04);const L=[];for(let F=0;F<5;F++){const B=Sl(d,.492-.014*F,.21,.031,F%2?15295778:16351272,[-.424+.019*F,-1.091+F*.098,1.118+.014*F],.095,F*.52),G=B.geometry.attributes.position;for(let W=0;W<G.count;W++){const ne=B.geometry.attributes.uv.getY(W),le=Math.sin(ne*Math.PI),Te=1+.35*(1-le*le),Ce=G.getX(W)*Te,be=G.getZ(W)*Te,K=-Math.cos(ne*Math.PI)*(.024+.026*le*le);G.setXYZ(W,Ce,K+.42*Ce*Ce+.014*Math.sin(Ce*10+be*6+F*.41),be)}B.geometry.computeVertexNormals(),B.rotation.set(-.3,.13,-.153),B.material.transparent=!1,B.material.opacity=1,B.material.roughness=.43,B.updateMatrix();for(const W of[-1,1]){const ne=new D(W*(.54-.014*F),.102,.046*Math.sin(F*2));L.push(ne.applyMatrix4(B.matrix).toArray())}}It(d,L,.038,16749102,[1.1,.94,1]);const C=at(n,"溶酶体","酸性腔室内的水解酶参与分解和回收大分子。");for(const[F,B,G,W,ne]of[[C,-1.045,-.876,1.305,12801982],[n,.33,-1.105,1.25,12605065],[n,.26,-.65,1.28,4958673]]){const le=Qe(F,.14,ne,[B,G,W],{roughness:.28,segments:28,rings:20});xt(le.material,"sugar"),Qe(F,.162,ne,[B,G,W],{glass:!0,opacity:.47,segments:22,rings:16});for(let Te=0;Te<4;Te+=1){const Ce=Te/4*Ye;Qe(F,.022,16770731,[B+Math.cos(Ce)*.07,G+Math.sin(Ce)*.06,W+.123],{glow:.17,segments:6,rings:4})}}const O=[];for(let F=0;F<115;F++){const B=y()*Ye,G=1.38+.47*y();O.push([G*Math.cos(B),G*.88*Math.sin(B),(y()-.5)*1.38])}if(It(m,O,.034,15768464),e.add(n),t){const F=[[r,[-.22,.9,.61],"淡紫色球体是细胞核，双层核膜将核内空间与细胞质隔开。细胞的大部分 DNA 保存在这里。信使 RNA 在核内转录、加工，经核孔进入细胞质后由核糖体翻译。"],[a,A.position.toArray(),"橙色短棒是线粒体。它的内膜向内折叠成嵴，增加了可容纳呼吸链和 ATP 合酶的膜面积。细胞有氧呼吸产生的大部分 ATP 在这里合成。"],[o,R.toArray(),"沿青绿色膜片看，标线指向粗面内质网。附着的核糖体合成分泌蛋白，蛋白质进入内质网后由囊泡送往高尔基体加工、分拣。这些协作的膜性区室属于内膜系统。"]];for(const[B,G,W]of F){const ne=new D(...G).add(B.position);Pe(e,B.name,ne.toArray()),e.userData.labels.at(-1).explanation=W}return bl(e,10.2)}const k=_.reduce((F,B)=>B[2]+B[0]*.35>F[2]+F[0]*.35?B:F);return Pe(e,"真核细胞",[2.85,1.98,0],"EUKARYOTE"),Pe(e,"细胞核",[2.93,.51,-.24],"NUCLEUS"),Pe(e,"线粒体",a.children[1].position.clone().add(n.position).toArray(),"MITOCHONDRION"),Pe(e,"内膜系统",R.add(n.position).toArray(),"ENDOMEMBRANE"),Pe(e,"80S 核糖体",new D(...k).add(n.position).toArray(),"80S RIBOSOME"),bl(e,20.2)}function O1(i,e,t,n,s){const o=[],l=[],c=[],d=new ke,m=s?1:.92;for(let g=0;g<=52;g++){const x=Math.PI*g/52,h=Math.cos(x),p=g===0||g===52,M=p?0:Math.pow(Math.sin(x),.49),y=.733*h,v=Math.exp(-Math.pow((Math.abs(y)-.52)/.205,2)),T=Bt.smoothstep(Math.abs(y),.115,.71),b=.134+.113*T,A=m*(.454+.138*v+.041*T+.022*Math.sin(6*y+e)),_=.095*Math.sin(4.5*y)+.031*Math.sin(7*y+e);for(let S=0;S<(p?1:48);S++){const E=Ye*S/48,P=Math.cos(E),U=Math.sin(E),R=M*P*(1+.45*U*U),L=M*U*(1+.45*P*P),C=i+_+R*(.607+.107*v+.025*Math.cos(7*y+e)),O=Math.cos(10*R+4*y+e),k=Math.sin(9*y+e-4*R)*Math.cos(5*R+1.6*y),F=.024*k+.013*O+.006*Math.sin(23*y-7*R+e),B=.5*(b+A+L*(A-b))+M*F*(.65+.5*L)+.005*R*Math.sin(13*y+e),G=y*(1+.034*Math.cos(e))+M*(.041*R*Math.sin(5*y+e)+.064*L*(.3+h)+.015*k);o.push(B*Math.cos(C),G,B*Math.sin(C));const W=Math.max(0,-L),ne=Math.pow(Math.max(0,R*n),7)*Math.exp(-30*(L+.32)**2),le=1-.49*R*R-.36*W*(1-T);d.copy(t[0]).lerp(t[1],.23+.36*v+.15*h+.08*Math.sin(e)).multiplyScalar(le*(1+.09*O+.13*k)).lerp(t[2],.55*ne+W*(.055+.41*T)),d.toArray(l,l.length)}}const u=o.length/3-1;for(let g=0;g<52;g++)for(let x=0;x<48;x++){const h=(x+1)%48,p=1+48*(g-1),M=p+x,y=p+h;g===0?c.push(0,M+48,y+48):g===51?c.push(M,u,y):c.push(M,M+48,y,y,M+48,y+48)}const f=new Ct;return f.setAttribute("position",new je(o,3)),f.setAttribute("color",new je(l,3)),f.setIndex(c),f.computeVertexNormals(),f}function nh(i,e,t,n=0){const s={violet:[3675231,11367399,14531839],indigo:[1319810,5728237,8513791],blue:[602500,2392528,7466239]}[t].map(c=>new ke(c)),r=new Be;r.name="channel-lumen",i.add(r);const a=e?4:6,o=e?t==="blue"?Math.PI/2:1.25:.72+n*.31,l=xt(new us({vertexColors:!0,roughness:.305,metalness:.036,clearcoat:.71,clearcoatRoughness:.2}),"protein");for(let c=0;c<a;c++){const d=o+(e?c+1.5:c)*Ye/6,m=e?c===0?-1:c===a-1?1:0:0,u=O1(d,c*1.3+n,s,m,e),f=ye(u,l,null,null,r);f.name="pore-subunit-"+c}return r}function B1(){const i=new Be,e=new D(0,0,1),t=[[1,1.73,0],[-1,0,.15],[-.5,.87,-.13],[.5,.87,.12],[1,0,-.16],[.5,-.87,0],[1,-1.73,0],[.5,-2.6,.18],[-.5,-2.6,-.13],[-1,-1.73,.12],[-.5,-.87,-.09],[-2,-1.73,-.16],[-2.5,-2.6,.12],[-2,-3.46,-.1],[-1,-3.46,.16],[-.69,-4.41,-.1],[-1.5,-5,.19],[-2.31,-4.41,.03],[-2.15,-3.35,-1.06],[-.56,-.8,-1.04],[-3.27,-4.67,.11],[-3.76,-4.07,.8],[-3.56,-5.58,-.18],[-4.48,-5.91,.03],[-4.73,-6.81,.36],[-5.67,-7.1,.15],[-5.95,-8.02,.43],[-6.31,-6.44,-.21]].map(([c,d,m])=>new D(c-1,d-1.73,m).applyAxisAngle(e,.54).multiplyScalar(.033)),n=[[0,3],[1,2,3,4,5,10,1],[5,6,7,8,9,10],[9,11,12,13,14,8],[14,15,16,17,13],[13,18],[10,19],[17,20,21],[20,22,23,24,25,26],[25,27]],s=new Tt,r=new D(0,1,0),a=new bn(new Pt(1,12,8),xt(new ui({roughness:.27,metalness:.065}),"sugar"),t.length);a.name="sterol-sites",t.forEach((c,d)=>{s.position.copy(c),s.scale.setScalar(d===0?.03:d===18||d===19?.022:.016),s.updateMatrix(),a.setMatrixAt(d,s.matrix),a.setColorAt(d,new ke(d===0?16770698:d>19?16028942:16758036))});const o=new bn(new st(1,1,1,8,1,!0),new ui({color:14513415,roughness:.32}),n.reduce((c,d)=>c+d.length-1,0)+1);o.name="sterol-bonds";let l=0;for(const c of n)for(let d=1;d<c.length;d++){const m=t[c[d-1]],u=t[c[d]],f=u.clone().sub(m),g=c[d-1]===5&&c[d]===6,x=g?.004:.0098;s.scale.set(x,f.length(),x),s.quaternion.setFromUnitVectors(r,f.normalize());for(const h of g?[-.007,.007]:[0])s.position.lerpVectors(m,u,.5),s.position.z+=h,s.updateMatrix(),o.setMatrixAt(l++,s.matrix)}return i.add(a,o),i}function z1(i){const e=new Be;e.userData.distance=11.2;const t=at(e,"磷脂分子","单件显示一个磷脂：蓝色亲水头和两条疏水尾链。许多磷脂排成双层，头部朝向两侧水相，尾链在膜中央相对。"),n=[[-1.65,.38,.6],[.22,1.09,.7],[1.85,.18,.61],[-.45,-.76,.58],[1.03,-.78,.58]];na(t,{width:6.25,depth:2.35,half:.5,spacing:.255,holes:n,mosaic:!0});const s=at(e,"膜蛋白","蓝紫色跨膜蛋白嵌入双层。这里的通道由多个亚基围成，中央亲水孔贯穿膜的两面。前排紫色通道展示局部剖面，从侧面也能看到孔壁。"),r=at(e,"胆固醇","金色胆固醇插在脂肪酸尾链之间，羟基靠近亲水头部。刚性环系限制局部运动，也能阻碍低温下的紧密排列。"),a=at(e,"糖链","洋红色分支伸向细胞外，连接在蛋白质或脂质上，共同构成糖萼，参与细胞识别。");for(const[m,[u,f]]of n.entries()){const g=new Be;g.position.set(u,0,f),g.userData.representative=m===1,s.add(g),nh(g,m===1,m%2?"violet":"indigo",m)}const o=B1(),l=[[-2.86,1.21,1],[-2.19,1.22,-1],[-1.29,1.21,1],[-.49,1.2,-1],[1.08,1.2,-1],[1.78,1.22,1],[2.73,1.21,-1],[-2.87,-.41,-1],[-2.06,-.58,1],[-1.3,-.52,-1],[.32,-.39,1],[2.68,-.43,1]];for(const[m,[u,f,g]]of l.entries()){const x=m===0?o:o.clone();x.position.set(u,g*.424,f),x.rotation.set(0,.46*Math.sin(1.82*m),.27*Math.cos(2.44*m)+(g<0?Math.PI:0)),x.userData.representative=m===0,r.add(x)}const c=[[-1.94,.626,.61],[-.74,.681,-.99],[1.34,.626,-.56],[2.61,.53,.4],[-2.87,.55,.13]];for(const[m,[u,f,g]]of c.entries()){const x=new Be;x.position.set(u,f,g),x.rotation.y=.22+Math.sin(m*2.17)*.44,x.rotation.z=.26*Math.sin(m*3.6),x.scale.setScalar(.92+.13*Math.cos(m*1.63)),x.userData.representative=m===0,x.userData.anchoredToProtein=m<3,x.userData.anchoredToProtein||(x.userData.explodeY=1.35),a.add(x);const h=[.083,.277,0],p=[[0,0,0],[.005,.15,.02],h,[.15,.408,.03],[.235,.53,.06]];m!==3&&p.push([.27,.674,-.013]);const M=[h,[-.045,.338,.044],[-.168,.43,.082]];m!==4&&M.push([-.238,.56,.11]);const y=[p,M];(m===0||m===3)&&y.push([p[3],[.08,.491,-.077],[.022,.61,-.16]]);for(const v of y){ht(x,v,.026,13193134,{roughness:.32,segments:16});for(const[T,b]of v.slice(1).entries()){const A=b===v.at(-1),_=Qe(x,A?.072:.061,A?14911480:T%2?11809445:14701243,b,{roughness:.218,metalness:.045,segments:20,rings:14,scale:[1,.97+.085*Math.cos(m+T),1]});xt(_.material,"sugar")}}}for(let m=0;m<7;m+=1){const u=Qe(e,.079,16752331,[-1.16+m*.17,-.55,-.12],{glow:.45,segments:8,rings:6});u.userData.explodeY=-1.35}const d=[];for(let m=0;m<7;m+=1){const u=Qe(e,.039,16765806,[-2.25+m*.72,.629,.72],{glow:1,segments:8,rings:6});u.userData.explodeY=1.35,d.push({mesh:u,baseX:u.position.x,phase:m*.7})}return Pe(e,"磷脂双分子层",[-2.7,-.5,1.16],"PHOSPHOLIPID BILAYER"),Pe(e,"整合膜蛋白",[1.85,.53,.24],"INTEGRAL PROTEIN"),Pe(e,"通道蛋白",[.22,.63,1.09],"CHANNEL"),Pe(e,"糖萼",[-1.96,1.04,.6],"GLYCOCALYX"),Pe(e,"胆固醇",[-.49,-.24,1.2],"CHOLESTEROL"),Pe(e,"磷脂酰丝氨酸",[-.18,-.55,-.12],"PS · INNER LEAFLET"),Pe(e,"脂质侧向扩散",[2.07,.63,.72],"LATERAL DIFFUSION"),e.userData.update=m=>{d.forEach(({mesh:u,baseX:f,phase:g},x)=>{u.position.x=f+Math.sin(m*.45+g)*.24,u.position.z=.72+Math.cos(m*.32+g+x)*.1,u.material.emissiveIntensity=.8+Math.sin(m*1.8+x)*.3})},e}const Yn={id:"transport",course:"细胞生物学",chapter:"第四章",section:"第二节",title:"ATP 驱动泵与主动运输",en:"PRIMARY ACTIVE TRANSPORT",pages:"pp. 62–68",duration:"10–15 min",objectives:["区分通道蛋白与 ATP 驱动泵在方向、能量和速度上的差异。","按 E1 → E2 → E1 循环说明 Na⁺/K⁺ 泵的构象变化。","用 3 Na⁺ / 2 K⁺ / 1 ATP 的化学计量解释泵的工作。","预测 ATP 供应或 Na⁺ 梯度改变时，泵速率和膜电位会怎样变化。"],structures:[{id:"membrane",label:"磷脂双分子层",en:"PHOSPHOLIPID BILAYER",tag:"屏障",position:[0,0,0],summary:"疏水尾部构成通透性屏障，亲水头部面向两侧水相。",detail:"离子不能自由穿过疏水核心；膜蛋白为离子提供选择性通路。膜的流动性允许蛋白 lateral diffusion，但不等于离子可以自由通过。",fact:"主动运输的前提，是膜先成为一个“可被泵维持梯度”的屏障。"},{id:"channel",label:"通道蛋白",en:"ION CHANNEL",tag:"被动运输",position:[-1.65,0,.05],summary:"形成亲水孔道，离子顺电化学梯度快速通过。",detail:"通道有选择性，但不直接消耗 ATP。开放状态受门控调节；它只能降低活化能、加快平衡，不能逆梯度建立新的浓度差。",fact:"通道与泵的区别不是“有没有蛋白”，而是“是否直接耦合能量、能否逆梯度”。"},{id:"pump",label:"Na⁺/K⁺ 泵",en:"Na⁺/K⁺-ATPase",tag:"原发性主动运输",position:[1.65,.05,.05],summary:"每水解 1 个 ATP，泵出 3 个 Na⁺、泵入 2 个 K⁺。",detail:"泵在 E1 与 E2 两种构象间循环。E1 对 Na⁺ 亲和力高，磷酸化后转为 E2，对 Na⁺ 亲和力降低、对 K⁺ 亲和力升高；去磷酸化后回到 E1。",fact:"每循环净泵出 1 个正电荷，因此是生电性泵，参与维持膜电位。"},{id:"atp",label:"ATP",en:"ENERGY COUPLING",tag:"能量",position:[1.65,-.75,.35],summary:"ATP 水解为泵的构象循环提供自由能。",detail:"ATP 的 γ-磷酸基转移至泵蛋白，形成磷酸化中间体。这里的能量不是“直接推动离子”，而是改变泵对离子的亲和力和构象。",fact:"ATP 不足时，泵循环停止，Na⁺/K⁺ 梯度会被其他漏通道逐渐耗散。"}],mechanism:{title:"Na⁺/K⁺ 泵的 E1–E2 循环",note:"每一步先看高亮结构，再读一句话解释。示意模型不按真实时间比例。",steps:[{id:"na-bind",title:"3 Na⁺ 从胞质侧结合 E1",body:"E1 构象对 Na⁺ 亲和力高。三个 Na⁺ 从细胞质一侧进入泵的结合位点。",key:"方向：Na⁺ 由内向外；这是逆电化学梯度的主动运输。",highlight:"pump",state:0},{id:"phosphorylation",title:"ATP 磷酸化泵蛋白",body:"ATP 水解，γ-磷酸基转移到泵的催化位点，形成高能磷酸中间体。",key:"能量耦合：磷酸化改变结合位点的亲和力，而不是直接“搬运”离子。",highlight:"atp",state:1},{id:"e2",title:"E1 → E2，3 Na⁺ 释放到胞外",body:"磷酸化驱动构象由 E1 转为 E2。E2 对 Na⁺ 亲和力降低，三个 Na⁺ 释放到细胞外。",key:"化学计量：3 个 Na⁺ 出，形成 outward-facing 状态。",highlight:"pump",state:2},{id:"k-bind",title:"2 K⁺ 从胞外结合 E2",body:"E2 对 K⁺ 亲和力高。两个 K⁺ 从细胞外进入结合位点。",key:"方向：K⁺ 由外向内；与 Na⁺ 的方向相反。",highlight:"pump",state:3},{id:"dephosphorylation",title:"去磷酸化，E2 → E1",body:"K⁺ 结合促进去磷酸化，泵回到 E1 构象，两个 K⁺ 释放到细胞质。循环完成。",key:"净结果：3 Na⁺ 出、2 K⁺ 入、1 ATP 水解，净泵出 1 个正电荷。",highlight:"pump",state:4}]},experiment:{taskId:"atp-depletion",initialConditions:{atp:60,gradient:60,inhibitor:!1},targetConditions:{atp:0,gradient:60,inhibitor:!1},title:"改变条件，预测泵速率",prompt:"相对于初始条件（ATP 60%、Na⁺ 梯度相对充足度 60%、不加抑制剂），把 ATP 调到 0，保持其余条件不变。泵的相对速率会怎样？",predictionOptions:[{id:"unchanged",label:"基本不变：泵不依赖 ATP"},{id:"decrease",label:"下降或停止：ATP 是构象循环的能量来源"},{id:"increase",label:"上升：没有 ATP 时泵转得更快"}],correctPrediction:"decrease",assumptions:["这是相对速率模型，不是分子动力学模拟。","温度、pH、膜电位和其它转运蛋白保持恒定。","Na⁺/K⁺ 梯度用“相对充足度”表示，不计算真实离子浓度。","哇巴因（ouabain）被简化为直接抑制泵循环。"],explanation:"ATP 水解驱动磷酸化与构象循环。ATP 为 0 时，泵不能完成 E1→E2 的循环，主动运输停止；原有 Na⁺/K⁺ 梯度会因漏通道而逐渐下降。",lowAtp:"低 ATP 时，泵仍可能偶发循环，但速率显著降低；梯度维持能力下降。",zeroAtp:"ATP 为 0 时，磷酸化循环停止：泵不能完成 E1→E2，主动运输速率为 0；原有梯度会被漏通道逐渐耗散。",normal:"ATP 与梯度都充足时，泵以较高相对速率运行，维持胞内高 K⁺、胞外高 Na⁺。",inhibited:"哇巴因抑制后，泵速率归零；膜电位和 Na⁺/K⁺ 梯度逐渐失去主动维持。"},exercises:[{type:"identify",prompt:"隐藏标签后，点击模型中的 Na⁺/K⁺ 泵。",answer:"pump",success:"正确。你点到的是 Na⁺/K⁺-ATPase；它每循环水解 1 个 ATP，泵出 3 个 Na⁺、泵入 2 个 K⁺。",failure:"再看一眼：泵位于膜右侧，具有较大的跨膜主体和 ATP 结合位点；通道是左侧的贯穿孔道。"},{type:"ordering",prompt:"把 Na⁺/K⁺ 泵的一个循环排成正确顺序。",steps:[{id:"phosphorylation",label:"ATP 磷酸化泵蛋白"},{id:"k-bind",label:"2 K⁺ 从胞外结合 E2"},{id:"na-bind",label:"3 Na⁺ 从胞质侧结合 E1"},{id:"dephosphorylation",label:"去磷酸化，E2 → E1"},{id:"e2",label:"E1 → E2，3 Na⁺ 释放到胞外"}],answer:["na-bind","phosphorylation","e2","k-bind","dephosphorylation"],success:"顺序正确：Na⁺ 结合 → 磷酸化 → E2 释放 Na⁺ → K⁺ 结合 → 去磷酸化回到 E1。",failure:"顺序还不对。提示：先有 Na⁺ 结合，ATP 才能推动 E1→E2；K⁺ 在 E2 状态结合。"},{type:"analysis",prompt:"用 1 mmol/L 哇巴因处理细胞后，最可能观察到什么？",options:[{id:"a",label:"Na⁺/K⁺ 泵速率上升，胞内 K⁺ 继续增加"},{id:"b",label:"泵被抑制，Na⁺/K⁺ 梯度逐渐下降，膜电位受影响"},{id:"c",label:"通道蛋白立刻关闭，离子完全不能通过膜"}],answer:"b",success:"正确。哇巴因抑制 Na⁺/K⁺ 泵；主动维持的梯度会因漏通道而耗散，生电性泵的贡献也下降。",failure:"哇巴因不是通道阻断剂。它抑制的是泵，因此首先失去的是“逆梯度维持”，不是所有离子通透性。"}],completion:{title:"样板课完成",body:"你已经完成结构辨认、机制观察、条件实验和三项练习。可以回看各阶段巩固理解，也可以重新学习，再检验一次自己的判断。"}};function aa(i){return Yn.structures.find(e=>e.id===i)||null}function ih(i){return!Number.isFinite(i)||i<0||i>100?{id:"pending",label:"待运行",stepSeconds:0}:i===0?{id:"stopped",label:"停止",stepSeconds:0}:i<35?{id:"slow",label:"低速",stepSeconds:2.4}:{id:"fast",label:"较快",stepSeconds:1.2}}function k1(i,e,t,n=!1){const{stepSeconds:s}=ih(t);if(!s||n)return 0;const r=Number.isFinite(e)?Math.max(0,Math.min(e,.05)):0;return(i+r/s)%5}function G1(i){const e=new Be;e.userData.distance=11.4;const t=at(e,"磷脂双层","膜内的疏水区域阻碍离子自由穿过。前排局部剖开，露出后方的离子通道与钠钾泵。");na(t,{width:6.2,depth:1.88,half:.285,transport:!0,spacing:.241,holes:[[-1.65,0,.64],[1.65,0,.54],[-2.62,.55,.14],[-2.2,-.72,.14],[.15,.72,.14],[2.55,-.6,.14]]});for(const[E,P,U]of[[-2.62,.55,5228984],[-2.2,-.72,6674628],[.15,.72,5228984],[2.55,-.6,6674628]]){ki(e,.085,.5,U,[E,-.02,P],[0,0,E*.035],{transparent:!0,opacity:.85});for(let R=0;R<3;R++)Qe(e,.038,6081729,[E+[.04,.07,.015][R],.33+R*.12,P+.03*R],{roughness:.29,segments:10,rings:7});ht(e,[[E,.26,P],[E+.07,.43,P+.02],[E+.015,.58,P+.06]],.012,10223593,{glow:.5})}const n=at(e,"离子通道","蓝色亚基围成亲水孔，浅蓝色窄环标出选择性滤过区。离子沿电化学梯度通过孔道。"),s=nh(n,!0,"blue",1);s.position.x=-1.65,s.scale.set(1.09,.88,1.09),mt(s,.164,.016,8709375,[0,.14,0],[Math.PI/2,0,0],{roughness:.22});for(let E=0;E<6;E++){const P=E*Ye/6;Qe(s,.027,10481663,[Math.cos(P)*.155,.14,Math.sin(P)*.155],{glow:.51,segments:12,rings:8})}const r=new Be;r.position.set(1.65,0,0);const a=bt(r,.33,11883047,[0,.12,0],[1,1.48,.85],3,{roughness:.34,strength:.15});a.name="pump-transmembrane-core";const o=bt(r,.29,14252070,[-.25,-.64,0],[.88,1.25,1],1,{roughness:.34,strength:.16});o.name="pump-cytoplasmic-domain-left";const l=bt(r,.28,16756559,[.27,-.59,0],[1,1.18,1],4,{roughness:.35,strength:.18});l.name="pump-cytoplasmic-domain-right";const c=Qe(r,.16,16770726,[0,-.65,0],{glow:1.8});for(let E=0;E<10;E+=1){const P=E/10*Ye,U=[];for(let L=0;L<=24;L++){const C=L/24,O=P+.19*Math.sin(C*4.9)+.039*Math.sin(5.6*E+6*C),k=C*Ye*4.3+E,F=.329+.045*Math.sin(C*7+E)+.025*Math.cos(k)+.012*Math.cos(22*C-5*E);U.push([Math.cos(O)*F+.025*Math.sin(k),-.49+C*(.91+.08*Math.cos(E*3)),Math.sin(O)*F])}const R=ht(r,U,.097,E%2?14902565:16224042,{roughness:.365,segments:54});if(xt(R.material,"protein"),!(E%2)){const L=U.at(-1),C=P+Ye/10-.2;ht(r,[L,[L[0]*1.06,.51,L[2]*1.03],[.34*Math.cos(C),.53,.34*Math.sin(C)],[.33*Math.cos(C),.31,.33*Math.sin(C)]],.059,16751925,{segments:16})}}bt(r,.22,15437891,[-.17,.49,-.19],[1.29,.94,1.01],2,{roughness:.36}),bt(r,.19,15297059,[.23,.46,.13],[1,.87,.92],3,{roughness:.3}),Qe(r,.055,10354656,[0,-.48,.3],{glow:1.1,segments:8,rings:6}).name="pump-phosphorylation-site",mt(r,.25,.018,16769711,[0,.22,0],[Math.PI/2,0,0],{transparent:!0,opacity:.55});const d=new Be;for(let E=0;E<3;E+=1)Qe(d,.042,16766071,[-.11+E*.11,-.66+Math.sin(E*1.7)*.025,.02],{glow:1.1,segments:7,rings:5});mt(d,.09,.012,16770726,[0,-.7,0],[Math.PI/2,0,0],{glow:.7,transparent:!0,opacity:.8}),r.add(d),e.add(r),r.userData.dissection={title:"钠钾泵",note:"泵利用 ATP 改变构象，每循环运出三个钠离子、运入两个钾离子。"};const m=[],u=[7919871,16765580,11707135],f=fn(77);for(let E=0;E<18;E+=1){const P=E<4,U=P?-1.65:-2.8+f()*5.6,R=P?1.7-E*.85:(E%2?1:-1)*(.86+f()*.81),L=P?0:-.74+f()*1.48,C=Qe(e,.076,P?6479871:u[E%3],[U,R,L],{glow:.48,segments:22,rings:16});xt(C.material,"sugar"),C.name=P?"permeating-ion-"+E:"solvent-ion-"+E,m.push({mesh:C,x:U,y:R,z:L,phase:f()*Ye,speed:.3+f()*.6})}const g={active:!1,step:0,atp:1,gradient:1,inhibitor:!1,experimentRate:null,phase:0},x=new Be;x.visible=!1,e.add(x);const h=[[1.35,-.72,.2],[1.62,-.92,-.16],[1.92,-.72,.3]].map(E=>new D(...E)),p=[[1.5,-.38,.15],[1.65,-.5,-.1],[1.82,-.38,.22]].map(E=>new D(...E)),M=[[1.3,.75,.1],[1.62,.9,-.12],[1.94,.76,.25]].map(E=>new D(...E)),y=[[1.42,.86,.22],[1.86,.74,-.1]].map(E=>new D(...E)),v=[[1.54,.35,.15],[1.78,.28,-.08]].map(E=>new D(...E)),T=[[1.4,-.55,.18],[1.82,-.72,-.12]].map(E=>new D(...E)),b=[];for(let E=0;E<3;E+=1){const P=Qe(x,.075,7919871,h[E].toArray(),{glow:1.45,segments:10,rings:8});b.push({mesh:P,target:h[E].clone()})}for(let E=0;E<2;E+=1){const P=Qe(x,.08,16765580,y[E].toArray(),{glow:1.35,segments:10,rings:8});b.push({mesh:P,target:y[E].clone()})}const A=Qe(x,.12,16764786,[1.65,-.82,.35],{glow:1.8,segments:12,rings:8});function _(E){const P=E<=0?h:E===1?p:M,U=E<=2?y:E===3?v:T;P.forEach((R,L)=>b[L].target.copy(R)),U.forEach((R,L)=>b[3+L].target.copy(R)),A.visible=E<=1,A.position.set(E<=0?1.65:1.52,E<=0?-.82:-.42,.35)}_(0),e.userData.picks={membrane:{...aa("membrane"),position:new D(0,0,0)},channel:{...aa("channel"),position:new D(-1.65,0,.05)},pump:{...aa("pump"),position:new D(1.65,.05,.05)},atp:{...aa("atp"),position:new D(1.65,-.75,.35)}};function S(E,P,U){const R=new Wt(E,new Vt({transparent:!0,opacity:0,depthWrite:!1}));return R.position.set(...P),R.userData.pick=e.userData.picks[U],e.add(R),R}return S(new En(6.4,.28,2.5),[0,0,0],"membrane"),S(new Pt(.7,10,8),[-1.65,0,.05],"channel"),S(new Pt(.82,10,8),[1.65,.08,.05],"pump"),S(new Pt(.26,10,8),[1.65,-.82,.35],"atp"),e.userData.applyLesson=(E={})=>{g.active=!!E.active,g.step=E.step!==void 0&&Number.isInteger(E.step)?Math.max(0,Math.min(4,E.step)):0,g.experimentRate=E.experimentRate!=null&&Number.isFinite(E.experimentRate)?E.experimentRate:null,g.phase=0,x.visible=g.active,m.forEach(P=>{P.mesh.visible=!g.active}),_(g.step)},e.userData.applyExperiment=(E={})=>{g.atp=E.atp!=null&&Number.isFinite(E.atp)?Math.max(0,Math.min(1,E.atp)):1,g.gradient=E.gradient!=null&&Number.isFinite(E.gradient)?Math.max(0,Math.min(1,E.gradient)):1,g.inhibitor=!!E.inhibitor,c.material.emissiveIntensity=g.inhibitor?.15:1.2+g.atp*1.4,c.visible=g.atp>0&&!g.inhibitor,d.visible=c.visible},e.userData.update=(E,P=0,{reducedMotion:U=!1}={})=>{if(g.active&&g.experimentRate!==null){g.phase=k1(g.phase,P,g.experimentRate,U);const R=Math.floor(g.phase);R!==g.step&&(R===0&&(_(0),b.forEach(({mesh:L,target:C})=>L.position.copy(C))),g.step=R,_(R))}if(!g.active)m.forEach((R,L)=>{const C=E*R.speed+R.phase;if(L<4){const O=1.7-(E*.425+L*.85)%3.4,k=.014+.23*Bt.smoothstep(Math.abs(O),.62,1.7);R.mesh.position.set(R.x+k*Math.sin(C),O,k*Math.cos(C))}else R.mesh.position.set(R.x+.09*Math.sin(C),R.y+.12*Math.cos(C),R.z+.11*Math.cos(2*C));R.mesh.material.emissiveIntensity=.49+Math.sin(E*2+L)*.16}),o.rotation.z=-.35+Math.sin(E*.9)*.08,l.rotation.z=.35-Math.sin(E*.9)*.08;else{const R=U?1:1-Math.exp(-7*P);b.forEach(({mesh:C,target:O})=>C.position.lerp(O,R));const L=g.step===1||g.step===2?.52:g.step===3?.18:-.35;o.rotation.z+=(-L-o.rotation.z)*R,l.rotation.z+=(L-l.rotation.z)*R,A.material.emissiveIntensity=U||g.experimentRate===0?1.2:1.2+Math.sin(E*2.1)*.45,A.visible=g.step<=1&&g.atp>0&&!g.inhibitor}a.material.emissiveIntensity=.3+(g.active?.25:0)},Pe(e,"通道蛋白",[-1.91,.43,.23],"CHANNEL"),Pe(e,"Na⁺/K⁺ 泵",[1.51,.56,-.04],"P-TYPE PUMP"),Pe(e,"3 Na⁺ 出",[2.04,.81,.25],"3 Na⁺ OUT"),Pe(e,"2 K⁺ 入",[2.09,-.92,.25],"2 K⁺ IN"),Pe(e,"1 ATP",[1.65,-.65,.07],"ENERGY"),Pe(e,"膜电位",[2.86,-.29,.94],"MEMBRANE POTENTIAL"),Pe(e,"细胞外",[-2.9,1.55,.1],"EXTRACELLULAR"),Pe(e,"细胞质",[-2.9,-1.6,.1],"CYTOPLASM"),e}function Cl(i,e,t){const n=t?1.13-e*.045:1.02-e*.026,s=e*.84,r=(f,g,x)=>{const h=f*f+x*x,p=Math.sin(6*f+s)*Math.cos(7*x-s)+.47*Math.cos(14*x-8*f+s),M=1+h*(.072*p+.05*Math.sin(4*x+s)),y=(t?.36:.16)*(f*f+.31*x*x)+.049*Math.sin(f*4+x*2+s)+.024*p+.075*f*Math.cos(s*.6),v=g*(.04+h*h*h*(.205+.037*p));return[n*f*M,y+v,.77*x*M+.19*f*f]},a=new Pt(1,92,36),o=a.attributes.position,l=[],c=new ke(t?11021588:1066612),d=new ke(t?15890460:2208439);for(let f=0;f<o.count;f++){const g=o.getX(f),x=o.getY(f),h=o.getZ(f),[p,M,y]=r(g,x,h);o.setXYZ(f,p,M,y);const v=Math.pow(1-x*x,3),T=t?e===0:e===3,b=c.clone().lerp(d,v*(.83+.15*Math.sin(8*g+h*4+s)));b.multiplyScalar((T?.91:.51+.52*v)*(1+.17*x+.08*Math.cos(g*11-h*8+s))),l.push(...b.toArray())}a.setAttribute("color",new je(l,3)),a.computeVertexNormals();const m=qe(16777215,{roughness:.37,metalness:.045});m.vertexColors=!0,xt(m,"tissue");const u=ye(a,m,t?[.2+e*.055,.55-e*.27,0]:[-2.38,-.34+e*.31,0],null,i);if(u.name=t?"golgi-cisterna":"er-cisterna",t)for(const f of[-.63,.37,2.58]){const g=f+.34*Math.sin(s*2+f),x=Math.cos(g),h=Math.sin(g),p=r(x,0,h),M=.5+.5*Math.cos(s*3+f*2),y=.053+.045*M,v=r(x*.91,.21,h*.91),T=[p[0]+x*y,p[1]+.048*M,p[2]+h*y];ht(u,[v,p,T],.032+.018*(1-M),14570777,{segments:8,metalness:.02});const b=Qe(u,y,15562526,T,{segments:16,rings:10,metalness:.035});xt(b.material,"sugar")}else{const f=fn(244+e),g=[],x=[];for(let h=0;h<50;h++){const p=h*2.4+s+(f()-.5)*.082,M=Math.sqrt((h+.4)/50)*.91,[y,v,T]=r(M*Math.cos(p),Math.sqrt(1-M*M),M*Math.sin(p));g.push([y,v+.04,T]),x.push([y+.016,v+.093,T+f()*.028])}It(u,g,.049,6703268,[1,.9,1],"bound-ribosome-large"),It(u,x,.036,13535706,[1,.82,.9],"bound-ribosome-small")}return(f,g)=>new D().fromArray(r(f,-Math.sqrt(1-f*f-g*g),g)).add(u.position).toArray()}function H1(i){const e=new Be;e.userData.distance=12.6;const t=at(e,"内质网","成片的内质网膜参与新生蛋白质的折叠。"),n=Cl(t,0,!1);for(let x=1;x<4;x++)Cl(t,x,!1);const s=[];for(let x=0;x<4;x++){const h=-.45+.32*x,p=[n(-.54,h),[-3.13,-.56,h],[-2.98,-.85,h],[-2.62,-.83,h],[-2.24,-.93,h],[-1.86,-.71,h],n(.53,h)];p.slice(1,-1).forEach((y,v)=>{y[0]+=.13*Math.cos(2.75*x+v),y[1]+=.14*Math.sin(2.23*v+x*1.6),y[2]+=.089*Math.sin(x*2+v)});const M=ht(t,p,.066,1346205,{segments:65,metalness:.035});xt(M.material,"tissue"),s.push(p)}for(let x=0;x<3;x++)for(const h of x===1?[1,3,5]:[2,4]){const p=s[x][h],M=s[x+1][h],y=[(p[0]+M[0])*.5+.058,(p[1]+M[1])*.5-.062,(p[2]+M[2])*.5],v=ht(t,[p,y,M],.058,1477273,{segments:16,metalness:.035});xt(v.material,"tissue")}const r=at(e,"高尔基体","弯曲膜囊组成具有方向性的加工和分选系统。");for(let x=0;x<5;x++)Cl(r,x,!0);const a=new wn([new D(-1.58,.65,.17),new D(-1.03,1.02,.27),new D(-.5,.92,.57),new D(.5,-.42,.81),new D(1.49,-.63,.38),new D(2.11,-.15,.24)]),o=Array.from({length:7},(x,h)=>{const p=Qe(e,.152,6020814,[0,0,0],{glass:!0,opacity:.56,segments:20,rings:14});p.material.emissive.set(1127473),xt(p.material,"head");const M=[];for(let v=0;v<30;v++){const T=-.98+v*.054,b=.153*Math.sqrt(1-T*T);M.push([b*Math.cos(v*2.4),.153*T,b*Math.sin(v*2.4)])}const y=It(p,M,.019,10215131,[1.25,.98,1],"vesicle-coat");xt(y.material,"sugar");for(let v=0;v<4;v++)Qe(p,.048,16759651,[Math.cos(v*2.4)*.06,Math.sin(v*2.4)*.06,.035*(v-1.5)],{segments:8,rings:6});return{mesh:p,offset:h/7}}),l=at(e,"溶酶体","膜包围的酸性腔室容纳水解酶。");l.position.set(2.56,.05,.1);const c=bt(l,.89,9979326,[0,0,0],[1,.98,1],2,{glass:!0,opacity:.32,strength:.048});c.material.roughness=.19,c.material.opacity=.28,c.material.vertexColors=!0;const d=c.geometry.attributes.position,m=[];for(let x=0;x<d.count;x++){const h=.5+.5*Math.sin(7*d.getY(x)+4*d.getX(x))*Math.cos(6*d.getZ(x));m.push(.39+.6*h,.33+.48*h,.68+.3*h)}c.geometry.setAttribute("color",new je(m,3)),xt(c.material,"head");const u=fn(146),f=[];for(let x=0;x<76;x++){const h=u()*Ye,p=2*u()-1,M=.7*Math.cbrt(u()),y=M*Math.sqrt(1-p*p),v=[Math.cos(h)*y,M*p,Math.sin(h)*y];if(x<7){const T=bt(l,.12+u()*.065,x%2?14901674:7419315,v,[1,.83,1.1],x,{strength:.24});T.rotation.set(x*1.35,x*.78,x*.52),bt(T,.092,x%2?11809921:11229663,[-.08,.064,.064],[1.21,.68,1],x+3,{strength:.19})}else f.push(v)}const g=It(l,f,.046,16758615,[1,.85,.82],"hydrolases");xt(g.material,"sugar");for(const[x,h,p]of[[1.64,-.86,.68],[2.05,-1,.35]])ye(new Pt(.2,20,14),Zt(8581100,.3),[x,h,p],null,e),ye(new Pt(.235,20,14),Zt(6008503,.2),[x,h,p],null,e),bt(e,.119,14845275,[x,h,p],[1,.8,.9],3,{strength:.24});return e.userData.update=x=>{o.forEach(({mesh:h,offset:p})=>{const M=(p+x*.035)%1;h.position.copy(a.getPoint(M)),h.material.color.set(M<.4?4248783:16750400),h.material.emissiveIntensity=.4+.24*Math.sin(x*2.5+p*8),h.rotation.y=x*.55+p*5})},e.userData.update(0),Pe(e,"内质网",[-2.7,1.45,.2],"ENDOPLASMIC RETICULUM"),Pe(e,"高尔基体",[.35,1.25,.1],"GOLGI APPARATUS"),Pe(e,"顺面 / 反面",[.35,1.78,.1],"CIS / TRANS"),Pe(e,"转运膜泡",[.95,-.95,.5],"TRANSPORT VESICLE"),Pe(e,"COPI / COPII",[1.45,-.38,.55],"COATOMER"),Pe(e,"溶酶体",[2.65,-.95,.2],"LYSOSOME"),e}function sh(i,e){const t=[];for(const s of[!0,!1]){const r=s?1:.91,a=new Pt(1,96,50,0,Ye,1.15,Math.PI-1.15);a.rotateX(Math.PI/2);const o=a.attributes.position,l=[],c=[];for(let u=0;u<o.count;u++){const f=o.getX(u),g=o.getY(u),x=o.getZ(u),h=Math.sin(f*14+g*13)*Math.cos(g*11-x*9)+.35*Math.sin(f*30-x*27),p=1+.011*h+.017*Math.sin(f*6-x*3)*Math.cos(g*5)+(s?.005:-.005)*Math.sin(18*g-8*x+7*f),M=e?1.97:1.28*(1+.26*g*g),y=f*M*p+(e?.12*g:.3*g*g-.09),v=g*p*(e?1.56:2.13),T=x*p*(e?1.2:1.13);o.setXYZ(u,y*r,v*r,T*r),!s&&!e&&T>.13&&t.push(new D(y*r,v*r,T*r)),u<=96&&l.push([y*r,v*r,T*r]);const b=new ke(e?s?1345625:811592:s?12862496:9775130),A=Bt.smoothstep(x,.29,.41);b.lerp(new ke(e?3911281:16739360),A*.42),b.multiplyScalar(.89+h*.14+.38*x),c.push(...b.toArray())}a.setAttribute("color",new je(c,3)),a.computeVertexNormals();const d=xt(qe(16777215,{roughness:.34,metalness:.03,side:Ft}),"tissue");d.vertexColors=!0,ye(a,d,null,null,i).name=s?"outer-envelope":"inner-envelope";const m=ht(i,l,s?.031:.024,e?s?6670203:2794614:s?16747070:15094048,{segments:150,metalness:.03,roughness:.38});xt(m.material,"tissue")}return t}function V1(i){const e=new Be;e.userData.distance=12;const t=new Be;t.position.set(-2.25,.1,0);const n=sh(t,!1),s=at(t,"线粒体嵴","内膜的折叠扩展了呼吸链与 ATP 合酶所在的表面。"),r=[],a=new D;for(let R=0;R<7;R++){const L=R%2?1:-1,C=(R-3)*.425+.013*Math.sin(R*1.96),O=.83-.124*Math.abs(C)+.074*Math.sin(R*2.13+.35),k=.155*L+.09*C*C,F=Sl(s,O,.625,.103,15492888,[k,C,-.08],.062,R*.5);F.name="crista-membrane",F.rotation.z=L*(.109+.031*Math.sin(R*1.6)),F.rotation.x=.11+.093*Math.cos(R*2.44),F.material.transparent=!1,F.material.opacity=1,F.material.roughness=.39;const B=F.geometry.attributes.position,G=new D(L*1.09,C+.15,.245),W=n.reduce((ae,Ae)=>Ae.distanceToSquared(G)<ae.distanceToSquared(G)?Ae:ae),ne=410+(L>0?20:0),le=new D().fromBufferAttribute(B,ne),Te=W.clone().sub(F.position).applyQuaternion(F.quaternion.clone().invert()).sub(le),Ce=[];for(let ae=0;ae<B.count;ae++){const Ae=Bt.smoothstep(B.getX(ae)/le.x,.16,1),J=B.getX(ae)/O,Z=B.getZ(ae)/.625,z=(.054*Math.sin(3.1*J-R*.8)+.034*Math.sin(5*Z+3*J+R))*(1-Ae),_e=Math.floor(ae/41),ve=.043*Math.sin((10-_e)*.36)*(J*J+Z*Z),He=.06*Math.sin(8*J+R*1.72)*Math.cos(5*Z+R)*(1-Ae);B.setXYZ(ae,B.getX(ae)+Te.x*Ae,B.getY(ae)+Te.y*Ae+z+ve,B.getZ(ae)+Te.z*Ae+Z*He);const ze=.57+.15*Math.cos(_e*.23)+.26*Z-.18*Ae+.08*Math.sin(J*7+R);Ce.push(ze,ze*(.76+.16*Z),ze*.74)}F.geometry.setAttribute("color",new je(Ce,3)),F.material.vertexColors=!0;const be=F.geometry.index.array,K=[];for(let ae=0;ae<be.length;ae+=3){const Ae=[be[ae],be[ae+1],be[ae+2]];Ae.every(J=>J>=287&&J<574&&J%41>=4&&J%41<=16)||K.push(...Ae)}F.geometry.setIndex(K),F.geometry.computeVertexNormals();const ie=qe(7478029,{side:nn,roughness:.55,metalness:.015});ie.vertexColors=!0,ye(F.geometry,xt(ie,"tissue"),null,null,F);const me=[],Ie=(ae,Ae)=>new D().fromBufferAttribute(B,ae*41+Ae);for(let ae=4;ae<=16;ae++){const Ae=Ie(7,ae);if(me.push(Ae.toArray()),R===4&&ae===14&&a.copy(Ae).applyQuaternion(F.quaternion).add(F.position),ae%2===0&&(R!==4||ae<12)){const J=Ae.applyQuaternion(F.quaternion).add(F.position);for(const Z of[-.029,.029])r.push([J.x+Z,J.y+.049,J.z])}}for(let ae=8;ae<13;ae++)me.push(Ie(ae,16).toArray());for(let ae=16;ae>=4;ae--)me.push(Ie(13,ae).toArray());for(let ae=12;ae>=7;ae--)me.push(Ie(ae,4).toArray());const Se=ht(F,me,.018,16749097,{segments:90,roughness:.37,metalness:.04});xt(Se.material,"tissue"),Se.name="crista-cut-edge"}It(s,r.map(([R,L,C])=>[R,L-.024,C]),.016,15177517,[.9,1.95,.9],"crista-ridge-stalks");const o=It(s,r,.026,16762214,[1,1.15,1],"crista-ridge-complexes");xt(o.material,"sugar");const l=fn(232),c=Array.from({length:64},()=>{const R=2.9*l()-1.45;return[(l()-.5)*1.6*Math.sqrt(1-R*R/3),R,l()*.45-.1]});It(t,c,.037,9628113,[1,.9,1],"matrix-granules");const d=[];for(let R=0;R<=36;R++){const L=R/36*Ye;d.push([-.21+.36*Math.cos(L)+.06*Math.sin(3*L),-.74+.102*Math.sin(2*L)+.042*Math.sin(L),.49+.097*Math.sin(L)+.04*Math.cos(3*L)])}ht(t,d,.018,5819323,{segments:76}),e.add(t);const m=new Be;m.position.copy(a),m.rotation.set(.62,-.16,-.16),mt(m,.2,.03,7861730,[0,0,0],[Math.PI/2,0,0],{glow:.9,transparent:!0,opacity:.82}),mt(m,.12,.018,16765326,[0,0,0],[Math.PI/2,0,0],{glow:.65,transparent:!0,opacity:.75}),ye(new st(.045,.045,.2,12),qe(12910578,{metalness:.25,emissive:2322276,emissiveIntensity:.5}),[0,.14,0],null,m);const u=new Be;u.name="atp-synthase-fixed-head",u.position.y=.3;const f=ki(m,.038,.26,14282191,[0,.18,0],[.1,0,.15],{metalness:.02});f.name="atp-synthase-rotating-shaft",ht(m,[[.19,0,0],[.23,.23,0],[.13,.37,0]],.018,11390390);for(let R=0;R<6;R++){const L=R/6*Ye;bt(u,.075,R%2?5292241:4357039,[Math.cos(L)*.11,0,Math.sin(L)*.11],[.85,1.1,.85],R)}mt(u,.14,.028,16761461,[0,0,0],[Math.PI/2,0,0],{glow:.8,transparent:!0,opacity:.8}),m.userData.dissection={title:"ATP 合酶",note:"质子沿电化学梯度流动，驱动 ATP 合成。"};const g=[];for(let R=0;R<3;R+=1){const L=R/3*Ye;Qe(u,.04,16769188,[Math.cos(L)*.13,0,Math.sin(L)*.13],{glow:1.1,segments:8,rings:6});const C=Qe(u,.032,9435135,[Math.cos(L)*.19,0,Math.sin(L)*.19],{glow:.9,segments:7,rings:5});g.push({mesh:C,phase:R/3})}m.add(u),ye(new st(.08,.11,.08,16),qe(16765071,{metalness:.3,emissive:9063448,emissiveIntensity:.5}),[0,.38,0],null,m),t.add(m);const x=[],h=[];for(let R=0;R<6;R+=1){const L=Qe(m,.03,7072506,[.12,0,.1],{glow:1,segments:8,rings:6});x.push({mesh:L,phase:R/6})}for(let R=0;R<4;R+=1){const L=Qe(m,.052,16755763,[0,.31,.09],{glow:1.2,segments:10,rings:7});h.push({mesh:L,phase:R/4})}Pe(e,"ATP 合酶",[-1.5,1.2,.85],"ATP SYNTHASE"),Pe(e,"H⁺ 回流",[-1.45,.28,.82],"H⁺ FLOW"),Pe(e,"F₁ 中央轴旋转",[-.72,1.02,.8],"F₁ · CENTRAL SHAFT"),Pe(e,"ADP + Pi → ATP",[-1.15,-1.12,.72],"ATP SYNTHESIS");const p=new Be;p.position.set(2.15,.05,0),sh(p,!0),p.rotation.x=.18;const M=at(p,"基粒","类囊体层层堆叠，膜上有参与光反应的蛋白质。"),y=[[-1.01,-.48,-.04,6],[.02,-.78,.32,8],[1.04,-.53,.04,6],[-.51,.1,-.52,5],[.56,.27,-.55,5]],v=[],T=[],b=[[0,-.048],[.55,-.049],[.83,-.055],[.941,-.05],[.986,-.036],[1,0],[.986,.036],[.941,.05],[.83,.055],[.55,.049],[0,.048]].map(([R,L])=>new pe(R,L)),A=xt(qe(16777215,{roughness:.4,metalness:.04}),"tissue");A.vertexColors=!0;const _=new ke(944446),S=new ke(8111153);for(const[R,L,C,O]of y){const k=[];T.push(k);for(let F=0;F<O;F++){const B=L+F*.151,G=.39+Math.sin(F*.8+R)*.033,W=new ln(b,44),ne=W.attributes.position,le=[],Te=.126*Math.cos(1.6*R),Ce=.088*Math.sin(R*1.9),be=(me,Ie)=>Te*me+Ce*Ie+.015*Math.sin(6*me-4*Ie+R)+.011*Math.cos(9*Ie+5*me+R);for(let me=0;me<ne.count;me++){const Ie=ne.getX(me),Se=ne.getZ(me),ae=ne.getY(me),Ae=1+.046*Math.sin(4*Ie+3*Se+R)*Math.cos(Se*6+F*.54)+.018*Math.cos(9*Se-7*Ie+F*.69),J=Ie*G*Ae,Z=Se*.373*Ae;ne.setXYZ(me,J,ae+be(J,Z),Z);const z=1-Math.abs(ae)/.055,_e=F===O-1&&ae>0,ve=_.clone().lerp(S,.75*z+.08);ve.multiplyScalar((_e?1:.49+.32*z)*(1+.13*Math.sin(5*Ie+2*Se+F*.87+R)+ae*4)*(C<-.25?.66:1)),le.push(...ve.toArray())}W.setAttribute("color",new je(le,3)),W.computeVertexNormals();const K=R+.037*Math.sin(F*.73+R);k.push({x:K,y:B,z:C,width:G,bend:be});const ie=ye(W,A,[K,B,C],null,M);ie.name="thylakoid-sac";for(let me=0;me<(F===O-1?24:11);me++){const Ie=me*2.4+F*.77+R,Se=Math.sqrt((me+.35)/(F===O-1?24:11))*.93,ae=Math.cos(Ie)*G*Se,Ae=Math.sin(Ie)*.373*Se;v.push([K+ae,B+be(ae,Ae)+.055,C+Ae])}}}It(M,v,.019,9815862,[1.38,.77,.87],"photosystem-complexes");function E(R,L){const C=L.x-R.x,O=L.z-R.z,k=.8/Math.hypot(C/R.width,O/.373),F=C*k,B=O*k;return new D(R.x+F,R.y+R.bend(F,B),R.z+B)}for(const[R,L,C,O]of[[0,1,0,2],[0,1,3,5],[1,2,2,1],[1,2,6,4],[3,4,2,1],[3,0,1,4],[3,1,1,6],[4,2,0,4]]){const k=T[R][C],F=T[L][O],B=E(k,F),G=E(F,k),W=G.clone().sub(B),ne=Sl(M,W.length()/2,.149,.034,4562528,B.clone().lerp(G,.5).toArray(),0,R),le=ne.geometry.attributes.position;for(let Te=0;Te<le.count;Te++){const Ce=2*le.getX(Te)/W.length();le.setY(Te,le.getY(Te)+.026*(1-Ce*Ce)*Math.sin(2*Ce+R+C))}ne.geometry.computeVertexNormals(),ne.material.transparent=!1,ne.material.opacity=1,ne.rotation.order="YXZ",ne.rotation.y=-Math.atan2(W.z,W.x),ne.rotation.z=Math.atan2(W.y,Math.hypot(W.x,W.z)),ne.name="stroma-lamella"}const P=[];for(let R=0;R<=38;R++){const L=R*Ye/38;P.push([-.36+.43*Math.cos(L)+.084*Math.cos(3*L),.79+.128*Math.sin(L)+.06*Math.sin(3*L),.2+.19*Math.sin(2*L)+.065*Math.cos(L)])}ht(p,P,.017,10148490,{segments:80}),bt(p,.24,15914392,[.68,-.74,.23],[1.36,.67,.84],6,{strength:.058});const U=Array.from({length:95},()=>{const R=Ye*l(),L=.75+.25*l();return[Math.cos(R)*1.39*L,Math.sin(R)*1.15*L,(l()-.5)*.75]});return It(p,U,.024,9687411,[1,1,1],"stroma-granules"),e.add(p),e.userData.update=R=>{t.rotation.z=Math.sin(R*.25)*.03,p.rotation.y=Math.sin(R*.22)*.08,f.rotation.y=R*1.7,g.forEach(({mesh:L,phase:C})=>{L.material.emissiveIntensity=.6+Math.sin(R*3+C*Ye)*.55,L.scale.setScalar(.85+Math.sin(R*3+C*Ye)*.25)}),x.forEach(({mesh:L,phase:C})=>{const O=((R*.26+C)%1+1)%1;L.position.set(.105+.13*O*O,-.12+.35*O,.09+.12*O*O),L.scale.setScalar(.65+Math.sin(O*Math.PI)*.5)}),h.forEach(({mesh:L,phase:C})=>{const O=((R*.34+C)%1+1)%1;L.position.set(-.04-.34*O,.34+.36*O,.09+.09*O),L.scale.setScalar(.7+Math.sin(O*Math.PI)*.45),L.material.opacity=.35+Math.sin(O*Math.PI)*.6})},e.userData.update(0),Pe(e,"线粒体",[-2.25,1.85,.2],"MITOCHONDRION"),Pe(e,"嵴",[-2.55,.82,.55],"CRISTAE"),Pe(e,"叶绿体",[2.15,2.25,.2],"CHLOROPLAST"),Pe(e,"类囊体 / 基粒",[2.8,-.9,.6],"THYLAKOID / GRANA"),e}function rh(i){const e=new Pt(1,18,13),t=e.attributes.position,n=[],s=a=>Math.sign(a)*Math.abs(a)**.76,r=i?1:-1;for(let a=0;a<t.count;a++){const o=t.getX(a),l=t.getY(a),c=t.getZ(a),d=Math.exp(-24*(o+.28*c-.16*r)**2)*Math.max(0,l),m=Math.exp(-6*((o-.34*r)**2+(l-.24)**2)),u=.064*Math.sin(4*o+r)*Math.cos(5*c-l*3)+.044*Math.sin(7*o-3*l)*Math.cos(c*6+r);t.setXYZ(a,.086*s(o)*(1+.55*u),.085*s(l)*(1-.31*d+u+.09*m)+o*c*.011,.077*s(c)*(1+u+.12*m)+.009*l*r);const f=1-.34*d+.13*l+.24*m+.35*u;n.push(f,f,f)}return e.setAttribute("color",new je(n,3)),e.computeVertexNormals(),e}function W1(i){const e=new Be;e.userData.distance=12.2;const t=at(e,"微丝","两股肌动蛋白丝缠绕，可参与细胞运动。");for(let h=0;h<2;h++){const p=[],M=[];for(let v=0;v<36;v++){const T=(v+h*.5)/35.5,b=T*Ye*2.8+h*Math.PI,A=1.21+.15*Math.cos(T*Ye);p.push([-3+6*T,A+.1*Math.cos(b),.1*Math.sin(b)]),M.push([-3+6*T+.052,A+.141*Math.cos(b+.46),.141*Math.sin(b+.46)])}const y=It(t,p,.113,h?757639:6282185,[1,.94,1],"actin-strand-"+h);y.material.roughness=.32,It(t,M,.072,h?4045471:9563861,[.96,.81,1],"actin-domains-"+h)}const n=at(e,"微管","微管蛋白原纤丝围成中空管壁。"),s=[],r=[],a=[],o=[rh(!1),rh(!0)],c=[1926587,8116477].map(h=>{const p=qe(h,{metalness:.03,roughness:.39});return p.vertexColors=!0,xt(p,"protein")});for(let h=0;h<13;h++){const p=Ye*h/13,M=Math.cos(p),y=Math.sin(p);for(let v=0;v<18;v++)(v%2?r:s).push([-2.92+v*.165+h*.004,-.55+M*.3,y*.3]);for(let v=0;v<8;v++){const T=new Be;T.name="plus-end-dimer-"+h+"-"+v,n.add(T);for(let b=0;b<2;b++)ye(o[b],c[b],[b*.165,0,0],[p,0,0],T);a.push({pair:T,row:v,strand:h,angle:p,x:.05+v*.33+h*.004,y:M,z:y})}}[s,r].forEach((h,p)=>{const M=new bn(o[p],c[p],h.length);M.name=p?"beta-tubulin":"alpha-tubulin";const y=new vt;h.forEach(([v,T,b],A)=>{y.makeRotationX(Math.atan2(b,T+.55)),y.setPosition(v,T,b),M.setMatrixAt(A,y)}),n.add(M)});const d=mt(n,.36,.025,5109976,[0,-.55,0],[0,Math.PI/2,0],{glow:.6});d.name="GTP-cap-indicator";function m(h){const p=Bt.smoothstep;for(const{pair:M,row:y,strand:v,angle:T,x:b,y:A,z:_}of a){const S=.65*y+v%5*.14,E=9+(7-y)*.49+v%5*.11,P=1-p(h,S,S+1.15),U=p(h,E,E+1.03),R=P+U,L=Math.sin(U*Math.PI),C=.535+.093*Math.sin(2.1*y+v),O=T+.19*R*Math.sin(2.37*y+v);M.position.set(b+R*(.48+.48*Math.cos(y+v)),-.55+Math.cos(O)*(.3+R*C),Math.sin(O)*(.3+R*C*1.65)),M.quaternion.setFromAxisAngle(new D(0,-_,A),L*1.35+R*.63*Math.sin(T+y))}d.position.x=.02+2.56*p(h,0,6.5),d.scale.setScalar(1-.99999*p(h,7,9))}e.userData.protofilaments=13;const u=at(e,"中间丝","多股纤维聚集形成抗拉的支撑结构。"),f=[14906729,16755564,13653878,15833702];for(let h=0;h<8;h++)for(let p=0;p<2;p++){const M=[];for(let y=0;y<=132;y++){const v=y/132,T=v*Ye*3.3+h*Ye/8,b=Ye*v*13+p*Math.PI+h,A=.127+Math.pow(Math.abs(2*v-1),6)*.085;M.push([-3+6*v,-1.82+Math.cos(T)*A+.031*Math.cos(b),Math.sin(T)*A+.031*Math.sin(b)])}ht(u,M,.034,f[h%2*2+p],{roughness:.36,metalness:.045,segments:204})}const g=[],x=[16765806,16765806,16752585];for(let h=0;h<3;h+=1){const p=new Be;p.position.set(-2.2+h*1.5,-.29,h===2?-.21:.22),bt(p,.085,x[h],[-.09,.025,0],[1.1,.7,1],h),bt(p,.085,x[h],[.09,.025,0],[1.1,.7,1],h+2),ki(p,.025,.24,x[h],[0,.28,0],null,{metalness:.02}),bt(p,.198,h===2?14759569:16093991,[0,.568,0],[1.1,.97,1],h,{glass:!0,opacity:.58}),bt(p,.095,x[h],[.026,.568,-.025],[1,.84,1],h,{strength:.25}),ht(p,[[-.06,.4,0],[0,.368,0],[.06,.4,0]],.024,x[h],{segments:10}),ki(p,.035,.16,x[h],[-.08,.12,0],[0,0,-.45],{}),ki(p,.035,.16,x[h],[.08,.12,0],[0,0,.45],{}),Qe(p,.045,16773309,[0,.16,0],{glow:.7,segments:8,rings:5}),e.add(p),g.push({group:p,phase:h===2?.14:h*.42,speed:.1+h*.012,direction:h===2?-1:1})}return Pe(e,"微丝",[-2,1.55,.4],"ACTIN FILAMENT · 7 nm"),Pe(e,"微管",[-1.6,-.98,.55],"MICROTUBULE · 24 nm"),Pe(e,"中间丝",[2.2,-1.35,.4],"INTERMEDIATE FILAMENT · 10 nm"),Pe(e,"分子马达",[-1.6,.36,.45],"MOLECULAR MOTOR"),Pe(e,"驱动蛋白 →",[1.25,.05,.55],"KINESIN · + END"),Pe(e,"动力蛋白 ←",[-1.8,-.18,.55],"DYNEIN · − END"),e.userData.update=h=>{const p=Math.min(h,Ml.cytoskeleton.duration);m(p),g.forEach(({group:M,phase:y,speed:v,direction:T})=>{const b=((h*v+y)%1+1)%1;M.position.x=T>0?-2.85+b*2.7:-.15-b*2.7,M.position.y=-.29+Math.sin(b*Ye*4+y)*.035,M.rotation.z=T>0?.05:-.05})},e.userData.update(0),e}function X1(i){const e=new Be;e.userData.distance=11.6;const t=at(e,"核被膜","内外两层膜分隔核内空间与细胞质。"),n=new D(.867,.396,.296).normalize(),s=new D(.072,.11,1).normalize(),r=new Ri().setFromUnitVectors(new D(0,1,0),s),a=[];for(let _=0;_<82;_++){const S=1-(_+.5)/41,E=Math.sqrt(1-S*S),P=new D(E*Math.cos(_*2.4),S,E*Math.sin(_*2.4));P.dot(s)<.53&&P.dot(n)<.93&&a.push(P)}for(const _ of[!0,!1]){const S=_?2.21:2.08,E=new Pt(S,128,80,0,Ye,.92,Math.PI-.92);E.applyQuaternion(r);const P=E.attributes.position,U=[],R=[],L=new D,C=[];for(let B=0;B<P.count;B++){L.fromBufferAttribute(P,B).normalize();const{x:G,y:W,z:ne}=L,le=Math.sin(G*16+W*13)*Math.cos(W*21+ne*10)+.5*Math.sin(G*38-W*30+ne*35);C.push(L.dot(n)>.991||a.some(Ce=>Ce.dot(L)>.9991)),L.multiplyScalar(S+.018*le),P.setXYZ(B,L.x,L.y,L.z),B<=128&&U.push(L.toArray());const Te=new ke(_?7947438:5122164);Te.multiplyScalar(1+.16*le+.32*ne),R.push(...Te.toArray())}const O=E.index.array,k=[];for(let B=0;B<O.length;B+=3)!C[O[B]]&&!C[O[B+1]]&&!C[O[B+2]]&&k.push(O[B],O[B+1],O[B+2]);E.setIndex(k),E.setAttribute("color",new je(R,3)),E.computeVertexNormals();const F=qe(16777215,{roughness:.41,metalness:.045,side:Ft});F.vertexColors=!0,ye(E,F,null,null,t).name=_?"outer-nuclear-membrane":"inner-nuclear-membrane",ht(t,U,.033,_?14916575:12217535,{segments:144})}const o=new bn(new Oi(.12,.041,8,24),qe(14651854),a.length),l=new bn(new st(.138,.145,.157,16,1,!0),qe(8210847,{side:Ft}),a.length),c=new Tt,d=[];a.forEach((_,S)=>{c.quaternion.setFromUnitVectors(new D(0,0,1),_),c.position.copy(_).multiplyScalar(2.217),c.updateMatrix(),o.setMatrixAt(S,c.matrix);for(let E=0;E<8;E++){const P=E*Ye/8;d.push(new D(.145*Math.cos(P),.145*Math.sin(P),.02).applyMatrix4(c.matrix).toArray())}c.quaternion.setFromUnitVectors(new D(0,1,0),_),c.position.copy(_).multiplyScalar(2.144),c.updateMatrix(),l.setMatrixAt(S,c.matrix)}),t.add(o,l),It(t,d,.042,12222925,[1,1,1],"pore-octamers");const m=new Be;m.position.copy(n.clone().multiplyScalar(2.2)),m.quaternion.setFromUnitVectors(new D(0,0,1),n),mt(m,.38,.03,9428223,[0,0,0],[0,0,0],{glow:.9,transparent:!0,opacity:.82}),mt(m,.24,.022,16762602,[0,0,0],[0,0,0],{glow:.55,transparent:!0,opacity:.68}),mt(m,.46,.008,13170687,[0,0,0],[0,0,0],{glow:.35,transparent:!0,opacity:.28});const u=new Be;u.name="nuclear-pore-scaffold";for(let _=0;_<8;_+=1){const S=_/8*Ye;ye(new st(.018,.018,.27,6),qe(13169919,{transparent:!0,opacity:.78,emissive:3115936,emissiveIntensity:.5}),[Math.cos(S)*.3,Math.sin(S)*.3,0],[0,0,S-Math.PI/2],u),Qe(u,.045,10284287,[Math.cos(S)*.37,Math.sin(S)*.37,0],{glow:.8,segments:8,rings:5})}ye(new st(.19,.19,.3,16,1,!0),Zt(10217727,.32),[0,0,0],[Math.PI/2,0,0],m);for(const _ of[-.1,.1])mt(u,.33,.035,11584982,[0,0,_],null,{roughness:.6});for(let _=0;_<8;_++){const S=_/8*Ye,E=Math.cos(S),P=Math.sin(S);bt(u,.113,4360872,[E*.315,P*.315,.02],[1,.92,1.38],_,{roughness:.39}),ht(u,[[E*.32,P*.32,-.1],[E*.27,P*.27,-.35],[E*.16,P*.16,-.48]],.012,11642061,{segments:12}),ht(u,[[E*.32,P*.32,.1],[E*.39,P*.39,.26],[E*.43,P*.43,.33]],.014,10933467,{segments:12})}mt(u,.16,.015,11642061,[0,0,-.48]),m.add(u);const f=[];for(let _=0;_<4;_+=1){const S=_/4*Ye+.4,E=_%2===1,P=Qe(m,.055,E?16761466:7727359,[Math.cos(S)*.11,Math.sin(S)*.11,E?.52:-.52],{glow:1.15,segments:10,rings:7});f.push({mesh:P,phase:_/4,speed:.32+_%2*.12,dir:E?1:-1})}e.add(m),m.userData.dissection={title:"核孔复合体",note:"跨越核被膜的通道调节核质之间的大分子运输。"};const g=fn(505);for(let _=0;_<14;_+=1){const S=g()*Ye,E=Math.acos(2*g()-1),P=.9+g()*.85;Qe(e,.032,8257476,[Math.cos(S)*Math.sin(E)*P,Math.cos(E)*P,Math.sin(S)*Math.sin(E)*P],{glow:.75,segments:7,rings:5})}const x=new D(-n.y,n.x,0).normalize(),h=new D().crossVectors(n,x).normalize();for(let _=0;_<8;_+=1){const S=m.position.clone().addScaledVector(n,.3+g()*.35).addScaledVector(x,(g()-.5)*.8).addScaledVector(h,(g()-.5)*.8);Qe(e,.032,16757611,[S.x,S.y,S.z],{glow:.8,segments:7,rings:5})}const p=at(e,"染色质","DNA 与蛋白质结合，形成可进一步折叠的纤维。"),M=new ln([[0,-.044],[.039,-.043],[.062,-.033],[.067,0],[.062,.033],[.039,.043],[0,.044]].map(([_,S])=>new pe(_,S)),12);for(let _=0;_<6;_++){const S=[];for(let L=0;L<=64;L++){const C=L/64*Ye,O=C*.178+_*Ye/6,k=1.29+.27*Math.sin(C*3+_)+.125*Math.sin(C*6+2*_);S.push([k*Math.cos(O),k*Math.sin(O),.31+.69*Math.sin(C*2+_*.4)+.16*Math.cos(C*7+_)])}const E=new wn(S.map(L=>new D(...L))),P=Math.round(E.getLength()/.254),U=new bn(M,qe(_%2?8540590:12535686,{roughness:.54,metalness:.03}),P);U.name="chromatin-nucleosomes",p.add(U);const R=[];for(let L=0;L<P;L++){const C=(L+.5)/P,O=E.getPointAt(C),k=E.getTangentAt(C),F=new D().crossVectors(k,O);F.lengthSq()<1e-8&&F.crossVectors(k,new D(0,1,0)),F.normalize().applyAxisAngle(k,L*.42);const B=new D().crossVectors(F,k),G=new vt().makeBasis(F,k,B).setPosition(O);U.setMatrixAt(L,G);for(let W=0;W<=23;W++){const ne=W/23,le=1.65*Ye*ne;R.push(new D(.071*Math.cos(le),.095*(ne-.5),.071*Math.sin(le)).applyMatrix4(G).toArray())}}ht(p,R,.014,_%2?14394079:16755828,{segments:P*36,roughness:.41}).name="nucleosomal-dna"}const y=at(e,"核仁","核内的小体参与 rRNA 加工和核糖体亚基组装。");y.position.set(-.14,-.09,.24);const v=bt(y,.624,10230111,[0,0,0],[1,.97,.93],4,{strength:.144,roughness:.39}),T=fn(605),b=v.geometry.attributes.position,A=[];for(let _=0;_<300;_++){const E=41*(1+Math.floor(Math.acos(1-2*T())*26/Math.PI))+Math.floor(40*T());A.push([b.getX(E),b.getY(E),b.getZ(E)])}It(v,A,.038,13976195,[1,1,.96],"nucleolar-granules");for(let _=0;_<4;_++){const S=_*2.4;bt(y,.127,15895722,[Math.cos(S)*.392,Math.sin(S)*.39,.414],[.87,1,1],_,{strength:.17})}for(let _=0;_<6;_++){const S=[];for(let E=0;E<=26;E++){const P=(E/26-.5)*1.86+_*Ye/6,U=.47+.08*Math.cos(7*P+2*_);S.push([Math.cos(P)*U,Math.sin(P)*U,.31+.105*Math.sin(5*P+_)])}ht(y,S,.018,16289946,{segments:56})}for(let _=0;_<13;_++){const S=[];for(let E=0;E<=60;E++){const P=Ye*E/60,U=1+_*.132+Math.sin(P*7+_)*.047,R=Math.sin(U);S.push(new D(Math.cos(P)*R,Math.cos(U),Math.sin(P)*R).applyQuaternion(r).multiplyScalar(2.036).toArray())}ht(t,S,.014,9923262,{segments:98})}return Pe(e,"核被膜",[-2.25,1.25,.4],"NUCLEAR ENVELOPE"),Pe(e,"核孔复合体",[1.89,1.18,.69],"NUCLEAR PORE COMPLEX"),Pe(e,"核质交换",[1.72,.92,.9],"IMPORT / EXPORT"),Pe(e,"Ran-GTP 梯度",[-1.35,-1.6,.8],"RAN-GTP GRADIENT"),Pe(e,"染色质",[-.9,-.85,1.3],"CHROMATIN"),Pe(e,"核仁",[-.14,-.09,.88],"NUCLEOLUS"),e.userData.update=_=>{f.forEach(({mesh:S,phase:E,speed:P,dir:U})=>{const R=((_*P+E)%1+1)%1;S.position.z=U>0?-.56+R*1.12:.56-R*1.12,S.scale.setScalar(.8+Math.sin(R*Math.PI)*.4),S.material.opacity=.45+Math.sin(R*Math.PI)*.5})},e}function ah(i,e){const t=fn(e?811:812),n=e?7749805:1477778,s=bt(i,1,n,[0,0,-.15],e?[1.44,.79,1.04]:[1.33,.52,.94],e?2:4,{strength:.163,roughness:.42}),r=s.geometry.attributes.position,a=[];for(let l=0;l<r.count;l++){const c=r.getX(l),d=r.getY(l),m=r.getZ(l),u=Math.exp(-c*c*2.2)*Math.max(e?.57-d:.57+d,0),f=1+.032*Math.sin(14*c+8*m)*Math.cos(11*d-6*c),g=m>0?m*Math.min(.59,.61*u):0;r.setXYZ(l,c*f,d*f,m*f-g),l%3===0&&Math.abs(d)<.94&&a.push([r.getX(l),r.getY(l),r.getZ(l)])}s.geometry.computeVertexNormals();const o=It(s,a,.057,e?9918396:4830118,[1,.94,1],"molecular-surface-relief");o.material.roughness=.36;for(let l=0;l<17;l++){const c=l*Ye/17,d=Math.cos(c),m=Math.sin(c),u=.21+t()*.144;if(m>.5&&Math.abs(d)<.59)continue;const f=(t()-.5)*.47;bt(i,u,l%2?n:e?11496654:4832685,[d*(e?1.31:1.19),f,m*(e?.89:.79)-.15],[1,.87+t()*.52,.89],l,{strength:.24,roughness:.4})}for(let l=0;l<7;l++){const c=l*Ye/7+.25,d=Math.cos(c);if(!(Math.sin(c)>.4&&Math.abs(d)<.45))for(let u=0;u<2;u++){const f=[];for(let g=0;g<=32;g++){const x=g/32,h=x*Ye*1.44+u*Math.PI,p=.76+Math.sin(x*Math.PI)*.34+Math.sin(h)*.066,M=c+(x-.5)*.63;f.push([Math.cos(M)*p*(e?1.32:1.24),(e?.25:-.18)+Math.sin(x*Ye)*.12+Math.cos(h)*.068,Math.sin(M)*p*(e?.98:.91)-.13])}ht(i,f,.04,e?14521053:8118741,{segments:40,roughness:.36})}}}function q1(i){const e=new Be;e.userData.distance=10.8;const t=at(e,"mRNA","密码子的先后顺序决定多肽的氨基酸顺序。"),n=[];for(let u=0;u<=72;u++){const f=-3.55+(u-1)*7.1/72,g=Math.max(0,Math.abs(f)-.98);n.push([f,-.255+Math.sin(2.3*g)*.249*Math.sign(f),.676-.104*g*g])}ht(t,n,.069,15239992,{segments:160,roughness:.38});const s=[5822667,16757833,11111405,16747442];for(let u=0;u<36;u++){const[f,g,x]=n[2*u+1],h=Qe(t,.076,s[u%4],[f,g+.097,x],{segments:9,rings:6,scale:[.8,1.34,.8]});h.rotation.z=Math.atan2(n[2*u+2][1]-n[2*u][1],n[2*u+2][0]-n[2*u][0])}const r=at(e,"大亚基","大亚基催化相邻氨基酸之间的肽键形成。");r.position.set(.11,.71,0),ah(r,!0),bt(r,.405,9983677,[-.35,.61,-.1],[1.07,1,.95],2,{strength:.2,roughness:.39});const a=at(e,"小亚基","小亚基帮助 mRNA 密码子与 tRNA 反密码子配对。");a.position.set(.1,-.71,0),ah(a,!1),bt(a,.407,2531992,[-.84,.045,-.26],[1.1,1,1],3,{strength:.24});for(let u=0;u<3;u++)mt(e,.185,.018,16762707,[-.592+u*.592,.048,.733],null,{transparent:!0,opacity:.65});for(let u=0;u<2;u++){const f=u?.592:0,g=u?1:-1,x=u?15746693:3722221,h=[[f-.175,.09,.723],[f,.035,.73],[f+.175,.09,.723],[f+.068,.35,.785],[f+g*.176,.707,.83],[f+g*.24,.84,.805],[f+g*.064,.938,.747],[f-g*.18,.938,.61]];ht(e,h,.066,x,{segments:64,roughness:.35}),ht(e,[[f-.175,.09,.723],[f-.068,.35,.785],[f+g*.042,.716,.827],[f+g*.069,.817,.789],[f-g*.18,.83,.59]],.052,u?16747966:10282751,{segments:54});for(let p=0;p<3;p++)Qe(e,.048,x,[f+(p-1)*.197,-.019,.712],{segments:10,rings:7});Qe(e,.114,u?16289098:16761678,[f-g*.18,.91,.59],{segments:16,rings:10})}const o=at(e,"新生肽链","多肽随翻译延长，从核糖体出口伸出。"),l=[];for(let u=0;u<=30;u++){const f=u/30;l.push([.18+f*1.19+.18*Math.sin(f*Ye*1.7),.91+f*1.6,.59+.19*Math.cos(f*Ye)-.19])}ht(o,l,.05,16750400,{segments:68,roughness:.34});const c=mt(r,.16,.047,11892443,[.481,.53,.399],null,{roughness:.42});c.rotation.x=-1.18;for(let u=0;u<15;u++){const f=Qe(o,.095,[16022582,16432220,16148280,16757592][u%4],l[u*2],{segments:12,rings:9,scale:[1,.85,1]});Qe(f,.052,16758366,[.079*Math.cos(u*2.4),.033,.074*Math.sin(u*2.4)],{segments:8,rings:6})}const d=Qe(o,.098,16759620,l[30],{glow:.28,segments:14,rings:10}),m=[];for(let u=0;u<3;u+=1){const f=Qe(e,.055,u===1?16756950:9431039,[-.35+u*.34,.28,.86],{glow:.9,segments:9,rings:6});m.push({mesh:f,phase:u/3})}return e.userData.update=u=>{r.rotation.z=Math.sin(u*.35)*.015,a.rotation.z=-Math.sin(u*.35)*.01,d.position.y=2.5+Math.sin(u*.8)*.08,d.scale.setScalar(.85+Math.sin(u*.8)*.15),m.forEach(({mesh:f,phase:g},x)=>{const h=((u*.12+g)%1+1)%1;f.position.x=.63-h*1.25,f.position.y=.18+Math.sin(h*Math.PI)*.18,f.position.z=.86+Math.sin(h*Ye+x)*.04})},Pe(e,"大亚基",[.9,1.45,.4],"LARGE SUBUNIT"),Pe(e,"小亚基",[-.45,-.9,.4],"SMALL SUBUNIT"),Pe(e,"mRNA",[-2.5,-.4,.4],"MESSENGER RNA"),Pe(e,"tRNA",[-.24,.84,.81],"TRANSFER RNA"),Pe(e,"新生肽链",[1.8,1.8,.3],"POLYPEPTIDE"),Pe(e,"A / P / E 位点",[.55,.1,.95],"SITES"),Pe(e,"肽键形成",[.29,.91,.63],"PEPTIDYL TRANSFER"),Pe(e,"mRNA 5′→3′",[-2.55,.4,.5],"TRANSLATION DIRECTION"),e}const ot=10204611,At=1452603,vs=3237237,er=13208658;function tt(i,e,t,n,s=ot,r=0){const a=n/2,o=Math.min(n*.22,(t-r)*.25,.038),l=[[r,-a],[t-o,-a],[t,-a+o],[t,a-o],[t-o,a],[r,a]];return r>0&&l.push([r,-a]),ye(new ln(l.map(([c,d])=>new pe(c,d)),48),qe(s,{metalness:.59,roughness:.29}),e,null,i)}function Fn(i,e,t,n){const s=new bn(new En,qe(t,{roughness:.38,metalness:.24}),e),r=new Tt;for(let a=0;a<e;a++)n(r,a),r.updateMatrix(),s.setMatrixAt(a,r.matrix);return i.add(s),s}function Rn(i,e,t,n,s,r=36){const a=Fn(i,r,s,(o,l)=>{const c=Ye*l/r;o.position.set(t*Math.sin(c),0,t*Math.cos(c)),o.rotation.y=c,o.scale.set(2.5*t/r,n,.052*t)});return a.position.set(...e),a}function $n(i,e,t,n=[Math.PI/2,0,0]){const s=new Be;return s.position.set(...e),s.rotation.set(...n),s.scale.setScalar(t),i.add(s),tt(s,[0,-.12,0],1.13,.25,ot),tt(s,[0,.29,0],1,.65,At),Rn(s,[0,.3,0],1,.53,4809840,40),tt(s,[0,.63,0],.88,.1,ot),tt(s,[0,.69,0],.7,.07,vs),et(s,.09,.05,.55,15910787,[0,.735,-.51],null,{glow:.3}),s}function Ms(i,e,t,n,s=At){const r=new Hr,a=e/2-.045,o=t/2-.045,l=.23;r.moveTo(a-l,o),r.lineTo(-a+l,o),r.quadraticCurveTo(-a,o,-a,o-l),r.lineTo(-a,-o+l),r.quadraticCurveTo(-a,-o,-a+l,-o),r.lineTo(a-l,-o),r.quadraticCurveTo(a,-o,a,-o+l),r.lineTo(a,o-l),r.quadraticCurveTo(a,o,a-l,o);for(const[c,d,m,u,f]of[[-.125,.09,1,s,.042],[-.017,.018,.994,ot,.006],[.018,.055,.99,s,.022]]){const g=new ls(r,{depth:d,bevelSegments:3,bevelSize:f,bevelThickness:f,curveSegments:8});ye(g,qe(u,{metalness:.42,roughness:.35}),[0,n+c,0],[-Math.PI/2,0,0],i,[m,m,1])}}function oh(i,e,t,n,s){const r=new Be;return r.position.set(...e),r.scale.set(t,n,t),i.add(r),tt(r,[0,.065,0],.71,.13,At,.48),tt(r,[0,.17,0],.8,.085,ot,.48),tt(r,[0,.413,0],.94,.4,ot,.48),tt(r,[0,.277,0],.96,.068,s,.93),tt(r,[0,.713,0],1,.2,At,.48),Rn(r,[0,.713,0],1,.154,6452355,48),tt(r,[0,.86,0],.94,.09,ot,.48),tt(r,[0,.953,0],.77,.1,er,.48),ye(new Pt(.49,32,16),new us({color:2318987,clearcoat:1,roughness:.14,iridescence:.72,emissive:467251}),[0,.036,0],null,r,[1,.124,1]),r}function lh(i,e,t){et(i,e+.151,t+.151,.106,ot,[0,0,-.082],null,{metalness:.58}),et(i,e+.113,t+.113,.068,At,[0,0,-.026]),et(i,e,t,.037,398622,[0,0,.009],null,{roughness:.73,metalness:0}).material.emissive.setHex(400675);for(let s=0;s<4;s++){const r=(s%2?1:-1)*(e/2+.03),a=(s>1?1:-1)*(t/2+.03);ye(new st(.015,.015,.009,6),qe(ot),[r,a,.01],[Math.PI/2,0,0],i)}}class Y1 extends us{onBeforeCompile(e){e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`
      float edge = pow(1.0 - clamp(abs(dot(normal, geometryViewDir)), 0.0, 1.0), 2.6);
      float glint = smoothstep(0.045, 0.62, max(max(totalSpecular.r, totalSpecular.g), totalSpecular.b));
      outgoingLight += edge * vec3(0.11, 0.24, 0.38);
      diffuseColor.a = min(0.88, diffuseColor.a + 0.42 * edge + 0.29 * glint);
      #include <opaque_fragment>
    `)}}function Kn(i,e){return new Y1({color:i,opacity:e,transparent:!0,depthWrite:!1,side:Ft,roughness:.089,ior:1.47,clearcoat:1,clearcoatRoughness:.07,specularIntensity:1.28})}function $1(i){const e=new Be;e.userData.distance=12.4;for(const l of[-1.9,1.9])for(const c of[-.85,.85])ye(new st(.2,.24,.18,18),qe(860968,{metalness:.5}),[l,-2.05,c],null,e);Ms(e,4.7,2.5,-1.86),et(e,4.23,.17,2.14,6654873,[0,-1.69,0],null,{metalness:.38}),$n(e,[1.63,-1.81,1.23],.147),Fn(e,14,462617,(l,c)=>{l.position.set(-1.96+c*.079,-1.81,1.24),l.scale.set(.041,.135,.022)});const t=at(e,"照明光源","照明系统将光引向样品。");ye(new st(.5,.55,.28,32),qe(1058862,{metalness:.6}),[0,-1.5,0],null,t),ye(new st(.34,.34,.16,32),qe(9368319,{emissive:1997713,emissiveIntensity:.9}),[0,-1.33,0],null,t),El(t,.42,.08,10152703,[0,-1.18,0]);const n=new Hr;n.moveTo(-2.03,-1.58),n.lineTo(-2.03,.79),n.bezierCurveTo(-2.03,1.31,-1.79,1.51,-1.31,1.51),n.lineTo(.15,1.51),n.lineTo(.15,1.05),n.lineTo(-1.04,1.05),n.quadraticCurveTo(-1.5,1.05,-1.5,.52),n.lineTo(-1.5,-1.07),n.quadraticCurveTo(-1.5,-1.48,-1.06,-1.58),n.closePath(),ye(new ls(n,{depth:.59,bevelThickness:.07,bevelSize:.07,bevelSegments:5}),qe(9022132,{metalness:.37,roughness:.32}),[0,0,-.295],null,e),et(e,.16,1.76,.55,At,[-1.4,-.3,0]),et(e,.21,1.58,.44,ot,[-1.39,-.3,0]),et(e,1,.35,.79,vs,[0,1.02,0],null,{metalness:.5}),$n(e,[-1.77,-.59,.36],.33),$n(e,[-1.77,-.59,.614],.165),$n(e,[-1.77,-.59,-.36],.31,[-Math.PI/2,0,0]),tt(e,[0,-1.43,0],.57,.09,ot,.4),Rn(e,[0,-1.525,0],.52,.11,vs,48);const s=at(e,"载物台与样品","载玻片固定在台面上，孔径允许光线通过。");for(const l of[-1.01,1.01])et(s,1.13,.14,1.95,1986646,[l,-.43,0],null,{metalness:.55});for(const l of[-.71,.71])et(s,.9,.14,.53,1986646,[0,-.43,l],null,{metalness:.55});ye(zi(.45,.35,.14),qe(5535352,{metalness:.65}),[0,-.43,0],null,s).name="stage-light-aperture",et(s,1.9,.045,1,11137775,[0,-.33,.05],null,{glass:!0,opacity:.2}),et(s,1.4,.025,.62,13237503,[.05,-.3,.05],null,{glass:!0,opacity:.24}),et(s,.34,.045,.62,7051934,[-.75,-.3,.05],null,{metalness:.5}),et(s,.34,.045,.62,7051934,[.78,-.3,.05],null,{metalness:.5}),et(s,.19,.18,.89,At,[1.56,-.47,.37]),$n(s,[1.54,-.56,.58],.15,[Math.PI,0,0]),$n(s,[1.54,-.684,.58],.115,[Math.PI,0,0]),et(s,2.59,.033,.16,At,[0,-.35,.79]),Fn(s,49,ot,(l,c)=>{const d=c%5===4?.123:.061;l.scale.set(.011,.006,d),l.position.set((c-24)*.05,-.332,.72+d/2)});const r=fn(91);for(let l=0;l<24;l+=1){const c=-.55+r()*1.1,d=-.22+r()*.48,m=Qe(s,.04+r()*.022,l%4?6681261:16745405,[c,-.275,d],{glow:.6,segments:10,rings:7});m.scale.y=.55}ye(zi(.46,.27,.3),qe(2843240,{metalness:.55}),[0,-.72,0],null,e),El(e,.27,.04,12967639,[0,-.57,0]),mt(e,.4,.025,10155759,[0,-.58,0],[Math.PI/2,0,0],{transparent:!0,opacity:.55});for(let l=0;l<5;l+=1)mt(e,.34-l*.02,.01,8579300,[0,-.83+l*.035,0],[Math.PI/2,0,0],{transparent:!0,opacity:.28});const a=ye(new Jo(.62,1.2,32,1,!0),new Vt({color:9103871,transparent:!0,opacity:.075,side:Ft,depthWrite:!1,blending:mn}),[0,-.95,0],[0,Math.PI,0],e);a.renderOrder=-1;const o=new Be;o.position.set(0,.7,0),ye(new st(.62,.52,.18,32),qe(2842469,{metalness:.6}),[0,0,0],null,o),mt(o,.55,.025,9300964,[0,-.09,0],[Math.PI/2,0,0],{transparent:!0,opacity:.45}),Rn(o,[0,.013,0],.593,.105,ot,52),tt(o,[0,.118,0],.49,.076,ot,.17);for(const[l,c,d,m]of[[-.38,-.12,.48,16761669],[.38,-.12,.4,15290698],[0,0,.78,3317245]]){const u=oh(o,[l,-.084-d,c],.17,d,m);u.rotation.z=l*.58,u.position.x+=Math.sin(u.rotation.z)*d}e.add(o),o.userData.dissection={title:"物镜转盘",note:"转盘用于选择不同倍率的物镜。"},ye(zi(.3,.18,1.25),qe(2842469,{metalness:.55}),[0,1.65,0],null,e),tt(e,[0,1.62,0],.389,.14,At,.18),tt(e,[0,2.06,0],.337,.072,ot,.18),et(e,1.07,.34,.74,8494508,[0,2.28,0],null,{metalness:.43});for(const l of[-.269,.269]){const c=new Be;c.position.set(l,2.38,0),c.rotation.set(.4,0,-l*.36),e.add(c),tt(c,[0,.06,0],.24,.15,At),tt(c,[0,.25,0],.18,.27,ot),tt(c,[0,.36,0],.205,.166,At),Rn(c,[0,.36,0],.205,.109,4806507),tt(c,[0,.49,0],.22,.12,At,.145),El(c,.132,.028,3246251,[0,.517,0])}ye(new st(.2,.24,.42,22),qe(1918282,{metalness:.55}),[0,2.2,-.48],[Math.PI/2,0,0],e),ye(new st(.14,.14,.08,20),qe(6806757,{emissive:1925488,emissiveIntensity:.4}),[0,2.2,-.72],[Math.PI/2,0,0],e),et(e,1.1,.78,.9,1853004,[1.25,.45,.72],null,{transparent:!0,opacity:.62}),et(e,.78,.035,.55,10325247,[1.25,.45,.72],[0,0,.72],{glow:.5,transparent:!0,opacity:.68});for(const l of[.043,.856])et(e,1.12,.053,.94,At,[1.25,l,.72]);for(const l of[.724,1.776])et(e,.042,.8,.044,ot,[l,.45,.267]);Tl(e,.054,.94,6482431,[1.719,.45,.72],[0,0,Math.PI/2],.61),Tl(e,.07,.72,6482431,[1.25,.09,.72],[0,0,0],.43),Tl(e,.061,.99,16744628,[1.25,.945,.72],[0,0,0],.56),tt(e,[1.25,.886,.72],.244,.054,er,.185),tt(e,[1.25,.003,.72],.244,.054,ot,.185);for(const l of[-1.94,1.94])for(const c of[-.86,.86])tt(e,[l,-1.594,c],.072,.026,ot,.03),et(e,.079,.009,.018,At,[l,-1.58,c]);return Pe(e,"光源 / 视场光阑",[-1.25,-1.42,.55],"LIGHT SOURCE"),Pe(e,"聚光镜 / 载物台",[1.05,-.38,.65],"CONDENSER / STAGE"),Pe(e,"物镜转盘",[-.82,.72,.48],"NOSEPIECE"),Pe(e,"荧光滤块",[1.65,.75,.65],"FILTER CUBE"),Pe(e,"目镜 / 相机",[0,2.95,.1],"EYEPIECE / CAMERA"),Pe(e,"样品 / 荧光标记",[0,.12,.72],"SAMPLE"),e.userData.update=l=>{a.material.opacity=.055+Math.sin(l*2)*.018},e}function K1(i){const e=new Be;e.userData.distance=12.8;for(const l of[-1.7,1.7])for(const c of[-1,1])ye(new st(.18,.22,.18,16),qe(726056,{metalness:.5}),[l,-2.05,c],null,e);Ms(e,4.4,2.91,-1.86,1912912),et(e,3.94,.24,2.41,4940421,[0,-1.65,0],null,{metalness:.53}),et(e,3.38,.72,.28,At,[0,-1.23,1.22],null,{metalness:.5});const t=wl(e,1.24,.48,734785,[.86,-1.19,1.377]);Fn(t,23,8645338,(l,c)=>{const d=.063+.25*Math.exp(-((c-11)**2)/12);l.position.set((c-11)*.048,d/2-.17,.036),l.scale.set(.026,d,.009)});for(let l=0;l<3;l++)$n(e,[-1.31+l*.55,-1.22,1.355],l===0?.21:.148);ye(new st(1.04,1.04,4.4,64,1,!0),Kn(7572456,.032),[0,.68,0],null,e);for(let l=0;l<4;l++){const c=-.975+l*1.05,d=new st(.995,.995,.93,36,1,!0,1.57,Math.PI);ye(d,qe(3228777,{side:Ft,metalness:.47}),[0,c,0],null,e);for(const m of[-.992,.992])et(e,.055,.926,.047,ot,[m,c,0])}for(let l=0;l<5;l+=1){const c=-1.5+l*1.05;for(let d=0;d<8;d++){const m=d/8*Ye;ye(new st(.035,.035,.05,6),qe(9214381,{metalness:.65}),[Math.cos(m),c+.085,Math.sin(m)],null,e)}ye(zi(1.08,.82,.12),qe(2898528,{metalness:.65}),[0,c,0],null,e),tt(e,[0,c-.036,0],1.09,.042,ot,1.052)}const n=at(e,"电子枪","电子源提供形成图像所需的电子束。");ye(new st(.34,.48,.68,28),qe(6387888,{metalness:.55}),[0,3.48,0],null,n),ye(new st(.16,.26,.36,20),qe(2110048,{metalness:.6}),[0,3.9,0],null,n),Qe(n,.11,14148351,[0,3.62,0],{glow:1.2,segments:12,rings:8}),mt(n,.5,.04,11715583,[0,3.12,0],[Math.PI/2,0,0],{glow:.6}),mt(e,.66,.035,7374279,[0,2.55,0],[Math.PI/2,0,0],{transparent:!0,opacity:.5}),tt(n,[0,3.84,0],.318,.089,At),Rn(n,[0,3.56,0],.392,.237,ot,32),tt(n,[0,3.16,0],.503,.106,ot,.19),ye(new st(.503,.91,.282,48,1,!0),qe(5399945,{side:Ft,metalness:.66}),[0,2.962,0],null,n);const s=at(e,"光阑","光阑限制通过的电子束范围。");for(let l=0;l<3;l+=1){const c=ye(zi(.48,.1,.025),qe(3754876,{metalness:.4}),[0,2.18-l*.62,0],null,s);Qe(s,.055,9428991,[0,2.18-l*.62+.018,0],{glow:.6,segments:8,rings:5}),c.renderOrder=1}const r=at(e,"电磁透镜","电磁场改变电子轨迹，使电子束聚焦。");for(const l of[1.44,-.035]){for(const c of[-.232,.232])tt(r,[0,l+c,0],.72,.073,ot,.51);for(let c=0;c<6;c++)mt(r,.658,.032,er,[0,l-.165+c*.066,0],[Math.PI/2,0,0],{metalness:.51})}ye(new st(.22,.22,.9,20),Kn(11846911,.11),[1.55,.38,0],[0,0,Math.PI/2],e),ye(new st(.28,.28,.32,20),qe(3031148,{metalness:.6}),[1.15,.38,0],[0,0,Math.PI/2],e),ye(zi(.45,.34,.05),qe(9405542,{metalness:.55}),[0,.13,0],null,e);for(let l=-3;l<=3;l++){const c=l*.085,d=2*Math.sqrt(.34**2-c**2);et(e,d,.009,.008,11245428,[0,.14,c]),et(e,.008,.009,d,11245428,[c,.14,0])}ht(e,[[1.65,.38,0],[.75,.38,0],[.45,.13,0]],.045,8229032,{metalness:.6});for(let l=0;l<5;l+=1)Qe(e,.045,11070207,[-.48+l*.22,.13,-.1+l%2*.22],{glow:.7,segments:8,rings:5});for(let l=0;l<7;l+=1)for(let c=0;c<4;c+=1)Qe(e,.018,9431295,[-.42+l*.14,.145,-.28+c*.14],{glow:.45,segments:5,rings:4});$n(e,[1.966,.38,0],.249,[0,0,-Math.PI/2]);const a=new Be;e.add(a),a.position.set(1.53,-.718,.437),a.rotation.set(Math.PI/2,-.1,.19),tt(a,[0,0,0],.341,.17,ot),tt(a,[0,.081,0],.302,.03,At),Fn(a,21,10282736,(l,c)=>{const d=(c-10)*.223;l.rotation.y=d,l.position.set(.238*Math.sin(d),.101,.238*Math.cos(d)),l.scale.set(.013,.009,c%5===0?.071:.036)}),et(a,.016,.014,.251,16750166,[.072,.114,.092],[0,.674,0],{glow:.37}),tt(a,[0,.119,0],.042,.025,ot),ht(e,[[1.5,-.718,.34],[1.49,-.718,.04],[1.04,-.718,0]],.079,ot,{segments:15}),ye(zi(.74,.17,.32),qe(2109272,{metalness:.55}),[0,-.82,0],null,e),mt(e,.62,.04,8626431,[0,-.98,0],[Math.PI/2,0,0],{transparent:!0,opacity:.55}),et(e,1.65,.1,1.25,1120822,[0,-1.35,.08],null,{metalness:.5}),wl(e,1.25,.85,5238963,[0,-1.26,.42],[Math.PI/2,0,0]),ye(new st(.35,.42,1,24),qe(2769248,{metalness:.5}),[-1.65,-.75,.15],null,e),mt(e,.4,.05,6719400,[-1.65,-.3,.15],[Math.PI/2,0,0],{transparent:!0,opacity:.5}),ht(e,[[-1.65,-1.05,.1],[-1.3,-1.3,.1],[-.4,-1.5,.1]],.055,3495279,{metalness:.5,segments:20}),tt(e,[-1.65,-.297,.15],.405,.091,ot),tt(e,[-1.65,-1.38,.15],.44,.28,At),Rn(e,[-1.65,-.805,.15],.39,.717,5729412,22),ht(e,[[-1.65,-.27,.15],[-1.65,.24,.15],[-1.53,.483,.068],[-1,.483,0]],.121,ot,{segments:32,metalness:.54});for(let l=0;l<6;l++)tt(e,[-1.65,-.19+l*.076,.15],.15,.046,At,.116);const o=ye(new st(.028,.1,4.5,16),new Vt({color:11188479,transparent:!0,opacity:.3,blending:mn,depthWrite:!1}),[0,1,0],null,e);return Pe(e,"电子枪 / 灯丝",[0,4.15,.2],"ELECTRON GUN"),Pe(e,"阳极 / 光阑",[-.95,2.75,.35],"ANODE / APERTURE"),Pe(e,"电磁透镜",[-1.2,1.25,.35],"MAGNETIC LENS"),Pe(e,"样品杆",[1.6,1,.3],"SPECIMEN HOLDER"),Pe(e,"观察屏 / 相机",[0,-1.75,.55],"VIEWING SCREEN"),Pe(e,"控制台",[.7,-1,1.35],"CONTROL CONSOLE"),o.name="electron-beam",e.userData.update=l=>{o.material.opacity=.22+Math.sin(l*4.2)*.06},e}function Z1(i){const e=new Be;e.userData.distance=11.8;for(const f of[-2,2])for(const g of[-1.1,1.1])ye(new st(.18,.23,.2,16),qe(794660,{metalness:.5}),[f,-2.1,g],null,e);Ms(e,5.42,3.79,-1.94),tt(e,[0,-1.52,0],2.32,.51,At),tt(e,[0,-1.29,0],2.52,.07,ot),ye(new st(2.988,2.513,.275,72),qe(vs,{metalness:.55}),[0,-1.152,0],null,e);const t=at(e,"控制台","在控制台上设置离心运行参数。");et(t,2.78,.849,.48,At,[0,-1.386,2.582],null,{metalness:.54});const n=wl(t,1.18,.378,602427,[-.54,-1.352,2.842]),s=Fn(n,24,7856585,(f,g)=>{f.position.set(-.527+g*.046,0,.039),f.scale.set(.031,g%6===0?.232:.17,.011)});$n(t,[.573,-1.377,2.834],.206),$n(t,[1.065,-1.377,2.834],.128);const r=at(e,"离心腔","离心腔围住高速旋转的部件。");ye(new st(2.85,3,1.85,64,1,!0),Kn(8119516,.036),[0,-.15,0],null,r),mt(r,2.85,.06,6003102,[0,.78,0],[Math.PI/2,0,0],{metalness:.6,transparent:!0,opacity:.6}),mt(r,2.95,.05,6003102,[0,-1.02,0],[Math.PI/2,0,0],{metalness:.6,transparent:!0,opacity:.55}),tt(r,[0,-1.037,0],3.038,.122,ot,2.795),tt(r,[0,.765,0],2.924,.104,At,2.782),tt(r,[0,.825,0],2.932,.035,ot,2.776),tt(r,[0,-.89,0],.647,.48,ot);for(const f of[-.9,.9])et(r,.492,.186,.305,ot,[f,.698,-2.752]),tt(r,[f,.762,-2.856],.102,.53,At).rotation.z=Math.PI/2;ye(new st(.18,.18,1.05,16),qe(5144453,{metalness:.5}),[0,.25,0],null,e);const a=new Be;a.position.y=-.4,ye(new st(.52,.62,.55,32),qe(4156531,{metalness:.65,roughness:.3}),[0,0,0],null,a),mt(a,.53,.05,9234137,[0,.25,0],[Math.PI/2,0,0],{transparent:!0,opacity:.55}),tt(a,[0,.31,0],.471,.125,At,.189),tt(a,[0,.405,0],.381,.077,ot,.189),tt(a,[0,.485,0],.291,.084,er,.189);const o=[];for(let f=0;f<6;f+=1){const g=new Be;g.rotation.y=f/6*Ye,et(g,.973,.16,.413,vs,[.754,.045,0],null,{metalness:.6});for(const h of[-.286,.286])et(g,.69,.126,.098,ot,[1.4,.04,h]);for(const h of[-.24,.24])ye(new st(.055,.055,.18,10),qe(11989476,{metalness:.55}),[1.55,.04,h],[Math.PI/2,0,0],g);const x=new Be;x.position.set(1.65,.1,0),x.rotation.z=.82,x.name="centrifuge-bucket",ye(new ln([new pe(0,-.84),new pe(.08,-.78),new pe(.2,-.55),new pe(.23,-.44),new pe(.24,.77)],32),Kn(11657199,.09),[0,.36,0],null,x),ye(new st(.26,.24,.16,24),qe(6065297,{metalness:.55}),[0,1.17,0],null,x),mt(x,.24,.025,12124146,[0,1.27,0],[Math.PI/2,0,0],{transparent:!0,opacity:.55}),ye(new st(.18,.16,.69,18),Zt(7974606,.17),[0,.14,0],null,x),Rn(x,[0,1.17,0],.253,.12,8367033,24),tt(x,[0,.005,0],.266,.139,ot,.233),ye(new kr(.176,32),Zt(8181229,.38),[0,.485,0],[-Math.PI/2,0,0],x),g.add(x),a.add(g),o.push(x)}e.add(a),a.userData.dissection={title:"转子与吊桶",note:"转子带动吊桶与管中样品旋转。"},ye(new st(2.85,2.85,.055,64),Kn(10351848,.032),[0,.81,0],null,r),tt(r,[0,.872,0],.536,.09,ot),tt(r,[0,.976,0],.373,.138,At),Rn(r,[0,.976,0],.375,.101,vs),tt(r,[0,1.06,0],.24,.05,er),Pe(e,"转子 / 吊桶",[-1.9,1.25,.3],"ROTOR / BUCKET");const l=at(e,"四轮分离管","从左至右，只把上一管的上清液送入下一管；各管底部保留本轮沉淀。"),c=[-2.4,-.8,.8,2.4],d=1.42,m=c.map(f=>{const g=new Be;l.add(g);const x=[[0,0],[.054,.006],[.095,.022],[.17,.069],[.327,.237],[.354,.274],[.367,.302],[.37,.336],[.37,1.49],[.374,1.51],[.387,1.529],[.39,1.55],[.358,1.55],[.352,1.517]].map(([b,A])=>new pe(b,A));ye(new ln(x,72),Kn(10672107,.041),[f,d,0],null,g),mt(l,.37,.019,10739693,[f,d+1.55,0],[Math.PI/2,0,0]),mt(g,.367,.009,14544639,[f,d+1.488,0],[Math.PI/2,0,0]),Fn(g,11,11982568,(b,A)=>{b.rotation.y=.672,b.position.set(f+.233,d+.418+A*.094,.292),b.scale.set(A%5===0?.148:.072,.014,.009)});const h=Zt(1476285,.211,{roughness:.17,emissive:12627,emissiveIntensity:.42}),p=[[0,.02],[.081,.039],[.154,.085],[.312,.251],[.341,.294],[.35,.328]].map(([b,A])=>new pe(b,A)),M=ye(new ln(p,52),h,[f,d,0],null,g),y=ye(new st(.35,.35,1,52,1,!0),h,[f,d+.328,0],null,g);y.geometry.translate(0,.5,0);const v=[[0,0],[.248,0],[.284,.002],[.311,.006],[.334,.016],[.344,.029],[.35,.049]].map(([b,A])=>new pe(b,A)),T=ye(new ln(v,52),Kn(8641279,.328),[f,d,0],null,g);return{liquid:y,lower:M,meniscus:T}}),u=[];for(const[f,g]of ta.entries())for(let x=0;x<6;x++){const h=Qe(l,.094-f*.011,g.color,[0,0,0],{segments:20,rings:12,roughness:.27,metalness:.04,emissive:g.color,emissiveIntensity:.12});h.name="fraction-"+f+"-particle-"+x;const p=x*2.4+f*1.1;u.push({particle:h,kind:f,dx:.21*Math.cos(p),dz:.17*Math.sin(p),height:.52+(x*7+f*3)%17*.05})}return Pe(e,"四轮分离管",[0,3.28,0],"左 → 右 · 仅转移上清液"),Pe(e,"转速控制",[-1.65,-1.1,1.8],"SPEED CONTROL"),e.userData.update=f=>{const g=Math.min(f,24),x=Math.min(3,Math.floor(g/6)),h=g-x*6;a.rotation.y=f*1.15,o.forEach((T,b)=>{T.rotation.z=.82+Math.sin(f*2.2+b)*.018});const p=Bt.smoothstep(h,.3,2.7),M=x<3?Bt.smoothstep(h,4,5.9):0;s.count=Math.min(24,1+Math.floor(g));const y=Bt.smoothstep(M,0,.3),v=Bt.smoothstep(M,.7,1);m.forEach(({liquid:T,lower:b,meniscus:A},_)=>{const S=_===x?1-y:_===x+1?v:0;b.visible=T.visible=A.visible=S>.002,T.scale.y=Math.max(.001,S*1.039),A.position.y=d+.328+T.scale.y});for(const{particle:T,kind:b,dx:A,dz:_,height:S}of u){const E=b<x?1:b===x?p:0,P=b>x?M:0,U=1-E*.54,R=Bt.smoothstep(P,.3,.7),L=Bt.smoothstep(P,0,.3)*(1-Bt.smoothstep(P,.7,1));T.position.set(c[Math.min(b,x)]+A*U+1.6*R,d+S*(1-E)+(.13+Math.abs(_)*.4)*E+1.32*L,_*U)}},e.userData.update(0),e}function J1(i){const e=new Be;e.userData.distance=11.2,Ms(e,5.61,3.27,-1.278),et(e,4.52,.157,2.497,2113098,[-.034,-1.102,0],null,{metalness:.35});const t=new Hr;t.moveTo(-2,-.916),t.quadraticCurveTo(-2,-1.05,-1.866,-1.05),t.lineTo(1.18,-1.05),t.quadraticCurveTo(1.6,-.95,2.18,-.32),t.lineTo(2.18,.32),t.quadraticCurveTo(1.6,.95,1.18,1.05),t.lineTo(-1.866,1.05),t.quadraticCurveTo(-2,1.05,-2,.916),t.closePath();const n=new ls(t,{depth:1.15,steps:1,bevelEnabled:!0,bevelSize:.06,bevelThickness:.04,bevelSegments:3,curveSegments:12});n.rotateX(-Math.PI/2);const s=at(e,"培养瓶","瓶体为培养液和细胞提供容纳空间。");ye(n,Kn(10080997,.043),[0,-.98,0],null,s).name="culture-flask-shell";const r=(M,y,v,T,b,A)=>{const _=t.getSpacedPoints(144);_.pop();const S=new wn(_.map(E=>new D(E.x*v,y,-E.y)),!0);ye(new Vn(S,188,b,7,!0),Zt(T,A),null,null,M)};r(s,.17,1.023,11656435,.018,.34),r(s,-.975,1.023,11656435,.019,.34);const a=[[.315,-.752],[.353,-.673],[.38,-.563],[.35,-.39],[.312,-.169],[.299,.321],[.303,.526],[.283,.526],[.281,.321],[.294,-.169],[.329,-.394]].map(([M,y])=>new pe(M,y));ye(new ln(a,48),Kn(11001066,.064),[2.25,.65,0],[0,0,-.56],s),ye(new st(.38,.35,.28,36),qe(2846057,{metalness:.35}),[2.56,1.13,0],[0,0,-.56],s);const o=new Be;o.position.set(2.63,1.26,0),o.rotation.z=-.56,tt(o,[0,0,0],.402,.343,1670289),Rn(o,[0,.009,0],.404,.262,5485510,44),tt(o,[0,-.184,0],.398,.052,2250352),tt(o,[0,.187,0],.327,.048,1333365,.223),ye(new st(.219,.219,.035,36),qe(11650247,{roughness:.87}),[0,.177,0],null,o),e.add(o),o.userData.dissection={title:"滤膜盖",note:"滤膜盖允许气体交换。"};const l=new Be;l.position.set(2.25,.65,0),l.rotation.z=-.56,s.add(l);for(let M=0;M<3;M++)ye(new st(.343+M*.005,.35+M*.005,.036,36,1,!0),Zt(12642539,.44),[0,.348-M*.079,0],null,l);Fn(s,13,11788269,(M,y)=>{const v=y%4===0?.358:.17;M.scale.set(v,.017,.009),M.position.set(-1.829+v/2,-.843+y*.073,1.114)});const c=at(e,"培养基","液体为培养的细胞提供营养物质。"),d=new ls(t,{depth:.48,steps:1,bevelEnabled:!1,curveSegments:14});d.rotateX(-Math.PI/2),d.scale(.993,1,.993);const m=d.getAttribute("position"),u=d.getAttribute("normal"),f=new Float32Array(4*m.count),g=new ke;for(let M=0;M<m.count;M++){const y=Math.abs(u.getY(M))<.5,v=m.getY(M)>.4;g.setHex(y?v?16748163:13709908:16750203),g.toArray(f,M*4),f[M*4+3]=y?v?.35:.49:v?.089:.225}d.setAttribute("color",new dn(f,4)),ye(d,Zt(16777215,1,{vertexColors:!0,roughness:.123,emissive:4657176,emissiveIntensity:.45}),[0,-.94,0],null,c),r(c,-.45,.989,16751746,.021,.44),r(c,-.419,.994,16760982,.008,.39);const x=fn(222);for(let M=0;M<18;M++){const y=-1.831+x()*3.22,v=(M%2?1:-1)*(.812+x()*.137);Qe(c,.015+x()*.032,16772044,[y,-.46,v],{glass:!0,opacity:.36,segments:12,rings:8})}for(let M=0;M<62;M++){const y=Math.floor(M/10),v=-1.724+M%10*.334+y%2*.132+(x()-.5)*.159,T=-.822+y*.273+(x()-.5)*.14,b=-.909+(x()-.5)*.012,A=M%9===0,_=A?13334428:M%3?6864305:5676715,S=bt(e,.101,_,[v,b,T],[A?1.01:1.37+x()*.267,.315,.838+x()*.182],M,{strength:.195,roughness:.47});if(S.rotation.y=(x()-.5)*1.746,!A)for(const P of[-1,1])ht(S,[[P*.054,0,-.025],[P*.083,-.01,.006],[P*(.111+x()*.04),-.032,.042]],.008,_,{segments:6});const E=Qe(e,.044,10060235,[v-.01,b+.022,T],{roughness:.32,segments:14,rings:9,scale:[1.17,.634,1]});E.rotation.y=S.rotation.y,Qe(e,.014,16758500,[v+.008,b+.043,T+.009],{segments:8,rings:5}),A&&(Qe(e,.074,14128811,[v+.129,b+.007,T+.05],{scale:[1.125,.624,1],segments:14,rings:9}),Qe(e,.034,10060235,[v+.135,b+.036,T+.05],{scale:[1,.703,1],segments:10,rings:7}))}for(let M=0;M<7;M+=1)Qe(e,.05,10148036,[-1.2+x()*2.4,-.74+x()*.18,-.4+x()*.8],{glow:.18,segments:8,rings:6});const h=new Be;h.position.set(-2.65,1.6,.25),h.rotation.z=.3;const p=[[.021,-1.223],[.048,-1.05],[.101,-.83],[.101,.7],[.157,.76],[.16,.88]].map(([M,y])=>new pe(M,y));return ye(new ln(p,32),Kn(12577273,.12),null,null,h),tt(h,[0,.754,0],.166,.158,1205624),Rn(h,[0,.754,0],.166,.103,2592660,26),Qe(h,.234,2524570,[0,1.069,0],{scale:[1,1.64,1],roughness:.48}),ye(new st(.086,.084,.872,22),Zt(16144200,.515),[0,-.398,0],null,h),ye(new st(.084,.018,.38,22),Zt(16748149,.448),[0,-1.024,0],null,h),Fn(h,16,11721444,(M,y)=>{M.position.set(0,-.677+y*.079,.102),M.scale.set(y%5===0?.136:.069,.012,.01)}),Qe(h,.068,16749936,[0,-1.303,0],{glass:!0,opacity:.655,scale:[1,1.43,1]}),e.add(h),h.userData.dissection={title:"移液管",note:"移液管用于转移液体。"},Pe(e,"T 培养瓶",[-1.7,1.15,.5],"T-FLASK"),Pe(e,"滤膜盖",[2.85,1.65,.2],"FILTER CAP"),Pe(e,"培养基 / 液面",[.35,-.3,.8],"MEDIUM / MENISCUS"),Pe(e,"贴壁细胞单层",[-.8,-1.05,.5],"CELL MONOLAYER"),Pe(e,"移液管（分开展示）",[-2.1,2.35,.3],"PIPETTE"),e.userData.update=M=>{h.position.y=1.6+Math.sin(M*.5)*.02},e}const Mn={id:"frap",course:"细胞生物学",chapter:"第二章 · 第三章",section:"第四节 · 第二节",title:"膜的流动性与 FRAP",en:"MEMBRANE FLUIDITY & FRAP",pages:"pp. 35–39 · 49–55",duration:"10–15 min",objectives:["在膜平面内辨认荧光标记分子、漂白区域与恢复曲线。","按漂白前 → 局部漂白 → 分子交换 → 恢复平台解释 FRAP。","区分可移动比例对恢复平台的影响与交换快慢对恢复时间的影响。","用对照记录说明：短时间内没有恢复完全，不能直接证明分子永久不动。"],structures:[{id:"membrane",label:"流动的膜平面",en:"MEMBRANE PLANE",tag:"侧向运动",position:[-1.75,-.6,.15],summary:"膜脂和部分膜蛋白能够在膜平面内侧向运动。",detail:"本课把膜局部展开，观察被标记分子的侧向运动。膜骨架、结合伙伴和局部环境可限制运动；并非所有膜分子都具有相同的活动范围。",fact:"膜的流动性不等于物质可以自由穿过膜，也不等于所有分子都自由扩散。"},{id:"fluorophore",label:"荧光标记分子",en:"LABELED MOLECULE",tag:"示踪",position:[-1.25,-.4,.55],summary:"荧光标记把一类目标分子的运动转化为可观察的光信号。",detail:"光漂白使标记失去发光能力。这里假定漂白不改变目标分子的运动、没有可逆光开关：漂白后分子仍在，失去的只是可见荧光。",fact:"恢复的亮度来自未漂白分子进入观察区域，不是原来的荧光标记自行修复。"},{id:"bleach-region",label:"局部漂白区域",en:"BLEACHED ROI",tag:"固定观察区",position:[.72,-.4,.08],summary:"先用强光漂白一小片区域，再用弱光连续测量同一区域。",detail:"ROI 是选定的观察区域。本课保持它的大小与漂白深度不变，只改变可移动比例或相对交换速度，从而做单一变量对照。",fact:"漂白区是测量位置，不是膜上被挖出的洞；恢复过程也不是细胞补膜。"},{id:"recovery-curve",label:"荧光恢复曲线",en:"RECOVERY CURVE",tag:"定量读图",position:[2.25,-.05,.15],summary:"横轴是漂白后的相对时间，纵轴是相对荧光强度。",detail:"在本课模型中，恢复平台反映可移动比例；到达恢复幅度一半的时间反映交换快慢。真实实验还需校正背景、采集漂白并检查观察时间是否足够。",fact:"可移动比例 =（平台 − 漂白后强度）÷（漂白前强度 − 漂白后强度）；它不直接等于平台读数。"}],mechanism:{note:"这是局部膜面的 FRAP 示意。漂白前强度归一为 100，漂白后为 20；被漂白标记不自行恢复，亮度恢复来自分子交换。",steps:[{id:"baseline",title:"记录漂白前的荧光",state:0,highlight:"fluorophore",body:"选定膜上的一小片观察区域，在弱光下记录荧光基线，并把该强度归一为 100。",key:"同一观察区、同一测量尺度，才能比较后续强度。"},{id:"bleach",title:"强光局部漂白",state:1,highlight:"bleach-region",body:"短暂强光使区域内一部分标记失去发光能力，示意强度降至 20。膜和目标分子仍然存在。",key:"漂白降低的是荧光信号，不是把分子从膜上清除。"},{id:"exchange",title:"未漂白分子进入区域",state:2,highlight:"membrane",body:"在膜平面内，未漂白的可移动分子进入观察区域，漂白分子也可离开，区域内荧光逐渐回升。",key:"观察到的是分子交换。真实 FRAP 的恢复还可能受到结合与解离过程影响。"},{id:"plateau",title:"比较恢复平台与快慢",state:3,highlight:"recovery-curve",body:"交换持续后，强度趋于平台。本课中可移动比例决定平台高度，交换速度决定趋近平台的快慢。",key:"平台是长期极限；曲线末端的有限时间读数不一定已达到平台。"}]},experiment:{taskId:"mobile-fraction-reduction",initialConditions:{mobileFraction:80,exchangeRate:100},targetConditions:{mobileFraction:40,exchangeRate:100},title:"可移动比例与恢复平台",prompt:"相对于初始条件（可移动比例 80%、相对交换速度 100%），把可移动比例调到 40%，保持交换速度为 100%。长期恢复平台会怎样变化？",predictionOptions:[{id:"unchanged",label:"不变：只改变恢复快慢"},{id:"decrease",label:"降低：可交换的分子比例减少"},{id:"increase",label:"升高：不可移动分子越多，恢复越多"}],correctPrediction:"decrease",assumptions:["这是单指数概念模型，时间是相对单位；曲线不是实测数据，交换速度也不等于真实扩散系数。","漂白前强度固定为 100，漂白后固定为 20；漂白区域、温度和其余条件保持不变。","假定周围未漂白分子库足够大，漂白不改变运动；忽略背景、采集漂白、可逆光开关和新分子合成。","“不可移动”限定在选定实验时间尺度内；30 个相对时间单位的记录末端不一定等于长期平台。"],explanation:"保持交换速度为 100% 时，可移动比例由 80% 降至 40%，理论平台由 84 降至 52，恢复半时仍约为 3.47 个相对时间单位。若只减慢交换，平台不变，但相同时间内恢复更少。",zeroMobile:"可移动比例为 0% 时，本模型没有可交换的荧光贡献，曲线保持在 20；恢复幅度为零，因此恢复半时没有定义。",normal:"把当前曲线与初始条件对照：先比较长期平台，再比较达到各自恢复幅度一半所需的时间。",slowExchange:"较慢交换会使曲线更缓。有限时间内恢复不足，可能只是尚未到达平台，不能直接判断所有未恢复分子永久固定。"},exercises:[{type:"identify",prompt:"隐藏标签后，点击模型中的局部漂白区域。",answer:"bleach-region",success:"正确。这是固定的观察区域；漂白后继续测量同一区域内的荧光强度。",failure:"再找一找：目标是膜面上圈出的局部观察区域，不是单个荧光分子，也不是旁边的恢复曲线。"},{type:"ordering",prompt:"把一次 FRAP 实验按观察顺序排列。",steps:[{id:"exchange",label:"未漂白分子进入区域，荧光回升"},{id:"baseline",label:"记录漂白前荧光基线"},{id:"plateau",label:"比较恢复平台与恢复快慢"},{id:"bleach",label:"强光局部漂白，荧光骤降"}],answer:["baseline","bleach","exchange","plateau"],success:"顺序正确：先记录基线，再局部漂白，观察分子交换引起的恢复，最后解读曲线。",failure:"先知道漂白前有多亮，才能解释漂白后的下降与恢复；平台需要在恢复过程之后判断。"},{type:"analysis",prompt:"两组可移动比例均为 80%，其他条件相同，B 组交换速度更慢。观察到 B 组在第 30 个相对时间单位更暗，最合理的判断是什么？",options:[{id:"a",label:"B 组一定有更多永久不动的分子"},{id:"b",label:"B 组可能尚未接近平台；应延长观察，不能只凭末端亮度判断可移动比例"},{id:"c",label:"漂白标记正在自行修复，修复速度决定平台"}],answer:"b",success:"正确。在本模型中，两组长期平台相同；较慢交换会延缓恢复。真实实验还需检查背景、采集漂白、区域大小和结合动力学。",failure:"把“恢复得慢”和“最终能恢复多少”分开。短时间读数偏低不必然代表可移动比例更低，漂白标记也不是自行修复。"}],completion:{title:"膜的流动性与 FRAP · 已完成",body:"你已完成结构辨认、四步机制、对照实验与三项练习。现在可以用恢复平台和恢复快慢这两个不同指标，解释膜分子的运动证据。"}};function Q1(i){return Mn.structures.find(e=>e.id===i)||null}const ch=20,Zn=30;function uh(i){return!!(i&&Number.isInteger(i.mobileFraction)&&i.mobileFraction>=0&&i.mobileFraction<=100&&i.mobileFraction%10===0&&Number.isInteger(i.exchangeRate)&&i.exchangeRate>=25&&i.exchangeRate<=200&&i.exchangeRate%25===0)}function Pl(i,e){return ch+.8*i.mobileFraction*(1-Math.exp(-i.exchangeRate/100*Math.max(0,e)/5))}function Il(i,e){if(!uh(i))throw new TypeError("Invalid FRAP conditions");if(!Mn.experiment.predictionOptions.some(s=>s.id===e))throw new TypeError("Choose a prediction before running the experiment");const t=Mn.experiment.targetConditions,n=i.mobileFraction===t.mobileFraction&&i.exchangeRate===t.exchangeRate;return{plateau:ch+.8*i.mobileFraction,halfTime:i.mobileFraction===0?null:Math.round(Math.LN2*5/(i.exchangeRate/100)*100)/100,samples:Array.from({length:Zn+1},(s,r)=>({time:r,intensity:Pl(i,r)})),conditionsMet:n,predictionCorrect:n?e===Mn.experiment.correctPrediction:null}}function j1(i){const e=new Be;e.userData.distance=11,Ms(e,6.1,3.32,-1.35),et(e,5.28,.09,2.95,6861507,[0,-1.215,0],null,{glass:!0,opacity:.21}),Fn(e,51,12050911,(S,E)=>{S.position.set((E-25)*.1,-1.161,1.375),S.scale.set(.012,.005,E%5===0?.119:.051)}),ye(new Pt(2,56,34),Zt(5544633,.082),[0,-.74,0],null,e,[1.275,.244,.671]),mt(e,1,.01,8843223,[0,-.74,0],[Math.PI/2,0,0],{transparent:!0,opacity:.4}).scale.set(2.55,1.342,1),na(e,{width:4.2,depth:2.65,y:-.59,half:.1,spacing:.18,ellipse:!0});for(const[S,E]of[[.35,4966580],[2,6215362],[3.8,4173471],[5.1,6741194]]){const P=Math.cos(S)*1.16,U=Math.sin(S)*.82;ki(e,.06,.36,E,[P,-.47,U],[0,0,S*.24],{transparent:!0,opacity:.8}),ht(e,[[P,-.32,U],[P+.08,-.16,U+.03],[P+.02,-.02,U+.08]],.01,10092516,{glow:.4})}bt(e,.48,10585789,[-.58,-.89,.02],[1.1,.32,.85],3,{glass:!0,opacity:.55}),bt(e,.14,13933758,[-.58,-.87,.02],[1,.4,1],1);const n=fn(781);for(let S=0;S<110;S+=1){const E=n()*Ye,P=.55+Math.sqrt(n())*1.25,U=Math.cos(E)*P,R=Math.sin(E)*P*.72;Math.hypot(U-.72,R-.08)<.62||Qe(e,.023+n()*.019,4849580,[U,-.43+n()*.04,R],{glow:.65,segments:7,rings:5})}const s=new Be;s.position.set(-1.25,-.39,.55);for(let S=0;S<5;S+=1)Qe(s,.048,4849580,[Math.cos(S*2.4)*.12,.02,Math.sin(S*2.4)*.09],{glow:.85,segments:10,rings:7});e.add(s),s.userData.dissection={title:"荧光标记",note:"荧光标记使分子的移动能够通过光强变化观察。"};const r=new Be;r.position.set(.72,-.4,.08);const a=ye(new kr(.5,40),new Vt({color:2883538,transparent:!0,opacity:.6,side:Ft,depthWrite:!1}),[0,0,0],[-Math.PI/2,0,0],r);a.name="frap-roi-fluorescence",mt(r,.56,.012,6356952,[0,.01,0],[Math.PI/2,0,0],{glow:.5,transparent:!0,opacity:.65}),mt(r,.76,.01,10485736,[0,.02,0],[Math.PI/2,0,0],{transparent:!0,opacity:.22}),et(r,1.16,.007,.009,11927536,[0,.035,0],null,{transparent:!0,opacity:.28}),et(r,.009,.007,1,11927536,[0,.035,0],null,{transparent:!0,opacity:.28});for(let S=0;S<4;S+=1){const E=S/4*Ye;Qe(r,.018,16777215,[Math.cos(E)*.65,.04,Math.sin(E)*.55],{glow:.6,segments:6,rings:4})}e.add(r),r.userData.dissection={title:"漂白区 ROI",note:"这是记录局部荧光强度随时间变化的区域。"};const o=[],l=[];for(let S=0;S<25;S+=1){const E=S*2.39996,P=.12+Math.sqrt((S+.5)/25)*.28,U=Math.cos(E)*P,R=Math.sin(E)*P,L=Qe(r,.036,4849580,[U,.055,R],{glow:.8,segments:8,rings:6});if(L.name=S<5?"frap-unbleached-resident":"frap-bleached-resident",o.push({mesh:L,x:U,z:R,angle:E}),S>=5){const C=Qe(r,.037,4849580,[Math.cos(E)*.9,.06,Math.sin(E)*.9],{glow:.8,segments:8,rings:6});C.name="frap-unbleached-arrival",l.push({mesh:C,x:U,z:R,angle:E})}}const c=at(e,"物镜","物镜参与聚焦照明和收集来自样品的荧光。");oh(c,[.72,.94,.08],.437,.984,2537410);const d=ye(new st(.02,.09,1.65,14),new Vt({color:16744392,transparent:!0,opacity:.57,blending:mn,depthWrite:!1}),[.72,.48,.08],null,e);d.name="frap-bleach-pulse";const m=new Be;for(let S=0;S<3;S+=1)mt(m,.62+S*.13,.01,16752585,[.72,-.36+S*.1,.08],[Math.PI/2,0,0],{transparent:!0,opacity:.14});e.add(m);const u=new Be;u.position.set(2.25,-.05,.15),u.rotation.y=-.32,u.scale.setScalar(1.168),lh(u,1.16,.82),et(u,.012,.52,.012,7780522,[-.43,-.02,.045],null,{transparent:!0,opacity:.6}),et(u,.88,.01,.012,7780522,[0,-.27,.045],null,{transparent:!0,opacity:.6});for(let S=1;S<=3;S+=1)et(u,.82,.004,.006,3116927,[0,-.27+S*.12,.042],null,{transparent:!0,opacity:.24}),et(u,.004,.48,.006,3116927,[-.43+S*.2,-.02,.042],null,{transparent:!0,opacity:.2});const f=new Float32Array(189),g=new Ct;g.setAttribute("position",new dn(f,3));const x=new Oc(g,new $o({color:8257486}));x.name="frap-recovery-curve",u.add(x);const h=new bn(new st(.009,.009,1,6),new Vt({color:8257486}),62);h.frustumCulled=!1,u.add(h);const p=Qe(u,.035,16766078,[-.29,.23,.07],{glow:1,segments:10,rings:7});p.name="frap-recovery-marker",e.add(u),u.userData.dissection={title:"恢复曲线",note:"曲线记录漂白区域的荧光强度随时间的变化。"};const M={mobileFraction:80,exchangeRate:100},y={active:!1,mode:"mechanism",step:0,result:null,elapsed:0,signature:"",conditions:{...M}};let v=null,T=null;function b(S){if(v===S.mobileFraction&&T===S.exchangeRate)return;v=S.mobileFraction,T=S.exchangeRate,f.set([-.43,.23,.06,-.29,.23,.06]);for(let R=0;R<=60;R+=1){const L=Zn*R/60,C=(R+2)*3;f[C]=-.29+.72*R/60,f[C+1]=-.27+Pl(S,L)/200,f[C+2]=.06}g.attributes.position.needsUpdate=!0,g.computeBoundingSphere();const E=new D,P=new D,U=new Tt;for(let R=0;R<62;R++)E.fromArray(f,R*3),P.fromArray(f,(R+1)*3),U.position.lerpVectors(E,P,.5),U.scale.y=E.distanceTo(P),U.rotation.z=Math.atan2(E.x-P.x,P.y-E.y),U.updateMatrix(),h.setMatrixAt(R,U.matrix);h.instanceMatrix.needsUpdate=!0}e.userData.picks=Object.fromEntries([["membrane",[-1.75,-.6,.15]],["fluorophore",[-1.25,-.39,.55]],["bleach-region",[.72,-.4,.08]],["recovery-curve",[2.25,-.05,.15]]].map(([S,E])=>[S,{...Q1(S),position:new D(...E)}]));const A=new Vt({transparent:!0,opacity:0,depthWrite:!1});function _(S,E,P,U=e){const R=ye(S,A,E,null,U);return R.userData.pick=e.userData.picks[P],R}return _(new En(1,.4,1.4),[-1.95,-.64,-.05],"membrane"),_(new Pt(.32,12,8),[-1.25,-.39,.55],"fluorophore"),_(new Pt(.57,16,10),[.72,-.4,.08],"bleach-region"),_(new En(1.25,.92,.16),[0,0,0],"recovery-curve",u),e.userData.applyExperiment=(S={})=>{y.conditions.mobileFraction=S.mobileFraction!=null&&Number.isFinite(S.mobileFraction)?Math.max(0,Math.min(100,S.mobileFraction)):M.mobileFraction,y.conditions.exchangeRate=S.exchangeRate!=null&&Number.isFinite(S.exchangeRate)?Math.max(25,Math.min(200,S.exchangeRate)):M.exchangeRate},e.userData.applyLesson=(S={})=>{const E=!!S.active,P=S.mode==="experiment"?"experiment":"mechanism",U=S.experimentResult||null,R=U?JSON.stringify([U.plateau,U.halfTime,U.runId,U.attemptId,y.conditions.mobileFraction,y.conditions.exchangeRate]):"";(E!==y.active||P!==y.mode||R!==y.signature)&&(y.elapsed=0),y.active=E,y.mode=P,y.result=U,y.signature=R,y.step=S.step!==void 0&&Number.isInteger(S.step)?Math.max(0,Math.min(3,S.step)):0},e.userData.update=(S,E=0,{reducedMotion:P=!1}={})=>{const U=y.active&&y.mode==="experiment"?y.conditions:M;b(U);let R=!1,L=!1,C=0;if(y.active&&y.mode==="experiment")R=!y.result,y.result&&(y.elapsed=P?Zn:Math.min(Zn,y.elapsed+Math.max(0,Math.min(E,.05))*4),C=y.elapsed,L=!P&&C<.8);else if(y.active)R=y.step===0,L=y.step===1,C=y.step<=1?0:y.step===2?5:Zn;else if(P)C=Zn;else{const F=S%10;R=F<2,L=F>=2&&F<2.25,C=Math.max(0,Math.min(Zn,(F-2.25)*4))}const O=R?100:Pl(U,C),k=R||U.mobileFraction===0?0:(O-20)/(.8*U.mobileFraction);a.material.opacity=.018+O*.0034,d.visible=L,m.visible=L,g.setDrawRange(0,R?2:3+Math.floor(C/Zn*60)),h.count=g.drawRange.count-1,p.position.set(R?-.29:-.29+C/Zn*.72,-.27+O/200,.075),o.forEach(({mesh:F,x:B,z:G,angle:W},ne)=>{const le=!R&&ne>=5;F.material.emissiveIntensity=le?.015:.8,F.material.color.setHex(le?1055282:4849580);const Ce=ne>=5&&(ne-5)/20<U.mobileFraction/100&&!R?k*.7:0;F.position.set(B+Math.cos(W)*Ce,.055,G+Math.sin(W)*Ce)}),l.forEach(({mesh:F,x:B,z:G,angle:W},ne)=>{F.visible=!R&&ne/20<U.mobileFraction/100;const le=Math.cos(W)*.9,Te=Math.sin(W)*.9;F.position.set(le+(B-le)*k,.06,Te+(G-Te)*k)})},e.userData.update(0,0),Pe(e,"膜的侧向流动",[-1.85,.35,.4],"LATERAL DIFFUSION"),Pe(e,"荧光标记",[-1.35,-.85,.6],"FLUORESCENT LABEL"),Pe(e,"物镜",[1.45,1.45,.2],"OBJECTIVE"),Pe(e,"漂白区 ROI",[1.05,-.85,.2],"BLEACH ROI"),Pe(e,"激光脉冲",[1.55,1,.1],"LASER PULSE"),Pe(e,"恢复曲线",[2.65,-.85,.35],"RECOVERY"),e}function ex(i){const e=new Be;e.userData.distance=11.4,Ms(e,6.06,3.15,-1.45),et(e,5.55,.087,2.51,4886179,[0,-1.307,0],null,{glass:!0,opacity:.245}),na(e,{width:5.1,depth:2,y:-.88,half:.14,spacing:.2,holes:[[-.42,0,.2],[.42,0,.2]]});for(const h of[-.42,.42]){const p=Math.sign(h),M=Array.from({length:57},(y,v)=>{const T=v*Ye/9;return[h+.094*Math.cos(T),-1.111+v*.017,.094*Math.sin(T)]});ht(e,M,.047,7830226,{segments:115,roughness:.48}),ht(e,[[h,-1.038,0],[h+p*.116,-1.147,.134],[h+p*.232,-1.183,.091],[h+p*.341,-1.164,.18]],.042,10916048,{segments:24}),bt(e,.245,5532335,[h,.016,.02],[.82,1.31,.78],h*4,{strength:.157}),bt(e,.303,7701692,[h,.411,.02],[.93,1.18,.88],h*4,{strength:.18}),bt(e,.173,9874641,[h+p*.117,.593,.018],[1,1.22,1],h*3),ht(e,[[h,-.184,.082],[h-p*.148,.03,.105],[h,.18,.239],[h+p*.2,.42,.197],[h,.562,.198],[h,.747,.129]],.045,11512278,{segments:32})}ki(e,.11,.5,9545196,[0,.16,0],[0,0,Math.PI/2],{transparent:!0,opacity:.7});const t=new Be;t.position.set(-.42,.95,.12);const n=Qe(t,.137,1498111,[0,0,0],{glow:1,segments:28,rings:18});e.add(t),t.userData.dissection={title:"供体荧光团",note:"供体被激发后，可以将能量转移给邻近的受体。"};const s=new Be;s.position.set(.42,.95,.12);const r=Qe(s,.137,16749634,[0,0,0],{glow:.5,segments:28,rings:18});e.add(s),s.userData.dissection={title:"受体荧光团",note:"受体获得能量后可以发出荧光。"};for(const[h,p]of[[t,2604521],[s,15960887]]){h.name="fluorescent-protein-beta-barrel";for(let y=0;y<11;y++){const v=[],T=[];for(let A=0;A<=12;A++){const _=A/12,S=(y%2===0?1:-1)*(_-.5)*.529,E=A===12?.018:A===10?.257:.147;for(const U of[-1,0,1]){const R=y*Ye/11+S*.715+U*E,L=.191+.043*Math.sin(_*Math.PI)+(U===0?.01:0);v.push(Math.cos(R)*L,S,Math.sin(R)*L)}if(A===0)continue;const P=(A-1)*3;T.push(P,P+1,P+3,P+3,P+1,P+4,P+1,P+2,P+4,P+4,P+2,P+5)}const b=new Ct;b.setAttribute("position",new je(v,3)),b.setIndex(T),b.computeVertexNormals(),ye(b,xt(qe(p,{side:Ft,roughness:.28,metalness:.12}),"protein"),null,null,h)}const M=Array.from({length:34},(y,v)=>{const T=v*.59;return[.047*Math.sin(T),-.247+v*.015,.047*Math.cos(T)]});ht(h,M,.022,p,{segments:45})}const a=new Be;a.name="fret-distance",e.add(a);const o=[t,s].map((h,p)=>{const M=p?16755540:5170431,y=ye(new Pt(.237,28,16),new Vt({color:M,transparent:!0,opacity:.12,blending:mn,depthWrite:!1}),null,null,h),v=mt(h,.261,.008,M,[0,0,0],[Math.PI/2,0,0],{transparent:!0,opacity:.52});return{halo:y,marker:v}});et(a,.84,.014,.014,12058610,[0,1.34,.12],null,{transparent:!0,opacity:.45});for(const h of[-.42,.42])et(a,.012,.12,.012,10483682,[h,1.3,.12],null,{transparent:!0,opacity:.45});for(let h=1;h<5;h+=1)et(a,.01,.045,.01,10483682,[-.42+h*.168,1.36,.12],null,{transparent:!0,opacity:.34});const l=at(e,"滤光组件","不同滤光元件用于分开激发光和发射光。");et(l,.72,.46,.34,1523523,[1.45,.08,.98],null,{transparent:!0,opacity:.65,metalness:.25}),et(l,.58,.035,.24,6154495,[1.45,.08,.98],[0,0,.72],{glow:.6,transparent:!0,opacity:.7}),et(l,.58,.035,.24,16757854,[1.45,.08,.98],[0,0,-.72],{glow:.35,transparent:!0,opacity:.6});for(const h of[-.156,.316])et(l,.755,.037,.386,At,[1.45,h,.98]);const c=[];for(const[h,p]of[[-.42,6154495],[.42,16757854]])tt(e,[h,2.865,.12],.291,.201,At,.139),Rn(e,[h,2.865,.12],.291,.149,ot,33),tt(e,[h,2.747,.12],.238,.068,ot,.139),tt(e,[h,2.981,.12],.29,.051,ot,.139),ye(new st(.14,.14,.048,32),qe(p,{emissive:p,emissiveIntensity:.36}),[h,2.746,.12],null,e),c.push(et(e,.012,1,.012,p,[h,1.99,.12],null,{glow:.5}));const d=ye(new st(.025,.115,1,32),new Vt({color:6154495,transparent:!0,opacity:.24,blending:mn,depthWrite:!1}),[-.42,1.95,.12],null,e),m=ye(new st(.025,.13,1,32),new Vt({color:16757854,transparent:!0,opacity:.18,blending:mn,depthWrite:!1}),[.42,1.95,.12],null,e),u=new Be;u.position.set(2.45,.15,.25),u.rotation.y=-.35,u.scale.setScalar(1.13),lh(u,1.22,.9),Fn(u,6,3167326,(h,p)=>{h.position.set(0,-.264+p*.103,.033),h.scale.set(.922,.008,.006)}),et(u,.7,.01,.012,8439991,[0,-.27,.05],null,{transparent:!0,opacity:.5});const f=ye(new En(.16,.5,.035),new Vt({color:4577791}),[-.19,-.27,.06],null,u),g=ye(new En(.16,.5,.035),new Vt({color:16756050}),[.19,-.27,.06],null,u);f.geometry.translate(0,.25,0),g.geometry.translate(0,.25,0),e.add(u),u.userData.dissection={title:"光谱读数",note:"供体与受体的发射信号可用于观察能量转移。"},n.name="fret-donor",r.name="fret-acceptor",f.name="fret-donor-bar",g.name="fret-acceptor-bar";const x=[d,m];return e.userData.update=h=>{const p=1+.32*Math.sin(h*Math.PI/4),M=1/(1+p**6);a.scale.x=p;for(let y=0;y<2;y++){const v=y?s:t,T=y?M:1-M,b=y?.42:-.42,A=b*p;v.position.x=A,v.rotation.y=(y?-1:1)*h*.35;const _=b-A,S=2.722-.95;for(const E of[c[y],x[y]])E.position.set((b+A)*.5,.95+S*.5,.12),E.scale.y=Math.hypot(_,S),E.rotation.z=-Math.atan2(_,S);o[y].halo.material.opacity=.038+.28*T,o[y].marker.material.opacity=.18+.62*T}n.material.emissiveIntensity=.16+1.75*(1-M),r.material.emissiveIntensity=.16+1.75*M,m.material.opacity=.029+.45*M,f.scale.y=1-M,g.scale.y=M},e.userData.update(0),Pe(e,"供体荧光团",[-1.3,1.55,.3],"DONOR"),Pe(e,"受体荧光团",[1.35,1.55,.3],"ACCEPTOR"),Pe(e,"能量转移",[0,1.32,.4],"ENERGY TRANSFER"),Pe(e,"距离 1–10 nm",[0,-.28,.5],"DISTANCE"),Pe(e,"供体发射 ↓ / 受体发射 ↑",[2.35,-.4,.4],"SPECTRAL SHIFT"),e}const hh={"01":F1,"02":z1,"03":G1,"04":H1,"05":V1,"06":W1,"07":X1,"08":q1,"09":$1,10:K1,11:Z1,12:J1,13:j1,14:ex};function tx(i,e){const t=Ht.find(s=>s.id===i);if(!t||!hh[t.no])throw new RangeError("Unknown model: "+i);const n=hh[t.no](e);return n.name=i,n}function dh(i){i.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(n=>n.dispose())})}function nx(i,e={}){const{onReady:t,onError:n,onModelChange:s,onPick:r}=e,a=["prokaryote","eukaryote"].includes(e.focus)?1:320,o=()=>Math.max(a,i.clientWidth||window.innerWidth),l=()=>Math.max(a,i.clientHeight||window.innerHeight),c=new Ju({antialias:!0,alpha:!1,powerPreference:"high-performance"});c.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),c.setSize(o(),l()),c.outputColorSpace=xn,c.toneMapping=Ts;const d=ce=>ce*2.22;c.toneMappingExposure=d(.42),c.domElement.className="cm-canvas",i.appendChild(c.domElement);const m=new No;m.background=new ke(1057587),m.fog=new Lo(1321785,.013);const u=new Tn(38,o()/l(),.1,80);u.position.set(0,2.4,13),u.lookAt(0,0,0);const f=d1(c,m,!1),g=new Wt(new Oi(4.85,.01,6,120),new Vt({color:8386532,transparent:!0,opacity:.2}));g.position.y=-3.18,g.rotation.x=Math.PI/2,m.add(g);const x=ye(new Fi(16,16),new $t({transparent:!0,depthWrite:!1,blending:mn,vertexShader:`varying vec2 point;
      void main() { point = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,fragmentShader:`varying vec2 point;
      void main() {
        float r = length(point), angle = atan(point.y, point.x);
        float rings = abs(fract(r * 2.1)-.5);
        float line = 1.-smoothstep(.015,.02+fwidth(r)*1.6,rings);
        float arcs = smoothstep(.12,.38,cos(3.*angle + floor(r*2.1)*1.54));
        float fade = 1.-smoothstep(3.,7.3,r);
        float power = fade*(.08*exp(-.4*r)+line*(.16+.64*arcs)) + .5*exp(-1.8*r*r);
        gl_FragColor=vec4(.12,.66,1.,power);
      }`}),[0,-3.13,0],[-Math.PI/2,0,0],m),h=new $f(18,36,1391676,795684);h.position.y=-3.2,h.material.transparent=!0,h.material.opacity=.1,m.add(h);const p=new Ct,M=520,y=new Float32Array(M*3),v=fn(912);for(let ce=0;ce<M;ce+=1)y[ce*3]=(v()-.5)*22,y[ce*3+1]=(v()-.5)*11,y[ce*3+2]=(v()-.5)*18;p.setAttribute("position",new dn(y,3));const T=new nf(p,new kc({color:10287337,size:.022,transparent:!0,opacity:.32,depthWrite:!1}));m.add(T);const b=new Be;m.add(b);const A=new Wt(new Oi(.58,.018,8,64),new Vt({color:10485736,transparent:!0,opacity:.9,depthWrite:!1,blending:mn}));A.visible=!1,m.add(A);let _=null;const S=new _u,E=new pe,P=new y1(c);P.addPass(new S1(m,u));const U=new _s(new pe(o(),l()),.16,.42,.97);P.addPass(U),P.addPass(new E1);const R=document.createElement("div");R.className="cm-label-layer",i.appendChild(R);const L=[];let C=null;const O=m1(i,()=>({model:C,spec:tr(C.userData.modelId)}));let k=[],F=13,B=13,G=.15,W=.15,ne=0,le=0,Te=!1,Ce=0,be=0,K=0,ie=0,me=0,Ie=!0,Se=!1,ae=!1;const Ae=new Yf;function J(){R.textContent="",L.length=0}let Z=null,z=!1;const _e=new D;function ve(ce){for(const ge of L)ge.el.setAttribute("aria-pressed",String(ge.item===ce));e.onStructure?.(ce)}function He(ce){J(),k=ce||[];const ge=C.userData.modelId==="prokaryote-eukaryote";if(z=["membrane-mosaic","transport"].includes(C.userData.modelId),Z=null,ge||z){const se=document.createElement("canvas");se.setAttribute("aria-hidden","true"),se.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none",R.appendChild(se),Z=se.getContext("2d")}if(k.forEach(se=>{const Re=document.createElement(se.explanation?"button":"div");Re.className=ge||z?"cm-label cm-callout":"cm-label",Re.innerHTML=`<i></i><span><b>${se.text}</b>${se.sub?`<em>${se.sub}</em>`:""}</span>`,se.explanation&&(Re.type="button",Re.classList.add("cm-structure"),Re.dataset.explanation=se.explanation,Re.setAttribute("aria-pressed",String(L.length===0)),Re.addEventListener("click",()=>ve(se))),R.appendChild(Re),L.push({el:Re,item:se,position:se.position})}),z)for(const se of L)se.top=se.position.y>.22;else if(Z)for(const se of[!0,!1]){const Re=L.filter(De=>De.position.x<0===se).sort((De,Ge)=>Ge.position.y-De.position.y);Re.forEach((De,Ge)=>{De.row=(Ge+.5)/Re.length})}}function ze(){const ce=o(),ge=l();Z&&((Z.canvas.width!==ce||Z.canvas.height!==ge)&&(Z.canvas.width=ce,Z.canvas.height=ge),Z.clearRect(0,0,ce,ge),Z.lineWidth=.85);for(const se of L){const Re=_e.copy(se.position).applyMatrix4(b.matrixWorld).project(u);se.x=(Re.x*.5+.5)*ce,se.y=(.5-Re.y*.5)*ge,se.visible=Re.z>-1&&Re.z<1&&Math.abs(Re.x)<1.1&&Math.abs(Re.y)<1.1}if(z)for(const se of[!0,!1]){const Re=L.filter(De=>De.top===se).sort((De,Ge)=>De.x-Ge.x);Re.forEach((De,Ge)=>{De.slot=(Ge+.5)/Re.length})}L.forEach((se,Re)=>{const{x:De,y:Ge,visible:X}=se;if(se.el.style.opacity=X?"1":"0",!!X){if(z){const we=ge*(se.top?.2:.8),ue=ce*se.slot;se.el.style.transform="translate("+ue+"px,"+we+"px) translate(-50%,-50%)",Z.strokeStyle="rgba(153,208,219,.64)",Z.beginPath(),Z.moveTo(ue,we),Z.lineTo(ue,we+(se.top?20:-20)),Z.lineTo(De,Ge),Z.stroke(),Z.fillStyle="#b1f6ff",Z.beginPath(),Z.arc(De,Ge,2,0,Ye),Z.fill()}else if(Z){const we=C.userData.focusedCell,ue=we?se.position.x<0:se.position.x*Math.cos(G)<0,$=Math.min(ce*.24,Math.max(82,ce*.16)),he=we?ue?12+se.el.offsetWidth:ce-12-se.el.offsetWidth:ue?$:ce-$,oe=we?ge*(.21+(se.row-.25)*1.1):ge*.12+se.row*(ge*.71-12);se.el.style.transform=`translate(${he}px,${oe}px) translate(${ue?"-100%":"0"},-50%)`;const Ne=se.el.getAttribute("aria-pressed")==="true";Z.strokeStyle=Ne?"#f3c18b":"rgba(144,204,211,.65)",Z.beginPath(),Z.moveTo(he,oe),Z.lineTo(he+(ue?10:-10),oe),Z.lineTo(De,Ge),Z.stroke(),Z.fillStyle=Ne?"#ffcb92":"#9aefff",Z.beginPath(),Z.arc(De,Ge,Ne?3:1.65,0,Ye),Z.fill()}else se.el.style.transform=`translate(${De}px, ${Ge}px) translate(-50%, -50%)`;se.el.style.zIndex=String(10+Re)}})}function We(ce){_=ce?ce.clone():null,A.visible=!!_}let Ze=0,H,nt;function fe(ce){nt?.remove(),H=null,nt=null,Ze=0,O.visible&&O.close();const ge=tr(ce);We(null),C&&(b.remove(C),dh(C)),C=tx(ge.id,e.focus),x.visible=ge.id==="prokaryote-eukaryote"&&!C.userData.focusedCell,C.userData.modelId=ge.id;const se=Ml[ge.id];if(se){nt=document.createElement("details"),nt.style.cssText="position:absolute;bottom:12px;left:12px;max-width:min(360px,94%);z-index:22;max-height:50%;overflow:auto";const Re=document.createElement("summary");Re.style.cssText="cursor:pointer;background:#0b202bef;color:#bdeee7;border-radius:5px;padding:5px 10px;width:fit-content",Re.textContent=ge.id==="centrifugation"?"四轮离心 · 查看组分":"微管动态 · 分步观察",nt.append(Re),i.append(nt),H=A1(nt,se,De=>{Ze=De})}b.add(C),k=C.userData.labels||[],He(k),F=C.userData.distance||13,B=F,G=.15,W=.15,ne=0,le=0,s&&s(ge),Se||(Se=!0,t&&t(ge))}function N(){W=.15,le=0,B=C?.userData.distance||13}function w(ce){Ie=!!ce}function V(){const ce=o(),ge=l();c.setSize(ce,ge),P.setSize(ce,ge),u.aspect=ce/ge,u.updateProjectionMatrix()}const Y=new ResizeObserver(V);Y.observe(i);function Q(ce){Te=!0,Ce=ce.clientX,be=ce.clientY,K=ce.clientX,ie=ce.clientY,me=performance.now(),c.domElement.setPointerCapture?.(ce.pointerId)}function xe(ce){if(!Te)return;const ge=ce.clientX-Ce,se=ce.clientY-be;Ce=ce.clientX,be=ce.clientY,W+=ge*.006,le=Math.max(-.65,Math.min(.65,le+se*.005))}function Ee(ce){if(!Te)return;Te=!1;const ge=Math.hypot(ce.clientX-K,ce.clientY-ie),se=performance.now()-me;if(ge>6||se>550||!C||!r)return;const Re=c.domElement.getBoundingClientRect();E.set((ce.clientX-Re.left)/Re.width*2-1,-((ce.clientY-Re.top)/Re.height)*2+1),S.setFromCamera(E,u);const De=S.intersectObjects(C.children,!0);for(const Ge of De){let X=Ge.object;for(;X&&!X.userData.pick;)X=X.parent;if(!X?.userData.pick)continue;const we=X.userData.pick;if(we.structure){const ue=L.find($=>$.item.text===we.structure);ue&&ve(ue.item);return}we.position&&We(we.position),r(we);return}}function te(ce){ce.preventDefault(),B=Math.max(7,Math.min(21,B+ce.deltaY*.008))}c.domElement.addEventListener("pointerdown",Q),window.addEventListener("pointermove",xe),window.addEventListener("pointerup",Ee),c.domElement.addEventListener("wheel",te,{passive:!1});const de=window.matchMedia?.("(prefers-reduced-motion: reduce)");function Me(){if(ae)return;if(O.visible){requestAnimationFrame(Me);return}const ce=Math.min(Ae.getDelta(),.05),ge=Ae.elapsedTime,se=!!de?.matches;Ie&&!Te&&!se&&(W+=ce*.1),G+=(W-G)*.09,ne+=(le-ne)*.09,F+=(B-F)*.08,b.rotation.y=G,b.rotation.x=ne;const Re=u.aspect<1?Math.min(1.8,1/Math.max(u.aspect,.55)):1,De=Z&&o()<520?1.2:1;if(u.position.z=F*Re*De,u.position.y=2.4+ne*1.3,u.lookAt(0,0,0),b.updateMatrixWorld(!0),_&&C&&(A.position.copy(_).applyMatrix4(C.matrixWorld),A.quaternion.copy(u.quaternion),A.scale.setScalar(se?1:1+Math.sin(ge*3)*.08)),H){const Ge=Ml[C.userData.modelId].duration;se||(Ze=(Ze+ce)%Ge),C.userData.update(Ze),H.update(Ze)}else C?.userData.update&&C.userData.update(ge,ce,{reducedMotion:se});se||(T.rotation.y=ge*.008),ze(),P.render(),c.setAnimationLoop(null),requestAnimationFrame(Me)}return fe(Ht[0].id),requestAnimationFrame(Me),{setModel:fe,resetView:N,setAutoRotate:w,setLessonState(ce={}){C?.userData.applyLesson&&C.userData.applyLesson(ce)},setExperiment(ce={}){C?.userData.applyExperiment&&C.userData.applyExperiment(ce)},openDissection:O.open,setLabelsVisible(ce){O.setAvailable(ce),R.style.visibility=ce?"visible":"hidden"},clearHighlight(){We(null)},selectPick(ce){const ge=C?.userData.picks?.[ce];ge&&(We(ge.position),r&&r(ge))},setExposure(ce){const ge=Math.max(.2,Math.min(.8,Number(ce)||.42));c.toneMappingExposure=d(ge)},getSpec:()=>C&&tr(C.userData.modelId),dispose(){ae=!0,nt?.remove(),O.dispose(),Y.disconnect(),c.domElement.removeEventListener("pointerdown",Q),window.removeEventListener("pointermove",xe),window.removeEventListener("pointerup",Ee),c.domElement.removeEventListener("wheel",te),C&&dh(C),c.setAnimationLoop(null),x.geometry.dispose(),x.material.dispose(),P.dispose(),c.dispose(),f.dispose(),c.domElement.parentNode===i&&i.removeChild(c.domElement),R.parentNode===i&&i.removeChild(R)}}}const ix=[{id:"ch01",no:"第一章",title:"绪论",pages:"1–17",scene:0,overview:"从细胞的发现、细胞学说的建立到现代细胞生物学的形成，建立“细胞是生命活动基本单位”的框架，并认识细胞的同一性与多样性。",sections:[{no:"第一节",title:"细胞学与细胞生物学",pages:"1–5",outline:["细胞的发现","细胞学说的建立及其意义","从经典细胞学到实验细胞学时期","细胞生物学学科的形成与发展"],summary:"细胞生物学从显微形态描述发展而来，在细胞学说、实验细胞学和分子生物学的基础上，形成研究细胞结构、功能与生命活动规律的综合学科。",points:["1665 年 Hooke 观察到细胞壁并命名“cell”；Leeuwenhoek 随后观察到活细胞。","1838—1839 年 Schleiden 与 Schwann 建立细胞学说；Virchow 补充“细胞来自细胞”。","20 世纪中叶以后，电子显微镜、分子生物学和活细胞成像把细胞研究推进到细胞器与分子机制层面。"],terms:[{t:"细胞学说",d:"一切生物由细胞构成；细胞是结构和功能的基本单位；细胞来自已存在的细胞。"},{t:"细胞生物学",d:"应用现代物理、化学和分子生物学方法，在细胞水平研究生命活动的学科。"}],check:{q:"细胞学说为什么是生物学的基础理论？",a:"它把生物界的统一性建立在可观察的细胞单位上，并与进化论、遗传学一起构成现代生物学的基础；后续研究都可在细胞层面追溯结构与功能。"}},{no:"第二节",title:"细胞的同一性与多样性",pages:"5–17",outline:["细胞是生命活动的基本单位","细胞的基本类型","病毒及其与细胞的关系"],summary:"所有细胞共享遗传密码、膜结构和能量代谢等基本机制，但原核与真核细胞在核膜、内膜系统和细胞骨架上存在根本差异。",points:["原核细胞没有核膜包围的细胞核，DNA 集中在拟核；核糖体为 70S，无典型膜性细胞器。","真核细胞有真正的细胞核、内膜系统和细胞骨架，核糖体为 80S。","病毒没有细胞结构，只能依赖活细胞复制，是介于生命与非生命之间的非细胞形态。"],terms:[{t:"原核细胞",d:"无核膜和真正细胞核的细胞，代表为细菌与古菌。"},{t:"真核细胞",d:"具有核膜、细胞核和多种膜性细胞器的细胞。"}],check:{q:"为什么说“原核细胞没有细胞器”并不准确？",a:"原核细胞有核糖体，部分还有内膜褶皱；只是没有由膜包围的细胞核和典型膜性细胞器。"}}]},{id:"ch02",no:"第二章",title:"细胞生物学研究方法",pages:"18–39",scene:0,overview:"细胞生物学依赖“看得见、分得开、测得准、改得动”的方法体系：显微成像、亚细胞分离、细胞培养与分子干预共同构成证据链。",sections:[{no:"第一节",title:"细胞形态结构的观察方法",pages:"18–30",outline:["光学显微镜","电子显微镜","扫描隧道显微镜"],summary:"显微技术的关键指标是分辨率，而不只是放大倍数；不同显微方法在活细胞、超微结构和表面形貌之间各有取舍。",points:["光学显微镜分辨率的理论极限受衍射限制；荧光、共聚焦和超分辨技术提高了对比度与定位精度。","透射电镜（TEM）观察超薄切片的内部结构；扫描电镜（SEM）观察表面形貌。","扫描隧道显微镜和原子力显微镜可在纳米尺度探测表面，但样品与成像条件要求高。"],terms:[{t:"分辨率",d:"能区分两个相邻物点的最小距离；是显微成像的核心指标。"},{t:"荧光显微镜",d:"用荧光探针标记特定分子，在暗背景下观察其分布与动态。"}],check:{q:"为什么电子显微镜的分辨率高于光学显微镜？",a:"电子的德布罗意波长远小于可见光，受衍射限制更小；同时电镜用电磁透镜聚焦电子束。"}},{no:"第二节",title:"细胞及其组分的分析方法",pages:"30–32",outline:["用超离心技术分离细胞组分","特异蛋白抗原的定位与定性","细胞内特异核酸的定位与定性","细胞成分的分析与细胞分选技术"],summary:"把细胞破碎、分级分离，再结合抗体、核酸探针和流式分选，可在细胞器与单细胞水平建立成分—定位—功能对应关系。",points:["差速离心按颗粒大小和密度分离细胞核、线粒体、微粒体等组分；密度梯度离心可进一步纯化。","免疫荧光/免疫电镜用特异抗体定位蛋白；原位杂交用核酸探针定位 DNA 或 RNA。","流式细胞术可对单细胞进行定量分析与分选，组学方法可并行读取转录本、蛋白和代谢物。"],terms:[{t:"差速离心",d:"通过逐级提高离心力，把不同大小和密度的细胞组分依次沉淀分离。"},{t:"免疫细胞化学",d:"用带标记的抗体在细胞原位检测特定抗原的分布。"}],check:{q:"分离线粒体时为什么要使用等渗缓冲液和蛋白酶抑制剂？",a:"等渗条件保护细胞器形态与膜完整性，蛋白酶抑制剂减少蛋白降解；低温操作也有助于保持活性。"}},{no:"第三节",title:"细胞培养与细胞工程",pages:"32–35",outline:["细胞培养","细胞工程"],summary:"体外培养使细胞成为可操控的实验系统；细胞融合、基因转移和基因编辑则把观察推进到功能干预。",points:["原代培养来自组织直接分离的细胞，细胞系可长期传代但可能发生表型漂移。","培养需要合适的培养基、血清/生长因子、温度、pH 和无菌环境；接触抑制与密度限制影响生长。","细胞融合、转基因、RNA 干扰和 CRISPR 基因编辑可用于构建疾病模型、生产蛋白和解析基因功能。"],terms:[{t:"原代培养",d:"直接从组织分离并首次培养的细胞，通常更接近体内表型。"},{t:"细胞系",d:"能在体外长期传代、具有相对稳定表型的细胞群体。"}],check:{q:"原代细胞与连续细胞系各有什么优缺点？",a:"原代细胞更接近体内状态，但传代有限、批次差异大；连续细胞系可长期扩增、重复性好，但可能积累遗传与表型改变。"}},{no:"第四节",title:"细胞及生物大分子的动态变化",pages:"35–39",outline:["荧光漂白恢复技术","酵母双杂交技术","荧光共振能量转移技术","放射自显影技术"],summary:"活细胞动态研究要回答“分子在哪里、和谁作用、停留多久、如何移动”，需要时间分辨的标记与扰动方法。",points:["FRAP 用强光漂白局部荧光，测量荧光恢复速度，推断分子的扩散与结合动力学。","FRET 通过两个荧光基团的能量转移，检测纳米尺度的分子间距离与相互作用。","酵母双杂交筛选蛋白—蛋白相互作用；放射自显影追踪放射性标记分子的合成、运输与定位。"],terms:[{t:"FRAP",d:"荧光漂白后恢复技术，用恢复曲线评估分子运动与交换速率。"},{t:"FRET",d:"荧光共振能量转移，可报告纳米尺度内的分子邻近与构象变化。"}],check:{q:"FRAP 恢复很快是否一定说明分子扩散快？",a:"不一定。恢复速度还受结合/解离、细胞区室和光斑大小影响；需结合模型和对照实验解释。"}}]},{id:"ch03",no:"第三章",title:"细胞质膜",pages:"40–55",scene:1,overview:"细胞质膜是厚度约 7.5 nm 的流动镶嵌界面，由膜脂、膜蛋白和糖类组成，负责边界、运输、信号、识别与连接。",sections:[{no:"第一节",title:"细胞质膜的结构模型与基本成分",pages:"40–49",outline:["细胞质膜的结构模型","膜脂","膜蛋白"],summary:"从三明治模型、单位膜模型到流动镶嵌模型，实验证据逐步确立了“脂双层为骨架、蛋白质镶嵌其中”的膜结构。",points:["流动镶嵌模型由 Singer 与 Nicolson 于 1972 年提出：膜脂形成可流动的双层，膜蛋白以镶嵌或贯穿方式分布。","膜脂以磷脂为主，还含胆固醇和糖脂；亲水头部朝向水相，疏水尾部向内。","膜蛋白分为整合膜蛋白和外周膜蛋白，承担运输、受体、酶、识别和结构连接等功能。"],terms:[{t:"流动镶嵌模型",d:"膜脂双层为流动骨架、蛋白质镶嵌其中的不对称二维液体模型。"},{t:"整合膜蛋白",d:"嵌入或贯穿脂双层的膜蛋白，通常需要去垢剂才能分离。"}],check:{q:"红细胞膜脂铺展面积为细胞表面积的 2 倍，说明了什么？",a:"说明膜脂以双分子层排列：每一层的脂质铺展开来约为原细胞表面积，两层相加为 2 倍。"}},{no:"第二节",title:"细胞质膜的基本特征与功能",pages:"49–55",outline:["膜的流动性","膜的不对称性","细胞质膜相关的膜骨架","细胞质膜的基本功能"],summary:"膜是动态、不对称的二维流体；膜骨架和细胞骨架限制蛋白运动，使膜在保持流动性的同时具有区域秩序。",points:["膜脂的侧向运动受脂肪酸不饱和度、链长、温度和胆固醇影响；胆固醇对流动性有双向调节。","膜蛋白可在膜平面扩散，但常被膜骨架、细胞连接或脂筏限制在特定区域。","膜的不对称性体现在脂质、蛋白和糖链的分布差异；糖链主要位于细胞外侧，形成糖萼。","基本功能包括界定边界、选择性运输、信号接收、细胞识别与连接、维持膜电位。"],terms:[{t:"膜的流动性",d:"膜脂和膜蛋白在二维平面内的侧向运动能力。"},{t:"膜骨架",d:"附着在膜内侧、支撑膜形状并限制膜蛋白运动的蛋白网络。"}],check:{q:"胆固醇如何影响膜的流动性？",a:"在较高温度下胆固醇限制磷脂尾巴运动、降低流动性；在低温下它又能阻止脂质紧密堆积，维持流动状态，呈双向调节。"}}]},{id:"ch04",no:"第四章",title:"物质的跨膜运输",pages:"56–73",scene:1,overview:"细胞质膜的选择透过性由膜转运蛋白、离子梯度和膜电位共同实现；小分子运输与膜泡运输分工协作。",sections:[{no:"第一节",title:"膜转运蛋白与小分子及离子的跨膜运输",pages:"56–62",outline:["膜转运蛋白","小分子及离子的跨膜运输类型"],summary:"脂双层对带电和极性分子基本不通透；通道蛋白和载体蛋白使离子、糖和氨基酸能够顺浓度或电化学梯度跨膜。",points:["简单扩散适用于脂溶性小分子和小的不带电分子；协助扩散需要通道或载体，仍顺电化学梯度。","通道蛋白形成亲水孔道，载体蛋白通过构象变化转运底物；两者都具有选择性。","Na⁺/K⁺ 等离子的不均匀分布形成膜电位，静息时膜内负、膜外正。"],terms:[{t:"通道蛋白",d:"在膜上形成亲水孔道、允许特定离子或分子快速通过的膜蛋白。"},{t:"载体蛋白",d:"通过构象变化把底物跨膜转运的膜蛋白，可介导被动或主动运输。"}],check:{q:"协助扩散与简单扩散的根本共同点是什么？",a:"两者都顺电化学梯度、不需要细胞直接消耗 ATP；区别是协助扩散需要膜转运蛋白。"}},{no:"第二节",title:"ATP 驱动泵与主动运输",pages:"62–68",outline:["P 型泵","V 型质子泵和 F 型质子泵","ABC 超家族","离子跨膜转运与膜电位"],summary:"主动运输逆电化学梯度进行，需要 ATP 或其它能源；泵蛋白建立并维持离子梯度，是膜电位和次级运输的基础。",points:["P 型 ATP 酶在转运循环中发生磷酸化，如 Na⁺/K⁺-ATP 酶、Ca²⁺-ATP 酶。","V 型质子泵主要位于液泡/溶酶体膜；F 型质子泵利用质子梯度合成 ATP，也见于细菌质膜。","ABC 转运蛋白利用 ATP 转运多种底物；Na⁺/K⁺ 泵每水解 1 个 ATP 泵出 3 个 Na⁺、泵入 2 个 K⁺。"],terms:[{t:"P 型 ATP 酶",d:"在转运过程中形成磷酸化中间体的一类离子泵。"},{t:"Na⁺/K⁺-ATP 酶",d:"维持细胞内高 K⁺、细胞外高 Na⁺ 的主动运输泵，参与膜电位与次级运输。"}],check:{q:"为什么 Na⁺/K⁺ 泵是生电性的？",a:"每循环净泵出 1 个正电荷（3 Na⁺ 出、2 K⁺ 入），使膜外更正，参与维持静息膜电位。"}},{no:"第三节",title:"胞吞作用与胞吐作用",pages:"68–73",outline:["胞吞作用的类型","胞吞作用与细胞信号转导","胞吐作用"],summary:"大分子和颗粒不能直接穿过脂双层，细胞通过膜的内陷、囊泡形成和外排完成摄取与分泌。",points:["胞吞包括吞噬、胞饮和受体介导的胞吞；网格蛋白参与许多受体—配体复合物的内吞。","内体分选决定受体是被回收还是进入溶酶体降解；胞吞也参与信号转导的调控。","胞吐通过分泌囊泡与质膜融合，把内容物释放到细胞外，同时补充膜成分。"],terms:[{t:"胞吞作用",d:"质膜内陷形成囊泡，将细胞外物质摄入细胞的过程。"},{t:"胞吐作用",d:"细胞内囊泡与质膜融合，把内容物释放到细胞外的过程。"}],check:{q:"受体介导的胞吞为什么具有高度选择性？",a:"配体先与质膜上的特异受体结合，受体—配体复合物在膜微区富集后被网格蛋白等包被，形成富集特定货物的囊泡。"}}]},{id:"ch05",no:"第五章",title:"细胞质基质与内膜系统",pages:"74–99",scene:5,overview:"细胞质基质与内膜系统共同组织细胞内区室：内质网、高尔基体和溶酶体在结构、功能发生上相互关联。",sections:[{no:"第一节",title:"细胞质基质及其功能",pages:"75–78",outline:["细胞质基质的涵义","细胞质基质的功能"],summary:"细胞质基质不是“背景液体”，而是包含代谢酶、核糖体、细胞骨架和信号分子的高度组织化区室。",points:["细胞质基质占细胞体积的很大比例，是糖酵解、蛋白翻译和多种信号反应发生的场所。","细胞骨架和膜结合位点使基质中的酶和mRNA形成区域化组织，提高反应效率。","基质还参与蛋白质折叠、修饰、运输和降解，并调节细胞形态与运动。"],terms:[{t:"细胞质基质",d:"细胞质中除细胞器和内含物以外的胶状介质，含酶、核糖体、离子和代谢物。"},{t:"细胞质",d:"质膜以内、核膜以外的全部内容，包括细胞质基质与细胞器。"}],check:{q:"为什么说细胞质基质具有“区室化”特征？",a:"细胞骨架、膜表面和蛋白复合物把酶与底物组织成局部微区，使代谢和信号反应在空间上有序，而不是均匀稀释的溶液反应。"}},{no:"第二节",title:"细胞内膜系统及其功能",pages:"78–99",outline:["内质网的结构与功能","高尔基体的形态结构与功能","溶酶体的结构与功能"],summary:"内质网、高尔基体和溶酶体通过膜泡运输连成动态网络，完成蛋白质与脂质合成、修饰、分选和降解。",points:["粗面内质网附着核糖体，合成分泌蛋白和膜蛋白；光面内质网参与脂质合成、解毒和钙储存。","高尔基体由顺面、中间区、反面扁囊组成，是糖基化修饰、分选和包装的枢纽。","溶酶体含酸性水解酶，在低 pH 下降解内吞物、细胞器和大分子；自噬把细胞质成分送入溶酶体。"],terms:[{t:"内质网",d:"由管状和扁囊状膜构成的连续网络，参与蛋白质与脂质合成。"},{t:"溶酶体",d:"含酸性水解酶的膜性细胞器，是细胞内降解的主要场所。"}],check:{q:"为什么溶酶体酶不会在合成后立即消化细胞自身？",a:"这些酶在 ER/高尔基体中合成并标记，经 M6P 受体分选进入内体/溶酶体；只有在酸性环境中才充分激活，且多数以酶原形式存在。"}}]},{id:"ch06",no:"第六章",title:"蛋白质分选与膜泡运输",pages:"100–116",scene:5,overview:"蛋白质带有分选信号，细胞通过门控转运、跨膜转运和膜泡运输把它们送到正确区室；膜泡运输需要包被、Rab 和 SNARE 协同。",sections:[{no:"第一节",title:"细胞内蛋白质的分选",pages:"100–107",outline:["信号假说与蛋白质分选信号","蛋白质分选转运的基本途径与类型","蛋白质向线粒体和叶绿体的分选"],summary:"分选信号决定蛋白质的去向；分泌蛋白在翻译同时进入 ER，而线粒体/叶绿体蛋白多在后翻译阶段被转运。",points:["信号肽假说：N 端信号肽被 SRP 识别，SRP-核糖体复合体结合 ER 膜上的 SRP 受体，使新生肽链进入易位子。","蛋白质分选包括门控转运（核孔）、跨膜转运（ER、线粒体、叶绿体）和膜泡运输（内膜系统与分泌）。","线粒体蛋白通常带有 N 端的前导肽，在翻译完成后与线粒体外膜受体结合并被导入。"],terms:[{t:"信号肽",d:"引导新生蛋白进入特定区室的短肽序列，常位于 N 端。"},{t:"SRP",d:"信号识别颗粒，识别信号肽并暂停翻译、把核糖体带到 ER 膜。"}],check:{q:"分泌蛋白与线粒体蛋白进入相应区室的时间有什么不同？",a:"分泌蛋白在翻译同时（共翻译）进入 ER；线粒体蛋白多在翻译完成后（后翻译）进入线粒体。"}},{no:"第二节",title:"细胞内膜泡运输",pages:"107–116",outline:["膜泡运输概述","COPII 包被膜泡的装配及运输","COPI 包被膜泡的装配及运输","网格蛋白/接头蛋白包被膜泡的装配与运输","转运膜泡与靶膜的锚定和融合"],summary:"膜泡运输通过不同包被蛋白形成定向囊泡，再由 Rab 和 SNARE 保证停靠与融合的特异性，完成顺向与逆向运输。",points:["COPII 介导 ER→高尔基体的顺向运输；COPI 介导高尔基体→ER 的逆向运输，并回收 ER 驻留蛋白。","网格蛋白与接头蛋白介导 TGN→内体/溶酶体以及受体介导的内吞。","Rab 蛋白识别靶膜，SNARE 形成四螺旋束拉近并融合两层膜；M6P 标记把水解酶分选到溶酶体。"],terms:[{t:"COPII",d:"在 ER 出口位点形成、介导 ER→高尔基体顺向运输的包被蛋白复合体。"},{t:"SNARE",d:"介导膜泡与靶膜融合的蛋白家族，v-SNARE 与 t-SNARE 形成卷曲螺旋束。"}],check:{q:"COPII 与 COPI 的运输方向分别是什么？",a:"COPII 从 ER 到高尔基体（顺向）；COPI 从高尔基体回到 ER（逆向），也参与高尔基体内部的逆向运输。"}}]},{id:"ch07",no:"第七章",title:"线粒体和叶绿体",pages:"117–143",scene:3,overview:"线粒体和叶绿体是半自主性能量转换细胞器，分别通过氧化磷酸化和光合作用建立质子梯度并合成 ATP。",sections:[{no:"第一节",title:"线粒体与氧化磷酸化",pages:"117–126",outline:["线粒体的基本形态及动态特征","线粒体的超微结构","氧化磷酸化","线粒体与疾病"],summary:"线粒体由外膜、内膜、膜间隙和基质组成；电子传递链泵出质子，ATP 合酶利用质子回流合成 ATP。",points:["外膜含孔蛋白、通透性高；内膜富含心磷脂、通透性低，并折叠成嵴，显著扩大反应面积。","三羧酸循环在基质中进行，生成 NADH/FADH₂；电子经复合体 I–IV 传给 O₂，并泵出 H⁺。","H⁺ 经 ATP 合酶 F₀F₁ 回流，驱动 ADP + Pi 合成 ATP；线粒体功能障碍可导致多种疾病。"],terms:[{t:"嵴",d:"线粒体内膜向基质折叠形成的结构，扩大氧化磷酸化的反应面积。"},{t:"化学渗透",d:"跨内膜质子梯度驱动 ATP 合酶旋转、把 ADP 磷酸化为 ATP 的过程。"}],check:{q:"为什么线粒体内膜对质子低通透性是氧化磷酸化的前提？",a:"低通透性使电子传递泵出的 H⁺ 能在膜间隙积累，形成质子动力势；H⁺ 只能经 ATP 合酶回流，从而把能量耦合到 ATP 合成。"}},{no:"第二节",title:"叶绿体与光合作用",pages:"126–137",outline:["叶绿体的基本形态及动态特征","叶绿体的超微结构","光合作用"],summary:"叶绿体由双层膜、类囊体膜系统和基质组成；光反应在类囊体膜上生成 ATP 与 NADPH，暗反应在基质中固定 CO₂。",points:["类囊体膜上分布光系统 I、II、细胞色素 b6f 和 ATP 合酶；基粒由类囊体堆叠形成。","光系统吸收光能并推动电子传递，产生 ATP 和 NADPH，同时裂解水释放 O₂。","Calvin 循环利用 ATP 和 NADPH 固定 CO₂，生成三碳糖并再生 RuBP。"],terms:[{t:"类囊体",d:"叶绿体内部由膜围成的扁囊，堆叠形成基粒，是光反应的场所。"},{t:"Calvin 循环",d:"利用 ATP 与 NADPH 固定 CO₂、合成糖类的碳同化循环。"}],check:{q:"光合作用的光反应和暗反应分别发生在哪里？",a:"光反应在类囊体膜上进行；暗反应（Calvin 循环）在叶绿体基质中进行。"}},{no:"第三节",title:"线粒体和叶绿体的半自主性及其起源",pages:"137–143",outline:["线粒体和叶绿体的半自主性","线粒体和叶绿体的起源"],summary:"线粒体和叶绿体有自身 DNA、核糖体和部分基因表达系统，但多数蛋白由核基因编码；内共生学说解释其进化来源。",points:["线粒体/叶绿体 DNA 为环状，编码部分呼吸链或光合链蛋白以及 rRNA、tRNA。","绝大多数细胞器蛋白由核基因编码、在细胞质核糖体合成后被导入。","内共生学说认为它们起源于被真核细胞吞噬的细菌/蓝细菌；线粒体 DNA 多为母系遗传。"],terms:[{t:"半自主性",d:"细胞器拥有部分自身遗传系统，但多数蛋白仍依赖核基因。"},{t:"内共生学说",d:"线粒体和叶绿体起源于被宿主细胞吞噬的细菌或蓝细菌的学说。"}],check:{q:"线粒体“半自主”表现在哪些方面？",a:"它有自身环状 DNA、核糖体和部分基因表达，但多数线粒体蛋白由核基因编码并导入，复制与分裂也受核基因调控。"}}]},{id:"ch08",no:"第八章",title:"细胞骨架",pages:"144–176",scene:2,overview:"细胞骨架由微丝、微管和中间丝组成，维持形态、产生力、组织细胞器并支持运动；三类纤维的组成、极性和动力学各不相同。",sections:[{no:"第一节",title:"微丝与细胞运动",pages:"144–156",outline:["微丝的组成及其组装","微丝网络结构的调节与细胞运动","肌球蛋白：依赖于微丝的分子马达","肌细胞的收缩运动"],summary:"微丝是肌动蛋白组成的极性纤维，通过踏车行为和马达蛋白产生收缩、运动与形态变化。",points:["微丝直径约 7 nm，由 ATP-肌动蛋白聚合而成；正极聚合、负极解聚形成踏车行为。","肌球蛋白沿微丝运动，肌球蛋白 II 与肌动蛋白形成收缩系统，参与应力纤维和胞质分裂。","微丝网络在细胞皮层富集，通过成核、交联、切断和加帽蛋白动态重塑。"],terms:[{t:"微丝",d:"由肌动蛋白亚基组成的直径约 7 nm 的螺旋纤维。"},{t:"踏车行为",d:"微丝正极聚合、负极解聚，亚基持续流动而长度基本不变的现象。"}],check:{q:"为什么微丝需要 ATP 才能维持动态组装？",a:"ATP-肌动蛋白的聚合与 ATP 水解驱动亚基循环；ATP 结合状态促进正极添加，水解后促进负极解聚，形成踏车行为。"}},{no:"第二节",title:"微管及其功能",pages:"156–171",outline:["微管的结构组分与极性","微管的组装与解聚","微管组织中心","微管的动力学性质","微管结合蛋白","微管对细胞结构的组织作用","细胞内依赖于微管的物质运输","纤毛和鞭毛的结构与功能","纺锤体和染色体运动"],summary:"微管是 α/β 微管蛋白二聚体组成的中空管，具有动态不稳定性和极性，是运输轨道与纺锤体的核心。",points:["微管外径约 24 nm、内径约 15 nm，由 13 条原纤维围成；正极多朝向外周，负极靠近中心体。","微管正极在生长与快速解聚之间切换（动态不稳定性），受 GTP 帽和微管结合蛋白调控。","驱动蛋白多向正极、动力蛋白向负极运输货物；微管还构成纤毛、鞭毛和纺锤体。"],terms:[{t:"微管",d:"由 α/β 微管蛋白二聚体组成的极性中空管，直径约 24 nm。"},{t:"动态不稳定性",d:"微管正极在生长与快速解聚之间随机切换的行为。"}],check:{q:"紫杉醇为什么能抑制细胞分裂？",a:"紫杉醇稳定微管、抑制其解聚，使纺锤体微管无法正常重组，细胞停滞于 M 期并触发凋亡。"}},{no:"第三节",title:"中间丝",pages:"171–176",outline:["中间丝的主要类型和组成成分","中间丝的组装与表达","中间丝与其他细胞结构的联系"],summary:"中间丝是直径约 10 nm、无极性、抗拉力的绳索状纤维，主要承担机械支撑并把细胞与细胞、细胞与基质连接起来。",points:["中间丝由角蛋白、波形蛋白、结蛋白、神经丝蛋白和核纤层蛋白等组成，具有组织特异性。","中间丝无极性、不依赖分子马达，但能通过横向交联形成网络，抗机械应力。","角蛋白参与桥粒/半桥粒连接；核纤层蛋白组成核纤层，支撑核膜。"],terms:[{t:"中间丝",d:"直径约 10 nm、无极性、抗拉力的细胞骨架纤维。"},{t:"核纤层蛋白",d:"组成核纤层的一类中间丝蛋白，位于核膜内侧。"}],check:{q:"中间丝与微丝、微管在极性和马达使用上有什么不同？",a:"中间丝没有明显极性，也不作为分子马达的轨道；微丝和微管有极性，并分别与肌球蛋白、驱动蛋白/动力蛋白配合。"}}]}],sx=[{id:"ch09",no:"第九章",title:"细胞核与染色质",pages:"177–212",scene:4,overview:"细胞核是遗传信息储存、复制与转录调控的中心；核被膜、染色质、核仁和核基质共同构成高度组织的核内空间。",sections:[{no:"第一节",title:"核被膜",pages:"178–185",outline:["核膜","核孔复合体","核纤层"],summary:"核被膜由内外两层膜组成，外膜与内质网连续；核孔复合体控制核质交换，核纤层为核膜提供机械支撑。",points:["核膜是双层膜，两层之间的核周间隙与内质网腔相通。","核孔复合体外径约 120 nm；小分子可扩散，大分子需核定位信号/核输出信号和 Ran-GTP 参与主动运输。","核纤层由 lamin 中间丝组成，位于内膜内侧，支撑核膜并参与染色质定位。"],terms:[{t:"核孔复合体",d:"跨越核被膜、介导核质交换的大型蛋白复合体。"},{t:"核纤层",d:"紧贴核膜内侧的 lamin 中间丝网络，为核膜提供支撑。"}],check:{q:"核孔复合体如何兼顾高通量与选择性？",a:"小分子和离子可经孔道被动扩散；大分子依赖核定位/输出信号、转运受体和 Ran-GTP 梯度进行主动运输。"}},{no:"第二节",title:"染色质",pages:"185–195",outline:["染色质 DNA","染色质蛋白","核小体","染色质组装","染色质类型"],summary:"染色质由 DNA、组蛋白和非组蛋白组成；核小体是基本结构单位，进一步折叠形成 30 nm 纤维和高级结构。",points:["核小体核心由 H2A、H2B、H3、H4 各两分子组成组蛋白八聚体，约 147 bp DNA 缠绕约 1.75 圈。","核小体串珠折叠成约 30 nm 螺线管，再形成环状结构域和更高层次的染色质。","常染色质较松散、转录活跃；异染色质较浓缩、转录受抑制。"],terms:[{t:"染色质",d:"DNA 与组蛋白、非组蛋白组成的复合物，是遗传信息的储存形式。"},{t:"核小体",d:"由组蛋白八聚体和约 147 bp DNA 组成的染色质基本结构单位。"}],check:{q:"核小体如何帮助 DNA 压缩？",a:"DNA 缠绕组蛋白八聚体形成 11 nm 串珠，再折叠成 30 nm 纤维，并通过环锚定等高级结构逐级压缩。"}},{no:"第三节",title:"染色质的复制与表达",pages:"195–203",outline:["染色质的复制与修复","染色质的激活与失活","染色质与基因表达调控","染色质的三维动态分布与细胞 ID"],summary:"染色质在 S 期复制、在损伤时修复，并通过组蛋白修饰、DNA 甲基化和三维折叠调控基因表达。",points:["DNA 复制从复制起点起始，双向进行；复制叉与组蛋白装配、染色质成熟耦合。","DNA 甲基化、组蛋白乙酰化/甲基化和染色质重塑改变可及性，构成表观遗传调控。","染色质形成拓扑关联结构域（TAD）和环，三维构象影响增强子—启动子通讯。"],terms:[{t:"复制起点",d:"DNA 复制起始的特定序列，染色体可含多个复制起点。"},{t:"表观遗传",d:"不改变 DNA 序列、但可遗传地影响基因表达的染色质修饰。"}],check:{q:"为什么同样的 DNA 序列可以产生不同细胞类型？",a:"不同细胞表达不同的转录因子，并建立不同的 DNA 甲基化、组蛋白修饰和染色质三维结构，使同一基因组的不同基因被选择性开启或关闭。"}},{no:"第四节",title:"染色体",pages:"203–208",outline:["染色体的形态结构","染色体的功能元件","染色体带型","特殊染色体"],summary:"染色体是分裂期高度凝缩的染色质，具有着丝粒、端粒和复制起点三个功能元件，可通过带型进行识别与核型分析。",points:["着丝粒连接动粒与纺锤体微管；端粒保护染色体末端并参与复制衰老；复制起点保证 DNA 复制。","人类体细胞有 46 条染色体（22 对常染色体 + XX/XY），核型分析用于检测数目和结构异常。","多线染色体和灯刷染色体是特殊发育阶段的巨大染色体，便于研究基因表达与染色体结构。"],terms:[{t:"着丝粒",d:"染色体上连接姐妹染色单体、组装动粒的区域。"},{t:"端粒",d:"染色体末端的重复序列与蛋白复合体，保护末端并限制复制性衰老。"}],check:{q:"染色体的三个功能元件是什么？",a:"DNA 复制起点、着丝粒和端粒；它们分别保证复制、分配和末端稳定。"}},{no:"第五节",title:"核仁与核体",pages:"208–211",outline:["核仁的结构","核仁的功能","核仁的动态周期变化","核体"],summary:"核仁是无膜结构的核内区域，围绕 rRNA 基因组织，完成 rRNA 转录、加工和核糖体亚基组装。",points:["核仁组织区（NOR）含 rRNA 基因；RNA 聚合酶 I 转录 rRNA 前体，加工后与核糖体蛋白组装。","核仁在细胞周期中动态变化：分裂期解体，分裂后重新形成。","核体是核内多种无膜小体，参与剪接、转录和应激反应的组织。"],terms:[{t:"核仁",d:"核内合成 rRNA、组装核糖体亚基的无膜结构。"},{t:"NOR",d:"含有 rRNA 基因、组织核仁形成的染色体区域。"}],check:{q:"核仁为什么没有膜却能被识别？",a:"核仁由 rRNA 基因、转录机器、rRNA、核糖体蛋白和多种核仁蛋白高度富集形成，具有不同于核基质的密度和分子组成，因此可在显微镜下识别。"}},{no:"第六节",title:"核基质",pages:"211–212",outline:["核基质"],summary:"核基质是核内除染色质、核膜和核仁外的蛋白性网络，参与染色质组织、转录、复制和 RNA 加工。",points:["核基质不是均匀溶液，而是由纤维蛋白和复合物构成的动态网络。","它与核纤层、核孔和染色质相互作用，为核内反应提供空间组织。","核基质蛋白参与基因表达调控和 DNA 复制，是核内结构研究的重要部分。"],terms:[{t:"核基质",d:"核内除染色质、核膜、核仁外的纤维蛋白网络与可溶性成分。"}],check:{q:"核基质与核纤层有什么区别？",a:"核纤层是紧贴核膜内侧的 lamin 中间丝网络；核基质是贯穿核内的更广泛蛋白网络，二者有联系但范围不同。"}}]},{id:"ch10",no:"第十章",title:"核糖体",pages:"213–223",scene:5,overview:"核糖体是把 mRNA 的遗传信息翻译成蛋白质的分子机器；原核与真核核糖体在大小、组成和 RNA 含量上有差异。",sections:[{no:"第一节",title:"核糖体的类型与结构",pages:"214–218",outline:["核糖体的基本类型与化学组成","核糖体的结构","核糖体蛋白质与 rRNA 的功能"],summary:"核糖体由大小两个亚基组成，含 rRNA 与核糖体蛋白；rRNA 不仅构建骨架，还直接参与肽键形成和翻译调控。",points:["原核核糖体为 70S（50S + 30S），真核核糖体为 80S（60S + 40S）。","核糖体有 A、P、E 三个 tRNA 结合位点，mRNA 结合位点位于小亚基。","rRNA 构成核糖体核心并催化肽键形成，核糖体蛋白多位于表面，参与组装与功能调节。"],terms:[{t:"核糖体",d:"由 rRNA 与蛋白质组成、执行蛋白质合成的核糖核蛋白复合体。"},{t:"rRNA",d:"核糖体 RNA，构成核糖体骨架并参与催化与识别。"}],check:{q:"为什么说核糖体是核酶？",a:"核糖体的催化核心由 rRNA 构成，肽键形成主要由 rRNA 催化；蛋白质更多参与结构和调节。"}},{no:"第二节",title:"多核糖体与蛋白质的合成",pages:"218–223",outline:["多核糖体","蛋白质的合成","核糖体与 RNA 世界"],summary:"多个核糖体可同时翻译同一条 mRNA 形成多核糖体；翻译分为起始、延伸和终止，需要 tRNA、起始因子和能量。",points:["起始阶段小亚基、起始 tRNA 与 mRNA 组装，识别起始密码子；延伸阶段按密码子—反密码子配对添加氨基酸。","终止密码子由释放因子识别，肽链释放，核糖体解体并可重复使用。","多核糖体能提高同一条 mRNA 的翻译效率；rRNA 的催化与信息识别支持“RNA 世界”假说。"],terms:[{t:"多核糖体",d:"同一条 mRNA 上多个核糖体同时翻译形成的复合体。"},{t:"核酶",d:"具有催化活性的 RNA 分子。"}],check:{q:"多核糖体如何提高蛋白质合成效率？",a:"多个核糖体同时结合同一条 mRNA，从不同位置并行翻译，显著提高单位时间内合成的蛋白量。"}}]},{id:"ch11",no:"第十一章",title:"细胞信号转导",pages:"224–260",scene:1,overview:"细胞通过信号分子、受体和胞内信号网络感知环境并作出反应；信号转导具有特异性、放大性和网络整合性。",sections:[{no:"第一节",title:"细胞通信与信号转导",pages:"224–233",outline:["细胞通信","细胞的信号分子与受体","信号转导系统及其特性"],summary:"细胞通信包括旁分泌、自分泌、内分泌和接触依赖等方式；受体把胞外信号转换为胞内第二信使和激酶级联。",points:["信号分子可为激素、生长因子、神经递质、气体分子或膜结合配体；受体包括 G 蛋白偶联受体、酶联受体和核受体。","信号转导具有特异性、放大性、适应性和网络整合性。","受体激活后常通过第二信使（cAMP、Ca²⁺、IP3、DAG）和蛋白磷酸化级联传递信号。"],terms:[{t:"受体",d:"特异性识别信号分子并将其转换为胞内信号的蛋白。"},{t:"第二信使",d:"受体激活后在细胞内生成、放大并传递信号的小分子。"}],check:{q:"为什么信号转导需要“放大”和“终止”两个环节？",a:"放大使少量配体产生显著细胞反应；终止（受体脱敏、磷酸酶、第二信使降解）保证信号有时限，避免持续激活。"}},{no:"第二节",title:"G 蛋白偶联受体及其介导的信号转导",pages:"233–244",outline:["G 蛋白偶联受体的结构与作用机制","G 蛋白偶联受体所介导的细胞信号通路"],summary:"GPCR 是七次跨膜受体，激活异三聚体 G 蛋白；不同 G 蛋白调节腺苷酸环化酶、磷脂酶 C 或离子通道。",points:["配体结合 GPCR 后，受体作为 GEF 促进 Gα 释放 GDP、结合 GTP，Gα 与 Gβγ 分离并激活下游效应器。","Gs 激活腺苷酸环化酶，提高 cAMP、激活 PKA；Gi 抑制腺苷酸环化酶；Gq 激活 PLC，产生 IP3 与 DAG，升高胞质 Ca²⁺。","GTP 水解使 Gα 失活并重新结合 Gβγ，信号终止。"],terms:[{t:"GPCR",d:"七次跨膜、偶联异三聚体 G 蛋白的受体家族。"},{t:"G 蛋白",d:"由 α、β、γ 亚基组成、结合 GTP/GDP 的分子开关。"}],check:{q:"G 蛋白如何充当分子开关？",a:"Gα 结合 GTP 时激活，结合 GDP 时失活；受体促进 GDP→GTP 交换，Gα 内在 GTP 酶活性使信号自动终止。"}},{no:"第三节",title:"介导并调控细胞基因表达的受体及其信号通路",pages:"244–257",outline:["酶联受体及其介导的细胞信号转导通路","其他调控基因表达的细胞表面受体及其介导的信号转导通路"],summary:"酶联受体（如 RTK）和多种发育信号通路通过激酶级联、转录因子入核，改变基因表达程序。",points:["RTK 配体结合导致受体二聚化、自磷酸化，招募 GRB2/SOS，激活 Ras-MAPK 级联，调控增殖与分化。","JAK-STAT、TGF-β/Smad、Wnt/β-catenin、Hedgehog、Notch 等通路把胞外信号转化为转录调控。","核受体可直接结合脂溶性配体并作为转录因子；信号最终汇聚到基因表达和细胞行为。"],terms:[{t:"RTK",d:"受体酪氨酸激酶，配体结合后自磷酸化并启动胞内信号级联。"},{t:"MAPK",d:"丝裂原活化蛋白激酶级联，调控增殖、分化和应激反应。"}],check:{q:"RTK 激活 Ras 的基本步骤是什么？",a:"配体诱导 RTK 二聚化与自磷酸化，磷酸酪氨酸招募 GRB2-SOS；SOS 促进 Ras 释放 GDP、结合 GTP，Ras 激活 Raf-MEK-ERK 级联。"}},{no:"第四节",title:"细胞信号转导的整合与控制",pages:"257–260",outline:["细胞对信号的应答反应具有发散性或收敛性特征","蛋白激酶的网络整合信息","信号的控制：受体的脱敏与下调"],summary:"信号通路不是线性管道，而是发散、收敛和交叉调控的网络；受体脱敏、内吞和降解控制信号强度与持续时间。",points:["一个受体可激活多条通路（发散），多条通路也可汇聚到同一效应器（收敛）。","蛋白激酶和磷酸酶网络通过正负反馈、支架蛋白和亚细胞定位整合信号。","受体磷酸化、抑制蛋白结合、内吞和降解使受体脱敏或下调，避免过度激活。"],terms:[{t:"信号发散",d:"一个信号或受体激活多条下游通路的现象。"},{t:"受体脱敏",d:"受体在持续刺激下反应性下降的过程。"}],check:{q:"受体脱敏和受体下调有什么区别？",a:"脱敏是受体功能在短期内被抑制（如磷酸化、抑制蛋白结合），受体数量未必减少；下调通常指受体内吞和降解导致数量下降。"}}]},{id:"ch12",no:"第十二章",title:"细胞周期与细胞分裂",pages:"261–285",scene:6,overview:"细胞周期按 G1→S→G2→M 有序推进，并由检验点监控；有丝分裂和减数分裂通过纺锤体与黏连蛋白完成染色体分配。",sections:[{no:"第一节",title:"细胞周期",pages:"261–269",outline:["细胞周期概述","细胞周期中各不同时相及其主要事件","细胞周期同步化","特殊的细胞周期"],summary:"细胞周期分为 G1、S、G2、M 四期；S 期完成 DNA 复制，G2/M 检验点决定是否进入分裂。",points:["G1 期细胞生长并准备复制；S 期 DNA 复制和组蛋白合成；G2 期检查复制完整性；M 期完成核分裂与胞质分裂。","G1/S、G2/M 和纺锤体组装检验点（SAC）监控关键事件。","细胞周期同步化和特殊细胞周期（如早期胚胎、休眠细胞）是研究周期调控的重要体系。"],terms:[{t:"细胞周期",d:"细胞从一次分裂结束到下一次分裂结束所经历的全过程。"},{t:"检验点",d:"监控关键事件是否完成、决定细胞周期是否继续的控制点。"}],check:{q:"DNA 复制发生在哪个时相？",a:"S 期；M 期只负责把已复制的染色体分配到子细胞。"}},{no:"第二节",title:"细胞分裂",pages:"269–285",outline:["有丝分裂","减数分裂"],summary:"有丝分裂通过前期凝缩、前中期捕获、中期排列、后期分离和末期重建完成染色体分配；减数分裂增加同源重组和两次分裂。",points:["前期由凝缩蛋白促进染色体凝缩；前中期核膜解体、动粒被微管捕获；中期染色体排列在赤道面。","SAC 监控动粒连接，全部正确连接后 APC/C 激活、separase 切割黏连蛋白，姐妹染色单体分离（后期 A/B）。","末期核膜重建、胞质分裂由肌动蛋白—肌球蛋白收缩环完成；减数分裂发生同源重组并有两次连续分裂。"],terms:[{t:"有丝分裂",d:"产生两个遗传物质相同的子细胞的核分裂过程。"},{t:"减数分裂",d:"发生一次 DNA 复制、两次连续分裂，产生单倍体细胞的特殊分裂。"}],check:{q:"为什么 SAC 失效会导致非整倍体？",a:"SAC 失效时未正确连接的染色体可能提前分离，子细胞获得错误数量的染色体，形成非整倍体。"}}]},{id:"ch13",no:"第十三章",title:"细胞增殖调控与癌细胞",pages:"287–306",scene:6,overview:"细胞增殖受 CDK-cyclin、检验点和信号网络严格控制；癌细胞突破这些限制，获得持续增殖、侵袭和转移能力。",sections:[{no:"第一节",title:"细胞增殖调控",pages:"287–298",outline:["MPF 的发现及其作用","p34cdc2 激酶的发现及其与 MPF 的关系","周期蛋白","CDK 和 CDK 抑制因子","细胞周期运转调控","其他因素在细胞周期调控中的作用"],summary:"MPF 由 CDK1 与 cyclin B 组成，驱动 G2/M 转换；不同 cyclin-CDK 组合和 CKI 精确控制各时相。",points:["CDK1-cyclin B（MPF）激活后磷酸化凝缩蛋白、核纤层蛋白等，推动染色体凝缩和核膜解体。","cyclin 的合成与降解决定 CDK 活性；CKI 抑制 CDK，检验点通过磷酸化调控 CDK 活性。","APC/C 泛素化 cyclin B 和 securin，使 CDK 失活、separase 释放，推动后期和周期退出。"],terms:[{t:"MPF",d:"CDK1 与 cyclin B 组成的促成熟/促分裂因子。"},{t:"CKI",d:"CDK 抑制因子，负调控细胞周期推进。"}],check:{q:"为什么 cyclin 必须被降解，细胞才能退出 M 期？",a:"cyclin B 降解使 CDK1 失活，染色体去凝缩、核膜重建和胞质分裂才能完成；否则细胞会停滞在有丝分裂状态。"}},{no:"第二节",title:"癌细胞",pages:"298–306",outline:["癌细胞的基本特征","癌基因与抑癌基因","肿瘤的发生是基因突变逐渐积累的结果","肿瘤干细胞","肿瘤的治疗"],summary:"癌细胞具有持续增殖、逃避生长抑制、抵抗凋亡、侵袭转移和基因组不稳定等特征，通常源于多步基因突变积累。",points:["癌基因功能获得性突变促进增殖；抑癌基因功能缺失解除生长抑制和凋亡。","肿瘤发生是多步突变积累的结果，涉及增殖、凋亡、DNA 修复、血管生成和免疫逃逸。","肿瘤干细胞假说认为部分细胞具有自我更新和分化能力；靶向治疗、免疫治疗和联合治疗是重要方向。"],terms:[{t:"癌基因",d:"促进细胞增殖或存活的基因，其激活可驱动肿瘤发生。"},{t:"抑癌基因",d:"正常情况下抑制增殖或促进凋亡、修复的基因，功能缺失易致癌。"}],check:{q:"为什么肿瘤通常需要多个基因突变才能形成？",a:"细胞有多重安全机制（增殖抑制、凋亡、DNA 修复、免疫监控），单一突变通常不足以突破全部限制；多步突变逐步积累才形成恶性表型。"}}]},{id:"ch14",no:"第十四章",title:"细胞分化与干细胞",pages:"307–322",scene:4,overview:"细胞分化是基因选择性表达产生特化细胞的过程；干细胞通过自我更新和多向分化维持组织修复与发育。",sections:[{no:"第一节",title:"细胞分化",pages:"308–313",outline:["细胞分化的基本概念","影响细胞分化的因素"],summary:"分化细胞形态、结构和功能特化，但通常保留完整基因组；转录因子、信号和表观遗传共同决定分化方向。",points:["细胞分化是基因选择性表达的结果，分化细胞核仍具有发育全能性（如植物细胞、克隆动物）。","细胞质决定子、诱导信号、位置信息和表观遗传修饰影响分化方向。","转分化/去分化是分化状态的可塑性表现，在再生和疾病中具有重要意义。"],terms:[{t:"细胞分化",d:"细胞在形态、结构和功能上产生稳定差异的过程。"},{t:"表观遗传",d:"不改变 DNA 序列而改变基因表达状态的染色质修饰。"}],check:{q:"为什么分化细胞通常仍含完整基因组？",a:"分化主要由基因选择性表达和染色质状态决定，DNA 序列通常不变；核移植实验也证明分化核可被重编程。"}},{no:"第二节",title:"干细胞",pages:"313–322",outline:["干细胞概念及其分类","胚胎干细胞","成体干细胞","细胞命运重编程与诱导性多能干细胞","谱系重编程","干细胞应用"],summary:"干细胞具有自我更新和多向分化能力；胚胎干细胞、成体干细胞和 iPSC 在再生医学与疾病建模中各有优势与限制。",points:["按发育潜能分为全能、多能、多能和单能干细胞；按来源分为胚胎干细胞和成体干细胞。","胚胎干细胞来自囊胚内细胞团，可分化成三个胚层；成体干细胞存在于多种组织，负责日常修复。","iPSC 通过导入重编程因子把体细胞转为多能状态；谱系重编程直接转为目标细胞类型，避免多能阶段。"],terms:[{t:"干细胞",d:"具有自我更新和分化潜能、能产生多种细胞的未分化细胞。"},{t:"iPSC",d:"诱导性多能干细胞，由体细胞重编程获得的多能细胞。"}],check:{q:"胚胎干细胞与 iPSC 的主要差别是什么？",a:"来源不同：ESC 来自胚胎内细胞团，iPSC 由体细胞重编程获得；iPSC 避免了胚胎来源的伦理问题，但需关注重编程完整性和致瘤性。"}}]},{id:"ch15",no:"第十五章",title:"细胞衰老与细胞程序性死亡",pages:"323–338",scene:0,overview:"细胞衰老是不可逆的增殖停滞；程序性死亡（尤其凋亡）是受基因调控的主动清除过程，对发育和组织稳态至关重要。",sections:[{no:"第一节",title:"细胞衰老",pages:"323–327",outline:["细胞衰老的概念","细胞复制衰老的特征","细胞复制衰老的机制","细胞衰老与个体衰老"],summary:"复制性衰老由端粒缩短、DNA 损伤反应和细胞周期抑制因子积累驱动；衰老细胞可分泌 SASP 影响组织微环境。",points:["端粒随复制缩短，触发 DNA 损伤反应，p53/p21 和 p16/Rb 通路使细胞周期停滞。","衰老细胞形态变大、增殖停止但仍存活，常出现 SA-β-gal 阳性和 SASP。","SASP 可招募免疫细胞清除衰老细胞，但长期积累会促进慢性炎症和个体衰老。"],terms:[{t:"复制性衰老",d:"细胞因端粒缩短和 DNA 损伤反应而永久退出细胞周期。"},{t:"SASP",d:"衰老相关分泌表型，衰老细胞分泌的炎症因子和基质酶。"}],check:{q:"为什么端粒缩短会触发细胞衰老？",a:"端粒过短会被识别为 DNA 双链断裂，激活 p53/p21 等通路，使细胞周期停滞；这是防止染色体不稳定的一种保护机制。"}},{no:"第二节",title:"细胞程序性死亡",pages:"327–338",outline:["多种形式的细胞死亡及其生物学意义","细胞凋亡的过程及分子机制","细胞程序性坏死的分子机制","植物细胞程序性死亡的分子机制"],summary:"凋亡具有细胞皱缩、染色质凝集、凋亡小体形成等特征，依赖 caspase 级联；程序性坏死是受调控的坏死样死亡。",points:["凋亡分为内源性（线粒体）和外源性（死亡受体）通路，caspase-8/9 激活执行者 caspase-3/7。","Bcl-2 家族调控线粒体外膜通透性；cytochrome c 释放促进凋亡体形成和 caspase 激活。","凋亡不引发炎症，而坏死/程序性坏死常伴随膜破裂和炎症；植物也存在程序性死亡。"],terms:[{t:"细胞凋亡",d:"受基因调控、不引起炎症的程序性细胞死亡。"},{t:"caspase",d:"半胱氨酸蛋白酶家族，执行凋亡的级联反应。"}],check:{q:"凋亡与坏死在形态和炎症反应上有什么不同？",a:"凋亡细胞皱缩、染色质凝集、形成凋亡小体，被吞噬后通常不引发炎症；坏死细胞肿胀、膜破裂、内容物释放，常引起炎症。"}}]},{id:"ch16",no:"第十六章",title:"细胞的社会联系",pages:"339–358",scene:1,overview:"多细胞生物通过细胞连接、细胞黏着分子和细胞外基质形成组织；这些结构既提供机械连接，也传递信号。",sections:[{no:"第一节",title:"细胞连接",pages:"339–345",outline:["封闭连接","锚定连接","通信连接"],summary:"细胞连接分为封闭连接、锚定连接和通信连接，分别控制物质通透、提供机械连接和实现细胞间通讯。",points:["紧密连接封闭细胞间隙、限制物质旁路扩散，并隔离顶端与基底膜区域。","锚定连接包括黏着带、桥粒和半桥粒，通过细胞骨架把相邻细胞或细胞与基质连接起来。","间隙连接由连接蛋白构成，允许离子和小分子在细胞间直接传递，协调组织反应。"],terms:[{t:"紧密连接",d:"封闭相邻细胞间隙、限制旁路扩散的细胞连接。"},{t:"间隙连接",d:"由连接蛋白构成的通道，允许小分子在细胞间直接交换。"}],check:{q:"桥粒和半桥粒在连接对象上有什么不同？",a:"桥粒连接相邻两个细胞的中间丝网络；半桥粒连接上皮细胞与基底膜，一侧是细胞中间丝，另一侧是细胞外基质。"}},{no:"第二节",title:"细胞黏着及其分子基础",pages:"345–350",outline:["钙黏蛋白","选择素","免疫球蛋白超家族","整联蛋白"],summary:"细胞黏着分子通过同亲或异亲结合介导细胞识别、组织构建和免疫细胞迁移；不同家族分工不同。",points:["钙黏蛋白依赖 Ca²⁺ 介导同亲性黏着，是组织形成和上皮完整性的核心。","选择素识别糖配体，参与白细胞滚动和炎症募集；免疫球蛋白超家族成员参与多种细胞识别。","整联蛋白介导细胞与细胞外基质的黏着，并连接细胞骨架与信号通路。"],terms:[{t:"钙黏蛋白",d:"Ca²⁺ 依赖的细胞—细胞黏着分子，介导同亲性结合。"},{t:"整联蛋白",d:"介导细胞与细胞外基质黏着、并传递胞内外信号的受体家族。"}],check:{q:"为什么选择素适合介导白细胞在血管内皮的滚动？",a:"选择素与糖配体的结合快速、低亲和力且可逆，适合在血流中形成短暂黏附与滚动，随后由整联蛋白介导稳定黏附。"}},{no:"第三节",title:"细胞外基质",pages:"350–358",outline:["胶原","弹性蛋白","糖胺聚糖和蛋白聚糖","纤连蛋白和层粘连蛋白","基膜与细胞外被","植物细胞壁"],summary:"细胞外基质由胶原、弹性蛋白、蛋白聚糖和黏着糖蛋白组成，提供机械支撑、组织分隔和信号调控。",points:["胶原是含量最丰富的结构蛋白，提供抗拉强度；弹性蛋白赋予组织弹性。","糖胺聚糖/蛋白聚糖高度水合，形成凝胶状基质并调节生长因子；纤连蛋白和层粘连蛋白介导细胞黏着。","基膜是特化的细胞外基质，支撑上皮并参与信号；植物细胞壁以纤维素为主，提供支持和形态。"],terms:[{t:"胶原",d:"细胞外基质中含量最丰富的纤维状结构蛋白，提供抗拉强度。"},{t:"层粘连蛋白",d:"基膜的主要糖蛋白，介导细胞与基质的黏着和信号。"}],check:{q:"细胞外基质只提供机械支撑吗？",a:"不只。它还能结合并储存生长因子、调节细胞黏着和信号、影响细胞增殖、分化、迁移和存活。"}}]}],oa=[...ix,...sx];oa.reduce((i,e)=>i+e.sections.length,0);const fh={id:"transport-lesson-v1",version:2,title:Yn.title,course:"cell-biology",lessonId:"transport",steps:[{id:"recognize",label:"认识结构",kind:"inspect",requirements:Yn.structures.map(i=>({type:"structure.selected",match:{id:i.id}}))},{id:"mechanism",label:"观察机制",kind:"observe",requirements:Yn.mechanism.steps.map((i,e)=>({type:"mechanism.step",match:{index:e}}))},{id:"explore",label:"动手探索",kind:"experiment",requirements:[{type:"experiment.prediction",match:{taskId:Yn.experiment.taskId}},{type:"experiment.run",match:{taskId:Yn.experiment.taskId,...Yn.experiment.targetConditions}}]},{id:"exercise",label:"场景练习",kind:"practice",requirements:[{type:"exercise.answer",match:{exercise:"identify",correct:!0}},{type:"exercise.answer",match:{exercise:"ordering",correct:!0}},{type:"exercise.answer",match:{exercise:"analysis",correct:!0}}]}]},ph=2;function Jn(i){return i!==null&&typeof i=="object"&&Object.getPrototypeOf(i)===Object.prototype}function Qn(i,e=new Set){if(i===null||typeof i=="string"||typeof i=="boolean"||typeof i=="number"&&Number.isFinite(i))return i;if(!Array.isArray(i)&&!Jn(i)||e.has(i))throw new TypeError("Course data must contain only finite, acyclic JSON values");e.add(i);const t=Array.isArray(i)?Array.from(i,n=>Qn(n,e)):Object.fromEntries(Object.entries(i).map(([n,s])=>[n,Qn(s,e)]));return e.delete(i),t}function jn(i){return i&&typeof i=="object"&&(Object.values(i).forEach(jn),Object.freeze(i)),i}function mh(i,e){return!e||Object.keys(e).every(t=>i.payload[t]===e[t])}function Gi(i){return typeof i=="string"&&i.trim().length>0}function Ll(i){return typeof i=="number"&&Number.isFinite(i)&&i>=0}function rx(i){if(!Jn(i)||!Gi(i.id)||!Array.isArray(i.steps)||!i.steps.length)throw new TypeError("CourseEngine requires a flow id and at least one step");if(i.version!==void 0&&!Gi(i.version)&&!(Number.isSafeInteger(i.version)&&i.version>0))throw new TypeError("Flow version must be a positive integer or nonempty string");const e=new Set;i.steps.forEach((t,n)=>{if(!Jn(t)||!Gi(t.id)||e.has(t.id))throw new TypeError(`Step ${n} requires a unique id`);if(e.add(t.id),t.requirements!==void 0&&!Array.isArray(t.requirements))throw new TypeError(`Step ${t.id} requirements must be an array`);for(const s of t.requirements||[])if(!Jn(s)||!Gi(s.type)||s.match!==void 0&&(!Jn(s.match)||Object.values(s.match).some(r=>r!==null&&typeof r=="object")))throw new TypeError(`Step ${t.id} has an invalid requirement`)})}class la{#r;#e=0;#t=[];#n=!1;#l=new Set;#c=new Set;#o=0;#i=1;#a;constructor(e,t={}){const n=Qn(e);if(rx(n),this.#r=jn(n),this.#a=t.startedAt??Date.now(),!Ll(this.#a))throw new TypeError("Invalid course start time")}get flow(){return this.#r}get steps(){return this.#r.steps}get stepIndex(){return this.#e}get currentStep(){return this.steps[this.#e]}get events(){return Object.freeze([...this.#t])}get courseComplete(){return this.#n}get sequence(){return this.#o}get attempt(){return this.#i}get startedAt(){return this.#a}get completed(){return new Set(this.steps.filter((e,t)=>this.isStepComplete(t)).map(e=>e.id))}get progress(){const e=this.completed.size;return{stepIndex:this.#e,stepNumber:this.#e+1,total:this.steps.length,completedSteps:e,currentStepComplete:this.isStepComplete(),canAdvance:this.canAdvance(),courseComplete:this.#n,percent:Math.round(e/this.steps.length*100)}}isStepComplete(e=this.#e){if(!Number.isInteger(e))return!1;const t=this.steps[e];return t?(t.requirements||[]).every(n=>this.#t.some(s=>s.active&&s.attempt===this.#i&&s.stepId===t.id&&s.type===n.type&&mh(s,n.match))):!1}canComplete(){return this.steps.every((e,t)=>this.isStepComplete(t))}canAdvance(){return this.#e===this.steps.length-1?this.canComplete():this.isStepComplete()}advance(){return this.canAdvance()?(this.#e===this.steps.length-1?this.#n||(this.#n=!0,this.#s({type:"course.completed",stepIndex:this.#e})):(this.#e+=1,this.#s({type:"step.advanced",stepIndex:this.#e})),!0):!1}goTo(e){return!Number.isInteger(e)||e<0||e>=this.steps.length?!1:(e===this.#e||(this.#e=e,this.#s({type:"step.changed",stepIndex:e})),!0)}dispatch(e,t={}){if(!Gi(e)||!Jn(t))throw new TypeError("An event requires a type and object payload");const n=Qn(t),s=jn({type:e,payload:n,sequence:++this.#o,ts:Date.now(),stepId:this.currentStep.id,attempt:this.#i,active:!0});return this.#t.push(s),this.#s({type:"course.event",event:s}),this.#s({type:"step.updated",stepIndex:this.#e,stepComplete:this.isStepComplete()}),jn(Qn(s))}revoke(e,t){if(!Gi(e)||t!==void 0&&!Jn(t))throw new TypeError("Revocation requires a type and optional object match");const n=t===void 0?void 0:Qn(t);let s=!1;return this.#t=this.#t.map(r=>!r.active||r.attempt!==this.#i||r.stepId!==this.currentStep.id||r.type!==e||!mh(r,n)?r:(s=!0,jn({...r,active:!1}))),s?(this.canComplete()||(this.#n=!1),this.#s({type:"course.event.revoked",eventType:e,match:n||null}),this.#s({type:"step.updated",stepIndex:this.#e,stepComplete:this.isStepComplete()}),!0):!1}subscribe(e){return typeof e!="function"?()=>{}:(this.#l.add(e),()=>this.#l.delete(e))}getTutorContext(){const e=this.currentStep;return jn({schemaVersion:1,flowId:this.#r.id,flowVersion:this.#r.version??1,currentStep:{id:e.id,label:typeof e.label=="string"?e.label:"",kind:typeof e.kind=="string"?e.kind:""},progress:{stepNumber:this.#e+1,total:this.steps.length,completedSteps:this.completed.size,currentStepComplete:this.isStepComplete(),courseComplete:this.#n}})}getTutorObserver(){return Object.freeze(Object.assign(Object.create(null),{getTutorContext:()=>this.getTutorContext(),subscribe:e=>{if(typeof e!="function")return()=>{};const t=n=>e(n);return this.#c.add(t),()=>this.#c.delete(t)}}))}#s(e){if(this.#c.size&&e.type!=="course.event"&&e.type!=="course.event.revoked"){const s=this.getTutorContext();for(const r of[...this.#c])try{Promise.resolve(r(s)).catch(()=>{})}catch{}}if(!this.#l.size)return;const t=jn(Qn({...e,attempt:this.#i})),n=jn({...this.getSnapshot(),progress:this.progress,currentStep:Qn(this.currentStep)});for(const s of[...this.#l])try{s(t,n)}catch{}}getSnapshot(){return Qn({version:ph,flowId:this.#r.id,flowVersion:this.#r.version??1,stepIndex:this.#e,completed:[...this.completed],courseComplete:this.#n,events:this.#t,sequence:this.#o,attempt:this.#i,startedAt:this.#a})}static fromSnapshot(e,t){const n=Qn(t),s=new la(e),r=()=>{throw new TypeError("Invalid course snapshot")};if(!Jn(n)||n.version!==ph||n.flowId!==s.flow.id||n.flowVersion!==(s.flow.version??1))throw new Error("Snapshot does not belong to this course flow/version");(!Number.isInteger(n.stepIndex)||n.stepIndex<0||n.stepIndex>=s.steps.length||!Number.isSafeInteger(n.attempt)||n.attempt<1||!Number.isSafeInteger(n.sequence)||n.sequence<0||!Ll(n.startedAt)||typeof n.courseComplete!="boolean"||!Array.isArray(n.completed)||!Array.isArray(n.events))&&r();const a=new Set(s.steps.map(d=>d.id));let o=0,l=1;for(const d of n.events)(!Jn(d)||!Gi(d.type)||!Jn(d.payload)||!a.has(d.stepId)||!Ll(d.ts)||!Number.isSafeInteger(d.sequence)||d.sequence!==o+1||!Number.isSafeInteger(d.attempt)||d.attempt<l||d.attempt>n.attempt||typeof d.active!="boolean"||d.attempt<n.attempt&&d.active)&&r(),o=d.sequence,l=d.attempt;n.sequence!==o&&r(),s.#e=n.stepIndex,s.#i=n.attempt,s.#o=n.sequence,s.#a=n.startedAt,s.#t=n.events.map(jn);const c=[...s.completed];return(n.completed.length!==c.length||n.completed.some((d,m)=>d!==c[m])||n.courseComplete&&!s.canComplete())&&r(),s.#n=n.courseComplete,s}reset({discardHistory:e=!1}={}){this.#t=e?[]:this.#t.map(t=>t.active?jn({...t,active:!1}):t),this.#i=e?1:this.#i+1,e&&(this.#o=0),this.#e=0,this.#n=!1,this.#a=Date.now(),this.#s({type:"course.reset",stepIndex:0})}}function gh({lesson:i,flow:e,runExperiment:t,validateConditions:n,storageKey:s,resultKeys:r}){const l=i.structures.map(({id:b})=>b),c=i.experiment.predictionOptions.map(({id:b})=>b),d=i.exercises[1].steps.map(({id:b})=>b),m=(b,A)=>JSON.stringify(b)===JSON.stringify(A),u=b=>Array.isArray(b)&&b.length<=d.length&&new Set(b).size===b.length&&b.every(A=>d.includes(A)),f=Object.keys(i.experiment.initialConditions),g=b=>Object.fromEntries(f.map(A=>[A,b?.[A]])),x=b=>b!==null&&typeof b=="object"&&!Array.isArray(b)&&n(g(b)),h=b=>{if(!b)throw new Error("Incompatible lesson progress")};function p(b){const A=b.payload;if(b.type==="structure.selected")h(b.stepId==="recognize"&&l.includes(A.id));else if(b.type==="mechanism.step")h(b.stepId==="mechanism"&&Number.isInteger(A.index)&&i.mechanism.steps[A.index]?.id===A.id);else if(b.type==="experiment.prediction")h(b.stepId==="explore"&&c.includes(A.id)&&A.taskId===i.experiment.taskId&&x(A.conditions)&&m(g(A.conditions),g(i.experiment.targetConditions)));else if(b.type==="experiment.run"){h(b.stepId==="explore"&&x(A)&&A.taskId===i.experiment.taskId&&c.includes(A.prediction));const _=t(g(A),A.prediction);h(r.every(S=>A[S]===_[S]))}else b.type==="exercise.answer"?(h(b.stepId==="exercise"),A.exercise==="identify"?h(l.includes(A.picked)&&A.correct===(A.picked===i.exercises[0].answer)):A.exercise==="ordering"?h(u(A.answer)&&A.answer.length===d.length&&A.correct===m(A.answer,i.exercises[1].answer)):A.exercise==="analysis"?h(i.exercises[2].options.some(({id:_})=>_===A.answer)&&A.correct===(A.answer===i.exercises[2].answer)):h(!1)):h(!1)}function M(b,A,_){return{version:1,course:b.getSnapshot(),view:{selected:A.selected,mechIndex:A.mechIndex,mechSpeed:_,exp:g(A.exp),order:[...A.order]}}}function y(b){h(typeof b=="string"&&b.length<=2e6);const A=JSON.parse(b);h(A?.version===1&&A.course?.events?.length<=1e4);const _=la.fromSnapshot(e,A.course);_.events.forEach(p);const S=A.view;h(S&&x(S.exp)&&u(S.order)&&["normal","slow"].includes(S.mechSpeed)&&Number.isInteger(S.mechIndex)&&S.mechIndex>=0&&S.mechIndex<i.mechanism.steps.length);const E=_.events.filter(G=>G.active&&G.attempt===_.attempt),P=E.filter(G=>["experiment.prediction","experiment.run","exercise.answer"].includes(G.type)).map(G=>G.type+":"+(G.type==="exercise.answer"?G.payload.exercise:""));h(new Set(P).size===P.length);const U=(G,W)=>E.findLast(ne=>ne.type===G&&(!W||ne.payload.exercise===W))?.payload,R=new Set(E.filter(G=>G.type==="structure.selected").map(G=>G.payload.id));h(S.selected===null||R.has(S.selected)),h(S.mechIndex===0||E.some(G=>G.type==="mechanism.step"&&G.payload.index===S.mechIndex));const L=U("experiment.prediction")?.id??null,C=U("experiment.run");C&&h(C.prediction===L&&m(g(C),g(S.exp)));const O=U("exercise.answer","identify"),k=U("exercise.answer","ordering"),F=U("exercise.answer","analysis");k&&h(m(k.answer,S.order));const B=G=>G?G.correct?"ok":"bad":null;return{course:_,mechSpeed:S.mechSpeed,state:{stage:_.stepIndex,picked:R,selected:S.selected,mechIndex:S.mechIndex,prediction:L,exp:g(S.exp),expResult:C?t(g(C),C.prediction):null,identifyPicked:O?.picked??null,identifyResult:B(O),order:[...S.order],orderFeedback:B(k),analysisChoice:F?.answer??null,analysisResult:B(F)}}}function v(b){const A=b.events.filter(_=>_.type==="experiment.run");return A.slice(-20).map((_,S)=>({number:Math.max(0,A.length-20)+S+1,sequence:_.sequence,attempt:_.attempt,...g(_.payload),prediction:_.payload.prediction,...t(g(_.payload),_.payload.prediction)}))}function T(b=()=>globalThis.localStorage){let A=null,_=!1,S="进度自动保存在当前浏览器，不上传。";const E=()=>{const P=b();if(!P)throw new Error("Storage unavailable");return P};return{get message(){return S},load(){try{A=E().getItem(s)}catch{return S="浏览器无法读取本地记录；本次仍可学习，刷新可能丢失进度。",null}if(A===null)return null;try{const P=y(A);return S="已恢复上次进度。继续操作会自动保存到当前浏览器，不上传。",P}catch{return _=!0,S="旧存档版本不兼容或内容损坏，已保留原记录。本次可学习；清除本课记录后才能重新保存。",null}},save(P){if(_)return!1;try{const U=E();if(U.getItem(s)!==A)return _=!0,S="另一页面已更改本课记录，已暂停保存。请刷新继续，或清除本课记录后重新开始。",!1;h(P?.version===1&&P.course?.flowId===e.id&&P.course.flowVersion===(e.version??1));const R=JSON.stringify(P);if(R.length>2e6||P.course.events.length>1e4)throw new Error("Record too large");return R!==A&&U.setItem(s,R),A=R,S="已保存到当前浏览器，可刷新后继续；不上传学习记录。",!0}catch{return S="保存失败（存储不可用或空间不足）。当前仍可学习，最新进度可能无法在刷新后恢复。",!1}},clear(){try{return E().removeItem(s),A=null,_=!1,S="已清除本课记录。后续学习将从新一轮重新保存。",!0}catch{return S="无法删除本课记录，当前进度未重置。请检查浏览器存储设置后重试。",!1}}}}return{makeProgress:M,restoreProgress:y,createStore:T,getExperimentRecords:v,storageKey:s}}function xh(i){if(!i||!["atp","gradient"].every(e=>Number.isFinite(i[e])&&i[e]>=0&&i[e]<=100)||typeof i.inhibitor!="boolean")throw new TypeError("Invalid experiment conditions");return i.inhibitor?0:Math.round(i.atp*(.45+.55*i.gradient/100))}function Nl(i,e){const t=Yn.experiment,n=xh(i);if(!t.predictionOptions.some(r=>r.id===e))throw new TypeError("Choose a prediction before running the experiment");const s=Object.entries(t.targetConditions).every(([r,a])=>i[r]===a);return{rate:n,conditionsMet:s,predictionCorrect:s?e===t.correctPrediction:null}}const Dl=gh({lesson:Yn,flow:fh,runExperiment:Nl,validateConditions:i=>["atp","gradient"].every(e=>Number.isFinite(i[e])&&i[e]>=0&&i[e]<=100&&i[e]%5===0)&&typeof i.inhibitor=="boolean",storageKey:"cell-atlas.lesson.transport.progress",resultKeys:["rate"]}),ax=Dl.makeProgress,ox=Dl.createStore,lx=Dl.getExperimentRecords;function Lt(i){return String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function _h({getEngine:i,onOpen:e,onClose:t,getStorage:n,config:s,root:r=document,onBook:a}){const o=$=>r.querySelector("#"+$),{lesson:l,flow:c,createStore:d,makeProgress:m,getExperimentRecords:u,createExplore:f}=s,g=c.steps.map(($,he)=>({id:$.id,label:$.label,short:String(he+1).padStart(2,"0")})),x=o("cmLearnEntry");let h=!1;const p=[],M=($,he,oe)=>{$?.addEventListener(he,oe),p.push(()=>$?.removeEventListener?.(he,oe))},y=$=>$+"「"+l.title+"」"+($==="进入"?"导学":""),v=o("cmLesson"),T=o("cmLessonBody"),b=o("cmLessonProgress"),A=o("cmLessonNext"),_=o("cmLessonClose"),S=o("cmLessonPeek"),E=o("cmLessonRestart"),P=o("cmLessonRestartPrompt"),U=o("cmLessonRestartConfirm"),R=o("cmLessonRestartCancel"),L=o("cmLessonHistory"),C=o("cmLessonHelpToggle"),O=o("cmLessonHelp"),k=o("cmLessonHelpClose"),F=Array.from(r.querySelectorAll("[data-stage]")),B=o("cmLessonSaveStatus"),G=o("cmLessonClear"),W=o("cmLessonClearPrompt"),ne=o("cmLessonClearCancel"),le=o("cmLessonClearConfirm"),Te=d(n),Ce=Te.load(),be=Ce?.course??new la(c);let K=!1,ie=0,me=!1,Ie=!1,Se=!!Ce;const ae=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");let Ae=ae?.matches?"slow":Ce?.mechSpeed??"normal";const J=()=>Ae==="slow"?7600:3800,Z=()=>({open:!1,restartPending:!1,clearPending:!1,helpOpen:!1,stage:0,picked:new Set,selected:null,mechIndex:0,mechPlaying:!1,mechTimer:null,prediction:null,exp:{...l.experiment.initialConditions},expResult:null,identifyResult:null,identifyPicked:null,order:[],orderFeedback:null,analysisResult:null,analysisChoice:null}),z=Object.assign(Z(),Ce?.state);B.textContent=Te.message,Ce&&(x.querySelector("b").textContent=be.courseComplete?y("复习"):y("继续学习"));function _e(){if(h||me||K||!Se&&be.sequence===0&&z.stage===0)return;K=!0;const $=ie;queueMicrotask(()=>{K=!1,!(h||$!==ie||me)&&(Te.save(m(be,z,Ae))&&(Se=!0,x.querySelector("b").textContent=be.courseComplete?y("复习"):y("继续学习")),B.textContent=Te.message)})}const ve=()=>i(),He=f({lesson:l,state:z,course:be,engine:ve,body:T,$:o,esc:Lt,updateFooter:Me,motionPreference:ae,getExperimentRecords:u});z.expResult&&(z.expResult.observation=He.observation(z.expResult)),x.querySelector("b").textContent=Ce?be.courseComplete?y("复习"):y("继续学习"):y("进入"),x.querySelector("em").textContent=s.entryDescription,v.setAttribute("aria-label",l.title+"导学"),o("cmLessonTitle").textContent=l.title,o("cmLessonSubtitle").textContent=s.subtitle,o("cmLessonBook").textContent=s.bookLabel,o("cmLessonBook").href=s.bookHref,a&&M(o("cmLessonBook"),"click",$=>{$.preventDefault(),a()}),o("cmLessonHelpSteps").innerHTML=s.helpHTML,L.hidden=!0;function ze($){x.hidden=!$,!$&&z.open&&H()}function We($){Y(!1),xe(!1),Q(!1),v.classList.toggle("is-peeking",!!$),S.textContent=$?"回到面板":"看模型",$&&r.querySelector(".cm-view")?.scrollIntoView({block:"start",behavior:"auto"})}function Ze($){!ve()||z.open||(z.open=!0,v.hidden=!1,We(!1),Q(!1),ve().setAutoRotate(!1),ve().setLabelsVisible(!1),e?.(),nt($??(be.courseComplete?0:z.stage),{resume:$===void 0&&!be.courseComplete}))}function H(){if(!z.open)return;z.open=!1,We(!1),Q(!1),se(),v.hidden=!0;const $=ve();$&&($.setLabelsVisible(!0),$.clearHighlight(),$.setLessonState({active:!1}),$.setExperiment({...s.sceneDefaults}),$.setAutoRotate(!0)),_e(),t?.()}function nt($,{resume:he=!1}={}){if(!Number.isInteger($)||!be.goTo($))return;Y(!1),xe(!1),Q(!1);const oe=$;se(),z.stage=oe;const Ne=ve();Ne&&(Ie=!0,Ne.setLabelsVisible(!1),Ne.setExperiment({...s.sceneDefaults}),oe===0?(Ne.setLessonState({active:!1}),Ne.clearHighlight(),z.selected&&Ne.selectPick(z.selected)):oe===1?(he||(z.mechIndex=0),z.mechPlaying=!1,ge(!he)):oe===2?(He.sync(),Ne.selectPick(s.experimentPick)):(Ne.setLessonState({active:!1}),Ne.clearHighlight()),Ie=!1,fe(),N(),Me(),o("cmLesson").querySelector(".cm-lesson-scroll").scrollTop=0)}function fe(){F.forEach($=>{$.setAttribute("aria-selected",String(Number($.dataset.stage)===z.stage))})}function N(){z.stage===0?ce():z.stage===1?Ge():z.stage===2?He.render():we()}function w(){return be.isStepComplete(3)}function V(){return g.findIndex(($,he)=>!be.isStepComplete(he))}function Y($,he=!1){z.restartPending=$,$&&(xe(!1),Q(!1)),P.hidden=!$,E.setAttribute("aria-expanded",String($)),$?R.focus():he&&E.focus()}function Q($,he=!1){z.helpOpen=!!$,O.hidden=!z.helpOpen,v.classList.toggle("is-help-open",z.helpOpen),C.setAttribute("aria-expanded",String(z.helpOpen)),z.helpOpen?(Y(!1),xe(!1),k.focus()):he&&C.focus()}function xe($,he=!1){z.clearPending=!!$,W.hidden=!z.clearPending,$?(se(),z.stage===1&&Ge(),Y(!1),Q(!1),ne.focus()):he&&C.focus()}function Ee(){if(!(!z.open||!z.clearPending)){if(!Te.clear()){B.textContent=Te.message;return}Se=!1,ie+=1,me=!0,se(),be.reset({discardHistory:!0}),Object.assign(z,Z(),{open:!0}),We(!1),nt(0),me=!1,L.hidden=!0,B.textContent=Te.message,x.querySelector("b").textContent=y("进入"),C.focus()}}function te(){z.open&&(se(),z.stage===1&&Ge(),Q(!1),Y(!z.restartPending,z.restartPending))}function de(){!z.open||!z.restartPending||(se(),be.reset(),Object.assign(z,Z(),{open:!0}),We(!1),nt(0),L.textContent="已开始第 "+be.attempt+" 轮学习，已保留历史尝试；保存状态见上方提示。",L.hidden=!1,E.focus())}function Me(){_e();const $=g[z.stage];b.textContent=`${$.short} / 04 · ${$.label}${be.courseComplete?" · 复习":""}`,A.disabled=z.stage===3?!w():!be.canAdvance(),z.stage===3?be.courseComplete?A.textContent="结束复习 →":be.canComplete()?A.textContent="完成并返回 →":w()?A.textContent=`继续${g[V()].label} →`:A.textContent="完成练习后继续":A.textContent="下一步 →"}function ce(){const $=l.structures.find(he=>he.id===z.selected);T.innerHTML=`
      <p class="cm-lsn-lead">先不看标签，直接点击左侧模型中的结构。认识四个关键角色后，再进入机制演示。</p>
      <div class="cm-lsn-objectives">
        <b>本课目标 / OBJECTIVES</b>
        <ul>${l.objectives.map(he=>`<li>${Lt(he)}</li>`).join("")}</ul>
      </div>
      <div class="cm-lsn-kicker">STEP 01 · CLICK TO IDENTIFY</div>
      <h3 class="cm-lsn-title">点击结构，打开知识卡</h3>
      <p class="cm-lsn-muted">已认识 ${z.picked.size} / ${l.structures.length}。也可以点击下面的名称作为辅助选择。</p>
      <div class="cm-lsn-picklist">
        ${l.structures.map(he=>`
          <button type="button" class="cm-pick-btn${z.picked.has(he.id)?" is-done":""}${z.selected===he.id?" is-active":""}" data-pick="${he.id}">
            <span><b>${Lt(he.label)}</b><em>${Lt(he.en)}</em></span>
            <span>${z.picked.has(he.id)?"已认识 ✓":"点击查看 →"}</span>
          </button>
        `).join("")}
      </div>
      ${$?`
        <article class="cm-lsn-card">
          <div class="cm-lsn-kicker">${Lt($.tag)} · STRUCTURE CARD</div>
          <h3>${Lt($.label)}</h3>
          <div class="cm-en-line">${Lt($.en)}</div>
          <p>${Lt($.summary)}</p>
          <p>${Lt($.detail)}</p>
          <div class="cm-lsn-fact">${Lt($.fact)}</div>
        </article>
      `:'<p class="cm-lsn-muted">'+Lt(s.pickHint)+"</p>"}
      <p class="cm-lsn-small">模型为教学示意，不按真实分子比例；点击空白处不会改变选择。</p>
    `,T.querySelectorAll("[data-pick]").forEach(he=>{he.addEventListener("click",()=>{const oe=ve();oe&&oe.selectPick(he.dataset.pick)})})}function ge($=!0){const he=l.mechanism.steps[z.mechIndex],oe=ve();!oe||!he||(oe.setLessonState({active:!0,mode:"mechanism",step:he.state}),oe.selectPick(he.highlight),$&&be.dispatch("mechanism.step",{index:z.mechIndex,id:he.id}))}function se(){z.mechPlaying=!1,z.mechTimer&&(clearTimeout(z.mechTimer),z.mechTimer=null)}function Re(){z.mechTimer&&clearTimeout(z.mechTimer),!(!z.mechPlaying||!z.open||z.stage!==1)&&(z.mechTimer=setTimeout(()=>{!z.open||!z.mechPlaying||z.stage!==1||(z.mechIndex<l.mechanism.steps.length-1?(z.mechIndex+=1,ge(),Ge(),Me(),Re()):(se(),Ge()))},J()))}function De($){const he=l.mechanism.steps.length-1;z.mechIndex=Math.max(0,Math.min(he,$)),ge(),Ge(),Me(),z.mechPlaying&&Re()}function Ge(){const $=l.mechanism.steps[z.mechIndex],he=l.mechanism.steps.length;T.innerHTML=`
      <p class="cm-lsn-lead">${Lt(l.mechanism.note)}</p>
      <div class="cm-lsn-kicker">STEP 02 · MECHANISM PLAYBACK · ${String(z.mechIndex+1).padStart(2,"0")} / ${String(he).padStart(2,"0")}</div>
      <h3 class="cm-lsn-title">${Lt($.title)}</h3>
      <p class="cm-lsn-muted">${Lt($.body)}</p>
      <div class="cm-lsn-card">
        <div class="cm-lsn-kicker">KEY POINT / 重点</div>
        <p>${Lt($.key)}</p>
      </div>
      <div class="cm-mech-dots" aria-hidden="true">
        ${l.mechanism.steps.map((oe,Ne)=>`<i class="${Ne<z.mechIndex?"is-done":Ne===z.mechIndex?"is-current":""}"></i>`).join("")}
      </div>
      <div class="cm-lsn-speed" role="group" aria-label="机制播放速度">
        <span>播放速度</span>
        <button type="button" class="cm-lsn-btn" data-speed="normal" aria-pressed="${Ae==="normal"}">正常 · 3.8 秒/步</button>
        <button type="button" class="cm-lsn-btn" data-speed="slow" aria-pressed="${Ae==="slow"}">慢速 · 7.6 秒/步</button>
      </div>
      <div class="cm-lsn-controls">
        <button type="button" data-act="mech-prev" ${z.mechIndex===0?"disabled":""}>← 上一步</button>
        <button type="button" class="primary" data-act="mech-play">${z.mechPlaying?"⏸ 暂停":"▶ 播放"}</button>
        <button type="button" data-act="mech-next" ${z.mechIndex===he-1?"disabled":""}>下一步 →</button>
        <button type="button" data-act="mech-replay">↺ 重播</button>
      </div>
      <p class="cm-lsn-small">播放时每 ${J()/1e3} 秒自动推进一步；切换速度从当前步重新计时。${ae?.matches?"系统减少动态效果偏好已启用；可用慢速播放或手动逐步看。":""}看完 ${he} 步后，底部「下一步」才会解锁。暂停、回看和重播都不会重置模型。高亮环指向当前步骤的重点结构。</p>
    `,T.querySelectorAll("[data-speed]").forEach(oe=>{oe.addEventListener("click",()=>{Ae=oe.dataset.speed,_e(),Ge(),T.querySelector('[data-speed="'+Ae+'"]')?.focus()})}),T.querySelectorAll("[data-act]").forEach(oe=>{oe.addEventListener("click",()=>{const Ne=oe.dataset.act;Ne==="mech-prev"?De(z.mechIndex-1):Ne==="mech-next"?De(z.mechIndex+1):Ne==="mech-replay"?(z.mechPlaying=!0,De(0)):Ne==="mech-play"&&(z.mechPlaying=!z.mechPlaying,z.mechPlaying?Re():se(),Ge())})}),z.mechPlaying&&Re()}function X(){const $=new Map(l.exercises[1].steps.map(he=>[he.id,he]));return z.order.map(he=>$.get(he)).filter(Boolean)}function we(){const $=l.exercises[0],he=l.exercises[1],oe=l.exercises[2],Ne=X();T.innerHTML=`
      <p class="cm-lsn-lead">三个任务分别检查辨认、顺序和结果分析。答错可以重试；反馈会解释原因。</p>
      <div class="cm-lsn-kicker">STEP 04 · IN-SCENE EXERCISES</div>
      <h3 class="cm-lsn-title">把刚才的观察变成判断</h3>
      <div class="cm-lsn-card">
        <div class="cm-lsn-kicker">练习 01 · LABEL IDENTIFICATION</div>
        <p>${Lt($.prompt)}</p>
        ${z.identifyResult?`<div class="cm-lsn-feedback ${z.identifyResult}">${Lt(z.identifyResult==="ok"?$.success:$.failure)}</div>`:'<p class="cm-lsn-small">直接点击左侧模型中的目标结构。标签已隐藏。</p>'}
        ${z.identifyResult==="bad"?'<button type="button" class="cm-lsn-btn" data-act="retry-identify">再试一次</button>':""}
      </div>
      <div class="cm-lsn-card">
        <div class="cm-lsn-kicker">练习 02 · PROCESS ORDERING</div>
        <p>${Lt(he.prompt)}</p>
        <div class="cm-lsn-order">
          ${he.steps.filter(Le=>!z.order.includes(Le.id)).map(Le=>`<button type="button" class="cm-order-chip" data-order="${Le.id}">${Lt(Le.label)}</button>`).join("")}
        </div>
        ${Ne.length?`<ol class="cm-order-selected">${Ne.map(Le=>`<li>${Lt(Le.label)}</li>`).join("")}</ol>`:'<p class="cm-lsn-small">点击上方步骤，把它们加入顺序。</p>'}
        <div class="cm-lsn-controls">
          <button type="button" class="cm-lsn-btn" data-act="order-check" ${Ne.length===he.steps.length?"":"disabled"}>检查顺序</button>
          <button type="button" class="cm-lsn-btn" data-act="order-reset">清空</button>
        </div>
        ${z.orderFeedback?`<div class="cm-lsn-feedback ${z.orderFeedback}">${Lt(z.orderFeedback==="ok"?he.success:he.failure)}</div>`:""}
      </div>
      <div class="cm-lsn-card">
        <div class="cm-lsn-kicker">练习 03 · RESULT ANALYSIS</div>
        <p>${Lt(oe.prompt)}</p>
        <div class="cm-lsn-choice">
          ${oe.options.map(Le=>`<button type="button" class="${z.analysisChoice===Le.id?"is-selected":""}" data-analysis="${Le.id}">${Lt(Le.label)}</button>`).join("")}
        </div>
        ${z.analysisResult?`<div class="cm-lsn-feedback ${z.analysisResult}">${Lt(z.analysisResult==="ok"?oe.success:oe.failure)}</div>`:""}
      </div>
      ${be.canComplete()?`<div class="cm-lsn-complete"><h3>${Lt(l.completion.title)}</h3><p>${Lt(l.completion.body)}</p></div>`:w()?'<p class="cm-lsn-small">练习已完成。请用底部按钮补齐其它阶段，之后再结课。</p>':""}
    `,T.querySelectorAll("[data-order]").forEach(Le=>{Le.addEventListener("click",()=>{z.order.push(Le.dataset.order),z.orderFeedback=null,be.revoke("exercise.answer",{exercise:"ordering"}),we(),Me()})}),T.querySelector('[data-act="order-reset"]')?.addEventListener("click",()=>{z.order=[],z.orderFeedback=null,be.revoke("exercise.answer",{exercise:"ordering"}),we(),Me()}),T.querySelector('[data-act="order-check"]')?.addEventListener("click",()=>{const Le=he.answer;z.orderFeedback=Le.every((Et,Mt)=>z.order[Mt]===Et)&&z.order.length===Le.length?"ok":"bad",be.revoke("exercise.answer",{exercise:"ordering"}),be.dispatch("exercise.answer",{exercise:"ordering",correct:z.orderFeedback==="ok",answer:[...z.order]}),we(),Me()}),T.querySelectorAll("[data-analysis]").forEach(Le=>{Le.addEventListener("click",()=>{z.analysisChoice=Le.dataset.analysis,z.analysisResult=Le.dataset.analysis===oe.answer?"ok":"bad",be.revoke("exercise.answer",{exercise:"analysis"}),be.dispatch("exercise.answer",{exercise:"analysis",correct:z.analysisResult==="ok",answer:z.analysisChoice}),we(),Me()})}),T.querySelector('[data-act="retry-identify"]')?.addEventListener("click",()=>{z.identifyResult=null,z.identifyPicked=null,be.revoke("exercise.answer",{exercise:"identify"});const Le=ve();Le&&Le.clearHighlight(),we(),Me()})}function ue($){if(!(Ie||!z.open||!$?.id)){if(z.stage===0){if(!l.structures.some(he=>he.id===$.id))return;z.picked.add($.id),z.selected=$.id,be.dispatch("structure.selected",{id:$.id}),ce(),Me(),v.classList.contains("is-peeking")&&We(!1)}else if(z.stage===3&&!z.identifyResult){const he=l.exercises[0];z.identifyPicked=$.id,z.identifyResult=$.id===he.answer?"ok":"bad",be.revoke("exercise.answer",{exercise:"identify"}),be.dispatch("exercise.answer",{exercise:"identify",correct:z.identifyResult==="ok",picked:$.id}),we(),Me(),v.classList.contains("is-peeking")&&We(!1)}}}return M(ae,"change",()=>{ae.matches&&(Ae="slow",se()),z.open&&z.stage===1&&Ge(),z.open&&z.stage===2&&He.render()}),M(x,"click",()=>Ze()),M(G,"click",()=>xe(!0)),M(ne,"click",()=>xe(!1,!0)),M(le,"click",Ee),M(S,"click",()=>We(!v.classList.contains("is-peeking"))),M(_,"click",H),M(E,"click",te),M(U,"click",de),M(R,"click",()=>Y(!1,!0)),M(C,"click",()=>Q(!z.helpOpen,z.helpOpen)),M(k,"click",()=>Q(!1,!0)),M(v,"keydown",$=>{$.key==="Escape"&&z.clearPending?($.stopPropagation(),xe(!1,!0)):$.key==="Escape"&&z.helpOpen?($.stopPropagation(),Q(!1,!0)):$.key==="Escape"&&z.restartPending&&($.stopPropagation(),Y(!1,!0))}),M(A,"click",()=>{if(z.stage<g.length-1){if(!be.advance())return;nt(be.stepIndex)}else w()&&(be.canComplete()?be.advance()&&H():nt(V()))}),F.forEach($=>M($,"click",()=>nt(Number($.dataset.stage)))),{tutor:be.getTutorObserver(),dismiss:()=>{z.clearPending?xe(!1,!0):z.restartPending?Y(!1,!0):z.helpOpen?Q(!1,!0):H()},dispose:()=>{h||(H(),(Se||be.sequence>0||z.stage>0)&&Te.save(m(be,z,Ae)),h=!0,ie+=1,se(),p.forEach($=>$()))},setAvailable:ze,open:Ze,close:H,handlePick:ue,isOpen:()=>z.open,refresh:()=>{z.open&&(N(),Me())}}}function cx({lesson:i,state:e,course:t,engine:n,body:s,$:r,esc:a,updateFooter:o,motionPreference:l,getExperimentRecords:c}){function d(){const h=n();h&&(h.setExperiment({atp:e.exp.atp/100,gradient:e.exp.gradient/100,inhibitor:e.exp.inhibitor}),h.setLessonState({active:!0,step:0,experimentRate:e.expResult?.rate??null}))}function m(){e.expResult=null,t.revoke("experiment.run"),d(),s.querySelector(".cm-lsn-result")?.setAttribute("hidden",""),s.querySelector(".cm-lsn-feedback")?.remove(),s.querySelector("#lsnPreviewResult")?.setAttribute("hidden","");const h=s.querySelector("#lsnPumpStatus");h&&(h.textContent=f()),o()}function u(h){return e.exp.inhibitor?i.experiment.inhibited:h===0?e.exp.atp===0?i.experiment.zeroAtp:i.experiment.lowAtp:h<35?"低速率：泵仍能工作，但不能充分维持 Na⁺/K⁺ 梯度；膜电位恢复变慢。":i.experiment.normal}function f(h=e.expResult?.rate){const p=ih(h);return p.id==="pending"?"模型状态：待运行。先运行模拟，修改条件后需重新运行。":"模型状态："+p.label+"。"+(l?.matches?"已按系统减少动态效果偏好显示静态示意；速率仍以数值为准。":"循环节奏按速率区间示意（0% 停止，1–34% 低速，35–100% 较快），不代表真实分子速度。")}function g(){const h=c(t),p=Nl(i.experiment.initialConditions,"decrease").rate,M={decrease:"下降/停止",unchanged:"不变",increase:"上升"};return'<section class="cm-lsn-records"><h3>实验对照记录</h3><p class="cm-lsn-small">初始条件参考：ATP 60%、梯度 60%、无抑制剂 → '+p+"%。差值单位为百分点，所有数值均为模型结果。展示最近 20 次运行（含历史轮次）。复用条件后需重新运行；左右滑动表格可查看完整记录。</p>"+(h.length?'<div class="cm-lsn-table-scroll" role="region" aria-label="实验对照记录" tabindex="0"><table><thead><tr><th scope="col">记录 / 轮次</th><th scope="col">速率</th><th scope="col">较初始</th><th scope="col">ATP</th><th scope="col">梯度</th><th scope="col">抑制剂</th><th scope="col">预测</th><th scope="col">类型 / 操作</th></tr></thead><tbody>'+h.slice().reverse().map(y=>'<tr data-record="'+y.sequence+'"><th scope="row">#'+y.number+" / 第 "+y.attempt+" 轮</th><td>"+y.rate+"%</td><td>"+(y.rate>p?"+":"")+(y.rate-p)+"</td><td>"+y.atp+"%</td><td>"+y.gradient+"%</td><td>"+(y.inhibitor?"有":"无")+"</td><td>"+a(M[y.prediction])+"</td><td>"+(y.conditionsMet?"目标实验":"自由探索")+'<button type="button" class="cm-lsn-btn" data-reuse="'+y.sequence+'" aria-label="复用第 '+y.number+' 条记录的条件">复用条件</button></td></tr>').join("")+"</tbody></table></div>":'<p class="cm-lsn-small">运行一次模拟后，结果会自动加入这里。</p>')+"</section>"}function x(){const h=e.prediction,p=e.expResult;s.innerHTML=`
      <p class="cm-lsn-lead">先做一个预测，再改变条件并运行模拟。观察相对速率，再解释为什么。</p>
      <div class="cm-lsn-kicker">STEP 03 · PREDICT → RUN → OBSERVE → EXPLAIN</div>
      <h3 class="cm-lsn-title">${a(i.experiment.title)}</h3>
      <p class="cm-lsn-muted">${a(i.experiment.prompt)}</p>
      <div class="cm-lsn-choice">
        ${i.experiment.predictionOptions.map(y=>`
          <button type="button" class="${h===y.id?"is-selected":""}" data-prediction="${y.id}">${a(y.label)}</button>
        `).join("")}
      </div>
      <div class="cm-lsn-slider">
        <label for="lsnAtp">ATP 供应 <span class="cm-lsn-muted">0–100%</span></label>
        <output id="lsnAtpOut">${e.exp.atp}%</output>
        <input id="lsnAtp" data-exp="atp" type="range" min="0" max="100" step="5" value="${e.exp.atp}" />
      </div>
      <div class="cm-lsn-slider">
        <label for="lsnGradient">Na⁺ 梯度相对充足度</label>
        <output id="lsnGradientOut">${e.exp.gradient}%</output>
        <input id="lsnGradient" data-exp="gradient" type="range" min="0" max="100" step="5" value="${e.exp.gradient}" />
      </div>
      <label class="cm-lsn-check"><input id="lsnInhibitor" type="checkbox" ${e.exp.inhibitor?"checked":""} /> 加入哇巴因（Na⁺/K⁺ 泵抑制剂）</label>
      <div class="cm-dock-preview">
        <button type="button" class="cm-lsn-btn" data-act="preview-rate">自由试算</button>
        <p id="lsnPreviewResult" hidden><strong id="lsnPreviewRate"></strong> 相对速率 · <span id="lsnPreviewObservation"></span></p>
      </div>
      <button type="button" class="cm-lsn-btn primary" data-act="run-experiment" ${h?"":"disabled"}>运行模拟 →</button>
      <button type="button" class="cm-lsn-btn" data-act="restore-conditions">恢复初始条件</button>
      ${p?`
        <div class="cm-lsn-result">
          <div class="cm-lsn-kicker">OBSERVATION / 观察</div>
          <strong>${p.rate}% 相对速率</strong>
          <p>${a(p.observation)}</p>
        </div>
        <div class="cm-lsn-feedback ${p.conditionsMet?p.predictionCorrect?"ok":"bad":""}">
          ${p.conditionsMet?`${p.predictionCorrect?"预测正确。":"预测与模拟结果不一致，正好用来修正模型。"} ${a(i.experiment.explanation)}`:"这是自由探索结果，尚未验证题目中的预测。请将 ATP 调到 0%、梯度保持 60%、取消抑制剂，再运行一次。"}
        </div>
      `:'<p class="cm-lsn-small">预测是必填的。模拟结果只用于比较趋势，不是实验测量值。</p>'}
      <p class="cm-lsn-small" id="lsnPumpStatus" role="status">${a(f())}</p>
      ${g()}
      <div class="cm-lsn-assumptions">
        <b>SIMULATION ASSUMPTIONS / 模拟假设</b>
        <ul>${i.experiment.assumptions.map(y=>`<li>${a(y)}</li>`).join("")}</ul>
      </div>
    `;const M=y=>{e.exp={atp:y.atp,gradient:y.gradient,inhibitor:y.inhibitor},m(),x(),s.querySelector('[data-act="run-experiment"]')?.focus()};s.querySelector('[data-act="restore-conditions"]').addEventListener("click",()=>{M(i.experiment.initialConditions)}),s.querySelectorAll("[data-reuse]").forEach(y=>{y.addEventListener("click",()=>{const v=c(t).find(T=>T.sequence===Number(y.dataset.reuse));v&&M(v)})}),s.querySelectorAll("[data-prediction]").forEach(y=>{y.addEventListener("click",()=>{e.prediction=y.dataset.prediction,m(),t.revoke("experiment.prediction"),t.dispatch("experiment.prediction",{id:e.prediction,taskId:i.experiment.taskId,conditions:{...i.experiment.targetConditions}}),x(),o()})}),s.querySelectorAll("[data-exp]").forEach(y=>{y.addEventListener("input",()=>{e.exp[y.dataset.exp]=Number(y.value);const v=r(`lsn${y.dataset.exp==="atp"?"Atp":"Gradient"}Out`);v&&(v.textContent=`${y.value}%`),m()})}),r("lsnInhibitor")?.addEventListener("change",y=>{e.exp.inhibitor=y.target.checked,m()}),s.querySelector('[data-act="preview-rate"]')?.addEventListener("click",()=>{const y=xh(e.exp);r("lsnPreviewRate").textContent=y+"%",r("lsnPreviewObservation").textContent=e.exp.inhibitor||e.exp.atp===0?u(y):"ATP 为泵的运输循环供能。在这一教学模型中，固定 ATP 供应时，调高梯度相对充足度会提高模拟速率。",r("lsnPreviewResult").hidden=!1,r("lsnPumpStatus").textContent=f(y),n()?.setLessonState({active:!0,step:0,experimentRate:y})}),s.querySelector('[data-act="run-experiment"]')?.addEventListener("click",()=>{if(!e.prediction)return;const y=Nl(e.exp,e.prediction);e.expResult={...y,observation:u(y.rate)},t.revoke("experiment.run"),t.dispatch("experiment.run",{taskId:i.experiment.taskId,rate:y.rate,atp:e.exp.atp,gradient:e.exp.gradient,inhibitor:e.exp.inhibitor,prediction:e.prediction}),d(),n()?.selectPick("pump"),x(),o()})}return{sync:d,render:x,observation:h=>u(h.rate)}}function ux(i){return _h({...i,config:{lesson:Yn,flow:fh,createStore:ox,makeProgress:ax,getExperimentRecords:lx,createExplore:cx,sceneDefaults:{atp:1,gradient:1,inhibitor:!1},experimentPick:"pump",subtitle:"通道与泵 · Na⁺/K⁺ 泵的主动运输",entryDescription:"点结构 · 看机制 · 做实验 · 场景练习",bookLabel:"教材 pp. 62–68 · 回到对应小节 →",bookHref:"./textbook.html?book=3",pickHint:"提示：点击泵、通道、膜或 ATP。高亮环会跟随你的选择。",helpHTML:`
          <li><b>认识结构</b>：直接点模型里的膜、通道、泵、ATP；标签已隐藏，也可以点下方名称。四个都点过，底部「下一步」才解锁。</li>
          <li><b>观察机制</b>：可选「正常 / 慢速」播放，或用「下一步」逐步看；系统减少动态效果开启时默认慢速。5 个步骤都看过，底部「下一步」才解锁；暂停、回看、重播都不会清空进度。</li>
          <li><b>动手探索</b>：先选一个预测，再运行模拟。只有 <b>ATP = 0%、Na⁺ 梯度 = 60%、不加抑制剂</b> 的目标实验会解锁下一步；其它条件可以自由探索，但不计完成。改条件后要重新运行。每次运行加入对照记录，可复用条件或恢复初始条件；复用后仍需运行。运行后泵按「停止 / 低速 / 较快」演示；减少动态效果开启时显示静态示意。</li>
          <li><b>场景练习</b>：点击泵、排好 5 步顺序、选对结果分析；三项都正确才算完成。答错可重试。</li>
          <li><b>结课与复习</b>：可以点上方阶段回看；所有阶段完成后才能「完成并返回」。完成后再进入是复习，也可以「重新学习」。</li>
          <li><b>手机</b>：点「看模型」收起面板，直接点结构，选中后自动回到面板。重学会二次确认；进度保存在当前浏览器，刷新后可继续；重学保留历史，清除本课记录会删除所有轮次。</li>
        `}})}const vh={id:"frap-lesson-v1",version:1,title:Mn.title,course:"cell-biology",lessonId:"frap",steps:[{id:"recognize",label:"认识结构",kind:"inspect",requirements:Mn.structures.map(i=>({type:"structure.selected",match:{id:i.id}}))},{id:"mechanism",label:"观察机制",kind:"observe",requirements:Mn.mechanism.steps.map((i,e)=>({type:"mechanism.step",match:{index:e}}))},{id:"explore",label:"动手探索",kind:"experiment",requirements:[{type:"experiment.prediction",match:{taskId:Mn.experiment.taskId}},{type:"experiment.run",match:{taskId:Mn.experiment.taskId,...Mn.experiment.targetConditions}}]},{id:"exercise",label:"场景练习",kind:"practice",requirements:[{type:"exercise.answer",match:{exercise:"identify",correct:!0}},{type:"exercise.answer",match:{exercise:"ordering",correct:!0}},{type:"exercise.answer",match:{exercise:"analysis",correct:!0}}]}]},Ul=gh({lesson:Mn,flow:vh,runExperiment:Il,validateConditions:uh,storageKey:"cell-atlas.lesson.frap.progress",resultKeys:["plateau","halfTime"]}),hx=Ul.makeProgress,dx=Ul.createStore,fx=Ul.getExperimentRecords;function px({lesson:i,state:e,course:t,engine:n,body:s,esc:r,updateFooter:a,motionPreference:o,getExperimentRecords:l}){const c=i.experiment,d=Il(c.initialConditions,c.correctPrediction),m=v=>v.halfTime===null?"无定义（无恢复）":v.halfTime+" 相对时间单位";function u(v){return v.halfTime===null?c.zeroMobile:e.exp.exchangeRate<100?c.slowExchange:c.normal}function f(){n()?.setExperiment({...e.exp}),n()?.setLessonState({active:!0,mode:"experiment",step:0,experimentResult:e.expResult?{...e.expResult,runId:t.sequence}:null})}function g(){return e.expResult?o?.matches?"模型状态：已按系统减少动态效果偏好显示观察末端的静态示意。":"模型状态：本次运行演示一次局部漂白与恢复，随后停在观察末端；动画节奏经过压缩，以曲线标注为准。":"模型状态：待运行。修改条件或预测后需重新运行。"}function x(){e.expResult=null,t.revoke("experiment.run"),f(),s.querySelector(".cm-lsn-result")?.setAttribute("hidden",""),s.querySelector(".cm-lsn-feedback")?.remove();const v=s.querySelector("#lsnFrapStatus");v&&(v.textContent=g()),a()}function h(v){const T=_=>42+_/Zn*270,b=_=>166-_*1.3,A=_=>_.map(({time:S,intensity:E})=>T(S).toFixed(2)+","+b(E).toFixed(2)).join(" ");return`<figure class="cm-frap-graph">
      <svg viewBox="0 0 336 210" role="img" aria-label="恢复曲线：当前实验与初始条件对照，横轴为相对时间，纵轴为归一化荧光强度">
        <text x="8" y="16">归一化荧光强度</text>
        ${[0,20,60,100].map(_=>`<line class="grid" x1="42" y1="${b(_)}" x2="312" y2="${b(_)}"/><text x="34" y="${b(_)+4}" text-anchor="end">${_}</text>`).join("")}
        <path class="axis" d="M42 30V166H312"/>
        <polyline class="reference" points="${A(d.samples)}"/>
        <polyline class="current" points="${A(v.samples)}"/>
        ${[0,10,20,30].map(_=>`<text x="${T(_)}" y="182" text-anchor="middle">${_}</text>`).join("")}
        <text x="180" y="203" text-anchor="middle">漂白后时间（相对单位）</text>
      </svg>
      <figcaption><span class="current-key">— 当前实验</span> <span class="reference-key">┄ 初始条件 80% / 100%</span><br/>两条曲线均从漂白后强度 20 开始；漂白前为 100。</figcaption>
    </figure>`}function p(){const v=l(t),T={decrease:"降低",unchanged:"不变",increase:"升高"};return'<section class="cm-lsn-records"><h3>实验对照记录</h3><p class="cm-lsn-small">初始条件参考：可移动比例 80%、交换速度 100% → 平台 84，恢复半时 3.47。平台差值为归一化强度差；展示最近 20 次运行（含历史轮次）。左右滑动可查看完整记录。</p>'+(v.length?'<div class="cm-lsn-table-scroll" role="region" aria-label="实验对照记录" tabindex="0"><table><thead><tr><th scope="col">记录 / 轮次</th><th scope="col">平台</th><th scope="col">较初始</th><th scope="col">恢复半时</th><th scope="col">可移动比例</th><th scope="col">交换速度</th><th scope="col">预测</th><th scope="col">类型 / 操作</th></tr></thead><tbody>'+v.slice().reverse().map(b=>'<tr data-record="'+b.sequence+'"><th scope="row">#'+b.number+" / 第 "+b.attempt+" 轮</th><td>"+b.plateau+"</td><td>"+(b.plateau>d.plateau?"+":"")+(b.plateau-d.plateau)+"</td><td>"+m(b)+"</td><td>"+b.mobileFraction+"%</td><td>"+b.exchangeRate+"%</td><td>"+r(T[b.prediction])+"</td><td>"+(b.conditionsMet?"目标实验":"自由探索")+'<button type="button" class="cm-lsn-btn" data-reuse="'+b.sequence+'" aria-label="复用第 '+b.number+' 条记录的条件">复用条件</button></td></tr>').join("")+"</tbody></table></div>":'<p class="cm-lsn-small">运行一次模拟后，结果会自动加入这里。</p>')+"</section>"}function M(v){e.exp={mobileFraction:v.mobileFraction,exchangeRate:v.exchangeRate},x(),y(),s.querySelector('[data-act="run-experiment"]')?.focus()}function y(){const v=e.expResult;s.innerHTML=`
      <p class="cm-lsn-lead">先预测，再改变一个条件并运行。将恢复平台与恢复快慢分别比较。</p>
      <div class="cm-lsn-kicker">STEP 03 · PREDICT → RUN → COMPARE → EXPLAIN</div>
      <h3 class="cm-lsn-title">${r(c.title)}</h3>
      <p class="cm-lsn-muted">${r(c.prompt)}</p>
      <div class="cm-lsn-choice">${c.predictionOptions.map(T=>`<button type="button" class="${e.prediction===T.id?"is-selected":""}" data-prediction="${T.id}">${r(T.label)}</button>`).join("")}</div>
      <div class="cm-lsn-slider">
        <label for="lsnMobileFraction">可移动比例 <span class="cm-lsn-muted">0–100%</span></label>
        <output id="lsnMobileFractionOut">${e.exp.mobileFraction}%</output>
        <input id="lsnMobileFraction" data-exp="mobileFraction" type="range" min="0" max="100" step="10" value="${e.exp.mobileFraction}"/>
      </div>
      <div class="cm-lsn-slider">
        <label for="lsnExchangeRate">相对交换速度 <span class="cm-lsn-muted">25–200%</span></label>
        <output id="lsnExchangeRateOut">${e.exp.exchangeRate}%</output>
        <input id="lsnExchangeRate" data-exp="exchangeRate" type="range" min="25" max="200" step="25" value="${e.exp.exchangeRate}"/>
      </div>
      <button type="button" class="cm-lsn-btn primary" data-act="run-experiment" ${e.prediction?"":"disabled"}>运行模拟 →</button>
      <button type="button" class="cm-lsn-btn" data-act="restore-conditions">恢复初始条件</button>
      ${v?`<div class="cm-lsn-result">
        <div class="cm-lsn-kicker">OBSERVATION / 观察</div>
        <strong>长期恢复平台 ${v.plateau}</strong>
        <p>恢复半时：${m(v)}。指完成自身恢复幅度一半所需时间。</p>
        <p>观察末端（t = 30）强度：${v.samples.at(-1).intensity.toFixed(2)}。末端读数不等于长期平台。</p>
        ${h(v)}<p>${r(u(v))}</p>
      </div><div class="cm-lsn-feedback ${v.conditionsMet?v.predictionCorrect?"ok":"bad":""}">
        ${v.conditionsMet?(v.predictionCorrect?"预测正确。":"预测与结果不一致，可以据此修正理解。")+r(c.explanation):"这是自由探索结果，尚未验证题目中的预测。请将可移动比例调到 40%、交换速度保持 100%，再运行一次。"}
      </div>`:'<p class="cm-lsn-small">先选预测，再运行。改变条件后需重新运行，旧记录仍保留。</p>'}
      <p class="cm-lsn-small" id="lsnFrapStatus" role="status">${r(g())}</p>
      ${p()}
      <div class="cm-lsn-assumptions"><b>SIMULATION ASSUMPTIONS / 模拟假设</b><ul>${c.assumptions.map(T=>"<li>"+r(T)+"</li>").join("")}</ul></div>`,s.querySelector('[data-act="restore-conditions"]').addEventListener("click",()=>M(c.initialConditions)),s.querySelectorAll("[data-reuse]").forEach(T=>T.addEventListener("click",()=>{const b=l(t).find(A=>A.sequence===Number(T.dataset.reuse));b&&M(b)})),s.querySelectorAll("[data-prediction]").forEach(T=>T.addEventListener("click",()=>{e.prediction=T.dataset.prediction,x(),t.revoke("experiment.prediction"),t.dispatch("experiment.prediction",{id:e.prediction,taskId:c.taskId,conditions:{...c.targetConditions}}),y(),a()})),s.querySelectorAll("[data-exp]").forEach(T=>T.addEventListener("input",()=>{e.exp[T.dataset.exp]=Number(T.value),s.querySelector("#"+T.getAttribute("id")+"Out").textContent=T.value+"%",x()})),s.querySelector('[data-act="run-experiment"]').addEventListener("click",()=>{e.prediction&&(e.expResult=Il(e.exp,e.prediction),t.revoke("experiment.run"),t.dispatch("experiment.run",{taskId:c.taskId,...e.exp,prediction:e.prediction,plateau:e.expResult.plateau,halfTime:e.expResult.halfTime}),f(),n()?.selectPick("bleach-region"),y(),a())})}return{sync:f,render:y,observation:u}}function mx(i){return _h({...i,config:{lesson:Mn,flow:vh,createStore:dx,makeProgress:hx,getExperimentRecords:fx,createExplore:px,sceneDefaults:{...Mn.experiment.initialConditions},experimentPick:"bleach-region",subtitle:"第二节互动课 · 局部漂白、分子交换与恢复曲线",entryDescription:"点结构 · 看漂白与恢复 · 做对照实验 · 场景练习",bookLabel:"教材 pp. 35–39 · 49–55 · 回到实验方法 →",bookHref:"./textbook.html?book=1",pickHint:"提示：点击膜面、荧光标记、漂白区域或恢复曲线。高亮环会跟随选择。",helpHTML:`
      <li><b>认识结构</b>：点击膜面、荧光标记、漂白区域和恢复曲线，也可用名称按钮辅助选择。四个都认识后解锁下一步。</li>
      <li><b>观察机制</b>：依次看漂白前、局部漂白、分子交换、恢复平台这 4 步。可手动逐步看，或选正常 / 慢速播放。</li>
      <li><b>动手探索</b>：先预测平台变化，再调节条件并运行。目标实验是<b>可移动比例 40%、相对交换速度 100%</b>；其它条件是自由探索，不计本阶段完成。预测答错仍可通过实验修正理解。</li>
      <li><b>读曲线</b>：实线为当前实验，虚线为初始条件；平台是长期极限，曲线记录到 30 个相对时间单位。可移动比例影响平台，交换速度影响恢复半时；这些是教学模型结果。</li>
      <li><b>场景练习</b>：点击局部漂白区域、排好 4 步顺序、选对分析。三个任务都正确且前面阶段齐全后才能结课。</li>
      <li><b>继续学习</b>：两节课分别保存在当前浏览器。每次运行加入对照记录；复用条件后要重新运行。重学需确认并保留历史；清除本课记录只删除 FRAP。手机点「看模型」后可直接选结构。</li>`}})}const dt=i=>document.getElementById(i),Hi=new URLSearchParams(location.search),Fl=Hi.get("focus"),ca=Ht.some(i=>i.id===Hi.get("model"))?Hi.get("model"):Ht[0].id,Ol=Hi.get("book"),ua=Ol===null||Ol===""?NaN:Number(Ol),gx=Hi.get("section")||"",xx=[0,0,1,1,5,5,3,2,4,5,1,6,6,4,0,1];let Mh=Number.isInteger(ua)&&ua>=0&&ua<oa.length?ua:null,Bl=gx,yh=ca,en=null,pn=null,ha=null;const zl={transport:ux,frap:mx};function _x(i){if(!en)return;const e=zl[i]?i:null;ha!==e&&(pn?.dispose(),ha=e,pn=e?zl[e]({getEngine:()=>en,onOpen:()=>dt("cmAuto").setAttribute("aria-pressed","false"),onClose:()=>dt("cmAuto").setAttribute("aria-pressed","true")}):null,dt("cmLearnEntry").hidden=!pn)}dt("cmModelList").innerHTML=Ht.map((i,e)=>`
  ${e===8?'<div class="cm-rail-sep">METHODS / 实验方法</div>':""}
  <button type="button" class="cm-model-btn${i.id===ca?" is-active":""}" data-model="${i.id}">
    <span style="--preview-x:${e*100/(Ht.length-1)}%">${String(e+1).padStart(2,"0")}</span>
    <b>${i.title}</b>
    <em>${i.en}</em>
  </button>
`).join("");const kl=Array.from(document.querySelectorAll("[data-model]"));dt("cmBatch").textContent=`BATCH 01–02 · ${String(Ht.length).padStart(2,"0")} MODELS`,dt("cmRailFoot").innerHTML=`结构模型 + 实验方法<br />${Ht.length} 个重点模型`;function Gl(i){const e=["prokaryote","eukaryote"].includes(Fl)&&i.id==="prokaryote-eukaryote";document.documentElement.classList.toggle("cell-focus",e);const t=Ht.findIndex(o=>o.id===i.id),n=Mh??i.book,s=oa[n]||oa[i.book];dt("cmAssetLink").href="./m.html#"+String(t+1).padStart(2,"0"),dt("cmAssetLink").textContent=["cytoskeleton","centrifugation"].includes(i.id)?"打开分步教学动画 →":"打开三维标本与拆解动画 →",dt("cmIndex").textContent=`${String(t+1).padStart(2,"0")} / ${String(Ht.length).padStart(2,"0")}`,dt("cmChapter").textContent=`${s.no} · ${s.title}${Bl?` · ${Bl}`:""}`,dt("cmTitle").textContent=e?Fl==="prokaryote"?"原核细胞":"真核细胞":i.title,dt("cmEn").textContent=i.en,dt("cmSummary").textContent=i.summary,dt("cmPoints").innerHTML=i.points.map(o=>`<li>${o}</li>`).join(""),dt("cmBookLink").href=`./textbook.html?book=${n}`;const r=xx[n];dt("cmSceneLink").href=r===void 0?"./index.html":`./index.html?chapter=${r}`,kl.forEach((o,l)=>{o.classList.toggle("is-active",l===t),o.setAttribute("aria-current",l===t?"true":"false")}),_x(i.id),dt("cmLearnEntry").hidden=!pn,dt("cmInfoFoot").textContent=zl[i.id]?"导学：点击结构 → 观察机制 → 动手探索 → 场景练习 · 手机端点「看模型」":"拖动模型观察结构关系 · 模型为示意性重建，不按真实比例",document.title=`${i.title} / Cell Atlas 3D Specimens`;const a=new URL(location.href);a.searchParams.set("model",i.id),a.searchParams.set("book",String(n)),history.replaceState(null,"",a)}function Sh(i,e=!1){const t=tr(i);pn?.isOpen()&&pn.close(),yh=t.id,e&&(Mh=t.book,Bl=""),ha!==t.id&&(pn?.dispose(),pn=null,ha=null),en&&en.setModel(t.id),Gl(t)}kl.forEach(i=>{i.addEventListener("click",()=>Sh(i.dataset.model,!0))});try{en=nx(dt("modelStage"),{focus:Fl,onStructure:()=>document.dispatchEvent(new Event("structurechange")),onReady:()=>dt("cmLoading").classList.add("is-hidden"),onError:i=>{dt("cmError").hidden=!1,dt("cmErrorText").textContent=String(i&&i.message?i.message:i).slice(0,500),dt("cmLoading").classList.add("is-hidden")},onModelChange:Gl,onPick:i=>pn?.handlePick(i)}),ca!==Ht[0].id?en.setModel(ca):Gl(Ht[0]),document.documentElement.classList.contains("cell-focus")&&(en.setAutoRotate(!1),dt("cmAuto").setAttribute("aria-pressed","false")),en.setExposure(Number(dt("cmExposure").value)/100),pn&&Hi.get("learn")==="1"?pn.open():Hi.get("dissect")==="1"&&en.openDissection()}catch(i){dt("cmError").hidden=!1,dt("cmErrorText").textContent=String(i&&i.message?i.message:i).slice(0,500),dt("cmLoading").classList.add("is-hidden")}dt("cmReset").addEventListener("click",()=>en&&en.resetView()),dt("cmExposure").addEventListener("input",i=>{const e=Number(i.target.value);dt("cmExposureValue").textContent=String(e),en&&en.setExposure(e/100)}),dt("cmAuto").addEventListener("click",()=>{if(!en)return;const i=dt("cmAuto").getAttribute("aria-pressed")!=="true";dt("cmAuto").setAttribute("aria-pressed",String(i)),en.setAutoRotate(i)}),dt("cmFull").addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen?.().catch(()=>{}):document.documentElement.requestFullscreen?.().catch(()=>{})}),dt("cmReload").addEventListener("click",()=>location.reload()),document.addEventListener("keydown",i=>{if(i.key==="Escape"&&pn?.isOpen()){pn.close();return}if(pn?.isOpen())return;const e=i.target;if(!(e?.matches("input, textarea, select, button, a")||e?.isContentEditable))if(i.key==="ArrowRight"||i.key==="ArrowLeft"){const n=(Ht.findIndex(s=>s.id===yh)+(i.key==="ArrowRight"?1:-1)+Ht.length)%Ht.length;Sh(Ht[n].id,!0),kl[n].scrollIntoView({block:"nearest",inline:"nearest"})}else i.key.toLowerCase()==="r"?en?.resetView():i.key.toLowerCase()==="f"&&dt("cmFull").click()}),console.log(`Cell Atlas specimens: ${Ht.length} models`)})();
