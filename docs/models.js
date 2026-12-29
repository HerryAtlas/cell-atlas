(function(){"use strict";const Wi=[{name:"细胞核、未破碎细胞和大碎片",color:12162031},{name:"线粒体、溶酶体和过氧化物酶体",color:16754016},{name:"微粒体（膜碎片形成的小囊泡）",color:5820099},{name:"游离核糖体",color:16240233},{name:"胞质溶胶中的可溶性蛋白和小分子",color:9160959}],Es={centrifugation:{duration:24,stages:["低速","中速","高速","超高速"].map((i,e)=>({start:e*6,label:"第"+["一","二","三","四"][e]+"轮",title:i+"离心",rows:[["本轮样品",e?"上一轮转移来的上清液":"动物细胞匀浆"],["沉淀富集",Wi[e].name],[e===3?"最终上清液":"上清液 → 下一轮",Wi.slice(e+1).map(t=>t.name).join("；")]]}))},cytoskeleton:{duration:16,stages:[{start:0,label:"组装",title:"正端逐步延长",rows:[["看右端","青色标记跟随正端。深、浅蓝两个小球是一对 α/β 微管蛋白，二聚体接到原丝末端，管壁随之延长。"]]},{start:7,label:"帽消退",title:"末端失去稳定",rows:[["看青色标记","新二聚体的补充放缓，β 微管蛋白上的 GTP 水解。稳定帽逐渐消退，此时微管仍接近最长。"]]},{start:9,label:"解聚",title:"原丝外翻，正端回缩",rows:[["看同一端","失去稳定帽后，末端原丝向外弯曲，二聚体从末端脱落。左侧参照段留在原位。"]]},{start:14,label:"解聚后",title:"比较微管长度",rows:[["看右端和周围","管壁回缩，游离二聚体回到周围。重新播放可对照同一根微管的生长与缩短。"]]}]}};function qh(i,e){return i.stages.findLast(t=>e>=t.start)||i.stages[0]}function Yh(i){const e=i%6;return i>=22?"保留最终上清液":e<2.7?"颗粒沉降":e<4?"观察管底沉淀":"保留沉淀，转移上清液"}const $h={"prokaryote-eukaryote":[["辨外形","先辨认杆状细菌和动物细胞。沿细菌的剖面，从细胞壁往里找细胞膜。"],["找 DNA","在细菌内找到金色的拟核 DNA，沿着弯曲的细丝看。它外围有一圈核膜吗？"],["看内部","看动物细胞剖面，找出紫色细胞核和橙色线粒体。哪一层膜包围着核内的遗传物质？"],["作判断","用有无核膜包围的细胞核解释两种细胞的差别。"]],"membrane-mosaic":[["辨两侧","以糖链所在的一面为细胞外侧，找出两排亲水头部。"],["看尾链","看两排蓝色头部之间的尾链。上、下两层的尾链分别伸向哪一侧？"],["找通道","先看紫色通道的剖面，再转到俯视，找出亚基围成的孔口。"],["看镶嵌","找到尾链间的金色胆固醇，再沿糖链找到它连接的膜脂或蛋白质。"]],transport:[["认膜两侧","先辨认磷脂双层，找到横跨膜的两种蛋白质。"],["追踪离子","沿通道的开口追踪粒子，观察它们从膜的一侧到达另一侧。"],["观察泵","找出橙色钠钾泵下方的两个结构域，播放时看它们怎样摆动。"],["对比机制","通道允许离子顺电化学梯度通过。钠钾泵如何借助 ATP 维持离子梯度？"]],endomembrane:[["找起点","从青绿色的膜片和管网认出内质网，在边缘找到小囊泡。"],["追踪囊泡","盯住一个小囊泡，对照相邻膜片，观察它移动的方向。"],["认分选站","找到成叠的高尔基体膜囊，比较它和内质网的形状。"],["想去向","找到溶酶体。以送往这里的水解酶为例，回顾它经过哪些结构。"]],"mito-chloro":[["分清两者","分别找出线粒体和叶绿体，辨认包在外面的双层膜。"],["看嵴","转到线粒体剖面，沿内膜追踪向内折叠的嵴。"],["看基粒","在叶绿体内找到扁平的类囊体，观察它们怎样叠成基粒。"],["连到功能","比较折叠与堆叠的膜面，思考这些结构怎样增加能量转换所用的膜面积。"]],cytoskeleton:Es.cytoskeleton.stages.map(i=>[i.label,i.rows[0][1]]),nucleus:[["认边界","转到细胞核剖面，沿外缘看核被膜的内外两层。"],["找核孔","在核被膜上找到环状的核孔复合体，看它如何贯通双膜。"],["跟踪运输","从侧面看放大的核孔，播放时追踪青色和橙色标记，区分进出核孔的方向。"],["看核内","在核内找到染色质与核仁，比较二者的形状及分布。"]],ribosome:[["找入口","沿 mRNA 找到它穿过核糖体的位置。"],["分亚基","转到侧面，辨认大、小亚基和两者之间的空隙。"],["辨 tRNA","看蓝色和粉色 tRNA 的两端。一端靠近 mRNA，另一端伸向大亚基。"],["找出口","追踪从大亚基伸出的肽链，区分信息模板与合成产物。"]],"light-microscopy":[["定位光路","从底部光源向上，依次找出载物台、物镜和目镜。"],["辨认物镜","看物镜转盘下方，找出对准样品的那支物镜。"],["观察间距","从侧面比较物镜前端与载物台的间距。调焦改变的是这个距离。"],["核对光轴","沿照明方向回看，确认光线经过样品后进入哪支物镜。这里展示光路，实际视野可在实验台比较。"]],"electron-microscopy":[["找电子源","从镜筒上端找到电子枪，确定电子束的出发点。"],["沿束追踪","向下追踪束流，找到它穿过的光阑小孔。"],["看透镜","找到环绕束流的电磁透镜，观察束流在轴线附近的路径。"],["复述光路","沿镜筒复述电子源、光阑和透镜各自的作用。这里展示电子光路，未显示样品成像结果。"]],centrifugation:Es.centrifugation.stages.map((i,e)=>[i.label+" · "+i.title,"管底富集"+Wi[e].name+"。"+(e<3?"沉淀留在原管，只看上清液转入下一管。":"最终上清液中还有"+Wi[4].name+"。")]),"cell-culture":[["辨认容器","找到透明瓶身和滤膜盖，区分瓶内液面与液面上方的空间。"],["定位细胞","从瓶身侧面找到粉红色液面，再沿瓶底找一层扁平的细胞。"],["换角度","俯看瓶底，借紫色细胞核找到每个细胞，比较相邻细胞的轮廓与空隙。"],["核对观察","对照侧面和上方的视图，说明哪些结构贴着瓶底。这里展示空间分布，无法据此判断生长速度。"]],frap:[["记录基线","找到标记的圆形区域，比较区域内外的亮度，记住曲线的起始高度。"],["局部漂白","看光脉冲照射的区域。区域内信号骤降，曲线落到低点。"],["观察交换","追踪从周围进入漂白区的亮点。未漂白的分子移入，区域荧光随之回升。"],["判断恢复","比较曲线后段与漂白前的高度。恢复平台反映能恢复多少，半恢复时间反映恢复多快。"]],fret:[["辨认信号","找到供体和受体，记住两者间距以及蓝、橙两根信号柱的相对高度。"],["距离拉大","看两者分开时的信号柱。供体信号变强，受体信号变弱。"],["回到基准","看两根柱子重新等高时的间距，与初始画面对照。"],["距离缩短","两者靠近时，橙色信号柱升高。对比最远时的画面，再看它们回到起始位置。"]]},Kh={"light-microscopy":[[0,0],[1,2.5],[4,6],[7,7.85]],"electron-microscopy":[[0,0],[.5,2.6],[3.5,4.6],[5,6.7]],cytoskeleton:[[0,4],[7,8],[9,11],[14,15]],centrifugation:[[0,5],[6,11],[12,17],[18,23]],frap:[[0,1],[2,2.12],[2.25,3.15],[5,7.85]],fret:[[0,0],[1,2],[3.5,4],[5,6]]};function Zh(i){const e=Kh[i],t=$h[i];return Array.isArray(t)?{title:["light-microscopy","electron-microscopy","centrifugation","cell-culture","frap","fret"].includes(i)?"实验流程":"观察流程",rows:t,frames:e}:null}function Jh(i,e,t,n,s){i.replaceChildren();const r=Zh(e);if(!r)return;const{title:a,rows:o,frames:l}=r,c=document.createElement("details");c.className="model-procedure",c.open=!1;const h=document.createElement("summary");h.textContent=a;const m=document.createElement("small");m.textContent="4 步",h.append(m),c.append(h);const u=document.createElement("ol");o.map(([x,d],p)=>{const M=document.createElement("li"),y=document.createElement("div"),_=document.createElement("b"),w=document.createElement("span");return _.textContent=x,w.textContent=d,y.append(_,w),M.append(y),u.append(M),y}),c.append(u),i.append(c);let f=-1;function g(x,d=-1){}return{highlight:g,openStep(x){},active:()=>f}}const Vt=[{id:"prokaryote-eukaryote",no:"01",title:"原核细胞 / 真核细胞",en:"TWO ARCHITECTURES OF LIFE",book:0,sections:["第二节"],accent:"#7ff7e4",summary:"细菌的 DNA 集中在拟核区，周围没有核膜。动物细胞的染色质位于核膜内，线粒体内可见折叠的嵴。两类细胞都有细胞膜和核糖体。",points:["原核细胞没有核膜，DNA 集中在拟核区","真核细胞以核膜、内膜系统和细胞骨架组织区室","核糖体、膜和能量代谢是两者共享的底层机制","细胞壁、荚膜和菌毛构成原核细胞的界面与附着结构"]},{id:"membrane-mosaic",no:"02",title:"细胞质膜的流动镶嵌",en:"A LIQUID MOSAIC",book:2,sections:["第一节","第二节"],accent:"#65e6d8",summary:"膜不是一堵墙，而是一片二维流体：脂质提供流动性，蛋白质提供功能，糖链朝向外侧形成识别层。",points:["磷脂亲水头朝向两侧水相，疏水尾相向埋在膜内","整合膜蛋白穿越脂双层，外周膜蛋白附着在表面","人鼠细胞融合后，原先分居两侧的膜蛋白标记逐渐混合，说明部分膜蛋白可以沿膜侧向移动","磷脂酰丝氨酸主要位于内叶，脂质可侧向扩散但很少自发翻转"]},{id:"transport",no:"03",title:"跨膜运输：通道与泵",en:"CHANNELS, CARRIERS & PUMPS",book:3,sections:["第一节","第二节"],accent:"#8dd7ff",summary:"通道让离子顺梯度快速通过，泵用 ATP 逆梯度建立并维持电化学梯度；两者共同塑造膜电位与次级运输。",points:["通道蛋白形成亲水孔道，离子的净移动方向取决于浓度差和膜电位","钠钾泵利用 ATP 改变朝向，把离子逆电化学梯度转运","神经元的动作电位依靠离子通道迅速开闭，持续工作的钠钾泵维持这些通道所利用的离子梯度","每个循环泵出 3 个 Na⁺、泵入 2 个 K⁺，消耗 1 个 ATP，净移出一个正电荷"]},{id:"endomembrane",no:"04",title:"内膜系统与膜泡运输",en:"THE SECRETORY RIVER",book:4,sections:["第二节"],maps:[{book:4,sections:["第二节"]},{book:5,sections:["第一节","第二节"]}],accent:"#ffb27a",summary:"内质网、高尔基体和溶酶体通过膜泡连成一条动态河流：蛋白质在 ER 合成，在高尔基体修饰分选，最终抵达溶酶体或细胞外。",points:["粗面 ER 合成并初步折叠分泌蛋白和膜蛋白","高尔基体由弯曲扁平膜囊堆叠而成，参与糖基化、分选与包装","COPII/COPI、Rab 与 SNARE 保证膜泡定向运输和融合"]},{id:"mito-chloro",no:"05",title:"线粒体 / 叶绿体",en:"TWO ENERGY CONVERTERS",book:6,sections:["第一节","第二节","第三节"],accent:"#ffb36b",summary:"线粒体把化学能转成质子梯度，叶绿体把光能转成化学能；两者都用膜上的电子传递链和 ATP 合酶完成能量转换。",points:["线粒体内膜折叠成嵴，扩大氧化磷酸化面积","叶绿体类囊体堆叠成基粒，承载光反应","H⁺ 经 F₀F₁ ATP 合酶回流，驱动 ADP + Pi → ATP","F₁ 中央轴旋转驱动催化位点依次改变构象，α₃β₃ 头部由定子固定","两者都有自身 DNA，按内共生学说起源于细菌/蓝细菌"]},{id:"cytoskeleton",no:"06",title:"细胞骨架三纤维",en:"THE LIVING SCAFFOLD",book:7,sections:["第一节","第二节","第三节"],accent:"#9ee7ff",summary:"微丝、微管和中间丝在直径、极性、动力学和力学角色上分工不同，却共同把细胞组织成有张力、可运动、能运输的整体。",points:["微丝直径约 7 nm，有极性，肌球蛋白沿其运动","微管通常由 13 条原丝围成中空管壁，α/β 微管蛋白交替排列","观察右侧正端：α/β 二聚体接入使微管延长；稳定帽消退后，原丝外翻、微管回缩","中间丝直径约 10 nm，无极性，主要承担抗拉力","驱动蛋白向微管正极运动，动力蛋白向负极运动"]},{id:"nucleus",no:"07",title:"细胞核与染色质",en:"THE GENOME, CONTINUOUSLY READ",book:8,sections:["第一节","第二节","第三节","第四节","第五节","第六节"],accent:"#d3a4ff",summary:"核被膜把转录与翻译在空间上分开，核孔控制大分子交换，染色质在核内折叠成动态的三维调控网络。",points:["核孔复合体控制核质交换，核纤层支撑核膜","核孔复合体具有环状支架、胞质丝与核篮；支架不随货物运输旋转","核小体是染色质的基本单位，约 147 bp DNA 缠绕组蛋白八聚体","核仁组织 rRNA 转录、加工与核糖体亚基组装","Ran-GTP 在核内高、Ran-GDP 在胞质高，驱动核质运输的方向性"]},{id:"ribosome",no:"08",title:"核糖体与翻译",en:"THE TRANSLATION MACHINE",book:9,sections:["第一节","第二节"],accent:"#8cf0c8",summary:"核糖体把 mRNA 的碱基序列翻译成蛋白质：小亚基识别 mRNA，大亚基催化肽键形成，tRNA 按密码子递送氨基酸。",points:["原核核糖体为 70S，真核核糖体为 80S","不规则的大小亚基围成结合界面，rRNA 构成肽键形成的催化核心","多核糖体让同一条 mRNA 同时被多个核糖体翻译","A/P/E 位点依次完成氨酰-tRNA 进入、肽键形成和空 tRNA 释放"]},{id:"light-microscopy",no:"09",batch:2,title:"光学显微与荧光成像",en:"LIGHT & FLUORESCENCE MICROSCOPY",book:1,sections:["第一节"],accent:"#8fe8ff",summary:"光穿过样品，被物镜收集、滤片筛选后成像；荧光标记让特定分子从背景中“亮起来”，共聚焦则用点扫描去掉焦外光。",points:["分辨率受衍射极限限制，放大倍数不等于分辨率","荧光滤片把激发光和发射光分开，暗背景上只看见标记分子","共聚焦针孔抑制焦外荧光，超分辨方法进一步突破衍射极限"]},{id:"electron-microscopy",no:"10",batch:2,title:"电子显微镜",en:"ELECTRON MICROSCOPY",book:1,sections:["第一节"],accent:"#aab8ff",summary:"电子束在真空柱中被电磁透镜聚焦，穿过超薄样品或扫描表面；波长更短，使分辨率进入纳米尺度。",points:["TEM 让电子穿透超薄切片，观察细胞内部超微结构","SEM 收集表面二次电子，重建样品表面形貌","样品需固定、脱水、包埋、切片和染色，活细胞不能直接观察"]},{id:"centrifugation",no:"11",batch:2,title:"差速离心与亚细胞分离",en:"DIFFERENTIAL CENTRIFUGATION",book:1,sections:["第二节"],accent:"#ffcf8a",summary:"细胞被破碎后，不同大小和密度的细胞器以不同的速率沉降；逐步提高离心力，就能把细胞核、线粒体、微粒体等依次分离。",points:["低速离心先沉淀细胞核和未破碎细胞","每轮转移上清液，先后富集大细胞器、微粒体和游离核糖体","最终上清液保留可溶性组分；各级沉淀都是富集组分，仍可能混有其他结构"]},{id:"cell-culture",no:"12",batch:2,title:"细胞培养",en:"CELL CULTURE",book:1,sections:["第三节"],accent:"#9ff2c0",summary:"细胞在无菌、恒温、合适培养基和气体环境中贴壁或悬浮生长；培养瓶把“体内环境”压缩成一个可观察、可干预的小系统。",points:["原代细胞更接近体内状态，连续细胞系可长期传代","培养基提供营养、生长因子和缓冲体系，需定期换液","无菌操作、温度和 CO₂ 浓度决定培养是否成功"]},{id:"frap",no:"13",batch:2,title:"FRAP 荧光漂白恢复",en:"FLUORESCENCE RECOVERY AFTER PHOTOBLEACHING",book:1,sections:["第四节"],maps:[{book:1,sections:["第四节"]},{book:2,sections:["第二节"]}],accent:"#71f0d4",summary:"用强激光把一小块荧光区域漂白，再观察周围未漂白分子扩散进来；恢复曲线能报告分子的运动速度与结合状态。",points:["漂白后，邻近区域未漂白的标记分子移入观察区，荧光随之回升","恢复平台与可移动比例有关；有限时间内恢复不足也可能只是交换较慢","人鼠细胞融合实验跟踪两种标记在膜上混合，FRAP 跟踪局部荧光的恢复，两种观察都能提供膜成分侧向移动的证据"]},{id:"fret",no:"14",batch:2,title:"FRET 荧光共振能量转移",en:"FÖRSTER RESONANCE ENERGY TRANSFER",book:1,sections:["第四节"],accent:"#ff9fc9",summary:"两个荧光基团足够靠近时，供体把能量无辐射地传给受体；受体发光明暗变化，可读出纳米尺度的分子邻近与构象变化。",points:["FRET 效率随距离的六次方衰减，作用范围约 1–10 nm","供体发射下降、受体发射增强是经典读出","可构建 FRET 探针检测蛋白互作、钙离子和构象变化","桶状外壳与内部发色团示意一对荧光蛋白标记，并非所有 FRET 染料的形态"]}];function ir(i){return Vt.find(e=>e.id===i)||Vt[0]}const xa="186",Qh=0,tc=1,jh=2,sr=1,ed=2,ws=3,hi=0,sn=1,Ft=2,Bn=0,As=1,gn=2,nc=3,ic=4,td=5,Xi=100,nd=101,id=102,sd=103,rd=104,ad=200,od=201,ld=202,cd=203,sc=204,rc=205,ud=206,hd=207,dd=208,fd=209,pd=210,md=211,gd=212,xd=213,vd=214,va=0,_a=1,Ma=2,Ts=3,ya=4,Sa=5,ba=6,Ea=7,ac=0,_d=1,Md=2,kn=0,wa=1,Aa=2,Ta=3,Rs=4,Ra=5,Ca=6,Pa=7,oc=300,Si=301,qi=302,Ia=303,La=304,rr=306,Na=1e3,ni=1001,Da=1002,Kt=1003,yd=1004,ar=1005,Qt=1006,Ua=1007,bi=1008,xn=1009,lc=1010,cc=1011,Cs=1012,Fa=1013,zn=1014,In=1015,hn=1016,Oa=1017,Ba=1018,Ps=1020,uc=35902,hc=35899,dc=1021,fc=1022,Ln=1023,ii=1026,Ei=1027,ka=1028,za=1029,wi=1030,Ga=1031,Ha=1033,or=33776,lr=33777,cr=33778,ur=33779,Va=35840,Wa=35841,Xa=35842,qa=35843,Ya=36196,$a=37492,Ka=37496,Za=37488,Ja=37489,hr=37490,Qa=37491,ja=37808,eo=37809,to=37810,no=37811,io=37812,so=37813,ro=37814,ao=37815,oo=37816,lo=37817,co=37818,uo=37819,ho=37820,fo=37821,po=36492,mo=36494,go=36495,xo=36283,vo=36284,dr=36285,_o=36286,Sd=3200,Mo=0,bd=1,di="",vn="srgb",fr="srgb-linear",pr="linear",St="srgb",yo=7680,Ed=519,wd=512,Ad=513,Td=514,So=515,Rd=516,Cd=517,bo=518,Pd=519,Id=35044,pc="300 es",Gn=2e3,Is=2001;function Ld(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function mr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nd(){const i=mr("canvas");return i.style.display="block",i}const mc={};function gc(...i){const e="THREE."+i.shift();console.log(e,...i)}function xc(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function it(...i){i=xc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function xt(...i){i=xc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Yi(...i){const e=i.join(" ");e in mc||(mc[e]=!0,it(...i))}function Dd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Ud={[va]:_a,[Ma]:ba,[ya]:Ea,[Ts]:Sa,[_a]:va,[ba]:Ma,[Ea]:ya,[Sa]:Ts};class Ai{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let vc=1234567;const Ls=Math.PI/180,Ns=180/Math.PI;function Ti(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jt[i&255]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function Eo(i,e){return(i%e+e)%e}function Fd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Od(i,e,t){return i!==e?(t-i)/(e-i):0}function Ds(i,e,t){return(1-t)*i+t*e}function Bd(i,e,t,n){return Ds(i,e,1-Math.exp(-t*n))}function kd(i,e=1){return e-Math.abs(Eo(i,e*2)-e)}function zd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Gd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Hd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Vd(i,e){return i+Math.random()*(e-i)}function Wd(i){return i*(.5-Math.random())}function Xd(i){i!==void 0&&(vc=i);let e=vc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function qd(i){return i*Ls}function Yd(i){return i*Ns}function $d(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Kd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Zd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Jd(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),m=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*m,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*m,o*c);break;case"ZXZ":i.set(l*m,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*h,o*c);break;default:it("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $i(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function rn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const Ot={DEG2RAD:Ls,RAD2DEG:Ns,generateUUID:Ti,clamp:ct,euclideanModulo:Eo,mapLinear:Fd,inverseLerp:Od,lerp:Ds,damp:Bd,pingpong:kd,smoothstep:zd,smootherstep:Gd,randInt:Hd,randFloat:Vd,randFloatSpread:Wd,seededRandom:Xd,degToRad:qd,radToDeg:Yd,isPowerOfTwo:$d,ceilPowerOfTwo:Kd,floorPowerOfTwo:Zd,setQuaternionFromProperEuler:Jd,normalize:rn,denormalize:$i},$l=class $l{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$l.prototype.isVector2=!0;let pe=$l;class Ri{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],m=n[s+3],u=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(m!==x||l!==u||c!==f||h!==g){let d=l*u+c*f+h*g+m*x;d<0&&(u=-u,f=-f,g=-g,x=-x,d=-d);let p=1-o;if(d<.9995){const M=Math.acos(d),y=Math.sin(M);p=Math.sin(p*M)/y,o=Math.sin(o*M)/y,l=l*p+u*o,c=c*p+f*o,h=h*p+g*o,m=m*p+x*o}else{l=l*p+u*o,c=c*p+f*o,h=h*p+g*o,m=m*p+x*o;const M=1/Math.sqrt(l*l+c*c+h*h+m*m);l*=M,c*=M,h*=M,m*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],m=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*m+l*f-c*u,e[t+1]=l*g+h*u+c*m-o*f,e[t+2]=c*g+h*f+o*u-l*m,e[t+3]=h*g-o*m-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),m=o(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*m+c*f*g,this._y=c*f*m-u*h*g,this._z=c*h*g+u*f*m,this._w=c*h*m-u*f*g;break;case"YXZ":this._x=u*h*m+c*f*g,this._y=c*f*m-u*h*g,this._z=c*h*g-u*f*m,this._w=c*h*m+u*f*g;break;case"ZXY":this._x=u*h*m-c*f*g,this._y=c*f*m+u*h*g,this._z=c*h*g+u*f*m,this._w=c*h*m-u*f*g;break;case"ZYX":this._x=u*h*m-c*f*g,this._y=c*f*m+u*h*g,this._z=c*h*g-u*f*m,this._w=c*h*m+u*f*g;break;case"YZX":this._x=u*h*m+c*f*g,this._y=c*f*m+u*h*g,this._z=c*h*g-u*f*m,this._w=c*h*m-u*f*g;break;case"XZY":this._x=u*h*m-c*f*g,this._y=c*f*m-u*h*g,this._z=c*h*g+u*f*m,this._w=c*h*m+u*f*g;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],m=t[10],u=n+o+m;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>m){const f=2*Math.sqrt(1+n-o-m);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>m){const f=2*Math.sqrt(1+o-n-m);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+m-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Kl=class Kl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_c.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_c.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),m=2*(r*n-a*t);return this.x=t+l*c+a*m-o*h,this.y=n+l*h+o*c-r*m,this.z=s+l*m+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wo.copy(this).projectOnVector(e),this.sub(wo)}reflect(e){return this.sub(wo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Kl.prototype.isVector3=!0;let N=Kl;const wo=new N,_c=new Ri,Zl=class Zl{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],m=n[7],u=n[2],f=n[5],g=n[8],x=s[0],d=s[3],p=s[6],M=s[1],y=s[4],_=s[7],w=s[2],b=s[5],R=s[8];return r[0]=a*x+o*M+l*w,r[3]=a*d+o*y+l*b,r[6]=a*p+o*_+l*R,r[1]=c*x+h*M+m*w,r[4]=c*d+h*y+m*b,r[7]=c*p+h*_+m*R,r[2]=u*x+f*M+g*w,r[5]=u*d+f*y+g*b,r[8]=u*p+f*_+g*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],m=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=t*m+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=m*x,e[1]=(s*c-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=u*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Yi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ao.makeScale(e,t)),this}rotate(e){return Yi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ao.makeRotation(-e)),this}translate(e,t){return Yi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ao.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Zl.prototype.isMatrix3=!0;let at=Zl;const Ao=new at,Mc=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yc=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qd(){const i={enabled:!0,workingColorSpace:fr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===St&&(s.r=si(s.r),s.g=si(s.g),s.b=si(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===St&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===di?pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Yi("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Yi("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fr]:{primaries:e,whitePoint:n,transfer:pr,toXYZ:Mc,fromXYZ:yc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:e,whitePoint:n,transfer:St,toXYZ:Mc,fromXYZ:yc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),i}const mt=Qd();function si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ki(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Zi;class jd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Zi===void 0&&(Zi=mr("canvas")),Zi.width=e.width,Zi.height=e.height;const s=Zi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Zi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=mr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=si(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(si(t[n]/255)*255):t[n]=si(t[n]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ef=0;class To{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=Ti(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ro(s[a].image)):r.push(Ro(s[a]))}else r=Ro(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ro(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?jd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}let tf=0;const Co=new N;class an extends Ai{constructor(e=an.DEFAULT_IMAGE,t=an.DEFAULT_MAPPING,n=ni,s=ni,r=Qt,a=bi,o=Ln,l=xn,c=an.DEFAULT_ANISOTROPY,h=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=Ti(),this.name="",this.source=new To(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Co).x}get height(){return this.source.getSize(Co).y}get depth(){return this.source.getSize(Co).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==oc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Na:e.x=e.x-Math.floor(e.x);break;case ni:e.x=e.x<0?0:1;break;case Da:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Na:e.y=e.y-Math.floor(e.y);break;case ni:e.y=e.y<0?0:1;break;case Da:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}an.DEFAULT_IMAGE=null,an.DEFAULT_MAPPING=oc,an.DEFAULT_ANISOTROPY=1;const Jl=class Jl{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],m=l[8],u=l[1],f=l[5],g=l[9],x=l[2],d=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(m-x)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+u)<.1&&Math.abs(m+x)<.1&&Math.abs(g+d)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,_=(f+1)/2,w=(p+1)/2,b=(h+u)/4,R=(m+x)/4,v=(g+d)/4;return y>_&&y>w?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=b/n,r=R/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=b/s,r=v/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=R/r,s=v/r),this.set(n,s,r,t),this}let M=Math.sqrt((d-g)*(d-g)+(m-x)*(m-x)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(d-g)/M,this.y=(m-x)/M,this.z=(u-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Jl.prototype.isVector4=!0;let Dt=Jl;class nf extends Ai{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:n.depth},r=new an(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new To(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class on extends nf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Sc extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class sf extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const pa=class pa{constructor(e,t,n,s,r,a,o,l,c,h,m,u,f,g,x,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,m,u,f,g,x,d)}set(e,t,n,s,r,a,o,l,c,h,m,u,f,g,x,d){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=m,p[14]=u,p[3]=f,p[7]=g,p[11]=x,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pa().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Ji.setFromMatrixColumn(e,0).length(),r=1/Ji.setFromMatrixColumn(e,1).length(),a=1/Ji.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){const u=a*h,f=a*m,g=o*h,x=o*m;t[0]=l*h,t[4]=-l*m,t[8]=c,t[1]=f+g*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const u=l*h,f=l*m,g=c*h,x=c*m;t[0]=u+x*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*m,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){const u=l*h,f=l*m,g=c*h,x=c*m;t[0]=u-x*o,t[4]=-a*m,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const u=a*h,f=a*m,g=o*h,x=o*m;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+x,t[1]=l*m,t[5]=x*c+u,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const u=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=x-u*m,t[8]=g*m+f,t[1]=m,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*m+g,t[10]=u-x*m}else if(e.order==="XZY"){const u=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=-m,t[8]=c*h,t[1]=u*m+x,t[5]=a*h,t[9]=f*m-g,t[2]=g*m-f,t[6]=o*h,t[10]=x*m+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rf,e,af)}lookAt(e,t,n){const s=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),fi.crossVectors(n,_n),fi.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),fi.crossVectors(n,_n)),fi.normalize(),gr.crossVectors(_n,fi),s[0]=fi.x,s[4]=gr.x,s[8]=_n.x,s[1]=fi.y,s[5]=gr.y,s[9]=_n.y,s[2]=fi.z,s[6]=gr.z,s[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],m=n[5],u=n[9],f=n[13],g=n[2],x=n[6],d=n[10],p=n[14],M=n[3],y=n[7],_=n[11],w=n[15],b=s[0],R=s[4],v=s[8],S=s[12],E=s[1],C=s[5],D=s[9],T=s[13],I=s[2],P=s[6],F=s[10],H=s[14],U=s[3],B=s[7],k=s[11],z=s[15];return r[0]=a*b+o*E+l*I+c*U,r[4]=a*R+o*C+l*P+c*B,r[8]=a*v+o*D+l*F+c*k,r[12]=a*S+o*T+l*H+c*z,r[1]=h*b+m*E+u*I+f*U,r[5]=h*R+m*C+u*P+f*B,r[9]=h*v+m*D+u*F+f*k,r[13]=h*S+m*T+u*H+f*z,r[2]=g*b+x*E+d*I+p*U,r[6]=g*R+x*C+d*P+p*B,r[10]=g*v+x*D+d*F+p*k,r[14]=g*S+x*T+d*H+p*z,r[3]=M*b+y*E+_*I+w*U,r[7]=M*R+y*C+_*P+w*B,r[11]=M*v+y*D+_*F+w*k,r[15]=M*S+y*T+_*H+w*z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],m=e[6],u=e[10],f=e[14],g=e[3],x=e[7],d=e[11],p=e[15],M=l*f-c*u,y=o*f-c*m,_=o*u-l*m,w=a*f-c*h,b=a*u-l*h,R=a*m-o*h;return t*(x*M-d*y+p*_)-n*(g*M-d*w+p*b)+s*(g*y-x*w+p*R)-r*(g*_-x*b+d*R)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],m=e[9],u=e[10],f=e[11],g=e[12],x=e[13],d=e[14],p=e[15],M=t*o-n*a,y=t*l-s*a,_=t*c-r*a,w=n*l-s*o,b=n*c-r*o,R=s*c-r*l,v=h*x-m*g,S=h*d-u*g,E=h*p-f*g,C=m*d-u*x,D=m*p-f*x,T=u*p-f*d,I=M*T-y*D+_*C+w*E-b*S+R*v;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/I;return e[0]=(o*T-l*D+c*C)*P,e[1]=(s*D-n*T-r*C)*P,e[2]=(x*R-d*b+p*w)*P,e[3]=(u*b-m*R-f*w)*P,e[4]=(l*E-a*T-c*S)*P,e[5]=(t*T-s*E+r*S)*P,e[6]=(d*_-g*R-p*y)*P,e[7]=(h*R-u*_+f*y)*P,e[8]=(a*D-o*E+c*v)*P,e[9]=(n*E-t*D-r*v)*P,e[10]=(g*b-x*_+p*M)*P,e[11]=(m*_-h*b-f*M)*P,e[12]=(o*S-a*C-l*v)*P,e[13]=(t*C-n*S+s*v)*P,e[14]=(x*y-g*w-d*M)*P,e[15]=(h*w-m*y+u*M)*P,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,m=o+o,u=r*c,f=r*h,g=r*m,x=a*h,d=a*m,p=o*m,M=l*c,y=l*h,_=l*m,w=n.x,b=n.y,R=n.z;return s[0]=(1-(x+p))*w,s[1]=(f+_)*w,s[2]=(g-y)*w,s[3]=0,s[4]=(f-_)*b,s[5]=(1-(u+p))*b,s[6]=(d+M)*b,s[7]=0,s[8]=(g+y)*R,s[9]=(d-M)*R,s[10]=(1-(u+x))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ji.set(s[0],s[1],s[2]).length();const o=Ji.set(s[4],s[5],s[6]).length(),l=Ji.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Nn.copy(this);const c=1/a,h=1/o,m=1/l;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=m,Nn.elements[9]*=m,Nn.elements[10]*=m,t.setFromRotationMatrix(Nn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Gn,l=!1){const c=this.elements,h=2*r/(t-e),m=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s);let g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===Gn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Is)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=m,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Gn,l=!1){const c=this.elements,h=2/(t-e),m=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s);let g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===Gn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Is)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=m,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};pa.prototype.isMatrix4=!0;let vt=pa;const Ji=new N,Nn=new vt,rf=new N(0,0,0),af=new N(1,1,1),fi=new N,gr=new N,_n=new N,bc=new vt,Ec=new Ri;class Mn{constructor(e=0,t=0,n=0,s=Mn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],m=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-m,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ct(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ec.setFromEuler(this),this.setFromQuaternion(Ec,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Mn.DEFAULT_ORDER="XYZ";class Po{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let of=0;const wc=new N,Qi=new Ri,ri=new vt,xr=new N,Us=new N,lf=new N,cf=new Ri,Ac=new N(1,0,0),Tc=new N(0,1,0),Rc=new N(0,0,1),Cc={type:"added"},uf={type:"removed"},ji={type:"childadded",child:null},Io={type:"childremoved",child:null};class At extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=Ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=At.DEFAULT_UP.clone();const e=new N,t=new Mn,n=new Ri,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new vt},normalMatrix:{value:new at}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=At.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qi.setFromAxisAngle(e,t),this.quaternion.multiply(Qi),this}rotateOnWorldAxis(e,t){return Qi.setFromAxisAngle(e,t),this.quaternion.premultiply(Qi),this}rotateX(e){return this.rotateOnAxis(Ac,e)}rotateY(e){return this.rotateOnAxis(Tc,e)}rotateZ(e){return this.rotateOnAxis(Rc,e)}translateOnAxis(e,t){return wc.copy(e).applyQuaternion(this.quaternion),this.position.add(wc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ac,e)}translateY(e){return this.translateOnAxis(Tc,e)}translateZ(e){return this.translateOnAxis(Rc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xr.copy(e):xr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(Us,xr,this.up):ri.lookAt(xr,Us,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),Qi.setFromRotationMatrix(ri),this.quaternion.premultiply(Qi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(xt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cc),ji.child=e,this.dispatchEvent(ji),ji.child=null):xt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(uf),Io.child=e,this.dispatchEvent(Io),Io.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cc),ji.child=e,this.dispatchEvent(ji),ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,e,lf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,cf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const m=l[c];r(e.shapes,m)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),m=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),m.length>0&&(n.shapes=m),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}At.DEFAULT_UP=new N(0,1,0),At.DEFAULT_MATRIX_AUTO_UPDATE=!0,At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Oe extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}}const hf={type:"move"};class Lo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const d=t.getJointPose(x,n),p=this._getHandJoint(c,x);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}const h=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],u=h.position.distanceTo(m.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Oe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Pc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},vr={h:0,s:0,l:0};function No(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ge{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=Eo(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=No(a,r,e+1/3),this.g=No(a,r,e),this.b=No(a,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=vn){function n(r){r!==void 0&&parseFloat(r)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vn){const n=Pc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=si(e.r),this.g=si(e.g),this.b=si(e.b),this}copyLinearToSRGB(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vn){return mt.workingToColorSpace(en.copy(this),e),Math.round(ct(en.r*255,0,255))*65536+Math.round(ct(en.g*255,0,255))*256+Math.round(ct(en.b*255,0,255))}getHexString(e=vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(en.copy(this),t);const n=en.r,s=en.g,r=en.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const m=a-o;switch(c=h<=.5?m/(a+o):m/(2-a-o),a){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=vn){mt.workingToColorSpace(en.copy(this),e);const t=en.r,n=en.g,s=en.b;return e!==vn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(vr);const n=Ds(pi.h,vr.h,t),s=Ds(pi.s,vr.s,t),r=Ds(pi.l,vr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const en=new Ge;Ge.NAMES=Pc;class Do{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ge(e),this.density=t}clone(){return new Do(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Uo extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Dn=new N,ai=new N,Fo=new N,oi=new N,es=new N,ts=new N,Ic=new N,Oo=new N,Bo=new N,ko=new N,zo=new Dt,Go=new Dt,Ho=new Dt;class Un{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Dn.subVectors(e,t),s.cross(Dn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Dn.subVectors(s,t),ai.subVectors(n,t),Fo.subVectors(e,t);const a=Dn.dot(Dn),o=Dn.dot(ai),l=Dn.dot(Fo),c=ai.dot(ai),h=ai.dot(Fo),m=a*c-o*o;if(m===0)return r.set(0,0,0),null;const u=1/m,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oi.x),l.addScaledVector(a,oi.y),l.addScaledVector(o,oi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return zo.setScalar(0),Go.setScalar(0),Ho.setScalar(0),zo.fromBufferAttribute(e,t),Go.fromBufferAttribute(e,n),Ho.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(zo,r.x),a.addScaledVector(Go,r.y),a.addScaledVector(Ho,r.z),a}static isFrontFacing(e,t,n,s){return Dn.subVectors(n,t),ai.subVectors(e,t),Dn.cross(ai).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Dn.cross(ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Un.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Un.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Un.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Un.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Un.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;es.subVectors(s,n),ts.subVectors(r,n),Oo.subVectors(e,n);const l=es.dot(Oo),c=ts.dot(Oo);if(l<=0&&c<=0)return t.copy(n);Bo.subVectors(e,s);const h=es.dot(Bo),m=ts.dot(Bo);if(h>=0&&m<=h)return t.copy(s);const u=l*m-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(es,a);ko.subVectors(e,r);const f=es.dot(ko),g=ts.dot(ko);if(g>=0&&f<=g)return t.copy(r);const x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(ts,o);const d=h*g-f*m;if(d<=0&&m-h>=0&&f-g>=0)return Ic.subVectors(r,s),o=(m-h)/(m-h+(f-g)),t.copy(s).addScaledVector(Ic,o);const p=1/(d+x+u);return a=x*p,o=u*p,t.copy(n).addScaledVector(es,a).addScaledVector(ts,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Zt{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Fn):Fn.fromBufferAttribute(r,a),Fn.applyMatrix4(e.matrixWorld),this.expandByPoint(Fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_r.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_r.copy(n.boundingBox)),_r.applyMatrix4(e.matrixWorld),this.union(_r)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fn),Fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fs),Mr.subVectors(this.max,Fs),ns.subVectors(e.a,Fs),is.subVectors(e.b,Fs),ss.subVectors(e.c,Fs),mi.subVectors(is,ns),gi.subVectors(ss,is),Ci.subVectors(ns,ss);let t=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-Ci.z,Ci.y,mi.z,0,-mi.x,gi.z,0,-gi.x,Ci.z,0,-Ci.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-Ci.y,Ci.x,0];return!Vo(t,ns,is,ss,Mr)||(t=[1,0,0,0,1,0,0,0,1],!Vo(t,ns,is,ss,Mr))?!1:(yr.crossVectors(mi,gi),t=[yr.x,yr.y,yr.z],Vo(t,ns,is,ss,Mr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const li=[new N,new N,new N,new N,new N,new N,new N,new N],Fn=new N,_r=new Zt,ns=new N,is=new N,ss=new N,mi=new N,gi=new N,Ci=new N,Fs=new N,Mr=new N,yr=new N,Pi=new N;function Vo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Pi.fromArray(i,r);const o=s.x*Math.abs(Pi.x)+s.y*Math.abs(Pi.y)+s.z*Math.abs(Pi.z),l=e.dot(Pi),c=t.dot(Pi),h=n.dot(Pi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Gt=new N,Sr=new pe;let df=0;class dn extends Ai{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:df++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Id,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sr.fromBufferAttribute(this,t),Sr.applyMatrix3(e),this.setXY(t,Sr.x,Sr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=$i(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=$i(t,this.array)),t}setX(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=$i(t,this.array)),t}setY(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=$i(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=$i(t,this.array)),t}setW(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),n=rn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),n=rn(n,this.array),s=rn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),n=rn(n,this.array),s=rn(s,this.array),r=rn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class Lc extends dn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Nc extends dn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Je extends dn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const ff=new Zt,Os=new N,Wo=new N;class Ii{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):ff.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Os.subVectors(e,this.center);const t=Os.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Os,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Os.copy(e.center).add(Wo)),this.expandByPoint(Os.copy(e.center).sub(Wo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let pf=0;const En=new vt,Xo=new At,rs=new N,yn=new Zt,Bs=new Zt,Yt=new N;class Tt extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=Ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ld(e)?Nc:Lc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new at().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,n){return En.makeTranslation(e,t,n),this.applyMatrix4(En),this}scale(e,t,n){return En.makeScale(e,t,n),this.applyMatrix4(En),this}lookAt(e){return Xo.lookAt(e),Xo.updateMatrix(),this.applyMatrix4(Xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rs).negate(),this.translate(rs.x,rs.y,rs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Je(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zt);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const n=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Bs.setFromBufferAttribute(o),this.morphTargetsRelative?(Yt.addVectors(yn.min,Bs.min),yn.expandByPoint(Yt),Yt.addVectors(yn.max,Bs.max),yn.expandByPoint(Yt)):(yn.expandByPoint(Bs.min),yn.expandByPoint(Bs.max))}yn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Yt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Yt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Yt.fromBufferAttribute(o,c),l&&(rs.fromBufferAttribute(e,c),Yt.add(rs)),s=Math.max(s,n.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new dn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[];for(let v=0;v<n.count;v++)o[v]=new N,l[v]=new N;const c=new N,h=new N,m=new N,u=new pe,f=new pe,g=new pe,x=new N,d=new N;function p(v,S,E){c.fromBufferAttribute(n,v),h.fromBufferAttribute(n,S),m.fromBufferAttribute(n,E),u.fromBufferAttribute(r,v),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,E),h.sub(c),m.sub(c),f.sub(u),g.sub(u);const C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(m,-f.y).multiplyScalar(C),d.copy(m).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),o[v].add(x),o[S].add(x),o[E].add(x),l[v].add(d),l[S].add(d),l[E].add(d))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let v=0,S=M.length;v<S;++v){const E=M[v],C=E.start,D=E.count;for(let T=C,I=C+D;T<I;T+=3)p(e.getX(T+0),e.getX(T+1),e.getX(T+2))}const y=new N,_=new N,w=new N,b=new N;function R(v){w.fromBufferAttribute(s,v),b.copy(w);const S=o[v];y.copy(S),y.sub(w.multiplyScalar(w.dot(S))).normalize(),_.crossVectors(b,S);const C=_.dot(l[v])<0?-1:1;a.setXYZW(v,y.x,y.y,y.z,C)}for(let v=0,S=M.length;v<S;++v){const E=M[v],C=E.start,D=E.count;for(let T=C,I=C+D;T<I;T+=3)R(e.getX(T+0)),R(e.getX(T+1)),R(e.getX(T+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new dn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,m=new N;if(e)for(let u=0,f=e.count;u<f;u+=3){const g=e.getX(u+0),x=e.getX(u+1),d=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,d),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,d),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,m=o.normalized,u=new c.constructor(l.length*h);let f=0,g=0;for(let x=0,d=l.length;x<d;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new dn(u,h,m)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Tt,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,m=c.length;h<m;h++){const u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let m=0,u=c.length;m<u;m++){const f=c[m];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],m=r[c];for(let u=0,f=m.length;u<f;u++)h.push(m[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const qo=new N,mf=new N,gf=new at;class xi{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=qo.subVectors(n,t).cross(mf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(qo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||gf.getNormalMatrix(e),s=this.coplanarPoint(qo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let xf=0;class Li extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=Ti(),this.name="",this.type="Material",this.blending=As,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sc,this.blendDst=rc,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ed,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yo,this.stencilZFail=yo,this.stencilZPass=yo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new xi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pe().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const ci=new N,Yo=new N,br=new N,Er=new N;class wr{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Yo.copy(e).add(t).multiplyScalar(.5),br.copy(t).sub(e).normalize(),Er.copy(this.origin).sub(Yo);const r=e.distanceTo(t)*.5,a=-this.direction.dot(br),o=Er.dot(this.direction),l=-Er.dot(br),c=Er.lengthSq(),h=Math.abs(1-a*a);let m,u,f,g;if(h>0)if(m=a*l-o,u=a*o-l,g=r*h,m>=0)if(u>=-g)if(u<=g){const x=1/h;m*=x,u*=x,f=m*(m+a*u+2*o)+u*(a*m+u+2*l)+c}else u=r,m=Math.max(0,-(a*u+o)),f=-m*m+u*(u+2*l)+c;else u=-r,m=Math.max(0,-(a*u+o)),f=-m*m+u*(u+2*l)+c;else u<=-g?(m=Math.max(0,-(-a*r+o)),u=m>0?-r:Math.min(Math.max(-r,-l),r),f=-m*m+u*(u+2*l)+c):u<=g?(m=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(m=Math.max(0,-(a*r+o)),u=m>0?r:Math.min(Math.max(-r,-l),r),f=-m*m+u*(u+2*l)+c);else u=a>0?-r:r,m=Math.max(0,-(a*u+o)),f=-m*m+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Yo).addScaledVector(br,u),f}intersectSphere(e,t){if(e.radius<0)return null;ci.subVectors(e.center,this.origin);const n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(e.min.z-u.z)*m,l=(e.max.z-u.z)*m):(o=(e.max.z-u.z)*m,l=(e.min.z-u.z)*m),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,m=e.x-a.x,u=e.y-a.y,f=e.z-a.z,g=t.x-a.x,x=t.y-a.y,d=t.z-a.z,p=n.x-a.x,M=n.y-a.y,y=n.z-a.z,_=Math.abs(l),w=Math.abs(c),b=Math.abs(h);let R,v,S,E,C,D,T,I,P,F,H,U;if(_>=w&&_>=b?(S=l,D=m,P=g,U=p,l>=0?(R=c,v=h,E=u,C=f,T=x,I=d,F=M,H=y):(R=h,v=c,E=f,C=u,T=d,I=x,F=y,H=M)):w>=b?(S=c,D=u,P=x,U=M,c>=0?(R=h,v=l,E=f,C=m,T=d,I=g,F=y,H=p):(R=l,v=h,E=m,C=f,T=g,I=d,F=p,H=y)):(S=h,D=f,P=d,U=y,h>=0?(R=l,v=c,E=m,C=u,T=g,I=x,F=p,H=M):(R=c,v=l,E=u,C=m,T=x,I=g,F=M,H=p)),S===0)return null;const B=R/S,k=v/S,z=1/S,Q=E-B*D,ae=C-k*D,be=T-B*P,we=I-k*P,ze=F-B*U,q=H-k*U,le=ze*we-q*be,me=Q*q-ae*ze,Ie=be*ae-we*Q;if(s){if(le<0||me<0||Ie<0)return null}else if((le<0||me<0||Ie<0)&&(le>0||me>0||Ie>0))return null;const Ee=le+me+Ie;if(Ee===0)return null;const de=z*(le*D+me*P+Ie*U);return(Ee>0?de<0:de>0)?null:this.at(de/Ee,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Wt extends Li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Dc=new vt,Ni=new wr,Ar=new Ii,Uc=new N,Tr=new N,Rr=new N,Cr=new N,$o=new N,Pr=new N,Fc=new N,Ir=new N;class kt extends At{constructor(e=new Tt,t=new Wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Pr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],m=r[l];h!==0&&($o.fromBufferAttribute(m,e),a?Pr.addScaledVector($o,h):Pr.addScaledVector($o.sub(t),h))}t.add(Pr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ar.copy(n.boundingSphere),Ar.applyMatrix4(r),Ni.copy(e.ray).recast(e.near),!(Ar.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(Ar,Uc)===null||Ni.origin.distanceToSquared(Uc)>(e.far-e.near)**2))&&(Dc.copy(r).invert(),Ni.copy(e.ray).applyMatrix4(Dc),!(n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ni)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){const d=u[g],p=a[d.materialIndex],M=Math.max(d.start,f.start),y=Math.min(o.count,Math.min(d.start+d.count,f.start+f.count));for(let _=M,w=y;_<w;_+=3){const b=o.getX(_),R=o.getX(_+1),v=o.getX(_+2);s=Lr(this,p,e,n,c,h,m,b,R,v),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let d=g,p=x;d<p;d+=3){const M=o.getX(d),y=o.getX(d+1),_=o.getX(d+2);s=Lr(this,a,e,n,c,h,m,M,y,_),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){const d=u[g],p=a[d.materialIndex],M=Math.max(d.start,f.start),y=Math.min(l.count,Math.min(d.start+d.count,f.start+f.count));for(let _=M,w=y;_<w;_+=3){const b=_,R=_+1,v=_+2;s=Lr(this,p,e,n,c,h,m,b,R,v),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let d=g,p=x;d<p;d+=3){const M=d,y=d+1,_=d+2;s=Lr(this,a,e,n,c,h,m,M,y,_),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}}function vf(i,e,t,n,s,r,a,o){let l;if(e.side===sn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===hi,o),l===null)return null;Ir.copy(o),Ir.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Ir);return c<t.near||c>t.far?null:{distance:c,point:Ir.clone(),object:i}}function Lr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Tr),i.getVertexPosition(l,Rr),i.getVertexPosition(c,Cr);const h=vf(i,e,t,n,Tr,Rr,Cr,Fc);if(h){const m=new N;Un.getBarycoord(Fc,Tr,Rr,Cr,m),s&&(h.uv=Un.getInterpolatedAttribute(s,o,l,c,m,new pe)),r&&(h.uv1=Un.getInterpolatedAttribute(r,o,l,c,m,new pe)),a&&(h.normal=Un.getInterpolatedAttribute(a,o,l,c,m,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new N,materialIndex:0};Un.getNormal(Tr,Rr,Cr,u.normal),h.face=u,h.barycoord=m}return h}class Oc extends an{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Kt,h=Kt,m,u){super(null,a,o,l,c,h,s,r,m,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bc extends dn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const as=new vt,kc=new vt,Nr=[],zc=new Zt,_f=new vt,ks=new kt,zs=new Ii;class fn extends kt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Bc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,_f)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,as),zc.copy(e.boundingBox).applyMatrix4(as),this.boundingBox.union(zc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ii),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,as),zs.copy(e.boundingSphere).applyMatrix4(as),this.boundingSphere.union(zs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(ks.geometry=this.geometry,ks.material=this.material,ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zs.copy(this.boundingSphere),zs.applyMatrix4(n),e.ray.intersectsSphere(zs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,as),kc.multiplyMatrices(n,as),ks.matrixWorld=kc,ks.raycast(e,Nr);for(let a=0,o=Nr.length;a<o;a++){const l=Nr[a];l.instanceId=r,l.object=this,t.push(l)}Nr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Bc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Oc(new Float32Array(s*this.count),s,this.count,ka,In));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Di=new Ii,Mf=new pe(.5,.5),Dr=new N;class Ko{constructor(e=new xi,t=new xi,n=new xi,s=new xi,r=new xi,a=new xi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Gn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],m=r[5],u=r[6],f=r[7],g=r[8],x=r[9],d=r[10],p=r[11],M=r[12],y=r[13],_=r[14],w=r[15];if(s[0].setComponents(c-a,f-h,p-g,w-M).normalize(),s[1].setComponents(c+a,f+h,p+g,w+M).normalize(),s[2].setComponents(c+o,f+m,p+x,w+y).normalize(),s[3].setComponents(c-o,f-m,p-x,w-y).normalize(),n)s[4].setComponents(l,u,d,_).normalize(),s[5].setComponents(c-l,f-u,p-d,w-_).normalize();else if(s[4].setComponents(c-l,f-u,p-d,w-_).normalize(),t===Gn)s[5].setComponents(c+l,f+u,p+d,w+_).normalize();else if(t===Is)s[5].setComponents(l,u,d,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(e){Di.center.set(0,0,0);const t=Mf.distanceTo(e.center);return Di.radius=.7071067811865476+t,Di.applyMatrix4(e.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Dr.x=s.normal.x>0?e.max.x:e.min.x,Dr.y=s.normal.y>0?e.max.y:e.min.y,Dr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Dr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Zo extends Li{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ur=new N,Fr=new N,Gc=new vt,Gs=new wr,Or=new Ii,Jo=new N,Hc=new N;class Vc extends At{constructor(e=new Tt,t=new Zo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ur.fromBufferAttribute(t,s-1),Fr.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ur.distanceTo(Fr);e.setAttribute("lineDistance",new Je(n,1))}else it("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere),Or.applyMatrix4(s),Or.radius+=r,e.ray.intersectsSphere(Or)===!1)return;Gc.copy(s).invert(),Gs.copy(e.ray).applyMatrix4(Gc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=f,d=g-1;x<d;x+=c){const p=h.getX(x),M=h.getX(x+1),y=Br(this,e,Gs,l,p,M,x);y&&t.push(y)}if(this.isLineLoop){const x=h.getX(g-1),d=h.getX(f),p=Br(this,e,Gs,l,x,d,g-1);p&&t.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=f,d=g-1;x<d;x+=c){const p=Br(this,e,Gs,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){const x=Br(this,e,Gs,l,g-1,f,g-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Br(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(Ur.fromBufferAttribute(o,s),Fr.fromBufferAttribute(o,r),t.distanceSqToSegment(Ur,Fr,Jo,Hc)>n)return;Jo.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Jo);if(!(c<e.near||c>e.far))return{distance:c,point:Hc.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Wc=new N,Xc=new N;class yf extends Vc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Wc.fromBufferAttribute(t,s),Xc.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Wc.distanceTo(Xc);e.setAttribute("lineDistance",new Je(n,1))}else it("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class qc extends Li{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Yc=new vt,Qo=new wr,kr=new Ii,zr=new N;class Sf extends At{constructor(e=new Tt,t=new qc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kr.copy(n.boundingSphere),kr.applyMatrix4(s),kr.radius+=r,e.ray.intersectsSphere(kr)===!1)return;Yc.copy(s).invert(),Qo.copy(e.ray).applyMatrix4(Yc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,m=n.attributes.position;if(c!==null){const u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=u,x=f;g<x;g++){const d=c.getX(g);zr.fromBufferAttribute(m,d),$c(zr,d,l,s,e,t,this)}}else{const u=Math.max(0,a.start),f=Math.min(m.count,a.start+a.count);for(let g=u,x=f;g<x;g++)zr.fromBufferAttribute(m,g),$c(zr,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function $c(i,e,t,n,s,r,a){const o=Qo.distanceSqToPoint(i);if(o<t){const l=new N;Qo.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Kc extends an{constructor(e=[],t=Si,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Hs extends an{constructor(e,t,n=zn,s,r,a,o=Kt,l=Kt,c,h=ii,m=1){if(h!==ii&&h!==Ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:m};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new To(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class bf extends Hs{constructor(e,t=zn,n=Si,s,r,a=Kt,o=Kt,l,c=ii){const h={width:e,height:e,depth:1},m=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Zc extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class wn extends Tt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],m=[];let u=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(m,2));function g(x,d,p,M,y,_,w,b,R,v,S){const E=_/R,C=w/v,D=_/2,T=w/2,I=b/2,P=R+1,F=v+1;let H=0,U=0;const B=new N;for(let k=0;k<F;k++){const z=k*C-T;for(let Q=0;Q<P;Q++){const ae=Q*E-D;B[x]=ae*M,B[d]=z*y,B[p]=I,c.push(B.x,B.y,B.z),B[x]=0,B[d]=0,B[p]=b>0?1:-1,h.push(B.x,B.y,B.z),m.push(Q/R),m.push(1-k/v),H+=1}}for(let k=0;k<v;k++)for(let z=0;z<R;z++){const Q=u+z+P*k,ae=u+z+P*(k+1),be=u+(z+1)+P*(k+1),we=u+(z+1)+P*k;l.push(Q,ae,we),l.push(ae,be,we),U+=6}o.addGroup(f,U,S),f+=U,u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Gr extends Tt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=t/2,m=Math.PI/2*e,u=t,f=2*m+u,g=n*2+r,x=s+1,d=new N,p=new N;for(let M=0;M<=g;M++){let y=0,_=0,w=0,b=0;if(M<=n){const S=M/n,E=S*Math.PI/2;_=-h-e*Math.cos(E),w=e*Math.sin(E),b=-e*Math.cos(E),y=S*m}else if(M<=n+r){const S=(M-n)/r;_=-h+S*t,w=e,b=0,y=m+S*u}else{const S=(M-n-r)/n,E=S*Math.PI/2;_=h+e*Math.sin(E),w=e*Math.cos(E),b=e*Math.sin(E),y=m+u+S*m}const R=Math.max(0,Math.min(1,y/f));let v=0;M===0?v=.5/s:M===g&&(v=-.5/s);for(let S=0;S<=s;S++){const E=S/s,C=E*Math.PI*2,D=Math.sin(C),T=Math.cos(C);p.x=-w*T,p.y=_,p.z=w*D,o.push(p.x,p.y,p.z),d.set(-w*T,b,w*D),d.normalize(),l.push(d.x,d.y,d.z),c.push(E+v,R)}if(M>0){const S=(M-1)*x;for(let E=0;E<s;E++){const C=S+E,D=S+E+1,T=M*x+E,I=M*x+E+1;a.push(C,D,T),a.push(D,I,T)}}}this.setIndex(a),this.setAttribute("position",new Je(o,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gr(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Hr extends Tt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new N,h=new pe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let m=0,u=3;m<=t;m++,u+=3){const f=n+m/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let m=1;m<=t;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new Je(a,3)),this.setAttribute("normal",new Je(o,3)),this.setAttribute("uv",new Je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class rt extends Tt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],m=[],u=[],f=[];let g=0;const x=[],d=n/2;let p=0;M(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Je(m,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(f,2));function M(){const _=new N,w=new N;let b=0;const R=(t-e)/n;for(let v=0;v<=r;v++){const S=[],E=v/r,C=E*(t-e)+e;for(let D=0;D<=s;D++){const T=D/s,I=T*l+o,P=Math.sin(I),F=Math.cos(I);w.x=C*P,w.y=-E*n+d,w.z=C*F,m.push(w.x,w.y,w.z),_.set(P,R,F).normalize(),u.push(_.x,_.y,_.z),f.push(T,1-E),S.push(g++)}x.push(S)}for(let v=0;v<s;v++)for(let S=0;S<r;S++){const E=x[S][v],C=x[S+1][v],D=x[S+1][v+1],T=x[S][v+1];(e>0||S!==0)&&(h.push(E,C,T),b+=3),(t>0||S!==r-1)&&(h.push(C,D,T),b+=3)}c.addGroup(p,b,0),p+=b}function y(_){const w=g,b=new pe,R=new N;let v=0;const S=_===!0?e:t,E=_===!0?1:-1;for(let D=1;D<=s;D++)m.push(0,d*E,0),u.push(0,E,0),f.push(.5,.5),g++;const C=g;for(let D=0;D<=s;D++){const I=D/s*l+o,P=Math.cos(I),F=Math.sin(I);R.x=S*F,R.y=d*E,R.z=S*P,m.push(R.x,R.y,R.z),u.push(0,E,0),b.x=P*.5+.5,b.y=F*.5*E+.5,f.push(b.x,b.y),g++}for(let D=0;D<s;D++){const T=w+D,I=C+D;_===!0?h.push(I,I+1,T):h.push(I+1,I,T),v+=3}c.addGroup(p,v,_===!0?1:2),p+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class jo extends rt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new jo(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class el extends Tt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Je(r,3)),this.setAttribute("normal",new Je(r.slice(),3)),this.setAttribute("uv",new Je(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const y=new N,_=new N,w=new N;for(let b=0;b<t.length;b+=3)f(t[b+0],y),f(t[b+1],_),f(t[b+2],w),l(y,_,w,M)}function l(M,y,_,w){const b=w+1,R=[];for(let v=0;v<=b;v++){R[v]=[];const S=M.clone().lerp(_,v/b),E=y.clone().lerp(_,v/b),C=b-v;for(let D=0;D<=C;D++)D===0&&v===b?R[v][D]=S:R[v][D]=S.clone().lerp(E,D/C)}for(let v=0;v<b;v++)for(let S=0;S<2*(b-v)-1;S++){const E=Math.floor(S/2);S%2===0?(u(R[v][E+1]),u(R[v+1][E]),u(R[v][E])):(u(R[v][E+1]),u(R[v+1][E+1]),u(R[v+1][E]))}}function c(M){const y=new N;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(M),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){const M=new N;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];const _=d(M)/2/Math.PI+.5,w=p(M)/Math.PI+.5;a.push(_,1-w)}g(),m()}function m(){for(let M=0;M<a.length;M+=6){const y=a[M+0],_=a[M+2],w=a[M+4],b=Math.max(y,_,w),R=Math.min(y,_,w);b>.9&&R<.1&&(y<.2&&(a[M+0]+=1),_<.2&&(a[M+2]+=1),w<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function f(M,y){const _=M*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function g(){const M=new N,y=new N,_=new N,w=new N,b=new pe,R=new pe,v=new pe;for(let S=0,E=0;S<r.length;S+=9,E+=6){M.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),b.set(a[E+0],a[E+1]),R.set(a[E+2],a[E+3]),v.set(a[E+4],a[E+5]),w.copy(M).add(y).add(_).divideScalar(3);const C=d(w);x(b,E+0,M,C),x(R,E+2,y,C),x(v,E+4,_,C)}}function x(M,y,_,w){w<0&&M.x===1&&(a[y]=M.x-1),_.x===0&&_.z===0&&(a[y]=w/2/Math.PI+.5)}function d(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new el(e.vertices,e.indices,e.radius,e.detail)}}class Hn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){it("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new pe:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new N,s=[],r=[],a=[],o=new N,l=new vt;for(let f=0;f<=e;f++){const g=f/e;s[f]=this.getTangentAt(g,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),m=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),m<=c&&(c=m,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(ct(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ct(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class tl extends Hn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new pe){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),m=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*m+this.aX,c=u*m+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Ef extends tl{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function nl(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,m){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+m)+(l-o)/m;u*=h,f*=h,s(a,o,u,f)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const Jc=new N,Qc=new N,il=new nl,sl=new nl,rl=new nl;class An extends Hn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Qc.subVectors(s[0],s[1]).add(s[0]),c=Qc);const m=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Jc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Jc),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(m),f),x=Math.pow(m.distanceToSquared(u),f),d=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),d<1e-4&&(d=x),il.initNonuniformCatmullRom(c.x,m.x,u.x,h.x,g,x,d),sl.initNonuniformCatmullRom(c.y,m.y,u.y,h.y,g,x,d),rl.initNonuniformCatmullRom(c.z,m.z,u.z,h.z,g,x,d)}else this.curveType==="catmullrom"&&(il.initCatmullRom(c.x,m.x,u.x,h.x,this.tension),sl.initCatmullRom(c.y,m.y,u.y,h.y,this.tension),rl.initCatmullRom(c.z,m.z,u.z,h.z,this.tension));return n.set(il.calc(l),sl.calc(l),rl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function jc(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function wf(i,e){const t=1-i;return t*t*e}function Af(i,e){return 2*(1-i)*i*e}function Tf(i,e){return i*i*e}function Vs(i,e,t,n){return wf(i,e)+Af(i,t)+Tf(i,n)}function Rf(i,e){const t=1-i;return t*t*t*e}function Cf(i,e){const t=1-i;return 3*t*t*i*e}function Pf(i,e){return 3*(1-i)*i*i*e}function If(i,e){return i*i*i*e}function Ws(i,e,t,n,s){return Rf(i,e)+Cf(i,t)+Pf(i,n)+If(i,s)}class eu extends Hn{constructor(e=new pe,t=new pe,n=new pe,s=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new pe){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ws(e,s.x,r.x,a.x,o.x),Ws(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Lf extends Hn{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ws(e,s.x,r.x,a.x,o.x),Ws(e,s.y,r.y,a.y,o.y),Ws(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class tu extends Hn{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Nf extends Hn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nu extends Hn{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Vs(e,s.x,r.x,a.x),Vs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class iu extends Hn{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Vs(e,s.x,r.x,a.x),Vs(e,s.y,r.y,a.y),Vs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class su extends Hn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],m=s[a>s.length-3?s.length-1:a+2];return n.set(jc(o,l.x,c.x,h.x,m.x),jc(o,l.y,c.y,h.y,m.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new pe().fromArray(s))}return this}}var Vr=Object.freeze({__proto__:null,ArcCurve:Ef,CatmullRomCurve3:An,CubicBezierCurve:eu,CubicBezierCurve3:Lf,EllipseCurve:tl,LineCurve:tu,LineCurve3:Nf,QuadraticBezierCurve:nu,QuadraticBezierCurve3:iu,SplineCurve:su});class Df extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vr[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Vr[s.type]().fromJSON(s))}return this}}class ru extends Df{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new tu(this.currentPoint.clone(),new pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new nu(this.currentPoint.clone(),new pe(e,t),new pe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new eu(this.currentPoint.clone(),new pe(e,t),new pe(n,s),new pe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new su(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new tl(e,t,n,s,r,a,o,l);if(this.curves.length>0){const m=c.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Wr extends ru{constructor(e){super(e),this.uuid=Ti(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new ru().fromJSON(s))}return this}}function Uf(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=au(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=zf(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,m=l;for(let u=t;u<s;u+=t){const f=i[u],g=i[u+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>m&&(m=g)}c=Math.max(h-o,m-l),c=c!==0?32767/c:0}return Xs(r,a,t,o,l,c,0),a}function au(i,e,t,n,s){let r;if(s===Jf(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=uu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=uu(a/n|0,i[a],i[a+1],r);return r&&os(r,r.next)&&($s(r),r=r.next),r}function Ui(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(os(t,t.next)||Bt(t.prev,t,t.next)===0)){if($s(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Xs(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Xf(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Of(i,n,s,r):Ff(i)){e.push(l.i,i.i,c.i),$s(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Bf(Ui(i),e),Xs(i,e,t,n,s,r,2)):a===2&&kf(i,e,t,n,s,r):Xs(Ui(i),e,t,n,s,r,1);break}}}function Ff(i){const e=i.prev,t=i,n=i.next;if(Bt(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),m=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c);let g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=m&&g.y<=f&&qs(s,o,r,l,a,c,g.x,g.y)&&Bt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Of(i,e,t,n){const s=i.prev,r=i,a=i.next;if(Bt(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,m=r.y,u=a.y,f=Math.min(o,l,c),g=Math.min(h,m,u),x=Math.max(o,l,c),d=Math.max(h,m,u),p=al(f,g,e,t,n),M=al(x,d,e,t,n);let y=i.prevZ,_=i.nextZ;for(;y&&y.z>=p&&_&&_.z<=M;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=d&&y!==s&&y!==a&&qs(o,h,l,m,c,u,y.x,y.y)&&Bt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=x&&_.y>=g&&_.y<=d&&_!==s&&_!==a&&qs(o,h,l,m,c,u,_.x,_.y)&&Bt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=d&&y!==s&&y!==a&&qs(o,h,l,m,c,u,y.x,y.y)&&Bt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=M;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=d&&_!==s&&_!==a&&qs(o,h,l,m,c,u,_.x,_.y)&&Bt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Bf(i,e){let t=i;do{const n=t.prev,s=t.next.next;!os(n,s)&&lu(n,t,t.next,s)&&Ys(n,s)&&Ys(s,n)&&(e.push(n.i,t.i,s.i),$s(t),$s(t.next),t=i=s),t=t.next}while(t!==i);return Ui(t)}function kf(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&$f(a,o)){let l=cu(a,o);a=Ui(a,a.next),l=Ui(l,l.next),Xs(a,e,t,n,s,r,0),Xs(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function zf(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=au(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Yf(c))}s.sort(Gf);for(let r=0;r<s.length;r++)t=Hf(s[r],t);return t}function Gf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Hf(i,e){const t=Vf(i,e);if(!t)return e;const n=cu(t,i);return Ui(n,n.next),Ui(t,t.next)}function Vf(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(os(i,t))return t;do{if(os(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const m=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(m<=n&&m>r&&(r=m,a=t.x<t.next.x?t:t.next,m===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&ou(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const m=Math.abs(s-t.y)/(n-t.x);Ys(t,i)&&(m<h||m===h&&(t.x>a.x||t.x===a.x&&Wf(a,t)))&&(a=t,h=m)}t=t.next}while(t!==o);return a}function Wf(i,e){return Bt(i.prev,i,e.prev)<0&&Bt(e.next,i,i.next)<0}function Xf(i,e,t,n){let s=i;do s.z===0&&(s.z=al(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,qf(s)}function qf(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function al(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Yf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ou(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function qs(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&ou(i,e,t,n,s,r,a,o)}function $f(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Kf(i,e)&&(Ys(i,e)&&Ys(e,i)&&Zf(i,e)&&(Bt(i.prev,i,e.prev)||Bt(i,e.prev,e))||os(i,e)&&Bt(i.prev,i,i.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function os(i,e){return i.x===e.x&&i.y===e.y}function lu(i,e,t,n){const s=qr(Bt(i,e,t)),r=qr(Bt(i,e,n)),a=qr(Bt(t,n,i)),o=qr(Bt(t,n,e));return!!(s!==r&&a!==o||s===0&&Xr(i,t,e)||r===0&&Xr(i,n,e)||a===0&&Xr(t,i,n)||o===0&&Xr(t,e,n))}function Xr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function qr(i){return i>0?1:i<0?-1:0}function Kf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&lu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ys(i,e){return Bt(i.prev,i,i.next)<0?Bt(i,e,i.next)>=0&&Bt(i,i.prev,e)>=0:Bt(i,e,i.prev)<0||Bt(i,i.next,e)<0}function Zf(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function cu(i,e){const t=ol(i.i,i.x,i.y),n=ol(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function uu(i,e,t,n){const s=ol(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function $s(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ol(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Jf(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Qf{static triangulate(e,t,n=2){return Uf(e,t,n)}}class ls{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return ls.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];hu(e),du(n,e);let a=e.length;t.forEach(hu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,du(n,t[l]);const o=Qf.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function hu(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function du(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class cs extends Tt{constructor(e=new Wr([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new Je(s,3)),this.setAttribute("uv",new Je(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,m=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,d=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:jf;let y,_=!1,w,b,R,v;if(p){y=p.getSpacedPoints(h),_=!0,u=!1;const J=p.isCatmullRomCurve3?p.closed:!1;w=p.computeFrenetFrames(h,J),b=new N,R=new N,v=new N}u||(d=0,f=0,g=0,x=0);const S=o.extractPoints(c);let E=S.shape;const C=S.holes;if(!ls.isClockWise(E)){E=E.reverse();for(let J=0,j=C.length;J<j;J++){const ge=C[J];ls.isClockWise(ge)&&(C[J]=ge.reverse())}}function T(J){const ge=10000000000000001e-36;let G=J[0];for(let _e=1;_e<=J.length;_e++){const Ue=_e%J.length,Be=J[Ue],Ke=Be.x-G.x,qe=Be.y-G.y,W=Ke*Ke+qe*qe,nt=Math.max(Math.abs(Be.x),Math.abs(Be.y),Math.abs(G.x),Math.abs(G.y)),je=ge*nt*nt;if(W<=je){J.splice(Ue,1),_e--;continue}G=Be}}T(E),C.forEach(T);const I=C.length,P=E;for(let J=0;J<I;J++){const j=C[J];E=E.concat(j)}function F(J,j,ge){return j||xt("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(j,ge)}const H=E.length;function U(J,j,ge){let G,_e,Ue;const Be=J.x-j.x,Ke=J.y-j.y,qe=ge.x-J.x,W=ge.y-J.y,nt=Be*Be+Ke*Ke,je=Be*W-Ke*qe;if(Math.abs(je)>Number.EPSILON){const O=Math.sqrt(nt),A=Math.sqrt(qe*qe+W*W),K=j.x-Ke/O,ie=j.y+Be/O,ce=ge.x-W/A,Me=ge.y+qe/A,Te=((ce-K)*W-(Me-ie)*qe)/(Be*W-Ke*qe);G=K+Be*Te-J.x,_e=ie+Ke*Te-J.y;const fe=G*G+_e*_e;if(fe<=2)return new pe(G,_e);Ue=Math.sqrt(fe/2)}else{let O=!1;Be>Number.EPSILON?qe>Number.EPSILON&&(O=!0):Be<-Number.EPSILON?qe<-Number.EPSILON&&(O=!0):Math.sign(Ke)===Math.sign(W)&&(O=!0),O?(G=-Ke,_e=Be,Ue=Math.sqrt(nt)):(G=Be,_e=Ke,Ue=Math.sqrt(nt/2))}return new pe(G/Ue,_e/Ue)}const B=[];for(let J=0,j=P.length,ge=j-1,G=J+1;J<j;J++,ge++,G++)ge===j&&(ge=0),G===j&&(G=0),B[J]=U(P[J],P[ge],P[G]);const k=[];let z,Q=B.concat();for(let J=0,j=I;J<j;J++){const ge=C[J];z=[];for(let G=0,_e=ge.length,Ue=_e-1,Be=G+1;G<_e;G++,Ue++,Be++)Ue===_e&&(Ue=0),Be===_e&&(Be=0),z[G]=U(ge[G],ge[Ue],ge[Be]);k.push(z),Q=Q.concat(z)}let ae;if(d===0)ae=ls.triangulateShape(P,C);else{const J=[],j=[];for(let ge=0;ge<d;ge++){const G=ge/d,_e=f*Math.cos(G*Math.PI/2),Ue=g*Math.sin(G*Math.PI/2)+x;for(let Be=0,Ke=P.length;Be<Ke;Be++){const qe=F(P[Be],B[Be],Ue);me(qe.x,qe.y,-_e),G===0&&J.push(qe)}for(let Be=0,Ke=I;Be<Ke;Be++){const qe=C[Be];z=k[Be];const W=[];for(let nt=0,je=qe.length;nt<je;nt++){const O=F(qe[nt],z[nt],Ue);me(O.x,O.y,-_e),G===0&&W.push(O)}G===0&&j.push(W)}}ae=ls.triangulateShape(J,j)}const be=ae.length,we=g+x;for(let J=0;J<H;J++){const j=u?F(E[J],Q[J],we):E[J];_?(R.copy(w.normals[0]).multiplyScalar(j.x),b.copy(w.binormals[0]).multiplyScalar(j.y),v.copy(y[0]).add(R).add(b),me(v.x,v.y,v.z)):me(j.x,j.y,0)}for(let J=1;J<=h;J++)for(let j=0;j<H;j++){const ge=u?F(E[j],Q[j],we):E[j];_?(R.copy(w.normals[J]).multiplyScalar(ge.x),b.copy(w.binormals[J]).multiplyScalar(ge.y),v.copy(y[J]).add(R).add(b),me(v.x,v.y,v.z)):me(ge.x,ge.y,m/h*J)}for(let J=d-1;J>=0;J--){const j=J/d,ge=f*Math.cos(j*Math.PI/2),G=g*Math.sin(j*Math.PI/2)+x;for(let _e=0,Ue=P.length;_e<Ue;_e++){const Be=F(P[_e],B[_e],G);me(Be.x,Be.y,m+ge)}for(let _e=0,Ue=C.length;_e<Ue;_e++){const Be=C[_e];z=k[_e];for(let Ke=0,qe=Be.length;Ke<qe;Ke++){const W=F(Be[Ke],z[Ke],G);_?me(W.x,W.y+y[h-1].y,y[h-1].x+ge):me(W.x,W.y,m+ge)}}}ze(),q();function ze(){const J=s.length/3;if(u){let j=0,ge=H*j;for(let G=0;G<be;G++){const _e=ae[G];Ie(_e[2]+ge,_e[1]+ge,_e[0]+ge)}j=h+d*2,ge=H*j;for(let G=0;G<be;G++){const _e=ae[G];Ie(_e[0]+ge,_e[1]+ge,_e[2]+ge)}}else{for(let j=0;j<be;j++){const ge=ae[j];Ie(ge[2],ge[1],ge[0])}for(let j=0;j<be;j++){const ge=ae[j];Ie(ge[0]+H*h,ge[1]+H*h,ge[2]+H*h)}}n.addGroup(J,s.length/3-J,0)}function q(){const J=s.length/3;let j=0;le(P,j),j+=P.length;for(let ge=0,G=C.length;ge<G;ge++){const _e=C[ge];le(_e,j),j+=_e.length}n.addGroup(J,s.length/3-J,1)}function le(J,j){let ge=J.length;for(;--ge>=0;){const G=ge;let _e=ge-1;_e<0&&(_e=J.length-1);for(let Ue=0,Be=h+d*2;Ue<Be;Ue++){const Ke=H*Ue,qe=H*(Ue+1),W=j+G+Ke,nt=j+_e+Ke,je=j+_e+qe,O=j+G+qe;Ee(W,nt,je,O)}}}function me(J,j,ge){l.push(J),l.push(j),l.push(ge)}function Ie(J,j,ge){de(J),de(j),de(ge);const G=s.length/3,_e=M.generateTopUV(n,s,G-3,G-2,G-1);Ae(_e[0]),Ae(_e[1]),Ae(_e[2])}function Ee(J,j,ge,G){de(J),de(j),de(G),de(j),de(ge),de(G);const _e=s.length/3,Ue=M.generateSideWallUV(n,s,_e-6,_e-3,_e-2,_e-1);Ae(Ue[0]),Ae(Ue[1]),Ae(Ue[3]),Ae(Ue[1]),Ae(Ue[2]),Ae(Ue[3])}function de(J){s.push(l[J*3+0]),s.push(l[J*3+1]),s.push(l[J*3+2])}function Ae(J){r.push(J.x),r.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ep(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Vr[s.type]().fromJSON(s)),new cs(n,e.options)}}const jf={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new pe(r,a),new pe(o,l),new pe(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],m=e[n*3+2],u=e[s*3],f=e[s*3+1],g=e[s*3+2],x=e[r*3],d=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new pe(a,1-l),new pe(c,1-m),new pe(u,1-g),new pe(x,1-p)]:[new pe(o,1-l),new pe(h,1-m),new pe(f,1-g),new pe(d,1-p)]}};function ep(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class ll extends el{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ll(e.radius,e.detail)}}class ln extends Tt{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ct(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/t,m=new N,u=new pe,f=new N,g=new N,x=new N;let d=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:d=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-d,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:d=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-d,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let M=0;M<=t;M++){const y=n+M*h*s,_=Math.sin(y),w=Math.cos(y);for(let b=0;b<=e.length-1;b++){m.x=e[b].x*_,m.y=e[b].y,m.z=e[b].x*w,a.push(m.x,m.y,m.z),u.x=M/t,u.y=b/(e.length-1),o.push(u.x,u.y);const R=l[3*b+0]*_,v=l[3*b+1],S=l[3*b+0]*w;c.push(R,v,S)}}for(let M=0;M<t;M++)for(let y=0;y<e.length-1;y++){const _=y+M*e.length,w=_,b=_+e.length,R=_+e.length+1,v=_+1;r.push(w,b,v),r.push(R,v,b)}this.setIndex(r),this.setAttribute("position",new Je(a,3)),this.setAttribute("uv",new Je(o,2)),this.setAttribute("normal",new Je(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ln(e.points,e.segments,e.phiStart,e.phiLength)}}class Fi extends Tt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,m=e/o,u=t/l,f=[],g=[],x=[],d=[];for(let p=0;p<h;p++){const M=p*u-a;for(let y=0;y<c;y++){const _=y*m-r;g.push(_,-M,0),x.push(0,0,1),d.push(y/o),d.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){const y=M+c*p,_=M+c*(p+1),w=M+1+c*(p+1),b=M+1+c*p;f.push(y,_,b),f.push(_,w,b)}this.setIndex(f),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(x,3)),this.setAttribute("uv",new Je(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Pt extends Tt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],m=new N,u=new N,f=[],g=[],x=[],d=[];for(let p=0;p<=n;p++){const M=[],y=p/n,_=a+y*o,w=e*Math.cos(_),b=Math.sqrt(e*e-w*w);let R=0;p===0&&a===0?R=.5/t:p===n&&l===Math.PI&&(R=-.5/t);for(let v=0;v<=t;v++){const S=v/t,E=s+S*r;m.x=-b*Math.cos(E),m.y=w,m.z=b*Math.sin(E),g.push(m.x,m.y,m.z),u.copy(m).normalize(),x.push(u.x,u.y,u.z),d.push(S+R,1-y),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){const y=h[p][M+1],_=h[p][M],w=h[p+1][M],b=h[p+1][M+1];(p!==0||a>0)&&f.push(y,_,b),(p!==n-1||l<Math.PI)&&f.push(_,w,b)}this.setIndex(f),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(x,3)),this.setAttribute("uv",new Je(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Oi extends Tt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],h=[],m=[],u=new N,f=new N,g=new N;for(let x=0;x<=n;x++){const d=a+x/n*o;for(let p=0;p<=s;p++){const M=p/s*r;f.x=(e+t*Math.cos(d))*Math.cos(M),f.y=(e+t*Math.cos(d))*Math.sin(M),f.z=t*Math.sin(d),c.push(f.x,f.y,f.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),m.push(p/s),m.push(x/n)}}for(let x=1;x<=n;x++)for(let d=1;d<=s;d++){const p=(s+1)*x+d-1,M=(s+1)*(x-1)+d-1,y=(s+1)*(x-1)+d,_=(s+1)*x+d;l.push(p,M,_),l.push(M,y,_)}this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Vn extends Tt{constructor(e=new iu(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new N,l=new N,c=new pe;let h=new N;const m=[],u=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Je(m,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(f,2));function x(){for(let y=0;y<t;y++)d(y);d(r===!1?t:0),M(),p()}function d(y){h=e.getPointAt(y/t,h);const _=a.normals[y],w=a.binormals[y];for(let b=0;b<=s;b++){const R=b/s*Math.PI*2,v=Math.sin(R),S=-Math.cos(R);l.x=S*_.x+v*w.x,l.y=S*_.y+v*w.y,l.z=S*_.z+v*w.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,m.push(o.x,o.y,o.z)}}function p(){for(let y=1;y<=t;y++)for(let _=1;_<=s;_++){const w=(s+1)*(y-1)+(_-1),b=(s+1)*y+(_-1),R=(s+1)*y+_,v=(s+1)*(y-1)+_;g.push(w,b,v),g.push(b,R,v)}}function M(){for(let y=0;y<=t;y++)for(let _=0;_<=s;_++)c.x=y/t,c.y=_/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Vn(new Vr[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function us(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(fu(s))s.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(fu(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function cn(i){const e={};for(let t=0;t<i.length;t++){const n=us(i[t]);for(const s in n)e[s]=n[s]}return e}function fu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function tp(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function pu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}const Ks={clone:us,merge:cn};var np=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ip=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $t extends Li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=np,this.fragmentShader=ip,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=us(e.uniforms),this.uniformsGroups=tp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ge().setHex(s.value);break;case"v2":this.uniforms[n].value=new pe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Dt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new at().fromArray(s.value);break;case"m4":this.uniforms[n].value=new vt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class mu extends $t{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ui extends Li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mo,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class hs extends ui{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class sp extends Li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class rp extends Li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class gu extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class xu extends gu{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const cl=new vt,vu=new N,_u=new N;class ap{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ko,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;vu.setFromMatrixPosition(e.matrixWorld),t.position.copy(vu),_u.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_u),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){cl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(cl,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Is||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(cl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Yr=new N,$r=new Ri,Wn=new N;class Mu extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Yr,$r,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yr,$r,Wn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Yr,$r,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yr,$r,Wn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const vi=new N,yu=new pe,Su=new pe;class Tn extends Mu{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ns*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ls*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ns*2*Math.atan(Math.tan(Ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vi.x,vi.y).multiplyScalar(-e/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vi.x,vi.y).multiplyScalar(-e/vi.z)}getViewSize(e,t){return this.getViewBounds(e,yu,Su),t.subVectors(Su,yu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ls*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Zs extends Mu{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class op extends ap{constructor(){super(new Zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ds extends gu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new op}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const fs=-90,ps=1;class lp extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Tn(fs,ps,e,t);s.layers=this.layers,this.add(s);const r=new Tn(fs,ps,e,t);r.layers=this.layers,this.add(r);const a=new Tn(fs,ps,e,t);a.layers=this.layers,this.add(a);const o=new Tn(fs,ps,e,t);o.layers=this.layers,this.add(o);const l=new Tn(fs,ps,e,t);l.layers=this.layers,this.add(l);const c=new Tn(fs,ps,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Is)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,m=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(m,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class cp extends Tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class up{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=hp.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function hp(){this._document.hidden===!1&&this.reset()}const bu=new vt;class ul{constructor(e,t,n=0,s=1/0){this.ray=new wr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Po,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):xt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return bu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bu),this}intersectObject(e,t=!0,n=[]){return hl(e,this,n,t),n.sort(Eu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)hl(e[s],this,n,t);return n.sort(Eu),n}}function Eu(i,e){return i.distance-e.distance}function hl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)hl(r[a],e,t,!0)}}class dp{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,it("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const Ql=class Ql{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){const r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Ql.prototype.isMatrix2=!0;let wu=Ql;class fp extends yf{constructor(e=10,t=10,n=4473924,s=8947848){n=new Ge(n),s=new Ge(s);const r=t/2,a=e/t,o=e/2,l=[],c=[];for(let u=0,f=0,g=-o;u<=t;u++,g+=a){l.push(-o,0,g,o,0,g),l.push(g,0,-o,g,0,o);const x=u===r?n:s;x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3}const h=new Tt;h.setAttribute("position",new Je(l,3)),h.setAttribute("color",new Je(c,3));const m=new Zo({vertexColors:!0,toneMapped:!1});super(h,m),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}function Au(i,e,t,n){const s=pp(n);switch(t){case dc:return i*e;case ka:return i*e/s.components*s.byteLength;case za:return i*e/s.components*s.byteLength;case wi:return i*e*2/s.components*s.byteLength;case Ga:return i*e*2/s.components*s.byteLength;case fc:return i*e*3/s.components*s.byteLength;case Ln:return i*e*4/s.components*s.byteLength;case Ha:return i*e*4/s.components*s.byteLength;case or:case lr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case cr:case ur:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wa:case qa:return Math.max(i,16)*Math.max(e,8)/4;case Va:case Xa:return Math.max(i,8)*Math.max(e,8)/2;case Ya:case $a:case Za:case Ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ka:case hr:case Qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case eo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case to:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case no:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case io:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case so:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ro:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ao:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case oo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case lo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case co:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case uo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ho:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case fo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case po:case mo:case go:return Math.ceil(i/4)*Math.ceil(e/4)*16;case xo:case vo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case dr:case _o:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function pp(i){switch(i){case xn:case lc:return{byteLength:1,components:1};case Cs:case cc:case hn:return{byteLength:2,components:1};case Oa:case Ba:return{byteLength:2,components:4};case zn:case Fa:case In:return{byteLength:4,components:1};case uc:case hc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xa}})),typeof window<"u"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xa);function Tu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function mp(i){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,m=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:m}}function n(o,l,c){const h=l.array,m=l.updateRanges;if(i.bindBuffer(c,o),m.length===0)i.bufferSubData(c,0,h);else{m.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<m.length;f++){const g=m[u],x=m[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,m[u]=x)}m.length=u+1;for(let f=0,g=m.length;f<g;f++){const x=m[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var gp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xp=`#ifdef USE_ALPHAHASH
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
#endif`,vp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_p=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sp=`#ifdef USE_AOMAP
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
#endif`,bp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ep=`#ifdef USE_BATCHING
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
#endif`,wp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ap=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cp=`#ifdef USE_IRIDESCENCE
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
#endif`,Pp=`#ifdef USE_BUMPMAP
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
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,kp=`#define PI 3.141592653589793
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
} // validated`,zp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gp=`vec3 transformedNormal = objectNormal;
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
#endif`,Hp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$p=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Zp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,e0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,t0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,n0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,i0=`#ifdef USE_GRADIENTMAP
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
}`,s0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,r0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,o0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,l0=`#ifdef USE_ENVMAP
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
#endif`,c0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,h0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f0=`PhysicalMaterial material;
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
#endif`,p0=`uniform sampler2D dfgLUT;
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
}`,m0=`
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
#endif`,g0=`#if defined( RE_IndirectDiffuse )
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
#endif`,x0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,v0=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,_0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,M0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,b0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,E0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,w0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,A0=`#if defined( USE_POINTS_UV )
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
#endif`,T0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,R0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,P0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,I0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L0=`#ifdef USE_MORPHTARGETS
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
#endif`,N0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,U0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,k0=`#ifdef USE_NORMALMAP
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
#endif`,z0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,G0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,H0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,V0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,W0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,X0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,q0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Z0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,em=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tm=`float getShadowMask() {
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
}`,nm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,im=`#ifdef USE_SKINNING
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
#endif`,sm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rm=`#ifdef USE_SKINNING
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
#endif`,am=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,om=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,um=`#ifdef USE_TRANSMISSION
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
#endif`,hm=`#ifdef USE_TRANSMISSION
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
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ut={alphahash_fragment:gp,alphahash_pars_fragment:xp,alphamap_fragment:vp,alphamap_pars_fragment:_p,alphatest_fragment:Mp,alphatest_pars_fragment:yp,aomap_fragment:Sp,aomap_pars_fragment:bp,batching_pars_vertex:Ep,batching_vertex:wp,begin_vertex:Ap,beginnormal_vertex:Tp,bsdfs:Rp,iridescence_fragment:Cp,bumpmap_pars_fragment:Pp,clipping_planes_fragment:Ip,clipping_planes_pars_fragment:Lp,clipping_planes_pars_vertex:Np,clipping_planes_vertex:Dp,color_fragment:Up,color_pars_fragment:Fp,color_pars_vertex:Op,color_vertex:Bp,common:kp,cube_uv_reflection_fragment:zp,defaultnormal_vertex:Gp,displacementmap_pars_vertex:Hp,displacementmap_vertex:Vp,emissivemap_fragment:Wp,emissivemap_pars_fragment:Xp,colorspace_fragment:qp,colorspace_pars_fragment:Yp,envmap_fragment:$p,envmap_common_pars_fragment:Kp,envmap_pars_fragment:Zp,envmap_pars_vertex:Jp,envmap_physical_pars_fragment:l0,envmap_vertex:Qp,fog_vertex:jp,fog_pars_vertex:e0,fog_fragment:t0,fog_pars_fragment:n0,gradientmap_pars_fragment:i0,lightmap_pars_fragment:s0,lights_lambert_fragment:r0,lights_lambert_pars_fragment:a0,lights_pars_begin:o0,lights_toon_fragment:c0,lights_toon_pars_fragment:u0,lights_phong_fragment:h0,lights_phong_pars_fragment:d0,lights_physical_fragment:f0,lights_physical_pars_fragment:p0,lights_fragment_begin:m0,lights_fragment_maps:g0,lights_fragment_end:x0,lightprobes_pars_fragment:v0,logdepthbuf_fragment:_0,logdepthbuf_pars_fragment:M0,logdepthbuf_pars_vertex:y0,logdepthbuf_vertex:S0,map_fragment:b0,map_pars_fragment:E0,map_particle_fragment:w0,map_particle_pars_fragment:A0,metalnessmap_fragment:T0,metalnessmap_pars_fragment:R0,morphinstance_vertex:C0,morphcolor_vertex:P0,morphnormal_vertex:I0,morphtarget_pars_vertex:L0,morphtarget_vertex:N0,normal_fragment_begin:D0,normal_fragment_maps:U0,normal_pars_fragment:F0,normal_pars_vertex:O0,normal_vertex:B0,normalmap_pars_fragment:k0,clearcoat_normal_fragment_begin:z0,clearcoat_normal_fragment_maps:G0,clearcoat_pars_fragment:H0,iridescence_pars_fragment:V0,opaque_fragment:W0,packing:X0,premultiplied_alpha_fragment:q0,project_vertex:Y0,dithering_fragment:$0,dithering_pars_fragment:K0,roughnessmap_fragment:Z0,roughnessmap_pars_fragment:J0,shadowmap_pars_fragment:Q0,shadowmap_pars_vertex:j0,shadowmap_vertex:em,shadowmask_pars_fragment:tm,skinbase_vertex:nm,skinning_pars_vertex:im,skinning_vertex:sm,skinnormal_vertex:rm,specularmap_fragment:am,specularmap_pars_fragment:om,tonemapping_fragment:lm,tonemapping_pars_fragment:cm,transmission_fragment:um,transmission_pars_fragment:hm,uv_pars_fragment:dm,uv_pars_vertex:fm,uv_vertex:pm,worldpos_vertex:mm,background_vert:`varying vec2 vUv;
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
}`},De={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new N},probesMax:{value:new N},probesResolution:{value:new N}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Xn={basic:{uniforms:cn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:cn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:cn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:cn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:cn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Ge(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:cn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:cn([De.points,De.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:cn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:cn([De.common,De.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:cn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:cn([De.sprite,De.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:cn([De.common,De.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:cn([De.lights,De.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};Xn.physical={uniforms:cn([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};const Kr={r:0,b:0,g:0},gm=new vt,Ru=new at;Ru.set(-1,0,0,0,1,0,0,0,1);function xm(i,e,t,n,s,r){const a=new Ge(0);let o=s===!0?0:1,l,c,h=null,m=0,u=null;function f(M){let y=M.isScene===!0?M.background:null;if(y&&y.isTexture){const _=M.backgroundBlurriness>0;y=e.get(y,_)}return y}function g(M){let y=!1;const _=f(M);_===null?d(a,o):_&&_.isColor&&(d(_,1),y=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(M,y){const _=f(y);_&&(_.isCubeTexture||_.mapping===rr)?(c===void 0&&(c=new kt(new wn(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:us(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,b,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(gm.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ru),c.material.toneMapped=mt.getTransfer(_.colorSpace)!==St,(h!==_||m!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,m=_.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new kt(new Fi(2,2),new $t({name:"BackgroundMaterial",uniforms:us(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=mt.getTransfer(_.colorSpace)!==St,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||m!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,m=_.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function d(M,y){M.getRGB(Kr,pu(i)),t.buffers.color.setClear(Kr.r,Kr.g,Kr.b,y,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),o=y,d(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,d(a,o)},render:g,addToRenderList:x,dispose:p}}function vm(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(C,D,T,I,P){let F=!1;const H=m(C,I,T,D);r!==H&&(r=H,c(r.object)),F=f(C,I,T,P),F&&g(C,I,T,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,_(C,D,T,I),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function m(C,D,T,I){const P=I.wireframe===!0;let F=n[D.id];F===void 0&&(F={},n[D.id]=F);const H=C.isInstancedMesh===!0?C.id:0;let U=F[H];U===void 0&&(U={},F[H]=U);let B=U[T.id];B===void 0&&(B={},U[T.id]=B);let k=B[P];return k===void 0&&(k=u(l()),B[P]=k),k}function u(C){const D=[],T=[],I=[];for(let P=0;P<t;P++)D[P]=0,T[P]=0,I[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:T,attributeDivisors:I,object:C,attributes:{},index:null}}function f(C,D,T,I){const P=r.attributes,F=D.attributes;let H=0;const U=T.getAttributes();for(const B in U)if(U[B].location>=0){const z=P[B];let Q=F[B];if(Q===void 0&&(B==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),B==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor)),z===void 0||z.attribute!==Q||Q&&z.data!==Q.data)return!0;H++}return r.attributesNum!==H||r.index!==I}function g(C,D,T,I){const P={},F=D.attributes;let H=0;const U=T.getAttributes();for(const B in U)if(U[B].location>=0){let z=F[B];z===void 0&&(B==="instanceMatrix"&&C.instanceMatrix&&(z=C.instanceMatrix),B==="instanceColor"&&C.instanceColor&&(z=C.instanceColor));const Q={};Q.attribute=z,z&&z.data&&(Q.data=z.data),P[B]=Q,H++}r.attributes=P,r.attributesNum=H,r.index=I}function x(){const C=r.newAttributes;for(let D=0,T=C.length;D<T;D++)C[D]=0}function d(C){p(C,0)}function p(C,D){const T=r.newAttributes,I=r.enabledAttributes,P=r.attributeDivisors;T[C]=1,I[C]===0&&(i.enableVertexAttribArray(C),I[C]=1),P[C]!==D&&(i.vertexAttribDivisor(C,D),P[C]=D)}function M(){const C=r.newAttributes,D=r.enabledAttributes;for(let T=0,I=D.length;T<I;T++)D[T]!==C[T]&&(i.disableVertexAttribArray(T),D[T]=0)}function y(C,D,T,I,P,F,H){H===!0?i.vertexAttribIPointer(C,D,T,P,F):i.vertexAttribPointer(C,D,T,I,P,F)}function _(C,D,T,I){x();const P=I.attributes,F=T.getAttributes(),H=D.defaultAttributeValues;for(const U in F){const B=F[U];if(B.location>=0){let k=P[U];if(k===void 0&&(U==="instanceMatrix"&&C.instanceMatrix&&(k=C.instanceMatrix),U==="instanceColor"&&C.instanceColor&&(k=C.instanceColor)),k!==void 0){const z=k.normalized,Q=k.itemSize,ae=e.get(k);if(ae===void 0)continue;const be=ae.buffer,we=ae.type,ze=ae.bytesPerElement,q=we===i.INT||we===i.UNSIGNED_INT||k.gpuType===Fa;if(k.isInterleavedBufferAttribute){const le=k.data,me=le.stride,Ie=k.offset;if(le.isInstancedInterleavedBuffer){for(let Ee=0;Ee<B.locationSize;Ee++)p(B.location+Ee,le.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Ee=0;Ee<B.locationSize;Ee++)d(B.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,be);for(let Ee=0;Ee<B.locationSize;Ee++)y(B.location+Ee,Q/B.locationSize,we,z,me*ze,(Ie+Q/B.locationSize*Ee)*ze,q)}else{if(k.isInstancedBufferAttribute){for(let le=0;le<B.locationSize;le++)p(B.location+le,k.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let le=0;le<B.locationSize;le++)d(B.location+le);i.bindBuffer(i.ARRAY_BUFFER,be);for(let le=0;le<B.locationSize;le++)y(B.location+le,Q/B.locationSize,we,z,Q*ze,Q/B.locationSize*le*ze,q)}}else if(H!==void 0){const z=H[U];if(z!==void 0)switch(z.length){case 2:i.vertexAttrib2fv(B.location,z);break;case 3:i.vertexAttrib3fv(B.location,z);break;case 4:i.vertexAttrib4fv(B.location,z);break;default:i.vertexAttrib1fv(B.location,z)}}}}M()}function w(){S();for(const C in n){const D=n[C];for(const T in D){const I=D[T];for(const P in I){const F=I[P];for(const H in F)h(F[H].object),delete F[H];delete I[P]}}delete n[C]}}function b(C){if(n[C.id]===void 0)return;const D=n[C.id];for(const T in D){const I=D[T];for(const P in I){const F=I[P];for(const H in F)h(F[H].object),delete F[H];delete I[P]}}delete n[C.id]}function R(C){for(const D in n){const T=n[D];for(const I in T){const P=T[I];if(P[C.id]===void 0)continue;const F=P[C.id];for(const H in F)h(F[H].object),delete F[H];delete P[C.id]}}}function v(C){for(const D in n){const T=n[D],I=C.isInstancedMesh===!0?C.id:0,P=T[I];if(P!==void 0){for(const F in P){const H=P[F];for(const U in H)h(H[U].object),delete H[U];delete P[F]}delete T[I],Object.keys(T).length===0&&delete n[D]}}}function S(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:S,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:v,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:d,disableUnusedAttributes:M}}function _m(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Mm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==Ln&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const v=R===hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==xn&&R!==In&&!v&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(it("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const m=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:m,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:_,maxSamples:w,samples:b}}function ym(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new xi,o=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){const f=m.length!==0||u||n!==0||s;return s=u,n=m.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,u){t=h(m,u,0)},this.setState=function(m,u,f){const g=m.clippingPlanes,x=m.clipIntersection,d=m.clipShadows,p=i.get(m);if(!s||g===null||g.length===0||r&&!d)r?h(null):c();else{const M=r?0:n,y=M*4;let _=p.clippingState||null;l.value=_,_=h(g,u,y,f);for(let w=0;w!==y;++w)_[w]=t[w];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(m,u,f,g){const x=m!==null?m.length:0;let d=null;if(x!==0){if(d=l.value,g!==!0||d===null){const p=f+x*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(d===null||d.length<p)&&(d=new Float32Array(p));for(let y=0,_=f;y!==x;++y,_+=4)a.copy(m[y]).applyMatrix4(M,o),a.normal.toArray(d,_),d[_+3]=a.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,d}}const ms=4,Sm=6,bm=20,Em=256,Js=new Zs,Cu=new Ge;let dl=null,fl=0,pl=0,ml=!1;const wm=new N,Bi=new N;class gl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=wm}=r;dl=this._renderer.getRenderTarget(),fl=this._renderer.getActiveCubeFace(),pl=this._renderer.getActiveMipmapLevel(),ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Iu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(dl,fl,pl),this._renderer.xr.enabled=ml,e.scissorTest=!1,gs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Si||e.mapping===qi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),dl=this._renderer.getRenderTarget(),fl=this._renderer.getActiveCubeFace(),pl=this._renderer.getActiveMipmapLevel(),ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Qt,minFilter:Qt,generateMipmaps:!1,type:hn,format:Ln,colorSpace:fr,depthBuffer:!1},s=Pu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pu(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Am(r)),this._blurMaterial=Rm(r,e,t),this._ggxMaterial=Tm(r,e,t)}return s}_compileMaterial(e){const t=new kt(new Tt,e);this._renderer.compile(t,Js)}_sceneToCubeUV(e,t,n,s,r){const l=new Tn(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],m=this._renderer,u=m.autoClear,f=m.toneMapping;m.getClearColor(Cu),m.toneMapping=kn,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(s),m.clearDepth(),m.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new kt(new wn,new Wt({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1})));const x=this._backgroundBox,d=x.material;let p=!1;const M=e.background;M?M.isColor&&(d.color.copy(M),e.background=null,p=!0):(d.color.copy(Cu),p=!0);for(let y=0;y<6;y++){const _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));const w=this._cubeSize;gs(s,_*w,y>2?w:0,w,w),m.setRenderTarget(s),p&&m.render(x,l),m.render(e,l)}m.toneMapping=f,m.autoClear=u,e.background=M}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Si||e.mapping===qi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Iu());const r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;gs(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Js)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const l=a.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),m=Math.sqrt(c*c-h*h),u=c*1.25,f=m*u,{_lodMax:g}=this,x=this._sizeLods[n],d=3*x*(n>g-ms?n-g+ms:0),p=4*(this._cubeSize-x);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=g-t,gs(r,d,p,3*x,2*x),s.setRenderTarget(r),s.render(o,Js),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-n,gs(e,d,p,3*x,2*x),s.setRenderTarget(e),s.render(o,Js)}_blur(e,t,n,s){const r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,n,a),this._blurPass(r,e,n,n,a)}_blurPass(e,t,n,s,r){const a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;const c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;const h=this._sizeLods[s],m=3*h*(s>this._lodMax-ms?s-this._lodMax+ms:0),u=4*(this._cubeSize-h);gs(t,m,u,3*h,2*h),a.setRenderTarget(t),a.render(l,Js)}}function Am(i){const e=[],t=[];let n=i;const s=i-ms+1+Sm;for(let r=0;r<s;r++){const a=Math.pow(2,n);e.push(a);const o=1/(a-2),l=-o,c=1+o,h=[l,l,c,l,c,c,l,l,c,c,l,c],m=6,u=6,f=3,g=new Float32Array(f*u*m),x=new Float32Array(f*u*m);for(let p=0;p<m;p++){const M=p%3*2/3-1,y=p>2?0:-1,_=[M,y,0,M+2/3,y,0,M+2/3,y+1,0,M,y,0,M+2/3,y+1,0,M,y+1,0];g.set(_,f*u*p);for(let w=0;w<u;w++){const b=h[w*2]*2-1,R=h[w*2+1]*2-1;p===0?Bi.set(1,R,b):p===1?Bi.set(-b,1,-R):p===2?Bi.set(-b,R,1):p===3?Bi.set(-1,R,-b):p===4?Bi.set(-b,-1,R):Bi.set(b,R,-1),Bi.toArray(x,(p*u+w)*f)}}const d=new Tt;d.setAttribute("position",new dn(g,f)),d.setAttribute("outputDirection",new dn(x,f)),t.push(new kt(d,null)),n>ms&&n--}return{lodMeshes:t,sizeLods:e}}function Pu(i,e,t){const n=new on(i,e,t);return n.texture.mapping=rr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function gs(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Tm(i,e,t){return new $t({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Em,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Zr(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Rm(i,e,t){return new $t({name:"SphericalGaussianBlur",defines:{SAMPLES:bm,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Zr(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Iu(){return new $t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zr(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Lu(){return new $t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Zr(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class Nu extends on{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Kc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wn(5,5,5),r=new $t({name:"CubemapFromEquirect",uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:Bn});r.uniforms.tEquirect.value=t;const a=new kt(s,r),o=t.minFilter;return t.minFilter===bi&&(t.minFilter=Qt),new lp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}function Cm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){const f=u.mapping;if(f===Ia||f===La)if(e.has(u)){const g=e.get(u).texture;return o(g,u.mapping)}else{const g=u.image;if(g&&g.height>0){const x=new Nu(g.height);return x.fromEquirectangularTexture(i,u),e.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){const f=u.mapping,g=f===Ia||f===La,x=f===Si||f===qi;if(g||x){let d=t.get(u);const p=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new gl(i)),d=g?n.fromEquirectangular(u,d):n.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,t.set(u,d),d.texture;if(d!==void 0)return d.texture;{const M=u.image;return g&&M&&M.height>0||x&&M&&l(M)?(n===null&&(n=new gl(i)),d=g?n.fromEquirectangular(u):n.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,t.set(u,d),u.addEventListener("dispose",h),d.texture):null}}}return u}function o(u,f){return f===Ia?u.mapping=Si:f===La&&(u.mapping=qi),u}function l(u){let f=0;const g=6;for(let x=0;x<g;x++)u[x]!==void 0&&f++;return f===g}function c(u){const f=u.target;f.removeEventListener("dispose",c);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){const f=u.target;f.removeEventListener("dispose",h);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function m(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function Pm(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Yi("WebGLRenderer: "+n+" extension not supported."),s}}}function Im(i,e,t,n){const s={},r=new WeakMap;function a(m){const u=m.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete s[u.id];const f=r.get(u);f&&(e.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(m,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function l(m){const u=m.attributes;for(const f in u)e.update(u[f],i.ARRAY_BUFFER)}function c(m){const u=[],f=m.index,g=m.attributes.position;let x=0;if(g===void 0)return;if(f!==null){const M=f.array;x=f.version;for(let y=0,_=M.length;y<_;y+=3){const w=M[y+0],b=M[y+1],R=M[y+2];u.push(w,b,b,R,R,w)}}else{const M=g.array;x=g.version;for(let y=0,_=M.length/3-1;y<_;y+=3){const w=y+0,b=y+1,R=y+2;u.push(w,b,b,R,R,w)}}const d=new(g.count>=65535?Nc:Lc)(u,1);d.version=x;const p=r.get(m);p&&e.remove(p),r.set(m,d)}function h(m){const u=r.get(m);if(u){const f=m.index;f!==null&&u.version<f.version&&c(m)}else c(m);return r.get(m)}return{get:o,update:l,getWireframeAttribute:h}}function Lm(i,e,t){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,u){i.drawElements(n,u,r,m*a),t.update(u,n,1)}function c(m,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,m*a,f),t.update(u,n,f))}function h(m,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,m,0,f);let x=0;for(let d=0;d<f;d++)x+=u[d];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Nm(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:xt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Dm(i,e,t){const n=new WeakMap,s=new Dt;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==m){let S=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let y=0;f===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=o.attributes.position.count*y,w=1;_>e.maxTextureSize&&(w=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const b=new Float32Array(_*w*4*m),R=new Sc(b,_,w,m);R.type=In,R.needsUpdate=!0;const v=y*4;for(let E=0;E<m;E++){const C=d[E],D=p[E],T=M[E],I=_*w*4*E;for(let P=0;P<C.count;P++){const F=P*v;f===!0&&(s.fromBufferAttribute(C,P),b[I+F+0]=s.x,b[I+F+1]=s.y,b[I+F+2]=s.z,b[I+F+3]=0),g===!0&&(s.fromBufferAttribute(D,P),b[I+F+4]=s.x,b[I+F+5]=s.y,b[I+F+6]=s.z,b[I+F+7]=0),x===!0&&(s.fromBufferAttribute(T,P),b[I+F+8]=s.x,b[I+F+9]=s.y,b[I+F+10]=s.z,b[I+F+11]=T.itemSize===4?s.w:1)}}u={count:m,texture:R,size:new pe(_,w)},n.set(o,u),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Um(i,e,t,n,s){let r=new WeakMap;function a(c){const h=s.render.frame,m=c.geometry,u=e.get(c,m);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const Fm={[wa]:"LINEAR_TONE_MAPPING",[Aa]:"REINHARD_TONE_MAPPING",[Ta]:"CINEON_TONE_MAPPING",[Rs]:"ACES_FILMIC_TONE_MAPPING",[Ca]:"AGX_TONE_MAPPING",[Pa]:"NEUTRAL_TONE_MAPPING",[Ra]:"CUSTOM_TONE_MAPPING"};function Om(i,e,t,n,s,r){const a=new on(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null;const c=new Tt;c.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Je([0,2,0,0,2,0],2));const h=new mu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new kt(c,h),u=new Zs(-1,1,1,-1,0,1);let f=null,g=null,x=!1,d,p=null,M=[],y=!1;this.setSize=function(_,w){a.setSize(_,w),o!==null&&o.setSize(_,w),l!==null&&l.setSize(_,w);for(let b=0;b<M.length;b++){const R=M[b];R.setSize&&R.setSize(_,w)}},this.setEffects=function(_){M=_,y=M.length>0&&M[0].isRenderPass===!0;const w=a.width,b=a.height;M.length>0&&o===null&&(o=new on(w,b,{type:hn,depthBuffer:!1,stencilBuffer:!1}),l=new on(w,b,{type:hn,depthBuffer:!1,stencilBuffer:!1}));for(let R=0;R<M.length;R++){const v=M[R];v.setSize&&v.setSize(w,b)}},this.begin=function(_,w){if(x||_.toneMapping===kn&&M.length===0)return!1;if(p=w,w!==null){const b=w.width,R=w.height;(a.width!==b||a.height!==R)&&this.setSize(b,R)}return y===!1&&_.setRenderTarget(a),d=_.toneMapping,_.toneMapping=kn,!0},this.hasRenderPass=function(){return y},this.end=function(_,w){_.toneMapping=d,x=!0;let b=a,R=o;for(let v=0;v<M.length;v++){const S=M[v];S.enabled!==!1&&(S.render(_,R,b,w),S.needsSwap!==!1&&(b=R,R=R===o?l:o))}if(f!==_.outputColorSpace||g!==_.toneMapping){f=_.outputColorSpace,g=_.toneMapping,h.defines={},mt.getTransfer(f)===St&&(h.defines.SRGB_TRANSFER="");const v=Fm[g];v&&(h.defines[v]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=b.texture,_.setRenderTarget(p),_.render(m,u),p=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}const Du=new an,xl=new Hs(1,1),Uu=new Sc,Fu=new sf,Ou=new Kc,Bu=[],ku=[],zu=new Float32Array(16),Gu=new Float32Array(9),Hu=new Float32Array(4);function xs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Bu[s];if(r===void 0&&(r=new Float32Array(s),Bu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Jr(i,e){let t=ku[e];t===void 0&&(t=new Int32Array(e),ku[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Bm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function km(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function zm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function Gm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function Hm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;Hu.set(n),i.uniformMatrix2fv(this.addr,!1,Hu),qt(t,n)}}function Vm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;Gu.set(n),i.uniformMatrix3fv(this.addr,!1,Gu),qt(t,n)}}function Wm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;zu.set(n),i.uniformMatrix4fv(this.addr,!1,zu),qt(t,n)}}function Xm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function qm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function Ym(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function $m(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function Km(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Zm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function Jm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function Qm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function jm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(xl.compareFunction=t.isReversedDepthBuffer()?bo:So,r=xl):r=Du,t.setTexture2D(e||r,s)}function eg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Fu,s)}function tg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Ou,s)}function ng(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Uu,s)}function ig(i){switch(i){case 5126:return Bm;case 35664:return km;case 35665:return zm;case 35666:return Gm;case 35674:return Hm;case 35675:return Vm;case 35676:return Wm;case 5124:case 35670:return Xm;case 35667:case 35671:return qm;case 35668:case 35672:return Ym;case 35669:case 35673:return $m;case 5125:return Km;case 36294:return Zm;case 36295:return Jm;case 36296:return Qm;case 35678:case 36198:case 36298:case 36306:case 35682:return jm;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return ng}}function sg(i,e){i.uniform1fv(this.addr,e)}function rg(i,e){const t=xs(e,this.size,2);i.uniform2fv(this.addr,t)}function ag(i,e){const t=xs(e,this.size,3);i.uniform3fv(this.addr,t)}function og(i,e){const t=xs(e,this.size,4);i.uniform4fv(this.addr,t)}function lg(i,e){const t=xs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function cg(i,e){const t=xs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ug(i,e){const t=xs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function hg(i,e){i.uniform1iv(this.addr,e)}function dg(i,e){i.uniform2iv(this.addr,e)}function fg(i,e){i.uniform3iv(this.addr,e)}function pg(i,e){i.uniform4iv(this.addr,e)}function mg(i,e){i.uniform1uiv(this.addr,e)}function gg(i,e){i.uniform2uiv(this.addr,e)}function xg(i,e){i.uniform3uiv(this.addr,e)}function vg(i,e){i.uniform4uiv(this.addr,e)}function _g(i,e,t){const n=this.cache,s=e.length,r=Jr(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=xl:a=Du;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Mg(i,e,t){const n=this.cache,s=e.length,r=Jr(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Fu,r[a])}function yg(i,e,t){const n=this.cache,s=e.length,r=Jr(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Ou,r[a])}function Sg(i,e,t){const n=this.cache,s=e.length,r=Jr(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Uu,r[a])}function bg(i){switch(i){case 5126:return sg;case 35664:return rg;case 35665:return ag;case 35666:return og;case 35674:return lg;case 35675:return cg;case 35676:return ug;case 5124:case 35670:return hg;case 35667:case 35671:return dg;case 35668:case 35672:return fg;case 35669:case 35673:return pg;case 5125:return mg;case 36294:return gg;case 36295:return xg;case 36296:return vg;case 35678:case 36198:case 36298:case 36306:case 35682:return _g;case 35679:case 36299:case 36307:return Mg;case 35680:case 36300:case 36308:case 36293:return yg;case 36289:case 36303:case 36311:case 36292:return Sg}}class Eg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ig(t.type)}}class wg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bg(t.type)}}class Ag{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const vl=/(\w+)(\])?(\[|\.)?/g;function Vu(i,e){i.seq.push(e),i.map[e.id]=e}function Tg(i,e,t){const n=i.name,s=n.length;for(vl.lastIndex=0;;){const r=vl.exec(n),a=vl.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Vu(t,c===void 0?new Eg(o,i,e):new wg(o,i,e));break}else{let m=t.map[o];m===void 0&&(m=new Ag(o),Vu(t,m)),t=m}}}class Qr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Tg(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Wu(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Rg=37297;let Cg=0;function Pg(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Xu=new at;function Ig(i){mt._getMatrix(Xu,mt.workingColorSpace,i);const e=`mat3( ${Xu.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case pr:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function qu(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Pg(i.getShaderSource(e),o)}else return r}function Lg(i,e){const t=Ig(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const Ng={[wa]:"Linear",[Aa]:"Reinhard",[Ta]:"Cineon",[Rs]:"ACESFilmic",[Ca]:"AgX",[Pa]:"Neutral",[Ra]:"Custom"};function Dg(i,e){const t=Ng[e];return t===void 0?(it("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const jr=new N;function Ug(){mt.getLuminanceCoefficients(jr);const i=jr.x.toFixed(4),e=jr.y.toFixed(4),t=jr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qs).join(`
`)}function Og(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Bg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Qs(i){return i!==""}function Yu(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $u(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const kg=/^[ \t]*#include +<([\w\d./]+)>/gm;function _l(i){return i.replace(kg,Gg)}const zg=new Map;function Gg(i,e){let t=ut[e];if(t===void 0){const n=zg.get(e);if(n!==void 0)t=ut[n],it('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return _l(t)}const Hg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ku(i){return i.replace(Hg,Vg)}function Vg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const Wg={[sr]:"SHADOWMAP_TYPE_PCF",[ws]:"SHADOWMAP_TYPE_VSM"};function Xg(i){return Wg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const qg={[Si]:"ENVMAP_TYPE_CUBE",[qi]:"ENVMAP_TYPE_CUBE",[rr]:"ENVMAP_TYPE_CUBE_UV"};function Yg(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":qg[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const $g={[qi]:"ENVMAP_MODE_REFRACTION"};function Kg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":$g[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Zg={[ac]:"ENVMAP_BLENDING_MULTIPLY",[_d]:"ENVMAP_BLENDING_MIX",[Md]:"ENVMAP_BLENDING_ADD"};function Jg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Zg[i.combine]||"ENVMAP_BLENDING_NONE"}function Qg(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function jg(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Xg(t),c=Yg(t),h=Kg(t),m=Jg(t),u=Qg(t),f=Fg(t),g=Og(r),x=s.createProgram();let d,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Qs).join(`
`),d.length>0&&(d+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Qs).join(`
`),p.length>0&&(p+=`
`)):(d=[Zu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qs).join(`
`),p=[Zu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+m:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==kn?"#define TONE_MAPPING":"",t.toneMapping!==kn?ut.tonemapping_pars_fragment:"",t.toneMapping!==kn?Dg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,Lg("linearToOutputTexel",t.outputColorSpace),Ug(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qs).join(`
`)),a=_l(a),a=Yu(a,t),a=$u(a,t),o=_l(o),o=Yu(o,t),o=$u(o,t),a=Ku(a),o=Ku(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,d=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,p=["#define varying in",t.glslVersion===pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=M+d+a,_=M+p+o,w=Wu(s,s.VERTEX_SHADER,y),b=Wu(s,s.FRAGMENT_SHADER,_);s.attachShader(x,w),s.attachShader(x,b),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(C){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(x)||"",T=s.getShaderInfoLog(w)||"",I=s.getShaderInfoLog(b)||"",P=D.trim(),F=T.trim(),H=I.trim();let U=!0,B=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,w,b);else{const k=qu(s,w,"vertex"),z=qu(s,b,"fragment");xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+k+`
`+z)}else P!==""?it("WebGLProgram: Program Info Log:",P):(F===""||H==="")&&(B=!1);B&&(C.diagnostics={runnable:U,programLog:P,vertexShader:{log:F,prefix:d},fragmentShader:{log:H,prefix:p}})}s.deleteShader(w),s.deleteShader(b),v=new Qr(s,x),S=Bg(s,x)}let v;this.getUniforms=function(){return v===void 0&&R(this),v};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(x,Rg)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Cg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=b,this}let e1=0;class t1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new n1(e),t.set(e,n)),n}}class n1{constructor(e){this.id=e1++,this.code=e,this.usedTimes=0}}function i1(i){return i===wi||i===hr||i===dr}function s1(i,e,t,n,s,r){const a=new Po,o=new t1,l=new Set,c=[],h=new Map,m=n.logarithmicDepthBuffer;let u=n.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return l.add(v),v===0?"uv":`uv${v}`}function x(v,S,E,C,D,T){const I=C.fog,P=D.geometry,F=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,U=e.get(v.envMap||F,H),B=U&&U.mapping===rr?U.image.height:null,k=f[v.type];v.precision!==null&&(u=n.getMaxPrecision(v.precision),u!==v.precision&&it("WebGLProgram.getParameters:",v.precision,"not supported, using",u,"instead."));const z=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,Q=z!==void 0?z.length:0;let ae=0;P.morphAttributes.position!==void 0&&(ae=1),P.morphAttributes.normal!==void 0&&(ae=2),P.morphAttributes.color!==void 0&&(ae=3);let be,we,ze,q;if(k){const st=Xn[k];be=st.vertexShader,we=st.fragmentShader}else{be=v.vertexShader,we=v.fragmentShader;const st=o.getVertexShaderStage(v),yt=o.getFragmentShaderStage(v);o.update(v,st,yt),ze=st.id,q=yt.id}const le=i.getRenderTarget(),me=i.state.buffers.depth.getReversed(),Ie=D.isInstancedMesh===!0,Ee=D.isBatchedMesh===!0,de=!!v.map,Ae=!!v.matcap,J=!!U,j=!!v.aoMap,ge=!!v.lightMap,G=!!v.bumpMap&&v.wireframe===!1,_e=!!v.normalMap,Ue=!!v.displacementMap,Be=!!v.emissiveMap,Ke=!!v.metalnessMap,qe=!!v.roughnessMap,W=v.anisotropy>0,nt=v.clearcoat>0,je=v.dispersion>0,O=v.retroreflectivity>0,A=v.iridescence>0,K=v.sheen>0,ie=v.transmission>0,ce=W&&!!v.anisotropyMap,Me=nt&&!!v.clearcoatMap,Te=nt&&!!v.clearcoatNormalMap,fe=nt&&!!v.clearcoatRoughnessMap,X=A&&!!v.iridescenceMap,he=A&&!!v.iridescenceThicknessMap,$=K&&!!v.sheenColorMap,ee=K&&!!v.sheenRoughnessMap,te=!!v.specularMap,xe=!!v.specularColorMap,ve=!!v.specularIntensityMap,Le=ie&&!!v.transmissionMap,V=ie&&!!v.thicknessMap,ye=!!v.gradientMap,oe=!!v.alphaMap,Re=v.alphaTest>0,Z=!!v.alphaHash,ne=!!v.extensions;let Pe=kn;v.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Pe=i.toneMapping);const Ne={shaderID:k,shaderType:v.type,shaderName:v.name,vertexShader:be,fragmentShader:we,defines:v.defines,customVertexShaderID:ze,customFragmentShaderID:q,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:u,batching:Ee,batchingColor:Ee&&D._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&D.instanceColor!==null,instancingMorph:Ie&&D.morphTexture!==null,outputColorSpace:le===null?i.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:de,matcap:Ae,envMap:J,envMapMode:J&&U.mapping,envMapCubeUVHeight:B,aoMap:j,lightMap:ge,bumpMap:G,normalMap:_e,displacementMap:Ue,emissiveMap:Be,normalMapObjectSpace:_e&&v.normalMapType===bd,normalMapTangentSpace:_e&&v.normalMapType===Mo,packedNormalMap:_e&&v.normalMapType===Mo&&i1(v.normalMap.format),metalnessMap:Ke,roughnessMap:qe,anisotropy:W,anisotropyMap:ce,clearcoat:nt,clearcoatMap:Me,clearcoatNormalMap:Te,clearcoatRoughnessMap:fe,dispersion:je,retroreflection:O,iridescence:A,iridescenceMap:X,iridescenceThicknessMap:he,sheen:K,sheenColorMap:$,sheenRoughnessMap:ee,specularMap:te,specularColorMap:xe,specularIntensityMap:ve,transmission:ie,transmissionMap:Le,thicknessMap:V,gradientMap:ye,opaque:v.transparent===!1&&v.blending===As&&v.alphaToCoverage===!1,alphaMap:oe,alphaTest:Re,alphaHash:Z,combine:v.combine,mapUv:de&&g(v.map.channel),aoMapUv:j&&g(v.aoMap.channel),lightMapUv:ge&&g(v.lightMap.channel),bumpMapUv:G&&g(v.bumpMap.channel),normalMapUv:_e&&g(v.normalMap.channel),displacementMapUv:Ue&&g(v.displacementMap.channel),emissiveMapUv:Be&&g(v.emissiveMap.channel),metalnessMapUv:Ke&&g(v.metalnessMap.channel),roughnessMapUv:qe&&g(v.roughnessMap.channel),anisotropyMapUv:ce&&g(v.anisotropyMap.channel),clearcoatMapUv:Me&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:Te&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:X&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:he&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:$&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:ee&&g(v.sheenRoughnessMap.channel),specularMapUv:te&&g(v.specularMap.channel),specularColorMapUv:xe&&g(v.specularColorMap.channel),specularIntensityMapUv:ve&&g(v.specularIntensityMap.channel),transmissionMapUv:Le&&g(v.transmissionMap.channel),thicknessMapUv:V&&g(v.thicknessMap.channel),alphaMapUv:oe&&g(v.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(_e||W),vertexNormals:!!P.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!P.attributes.uv&&(de||oe),fog:!!I,useFog:v.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||P.attributes.normal===void 0&&_e===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:me,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:ae,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:T.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:Pe,decodeVideoTexture:de&&v.map.isVideoTexture===!0&&mt.getTransfer(v.map.colorSpace)===St,decodeVideoTextureEmissive:Be&&v.emissiveMap.isVideoTexture===!0&&mt.getTransfer(v.emissiveMap.colorSpace)===St,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ft,flipSided:v.side===sn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ne&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&v.extensions.multiDraw===!0||Ee)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ne.vertexUv1s=l.has(1),Ne.vertexUv2s=l.has(2),Ne.vertexUv3s=l.has(3),l.clear(),Ne}function d(v){const S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(const E in v.defines)S.push(E),S.push(v.defines[E]);return v.isRawShaderMaterial===!1&&(p(S,v),M(S,v),S.push(i.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function p(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapCubeUVHeight),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.morphAttributeCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function M(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){const S=f[v.type];let E;if(S){const C=Xn[S];E=Ks.clone(C.uniforms)}else E=v.uniforms;return E}function _(v,S){let E=h.get(S);return E!==void 0?++E.usedTimes:(E=new jg(i,S,v,s),c.push(E),h.set(S,E)),E}function w(v){if(--v.usedTimes===0){const S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function b(v){o.remove(v)}function R(){o.dispose()}return{getParameters:x,getProgramCacheKey:d,getUniforms:y,acquireProgram:_,releaseProgram:w,releaseShaderCache:b,programs:c,dispose:R}}function r1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function a1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Ju(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Qu(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,x,d,p){let M=i[e];return M===void 0?(M={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:d,group:p},i[e]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=g,M.materialVariant=a(u),M.groupOrder=x,M.renderOrder=u.renderOrder,M.z=d,M.group=p),e++,M}function l(u,f,g,x,d,p,M){M.reversedDepth===!0&&(d=-d);const y=o(u,f,g,x,d,p);g.transmission>0?n.push(y):g.transparent===!0?s.push(y):t.push(y)}function c(u,f,g,x,d,p){const M=o(u,f,g,x,d,p);g.transmission>0?n.unshift(M):g.transparent===!0?s.unshift(M):t.unshift(M)}function h(u,f){t.length>1&&t.sort(u||a1),n.length>1&&n.sort(f||Ju),s.length>1&&s.sort(f||Ju)}function m(){for(let u=e,f=i.length;u<f;u++){const g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:m,sort:h}}function o1(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Qu,i.set(n,[a])):s>=r.length?(a=new Qu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function l1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Ge};break;case"SpotLight":t={position:new N,direction:new N,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function c1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let u1=0;function h1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function d1(i){const e=new l1,t=c1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);const s=new N,r=new vt,a=new vt;function o(c){let h=0,m=0,u=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let f=0,g=0,x=0,d=0,p=0,M=0,y=0,_=0,w=0,b=0,R=0,v=0,S=0,E=0;c.sort(h1);for(let D=0,T=c.length;D<T;D++){const I=c[D],P=I.color,F=I.intensity,H=I.distance;let U=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===wi?U=I.shadow.map.texture:U=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=P.r*F,m+=P.g*F,u+=P.b*F;else if(I.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(I.sh.coefficients[B],F);E++}else if(I.isSunLight){const B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const k=I.shadow,z=t.get(I);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[g]=z,n.sunShadowMap[g]=U;const Q=k.getViewportCount();for(let ae=0;ae<Q;ae++)n.sunShadowMatrix[x+ae]=k.getMatrix(ae),n.sunShadowCascade[x+ae]=k._cascadeData[ae];x+=Q,g++}n.sun[f]=B,f++}else if(I.isDirectionalLight){const B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const k=I.shadow,z=t.get(I);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize=k.mapSize,n.directionalShadow[d]=z,n.directionalShadowMap[d]=U,n.directionalShadowMatrix[d]=I.shadow.matrix,w++}n.directional[d]=B,d++}else if(I.isSpotLight){const B=e.get(I);B.position.setFromMatrixPosition(I.matrixWorld),B.color.copy(P).multiplyScalar(F),B.distance=H,B.coneCos=Math.cos(I.angle),B.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),B.decay=I.decay,n.spot[M]=B;const k=I.shadow;if(I.map&&(n.spotLightMap[v]=I.map,v++,k.updateMatrices(I),I.castShadow&&S++),n.spotLightMatrix[M]=k.matrix,I.castShadow){const z=t.get(I);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize=k.mapSize,n.spotShadow[M]=z,n.spotShadowMap[M]=U,R++}M++}else if(I.isRectAreaLight){const B=e.get(I);B.color.copy(P).multiplyScalar(F),B.halfWidth.set(I.width*.5,0,0),B.halfHeight.set(0,I.height*.5,0),n.rectArea[y]=B,y++}else if(I.isPointLight){const B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),B.distance=I.distance,B.decay=I.decay,I.castShadow){const k=I.shadow,z=t.get(I);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize=k.mapSize,z.shadowCameraNear=k.camera.near,z.shadowCameraFar=k.camera.far,n.pointShadow[p]=z,n.pointShadowMap[p]=U,n.pointShadowMatrix[p]=I.shadow.matrix,b++}n.point[p]=B,p++}else if(I.isHemisphereLight){const B=e.get(I);B.skyColor.copy(I.color).multiplyScalar(F),B.groundColor.copy(I.groundColor).multiplyScalar(F),n.hemi[_]=B,_++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=m,n.ambient[2]=u;const C=n.hash;(C.sunLength!==f||C.directionalLength!==d||C.pointLength!==p||C.spotLength!==M||C.rectAreaLength!==y||C.hemiLength!==_||C.numSunShadows!==g||C.numDirectionalShadows!==w||C.numPointShadows!==b||C.numSpotShadows!==R||C.numSpotMaps!==v||C.numLightProbes!==E)&&(n.sun.length=f,n.directional.length=d,n.spot.length=M,n.rectArea.length=y,n.point.length=p,n.hemi.length=_,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=R,n.spotShadowMap.length=R,n.spotLightMatrix.length=R+v-S,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,C.sunLength=f,C.directionalLength=d,C.pointLength=p,C.spotLength=M,C.rectAreaLength=y,C.hemiLength=_,C.numSunShadows=g,C.numDirectionalShadows=w,C.numPointShadows=b,C.numSpotShadows=R,C.numSpotMaps=v,C.numLightProbes=E,n.version=u1++)}function l(c,h){let m=0,u=0,f=0,g=0,x=0,d=0;const p=h.matrixWorldInverse;for(let M=0,y=c.length;M<y;M++){const _=c[M];if(_.isSunLight){const w=n.sun[m];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(p),m++}else if(_.isDirectionalLight){const w=n.directional[u];w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),u++}else if(_.isSpotLight){const w=n.spot[g];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),g++}else if(_.isRectAreaLight){const w=n.rectArea[x];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(_.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){const w=n.point[f];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(p),f++}else if(_.isHemisphereLight){const w=n.hemi[d];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(p),d++}}}return{setup:o,setupView:l,state:n}}function ju(i){const e=new d1(i),t=[],n=[],s=[];function r(u){m.camera=u,t.length=0,n.length=0,s.length=0}function a(u){t.push(u)}function o(u){n.push(u)}function l(u){s.push(u)}function c(){e.setup(t)}function h(u){e.setupView(t,u)}const m={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:m,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function f1(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new ju(i),e.set(s,[o])):r>=a.length?(o=new ju(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const p1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m1=`uniform sampler2D shadow_pass;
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
}`,g1=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],x1=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],eh=new vt,js=new N,Ml=new N;function v1(i,e,t){let n=new Ko;const s=new pe,r=new pe,a=new Dt,o=new sp,l=new rp,c={},h=t.maxTextureSize,m={[hi]:sn,[sn]:hi,[Ft]:Ft},u=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:p1,fragmentShader:m1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new Tt;g.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new kt(g,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sr;let p=this.type;this.render=function(b,R,v){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||b.length===0)return;this.type===ed&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sr);const S=i.getRenderTarget(),E=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Bn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const T=p!==this.type;T&&R.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(P=>P.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,P=b.length;I<P;I++){const F=b[I],H=F.shadow;if(H===void 0){it("WebGLShadowMap:",F,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const U=H.getFrameExtents();s.multiply(U),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/U.x),s.x=r.x*U.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/U.y),s.y=r.y*U.y,H.mapSize.y=r.y));const B=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=B,H.map===null||T===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===ws){if(F.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new on(s.x,s.y,{format:wi,type:hn,minFilter:Qt,magFilter:Qt,generateMipmaps:!1}),H.map.texture.name=F.name+".shadowMap",H.map.depthTexture=new Hs(s.x,s.y,In),H.map.depthTexture.name=F.name+".shadowMapDepth",H.map.depthTexture.format=ii,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Kt,H.map.depthTexture.magFilter=Kt}else F.isPointLight?(H.map=new Nu(s.x),H.map.depthTexture=new bf(s.x,zn)):(H.map=new on(s.x,s.y),H.map.depthTexture=new Hs(s.x,s.y,zn)),H.map.depthTexture.name=F.name+".shadowMap",H.map.depthTexture.format=ii,this.type===sr?(H.map.depthTexture.compareFunction=B?bo:So,H.map.depthTexture.minFilter=Qt,H.map.depthTexture.magFilter=Qt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Kt,H.map.depthTexture.magFilter=Kt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);const k=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();F.isPointLight!==!0&&H.updateMatrices(F,v);for(let z=0;z<k;z++){const Q=H.getCamera(z);if(F.isPointLight){const ae=H.camera,be=H.matrix,we=F.distance||ae.far;we!==ae.far&&(ae.far=we,ae.updateProjectionMatrix()),js.setFromMatrixPosition(F.matrixWorld),ae.position.copy(js),Ml.copy(ae.position),Ml.add(g1[z]),ae.up.copy(x1[z]),ae.lookAt(Ml),ae.updateMatrixWorld(),be.makeTranslation(-js.x,-js.y,-js.z),eh.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),H._frustum.setFromProjectionMatrix(eh,ae.coordinateSystem,ae.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,z),i.clear();else{z===0&&(i.setRenderTarget(H.map),i.clear());const ae=H.getViewport(z);a.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),D.viewport(a)}n=H.getFrustum(z),_(R,v,Q,F,this.type)}H.isPointLightShadow!==!0&&this.type===ws&&M(H,v),H.needsUpdate=!1}p=this.type,d.needsUpdate=!1,i.setRenderTarget(S,E,C)};function M(b,R){const v=e.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new on(s.x,s.y,{format:wi,type:hn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(R,null,v,u,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(R,null,v,f,x,null)}function y(b,R,v,S){let E=null;const C=v.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)E=C;else if(E=v.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const D=E.uuid,T=R.uuid;let I=c[D];I===void 0&&(I={},c[D]=I);let P=I[T];P===void 0&&(P=E.clone(),I[T]=P,R.addEventListener("dispose",w)),E=P}if(E.visible=R.visible,E.wireframe=R.wireframe,S===ws?E.side=R.shadowSide!==null?R.shadowSide:R.side:E.side=R.shadowSide!==null?R.shadowSide:m[R.side],E.alphaMap=R.alphaMap,E.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,E.map=R.map,E.clipShadows=R.clipShadows,E.clippingPlanes=R.clippingPlanes,E.clipIntersection=R.clipIntersection,E.displacementMap=R.displacementMap,E.displacementScale=R.displacementScale,E.displacementBias=R.displacementBias,E.wireframeLinewidth=R.wireframeLinewidth,E.linewidth=R.linewidth,v.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const D=i.properties.get(E);D.light=v}return E}function _(b,R,v,S,E){if(b.visible===!1)return;if(b.layers.test(R.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&E===ws)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,b.matrixWorld);const T=e.update(b),I=b.material;if(Array.isArray(I)){const P=T.groups;for(let F=0,H=P.length;F<H;F++){const U=P[F],B=I[U.materialIndex];if(B&&B.visible){const k=y(b,B,S,E);b.onBeforeShadow(i,b,R,v,T,k,U),i.renderBufferDirect(v,null,T,k,b,U),b.onAfterShadow(i,b,R,v,T,k,U)}}}else if(I.visible){const P=y(b,I,S,E);b.onBeforeShadow(i,b,R,v,T,P,null),i.renderBufferDirect(v,null,T,P,b,null),b.onAfterShadow(i,b,R,v,T,P,null)}}const D=b.children;for(let T=0,I=D.length;T<I;T++)_(D[T],R,v,S,E)}function w(b){b.target.removeEventListener("dispose",w);for(const v in c){const S=c[v],E=b.target.uuid;E in S&&(S[E].dispose(),delete S[E])}}}function _1(i,e){function t(){let V=!1;const ye=new Dt;let oe=null;const Re=new Dt(0,0,0,0);return{setMask:function(Z){oe!==Z&&!V&&(i.colorMask(Z,Z,Z,Z),oe=Z)},setLocked:function(Z){V=Z},setClear:function(Z,ne,Pe,Ne,st){st===!0&&(Z*=Ne,ne*=Ne,Pe*=Ne),ye.set(Z,ne,Pe,Ne),Re.equals(ye)===!1&&(i.clearColor(Z,ne,Pe,Ne),Re.copy(ye))},reset:function(){V=!1,oe=null,Re.set(-1,0,0,0)}}}function n(){let V=!1,ye=!1,oe=null,Re=null,Z=null;return{setReversed:function(ne){if(ye!==ne){const Pe=e.get("EXT_clip_control");ne?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),ye=ne;const Ne=Z;Z=null,this.setClear(Ne)}},getReversed:function(){return ye},setTest:function(ne){ne?le(i.DEPTH_TEST):me(i.DEPTH_TEST)},setMask:function(ne){oe!==ne&&!V&&(i.depthMask(ne),oe=ne)},setFunc:function(ne){if(ye&&(ne=Ud[ne]),Re!==ne){switch(ne){case va:i.depthFunc(i.NEVER);break;case _a:i.depthFunc(i.ALWAYS);break;case Ma:i.depthFunc(i.LESS);break;case Ts:i.depthFunc(i.LEQUAL);break;case ya:i.depthFunc(i.EQUAL);break;case Sa:i.depthFunc(i.GEQUAL);break;case ba:i.depthFunc(i.GREATER);break;case Ea:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=ne}},setLocked:function(ne){V=ne},setClear:function(ne){Z!==ne&&(Z=ne,ye&&(ne=1-ne),i.clearDepth(ne))},reset:function(){V=!1,oe=null,Re=null,Z=null,ye=!1}}}function s(){let V=!1,ye=null,oe=null,Re=null,Z=null,ne=null,Pe=null,Ne=null,st=null;return{setTest:function(yt){V||(yt?le(i.STENCIL_TEST):me(i.STENCIL_TEST))},setMask:function(yt){ye!==yt&&!V&&(i.stencilMask(yt),ye=yt)},setFunc:function(yt,bn,ei){(oe!==yt||Re!==bn||Z!==ei)&&(i.stencilFunc(yt,bn,ei),oe=yt,Re=bn,Z=ei)},setOp:function(yt,bn,ei){(ne!==yt||Pe!==bn||Ne!==ei)&&(i.stencilOp(yt,bn,ei),ne=yt,Pe=bn,Ne=ei)},setLocked:function(yt){V=yt},setClear:function(yt){st!==yt&&(i.clearStencil(yt),st=yt)},reset:function(){V=!1,ye=null,oe=null,Re=null,Z=null,ne=null,Pe=null,Ne=null,st=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},m={},u={},f=new WeakMap,g=[],x=null,d=!1,p=null,M=null,y=null,_=null,w=null,b=null,R=null,v=new Ge(0,0,0),S=0,E=!1,C=null,D=null,T=null,I=null,P=null;const F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,U=0;const B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(B)[1]),H=U>=1):B.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),H=U>=2);let k=null,z={};const Q=i.getParameter(i.SCISSOR_BOX),ae=i.getParameter(i.VIEWPORT),be=new Dt().fromArray(Q),we=new Dt().fromArray(ae);function ze(V,ye,oe,Re){const Z=new Uint8Array(4),ne=i.createTexture();i.bindTexture(V,ne),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<oe;Pe++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(ye,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,Z):i.texImage2D(ye+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Z);return ne}const q={};q[i.TEXTURE_2D]=ze(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=ze(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=ze(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=ze(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(i.DEPTH_TEST),a.setFunc(Ts),G(!1),_e(tc),le(i.CULL_FACE),j(Bn);function le(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function me(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function Ie(V,ye){return u[V]!==ye?(i.bindFramebuffer(V,ye),u[V]=ye,V===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ye),V===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ye),!0):!1}function Ee(V,ye){let oe=g,Re=!1;if(V){oe=f.get(ye),oe===void 0&&(oe=[],f.set(ye,oe));const Z=V.textures;if(oe.length!==Z.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let ne=0,Pe=Z.length;ne<Pe;ne++)oe[ne]=i.COLOR_ATTACHMENT0+ne;oe.length=Z.length,Re=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,Re=!0);Re&&i.drawBuffers(oe)}function de(V){return x!==V?(i.useProgram(V),x=V,!0):!1}const Ae={[Xi]:i.FUNC_ADD,[nd]:i.FUNC_SUBTRACT,[id]:i.FUNC_REVERSE_SUBTRACT};Ae[sd]=i.MIN,Ae[rd]=i.MAX;const J={[ad]:i.ZERO,[od]:i.ONE,[ld]:i.SRC_COLOR,[sc]:i.SRC_ALPHA,[pd]:i.SRC_ALPHA_SATURATE,[dd]:i.DST_COLOR,[ud]:i.DST_ALPHA,[cd]:i.ONE_MINUS_SRC_COLOR,[rc]:i.ONE_MINUS_SRC_ALPHA,[fd]:i.ONE_MINUS_DST_COLOR,[hd]:i.ONE_MINUS_DST_ALPHA,[md]:i.CONSTANT_COLOR,[gd]:i.ONE_MINUS_CONSTANT_COLOR,[xd]:i.CONSTANT_ALPHA,[vd]:i.ONE_MINUS_CONSTANT_ALPHA};function j(V,ye,oe,Re,Z,ne,Pe,Ne,st,yt){if(V===Bn){d===!0&&(me(i.BLEND),d=!1);return}if(d===!1&&(le(i.BLEND),d=!0),V!==td){if(V!==p||yt!==E){if((M!==Xi||w!==Xi)&&(i.blendEquation(i.FUNC_ADD),M=Xi,w=Xi),yt)switch(V){case As:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gn:i.blendFunc(i.ONE,i.ONE);break;case nc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ic:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:xt("WebGLState: Invalid blending: ",V);break}else switch(V){case As:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nc:xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ic:xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xt("WebGLState: Invalid blending: ",V);break}y=null,_=null,b=null,R=null,v.set(0,0,0),S=0,p=V,E=yt}return}Z=Z||ye,ne=ne||oe,Pe=Pe||Re,(ye!==M||Z!==w)&&(i.blendEquationSeparate(Ae[ye],Ae[Z]),M=ye,w=Z),(oe!==y||Re!==_||ne!==b||Pe!==R)&&(i.blendFuncSeparate(J[oe],J[Re],J[ne],J[Pe]),y=oe,_=Re,b=ne,R=Pe),(Ne.equals(v)===!1||st!==S)&&(i.blendColor(Ne.r,Ne.g,Ne.b,st),v.copy(Ne),S=st),p=V,E=!1}function ge(V,ye){V.side===Ft?me(i.CULL_FACE):le(i.CULL_FACE);let oe=V.side===sn;ye&&(oe=!oe),G(oe),V.blending===As&&V.transparent===!1?j(Bn):j(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);const Re=V.stencilWrite;o.setTest(Re),Re&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Be(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):me(i.SAMPLE_ALPHA_TO_COVERAGE)}function G(V){C!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),C=V)}function _e(V){V!==Qh?(le(i.CULL_FACE),V!==D&&(V===tc?i.cullFace(i.BACK):V===jh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):me(i.CULL_FACE),D=V}function Ue(V){V!==T&&(H&&i.lineWidth(V),T=V)}function Be(V,ye,oe){V?(le(i.POLYGON_OFFSET_FILL),(I!==ye||P!==oe)&&(I=ye,P=oe,a.getReversed()&&(ye=-ye),i.polygonOffset(ye,oe))):me(i.POLYGON_OFFSET_FILL)}function Ke(V){V?le(i.SCISSOR_TEST):me(i.SCISSOR_TEST)}function qe(V){V===void 0&&(V=i.TEXTURE0+F-1),k!==V&&(i.activeTexture(V),k=V)}function W(V,ye,oe){oe===void 0&&(k===null?oe=i.TEXTURE0+F-1:oe=k);let Re=z[oe];Re===void 0&&(Re={type:void 0,texture:void 0},z[oe]=Re),(Re.type!==V||Re.texture!==ye)&&(k!==oe&&(i.activeTexture(oe),k=oe),i.bindTexture(V,ye||q[V]),Re.type=V,Re.texture=ye)}function nt(){const V=z[k];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function je(){try{i.compressedTexImage2D(...arguments)}catch(V){xt("WebGLState:",V)}}function O(){try{i.compressedTexImage3D(...arguments)}catch(V){xt("WebGLState:",V)}}function A(){try{i.texSubImage2D(...arguments)}catch(V){xt("WebGLState:",V)}}function K(){try{i.texSubImage3D(...arguments)}catch(V){xt("WebGLState:",V)}}function ie(){try{i.compressedTexSubImage2D(...arguments)}catch(V){xt("WebGLState:",V)}}function ce(){try{i.compressedTexSubImage3D(...arguments)}catch(V){xt("WebGLState:",V)}}function Me(){try{i.texStorage2D(...arguments)}catch(V){xt("WebGLState:",V)}}function Te(){try{i.texStorage3D(...arguments)}catch(V){xt("WebGLState:",V)}}function fe(){try{i.texImage2D(...arguments)}catch(V){xt("WebGLState:",V)}}function X(){try{i.texImage3D(...arguments)}catch(V){xt("WebGLState:",V)}}function he(V){return m[V]!==void 0?m[V]:i.getParameter(V)}function $(V,ye){m[V]!==ye&&(i.pixelStorei(V,ye),m[V]=ye)}function ee(V){be.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),be.copy(V))}function te(V){we.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),we.copy(V))}function xe(V,ye){let oe=c.get(ye);oe===void 0&&(oe=new WeakMap,c.set(ye,oe));let Re=oe.get(V);Re===void 0&&(Re=i.getUniformBlockIndex(ye,V.name),oe.set(V,Re))}function ve(V,ye){const Re=c.get(ye).get(V);l.get(ye)!==Re&&(i.uniformBlockBinding(ye,Re,V.__bindingPointIndex),l.set(ye,Re))}function Le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},m={},k=null,z={},u={},f=new WeakMap,g=[],x=null,d=!1,p=null,M=null,y=null,_=null,w=null,b=null,R=null,v=new Ge(0,0,0),S=0,E=!1,C=null,D=null,T=null,I=null,P=null,be.set(0,0,i.canvas.width,i.canvas.height),we.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:le,disable:me,bindFramebuffer:Ie,drawBuffers:Ee,useProgram:de,setBlending:j,setMaterial:ge,setFlipSided:G,setCullFace:_e,setLineWidth:Ue,setPolygonOffset:Be,setScissorTest:Ke,activeTexture:qe,bindTexture:W,unbindTexture:nt,compressedTexImage2D:je,compressedTexImage3D:O,texImage2D:fe,texImage3D:X,pixelStorei:$,getParameter:he,updateUBOMapping:xe,uniformBlockBinding:ve,texStorage2D:Me,texStorage3D:Te,texSubImage2D:A,texSubImage3D:K,compressedTexSubImage2D:ie,compressedTexSubImage3D:ce,scissor:ee,viewport:te,reset:Le}}function M1(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pe,h=new WeakMap,m=new Set;let u;const f=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(O,A){return g?new OffscreenCanvas(O,A):mr("canvas")}function d(O,A,K){let ie=1;const ce=je(O);if((ce.width>K||ce.height>K)&&(ie=K/Math.max(ce.width,ce.height)),ie<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const Me=Math.floor(ie*ce.width),Te=Math.floor(ie*ce.height);u===void 0&&(u=x(Me,Te));const fe=A?x(Me,Te):u;return fe.width=Me,fe.height=Te,fe.getContext("2d").drawImage(O,0,0,Me,Te),it("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+Me+"x"+Te+")."),fe}else return"data"in O&&it("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),O;return O}function p(O){return O.generateMipmaps}function M(O){i.generateMipmap(O)}function y(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(O,A,K,ie,ce,Me=!1){if(O!==null){if(i[O]!==void 0)return i[O];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let Te;ie&&(Te=e.get("EXT_texture_norm16"),Te||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let fe=A;if(A===i.RED&&(K===i.FLOAT&&(fe=i.R32F),K===i.HALF_FLOAT&&(fe=i.R16F),K===i.UNSIGNED_BYTE&&(fe=i.R8),K===i.UNSIGNED_SHORT&&Te&&(fe=Te.R16_EXT),K===i.SHORT&&Te&&(fe=Te.R16_SNORM_EXT)),A===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(fe=i.R8UI),K===i.UNSIGNED_SHORT&&(fe=i.R16UI),K===i.UNSIGNED_INT&&(fe=i.R32UI),K===i.BYTE&&(fe=i.R8I),K===i.SHORT&&(fe=i.R16I),K===i.INT&&(fe=i.R32I)),A===i.RG&&(K===i.FLOAT&&(fe=i.RG32F),K===i.HALF_FLOAT&&(fe=i.RG16F),K===i.UNSIGNED_BYTE&&(fe=i.RG8),K===i.UNSIGNED_SHORT&&Te&&(fe=Te.RG16_EXT),K===i.SHORT&&Te&&(fe=Te.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(fe=i.RG8UI),K===i.UNSIGNED_SHORT&&(fe=i.RG16UI),K===i.UNSIGNED_INT&&(fe=i.RG32UI),K===i.BYTE&&(fe=i.RG8I),K===i.SHORT&&(fe=i.RG16I),K===i.INT&&(fe=i.RG32I)),A===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(fe=i.RGB8UI),K===i.UNSIGNED_SHORT&&(fe=i.RGB16UI),K===i.UNSIGNED_INT&&(fe=i.RGB32UI),K===i.BYTE&&(fe=i.RGB8I),K===i.SHORT&&(fe=i.RGB16I),K===i.INT&&(fe=i.RGB32I)),A===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(fe=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(fe=i.RGBA16UI),K===i.UNSIGNED_INT&&(fe=i.RGBA32UI),K===i.BYTE&&(fe=i.RGBA8I),K===i.SHORT&&(fe=i.RGBA16I),K===i.INT&&(fe=i.RGBA32I)),A===i.RGB&&(K===i.UNSIGNED_SHORT&&Te&&(fe=Te.RGB16_EXT),K===i.SHORT&&Te&&(fe=Te.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(fe=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(fe=i.R11F_G11F_B10F)),A===i.RGBA){const X=Me?pr:mt.getTransfer(ce);K===i.FLOAT&&(fe=i.RGBA32F),K===i.HALF_FLOAT&&(fe=i.RGBA16F),K===i.UNSIGNED_BYTE&&(fe=X===St?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&Te&&(fe=Te.RGBA16_EXT),K===i.SHORT&&Te&&(fe=Te.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(fe=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(fe=i.RGB5_A1)}return(fe===i.R16F||fe===i.R32F||fe===i.RG16F||fe===i.RG32F||fe===i.RGBA16F||fe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function w(O,A){let K;return O?A===null||A===zn||A===Ps?K=i.DEPTH24_STENCIL8:A===In?K=i.DEPTH32F_STENCIL8:A===Cs&&(K=i.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===zn||A===Ps?K=i.DEPTH_COMPONENT24:A===In?K=i.DEPTH_COMPONENT32F:A===Cs&&(K=i.DEPTH_COMPONENT16),K}function b(O,A){return p(O)===!0||O.isFramebufferTexture&&O.minFilter!==Kt&&O.minFilter!==Qt?Math.log2(Math.max(A.width,A.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?A.mipmaps.length:1}function R(O){const A=O.target;A.removeEventListener("dispose",R),S(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&m.delete(A)}function v(O){const A=O.target;A.removeEventListener("dispose",v),C(A)}function S(O){const A=n.get(O);if(A.__webglInit===void 0)return;const K=O.source,ie=f.get(K);if(ie){const ce=ie[A.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&E(O),Object.keys(ie).length===0&&f.delete(K)}n.remove(O)}function E(O){const A=n.get(O);i.deleteTexture(A.__webglTexture);const K=O.source,ie=f.get(K);delete ie[A.__cacheKey],a.memory.textures--}function C(O){const A=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(A.__webglFramebuffer[ie]))for(let ce=0;ce<A.__webglFramebuffer[ie].length;ce++)i.deleteFramebuffer(A.__webglFramebuffer[ie][ce]);else i.deleteFramebuffer(A.__webglFramebuffer[ie]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ie])}else{if(Array.isArray(A.__webglFramebuffer))for(let ie=0;ie<A.__webglFramebuffer.length;ie++)i.deleteFramebuffer(A.__webglFramebuffer[ie]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ie=0;ie<A.__webglColorRenderbuffer.length;ie++)A.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ie]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const K=O.textures;for(let ie=0,ce=K.length;ie<ce;ie++){const Me=n.get(K[ie]);Me.__webglTexture&&(i.deleteTexture(Me.__webglTexture),a.memory.textures--),n.remove(K[ie])}n.remove(O)}let D=0;function T(){D=0}function I(){return D}function P(O){D=O}function F(){const O=D;return O>=s.maxTextures&&it("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,O}function H(O){const A=[];return A.push(O.wrapS),A.push(O.wrapT),A.push(O.wrapR||0),A.push(O.magFilter),A.push(O.minFilter),A.push(O.anisotropy),A.push(O.internalFormat),A.push(O.format),A.push(O.type),A.push(O.generateMipmaps),A.push(O.premultiplyAlpha),A.push(O.flipY),A.push(O.unpackAlignment),A.push(O.colorSpace),A.join()}function U(O,A){const K=n.get(O);if(O.isVideoTexture&&W(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&K.__version!==O.version){const ie=O.image;if(ie===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{me(K,O,A);return}}else O.isExternalTexture&&(K.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+A)}function B(O,A){const K=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&K.__version!==O.version){me(K,O,A);return}else O.isExternalTexture&&(K.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+A)}function k(O,A){const K=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&K.__version!==O.version){me(K,O,A);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+A)}function z(O,A){const K=n.get(O);if(O.isCubeDepthTexture!==!0&&O.version>0&&K.__version!==O.version){Ie(K,O,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+A)}const Q={[Na]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[Da]:i.MIRRORED_REPEAT},ae={[Kt]:i.NEAREST,[yd]:i.NEAREST_MIPMAP_NEAREST,[ar]:i.NEAREST_MIPMAP_LINEAR,[Qt]:i.LINEAR,[Ua]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},be={[wd]:i.NEVER,[Pd]:i.ALWAYS,[Ad]:i.LESS,[So]:i.LEQUAL,[Td]:i.EQUAL,[bo]:i.GEQUAL,[Rd]:i.GREATER,[Cd]:i.NOTEQUAL};function we(O,A){if(A.type===In&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Qt||A.magFilter===Ua||A.magFilter===ar||A.magFilter===bi||A.minFilter===Qt||A.minFilter===Ua||A.minFilter===ar||A.minFilter===bi)&&it("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,Q[A.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,Q[A.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,Q[A.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,ae[A.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,ae[A.minFilter]),A.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,be[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Kt||A.minFilter!==ar&&A.minFilter!==bi||A.type===In&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(O,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function ze(O,A){let K=!1;O.__webglInit===void 0&&(O.__webglInit=!0,A.addEventListener("dispose",R));const ie=A.source;let ce=f.get(ie);ce===void 0&&(ce={},f.set(ie,ce));const Me=H(A);if(Me!==O.__cacheKey){ce[Me]===void 0&&(ce[Me]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),ce[Me].usedTimes++;const Te=ce[O.__cacheKey];Te!==void 0&&(ce[O.__cacheKey].usedTimes--,Te.usedTimes===0&&E(A)),O.__cacheKey=Me,O.__webglTexture=ce[Me].texture}return K}function q(O,A,K){return Math.floor(Math.floor(O/K)/A)}function le(O,A,K,ie){const Me=O.updateRanges;if(Me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,K,ie,A.data);else{Me.sort(($,ee)=>$.start-ee.start);let Te=0;for(let $=1;$<Me.length;$++){const ee=Me[Te],te=Me[$],xe=ee.start+ee.count,ve=q(te.start,A.width,4),Le=q(ee.start,A.width,4);te.start<=xe+1&&ve===Le&&q(te.start+te.count-1,A.width,4)===ve?ee.count=Math.max(ee.count,te.start+te.count-ee.start):(++Te,Me[Te]=te)}Me.length=Te+1;const fe=t.getParameter(i.UNPACK_ROW_LENGTH),X=t.getParameter(i.UNPACK_SKIP_PIXELS),he=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let $=0,ee=Me.length;$<ee;$++){const te=Me[$],xe=Math.floor(te.start/4),ve=Math.ceil(te.count/4),Le=xe%A.width,V=Math.floor(xe/A.width),ye=ve,oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Le),t.pixelStorei(i.UNPACK_SKIP_ROWS,V),t.texSubImage2D(i.TEXTURE_2D,0,Le,V,ye,oe,K,ie,A.data)}O.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,fe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,X),t.pixelStorei(i.UNPACK_SKIP_ROWS,he)}}function me(O,A,K){let ie=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ie=i.TEXTURE_3D);const ce=ze(O,A),Me=A.source;t.bindTexture(ie,O.__webglTexture,i.TEXTURE0+K);const Te=n.get(Me);if(Me.version!==Te.__version||ce===!0){if(t.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const oe=mt.getPrimaries(mt.workingColorSpace),Re=A.colorSpace===di?null:mt.getPrimaries(A.colorSpace),Z=A.colorSpace===di||oe===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let X=d(A.image,!1,s.maxTextureSize);X=nt(A,X);const he=r.convert(A.format,A.colorSpace),$=r.convert(A.type);let ee=_(A.internalFormat,he,$,A.normalized,A.colorSpace,A.isVideoTexture);we(ie,A);let te;const xe=A.mipmaps,ve=A.isVideoTexture!==!0,Le=Te.__version===void 0||ce===!0,V=Me.dataReady,ye=b(A,X);if(A.isDepthTexture)ee=w(A.format===Ei,A.type),Le&&(ve?t.texStorage2D(i.TEXTURE_2D,1,ee,X.width,X.height):t.texImage2D(i.TEXTURE_2D,0,ee,X.width,X.height,0,he,$,null));else if(A.isDataTexture)if(xe.length>0){ve&&Le&&t.texStorage2D(i.TEXTURE_2D,ye,ee,xe[0].width,xe[0].height);for(let oe=0,Re=xe.length;oe<Re;oe++)te=xe[oe],ve?V&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,te.width,te.height,he,$,te.data):t.texImage2D(i.TEXTURE_2D,oe,ee,te.width,te.height,0,he,$,te.data);A.generateMipmaps=!1}else ve?(Le&&t.texStorage2D(i.TEXTURE_2D,ye,ee,X.width,X.height),V&&le(A,X,he,$)):t.texImage2D(i.TEXTURE_2D,0,ee,X.width,X.height,0,he,$,X.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ve&&Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,ee,xe[0].width,xe[0].height,X.depth);for(let oe=0,Re=xe.length;oe<Re;oe++)if(te=xe[oe],A.format!==Ln)if(he!==null)if(ve){if(V)if(A.layerUpdates.size>0){const Z=Au(te.width,te.height,A.format,A.type);for(const ne of A.layerUpdates){const Pe=te.data.subarray(ne*Z/te.data.BYTES_PER_ELEMENT,(ne+1)*Z/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,ne,te.width,te.height,1,he,Pe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,te.width,te.height,X.depth,he,te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,ee,te.width,te.height,X.depth,0,te.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?V&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,te.width,te.height,X.depth,he,$,te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,ee,te.width,te.height,X.depth,0,he,$,te.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ve&&Le&&t.texStorage2D(i.TEXTURE_2D,ye,ee,xe[0].width,xe[0].height);for(let oe=0,Re=xe.length;oe<Re;oe++)te=xe[oe],A.format!==Ln?he!==null?ve?V&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,te.width,te.height,he,te.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,ee,te.width,te.height,0,te.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?V&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,te.width,te.height,he,$,te.data):t.texImage2D(i.TEXTURE_2D,oe,ee,te.width,te.height,0,he,$,te.data)}else if(A.isDataArrayTexture)if(ve){if(Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,ee,X.width,X.height,X.depth),V)if(A.layerUpdates.size>0){const oe=Au(X.width,X.height,A.format,A.type);for(const Re of A.layerUpdates){const Z=X.data.subarray(Re*oe/X.data.BYTES_PER_ELEMENT,(Re+1)*oe/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Re,X.width,X.height,1,he,$,Z)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,he,$,X.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ee,X.width,X.height,X.depth,0,he,$,X.data);else if(A.isData3DTexture)ve?(Le&&t.texStorage3D(i.TEXTURE_3D,ye,ee,X.width,X.height,X.depth),V&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,he,$,X.data)):t.texImage3D(i.TEXTURE_3D,0,ee,X.width,X.height,X.depth,0,he,$,X.data);else if(A.isFramebufferTexture){if(Le)if(ve)t.texStorage2D(i.TEXTURE_2D,ye,ee,X.width,X.height);else{let oe=X.width,Re=X.height;for(let Z=0;Z<ye;Z++)t.texImage2D(i.TEXTURE_2D,Z,ee,oe,Re,0,he,$,null),oe>>=1,Re>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){const oe=i.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),X.parentNode!==oe){oe.appendChild(X),m.add(A),oe.onpaint=Re=>{const Z=Re.changedElements;for(const ne of m)Z.includes(ne.image)&&(ne.needsUpdate=!0)},oe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,X);else{const Z=i.RGBA,ne=i.RGBA,Pe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Z,ne,Pe,X)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xe.length>0){if(ve&&Le){const oe=je(xe[0]);t.texStorage2D(i.TEXTURE_2D,ye,ee,oe.width,oe.height)}for(let oe=0,Re=xe.length;oe<Re;oe++)te=xe[oe],ve?V&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,he,$,te):t.texImage2D(i.TEXTURE_2D,oe,ee,he,$,te);A.generateMipmaps=!1}else if(ve){if(Le){const oe=je(X);t.texStorage2D(i.TEXTURE_2D,ye,ee,oe.width,oe.height)}V&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,$,X)}else t.texImage2D(i.TEXTURE_2D,0,ee,he,$,X);p(A)&&M(ie),Te.__version=Me.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function Ie(O,A,K){if(A.image.length!==6)return;const ie=ze(O,A),ce=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+K);const Me=n.get(ce);if(ce.version!==Me.__version||ie===!0){t.activeTexture(i.TEXTURE0+K);const Te=mt.getPrimaries(mt.workingColorSpace),fe=A.colorSpace===di?null:mt.getPrimaries(A.colorSpace),X=A.colorSpace===di||Te===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);const he=A.isCompressedTexture||A.image[0].isCompressedTexture,$=A.image[0]&&A.image[0].isDataTexture,ee=[];for(let ne=0;ne<6;ne++)!he&&!$?ee[ne]=d(A.image[ne],!0,s.maxCubemapSize):ee[ne]=$?A.image[ne].image:A.image[ne],ee[ne]=nt(A,ee[ne]);const te=ee[0],xe=r.convert(A.format,A.colorSpace),ve=r.convert(A.type),Le=_(A.internalFormat,xe,ve,A.normalized,A.colorSpace),V=A.isVideoTexture!==!0,ye=Me.__version===void 0||ie===!0,oe=ce.dataReady;let Re=b(A,te);we(i.TEXTURE_CUBE_MAP,A);let Z;if(he){V&&ye&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Le,te.width,te.height);for(let ne=0;ne<6;ne++){Z=ee[ne].mipmaps;for(let Pe=0;Pe<Z.length;Pe++){const Ne=Z[Pe];A.format!==Ln?xe!==null?V?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Pe,0,0,Ne.width,Ne.height,xe,Ne.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Pe,Le,Ne.width,Ne.height,0,Ne.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Pe,0,0,Ne.width,Ne.height,xe,ve,Ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Pe,Le,Ne.width,Ne.height,0,xe,ve,Ne.data)}}}else{if(Z=A.mipmaps,V&&ye){Z.length>0&&Re++;const ne=je(ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Le,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if($){V?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,ee[ne].width,ee[ne].height,xe,ve,ee[ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Le,ee[ne].width,ee[ne].height,0,xe,ve,ee[ne].data);for(let Pe=0;Pe<Z.length;Pe++){const st=Z[Pe].image[ne].image;V?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Pe+1,0,0,st.width,st.height,xe,ve,st.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Pe+1,Le,st.width,st.height,0,xe,ve,st.data)}}else{V?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,xe,ve,ee[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Le,xe,ve,ee[ne]);for(let Pe=0;Pe<Z.length;Pe++){const Ne=Z[Pe];V?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Pe+1,0,0,xe,ve,Ne.image[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Pe+1,Le,xe,ve,Ne.image[ne])}}}p(A)&&M(i.TEXTURE_CUBE_MAP),Me.__version=ce.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function Ee(O,A,K,ie,ce,Me){const Te=r.convert(K.format,K.colorSpace),fe=r.convert(K.type),X=_(K.internalFormat,Te,fe,K.normalized,K.colorSpace),he=n.get(A),$=n.get(K);if($.__renderTarget=A,!he.__hasExternalTextures){const ee=Math.max(1,A.width>>Me),te=Math.max(1,A.height>>Me);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,Me,X,ee,te,A.depth,0,Te,fe,null):t.texImage2D(ce,Me,X,ee,te,0,Te,fe,null)}t.bindFramebuffer(i.FRAMEBUFFER,O),qe(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,ce,$.__webglTexture,0,Ke(A)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,ce,$.__webglTexture,Me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(O,A,K){if(i.bindRenderbuffer(i.RENDERBUFFER,O),A.depthBuffer){const ie=A.depthTexture,ce=ie&&ie.isDepthTexture?ie.type:null,Me=w(A.stencilBuffer,ce),Te=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;qe(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ke(A),Me,A.width,A.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke(A),Me,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Me,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,O)}else{const ie=A.textures;for(let ce=0;ce<ie.length;ce++){const Me=ie[ce],Te=r.convert(Me.format,Me.colorSpace),fe=r.convert(Me.type),X=_(Me.internalFormat,Te,fe,Me.normalized,Me.colorSpace);qe(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ke(A),X,A.width,A.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke(A),X,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,X,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ae(O,A,K){const ie=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,O),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ce=n.get(A.depthTexture);if(ce.__renderTarget=A,(!ce.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),ie){if(ce.__webglInit===void 0&&(ce.__webglInit=!0,A.depthTexture.addEventListener("dispose",R)),ce.__webglTexture===void 0){ce.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),we(i.TEXTURE_CUBE_MAP,A.depthTexture);const he=r.convert(A.depthTexture.format),$=r.convert(A.depthTexture.type);let ee;A.depthTexture.format===ii?ee=i.DEPTH_COMPONENT24:A.depthTexture.format===Ei&&(ee=i.DEPTH24_STENCIL8);for(let te=0;te<6;te++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,ee,A.width,A.height,0,he,$,null)}}else U(A.depthTexture,0);const Me=ce.__webglTexture,Te=Ke(A),fe=ie?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,X=A.depthTexture.format===Ei?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===ii)qe(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,fe,Me,0,Te):i.framebufferTexture2D(i.FRAMEBUFFER,X,fe,Me,0);else if(A.depthTexture.format===Ei)qe(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,fe,Me,0,Te):i.framebufferTexture2D(i.FRAMEBUFFER,X,fe,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function J(O){const A=n.get(O),K=O.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==O.depthTexture){const ie=O.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ie){const ce=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ie.removeEventListener("dispose",ce)};ie.addEventListener("dispose",ce),A.__depthDisposeCallback=ce}A.__boundDepthTexture=ie}if(O.depthTexture&&!A.__autoAllocateDepthBuffer)if(K)for(let ie=0;ie<6;ie++)Ae(A.__webglFramebuffer[ie],O,ie);else{const ie=O.texture.mipmaps;ie&&ie.length>0?Ae(A.__webglFramebuffer[0],O,0):Ae(A.__webglFramebuffer,O,0)}else if(K){A.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ie]),A.__webglDepthbuffer[ie]===void 0)A.__webglDepthbuffer[ie]=i.createRenderbuffer(),de(A.__webglDepthbuffer[ie],O,!1);else{const ce=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=A.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,Me)}}else{const ie=O.texture.mipmaps;if(ie&&ie.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),de(A.__webglDepthbuffer,O,!1);else{const ce=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,Me)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function j(O,A,K){const ie=n.get(O);A!==void 0&&Ee(ie.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&J(O)}function ge(O){const A=O.texture,K=n.get(O),ie=n.get(A);O.addEventListener("dispose",v);const ce=O.textures,Me=O.isWebGLCubeRenderTarget===!0,Te=ce.length>1;if(Te||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=A.version,a.memory.textures++),Me){K.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(A.mipmaps&&A.mipmaps.length>0){K.__webglFramebuffer[fe]=[];for(let X=0;X<A.mipmaps.length;X++)K.__webglFramebuffer[fe][X]=i.createFramebuffer()}else K.__webglFramebuffer[fe]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){K.__webglFramebuffer=[];for(let fe=0;fe<A.mipmaps.length;fe++)K.__webglFramebuffer[fe]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Te)for(let fe=0,X=ce.length;fe<X;fe++){const he=n.get(ce[fe]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),a.memory.textures++)}if(O.samples>0&&qe(O)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let fe=0;fe<ce.length;fe++){const X=ce[fe];K.__webglColorRenderbuffer[fe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[fe]);const he=r.convert(X.format,X.colorSpace),$=r.convert(X.type),ee=_(X.internalFormat,he,$,X.normalized,X.colorSpace,O.isXRRenderTarget===!0),te=Ke(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,ee,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,K.__webglColorRenderbuffer[fe])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),de(K.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Me){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),we(i.TEXTURE_CUBE_MAP,A);for(let fe=0;fe<6;fe++)if(A.mipmaps&&A.mipmaps.length>0)for(let X=0;X<A.mipmaps.length;X++)Ee(K.__webglFramebuffer[fe][X],O,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,X);else Ee(K.__webglFramebuffer[fe],O,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);p(A)&&M(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let fe=0,X=ce.length;fe<X;fe++){const he=ce[fe],$=n.get(he);let ee=i.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(ee=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,$.__webglTexture),we(ee,he),Ee(K.__webglFramebuffer,O,he,i.COLOR_ATTACHMENT0+fe,ee,0),p(he)&&M(ee)}t.unbindTexture()}else{let fe=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(fe=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,ie.__webglTexture),we(fe,A),A.mipmaps&&A.mipmaps.length>0)for(let X=0;X<A.mipmaps.length;X++)Ee(K.__webglFramebuffer[X],O,A,i.COLOR_ATTACHMENT0,fe,X);else Ee(K.__webglFramebuffer,O,A,i.COLOR_ATTACHMENT0,fe,0);p(A)&&M(fe),t.unbindTexture()}O.depthBuffer&&J(O)}function G(O){const A=O.textures;for(let K=0,ie=A.length;K<ie;K++){const ce=A[K];if(p(ce)){const Me=y(O),Te=n.get(ce).__webglTexture;t.bindTexture(Me,Te),M(Me),t.unbindTexture()}}}const _e=[],Ue=[];function Be(O){if(O.samples>0){if(qe(O)===!1){const A=O.textures,K=O.width,ie=O.height;let ce=i.COLOR_BUFFER_BIT;const Me=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(O),fe=A.length>1;if(fe)for(let he=0;he<A.length;he++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);const X=O.texture.mipmaps;X&&X.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let he=0;he<A.length;he++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),fe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[he]);const $=n.get(A[he]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$,0)}i.blitFramebuffer(0,0,K,ie,0,0,K,ie,ce,i.NEAREST),l===!0&&(_e.length=0,Ue.length=0,_e.push(i.COLOR_ATTACHMENT0+he),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&(_e.push(Me),Ue.push(Me),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ue)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_e))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),fe)for(let he=0;he<A.length;he++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,Te.__webglColorRenderbuffer[he]);const $=n.get(A[he]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,$,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&l){const A=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Ke(O){return Math.min(s.maxSamples,O.samples)}function qe(O){const A=n.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function W(O){const A=a.render.frame;h.get(O)!==A&&(h.set(O,A),O.update())}function nt(O,A){const K=O.colorSpace,ie=O.format,ce=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||K!==fr&&K!==di&&(mt.getTransfer(K)===St?(ie!==Ln||ce!==xn)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xt("WebGLTextures: Unsupported texture color space:",K)),A}function je(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=T,this.getTextureUnits=I,this.setTextureUnits=P,this.setTexture2D=U,this.setTexture2DArray=B,this.setTexture3D=k,this.setTextureCube=z,this.rebindTextures=j,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=J,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=qe,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function y1(i,e){function t(n,s=di){let r;const a=mt.getTransfer(s);if(n===xn)return i.UNSIGNED_BYTE;if(n===Oa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ba)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===lc)return i.BYTE;if(n===cc)return i.SHORT;if(n===Cs)return i.UNSIGNED_SHORT;if(n===Fa)return i.INT;if(n===zn)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===hn)return i.HALF_FLOAT;if(n===dc)return i.ALPHA;if(n===fc)return i.RGB;if(n===Ln)return i.RGBA;if(n===ii)return i.DEPTH_COMPONENT;if(n===Ei)return i.DEPTH_STENCIL;if(n===ka)return i.RED;if(n===za)return i.RED_INTEGER;if(n===wi)return i.RG;if(n===Ga)return i.RG_INTEGER;if(n===Ha)return i.RGBA_INTEGER;if(n===or||n===lr||n===cr||n===ur)if(a===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===or)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===or)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Va||n===Wa||n===Xa||n===qa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Va)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ya||n===$a||n===Ka||n===Za||n===Ja||n===hr||n===Qa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ya||n===$a)return a===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ka)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Za)return r.COMPRESSED_R11_EAC;if(n===Ja)return r.COMPRESSED_SIGNED_R11_EAC;if(n===hr)return r.COMPRESSED_RG11_EAC;if(n===Qa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ja||n===eo||n===to||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===uo||n===ho||n===fo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ja)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===eo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===to)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===no)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===io)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===so)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ro)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ao)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===oo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===co)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===uo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ho)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===po||n===mo||n===go)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===po)return a===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===mo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===go)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xo||n===vo||n===dr||n===_o)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===xo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_o)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const S1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b1=`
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

}`;class E1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Zc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new $t({vertexShader:S1,fragmentShader:b1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new kt(new Fi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class w1 extends Ai{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,m=null,u=null,f=null,g=null;const x=typeof XRWebGLBinding<"u",d=new E1,p={},M=t.getContextAttributes();let y=null,_=null;const w=[],b=[],R=new pe;let v=null,S=null;const E=new Tn;E.viewport=new Dt;const C=new Tn;C.viewport=new Dt;const D=[E,C],T=new cp;let I=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let le=w[q];return le===void 0&&(le=new Lo,w[q]=le),le.getTargetRaySpace()},this.getControllerGrip=function(q){let le=w[q];return le===void 0&&(le=new Lo,w[q]=le),le.getGripSpace()},this.getHand=function(q){let le=w[q];return le===void 0&&(le=new Lo,w[q]=le),le.getHandSpace()};function F(q){const le=b.indexOf(q.inputSource);if(le===-1)return;const me=w[le];me!==void 0&&(me.update(q.inputSource,q.frame,c||a),me.dispatchEvent({type:q.type,data:q.inputSource}))}function H(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",U);for(let q=0;q<w.length;q++){const le=b[q];le!==null&&(b[q]=null,w[q].disconnect(le))}I=null,P=null,d.reset();for(const q in p)delete p[q];if(e.setRenderTarget(y),f=null,u=null,m=null,s=null,_=null,ze.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(R.width,R.height,!1),S!==null){const q=S.camera;q.fov=S.fov,q.zoom=S.zoom,q.updateProjectionMatrix(),S=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return m===null&&x&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",H),s.addEventListener("inputsourceschange",U),M.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Ie=null,Ee=null;M.depth&&(Ee=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=M.stencil?Ei:ii,Ie=M.stencil?Ps:zn);const de={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};m=this.getBinding(),u=m.createProjectionLayer(de),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new on(u.textureWidth,u.textureHeight,{format:Ln,type:xn,depthTexture:new Hs(u.textureWidth,u.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const me={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new on(f.framebufferWidth,f.framebufferHeight,{format:Ln,type:xn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ze.setContext(s),ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function U(q){for(let le=0;le<q.removed.length;le++){const me=q.removed[le],Ie=b.indexOf(me);Ie>=0&&(b[Ie]=null,w[Ie].disconnect(me))}for(let le=0;le<q.added.length;le++){const me=q.added[le];let Ie=b.indexOf(me);if(Ie===-1){for(let de=0;de<w.length;de++)if(de>=b.length){b.push(me),Ie=de;break}else if(b[de]===null){b[de]=me,Ie=de;break}if(Ie===-1)break}const Ee=w[Ie];Ee&&Ee.connect(me)}}const B=new N,k=new N;function z(q,le,me){B.setFromMatrixPosition(le.matrixWorld),k.setFromMatrixPosition(me.matrixWorld);const Ie=B.distanceTo(k),Ee=le.projectionMatrix.elements,de=me.projectionMatrix.elements,Ae=Ee[14]/(Ee[10]-1),J=Ee[14]/(Ee[10]+1),j=(Ee[9]+1)/Ee[5],ge=(Ee[9]-1)/Ee[5],G=(Ee[8]-1)/Ee[0],_e=(de[8]+1)/de[0],Ue=Ae*G,Be=Ae*_e,Ke=Ie/(-G+_e),qe=Ke*-G;if(le.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(qe),q.translateZ(Ke),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ee[10]===-1)q.projectionMatrix.copy(le.projectionMatrix),q.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{const W=Ae+Ke,nt=J+Ke,je=Ue-qe,O=Be+(Ie-qe),A=j*J/nt*W,K=ge*J/nt*W;q.projectionMatrix.makePerspective(je,O,A,K,W,nt),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function Q(q,le){le===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(le.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let le=q.near,me=q.far;d.texture!==null&&(d.depthNear>0&&(le=d.depthNear),d.depthFar>0&&(me=d.depthFar)),T.near=C.near=E.near=le,T.far=C.far=E.far=me,(I!==T.near||P!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),I=T.near,P=T.far),T.layers.mask=q.layers.mask|6,E.layers.mask=T.layers.mask&-5,C.layers.mask=T.layers.mask&-3;const Ie=q.parent,Ee=T.cameras;Q(T,Ie);for(let de=0;de<Ee.length;de++)Q(Ee[de],Ie);Ee.length===2?z(T,E,C):T.projectionMatrix.copy(E.projectionMatrix),S===null&&q.isPerspectiveCamera&&(S={camera:q,fov:q.fov,zoom:q.zoom}),ae(q,T,Ie)};function ae(q,le,me){me===null?q.matrix.copy(le.matrixWorld):(q.matrix.copy(me.matrixWorld),q.matrix.invert(),q.matrix.multiply(le.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(le.projectionMatrix),q.projectionMatrixInverse.copy(le.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ns*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(T)},this.getCameraTexture=function(q){return p[q]};let be=null;function we(q,le){if(h=le.getViewerPose(c||a),g=le,h!==null){const me=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Ie=!1;me.length!==T.cameras.length&&(T.cameras.length=0,Ie=!0);for(let J=0;J<me.length;J++){const j=me[J];let ge=null;if(f!==null)ge=f.getViewport(j);else{const _e=m.getViewSubImage(u,j);ge=_e.viewport,J===0&&(e.setRenderTargetTextures(_,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(_))}let G=D[J];G===void 0&&(G=new Tn,G.layers.enable(J),G.viewport=new Dt,D[J]=G),G.matrix.fromArray(j.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(j.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(ge.x,ge.y,ge.width,ge.height),J===0&&(T.matrix.copy(G.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),Ie===!0&&T.cameras.push(G)}const Ee=s.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){m=n.getBinding();const J=m.getDepthInformation(me[0]);J&&J.isValid&&J.texture&&d.init(J,s.renderState)}if(Ee&&Ee.includes("camera-access")&&x){e.state.unbindTexture(),m=n.getBinding();for(let J=0;J<me.length;J++){const j=me[J].camera;if(j){let ge=p[j];ge||(ge=new Zc,p[j]=ge);const G=m.getCameraImage(j);ge.sourceTexture=G}}}}for(let me=0;me<w.length;me++){const Ie=b[me],Ee=w[me];Ie!==null&&Ee!==void 0&&Ee.update(Ie,le,c||a)}be&&be(q,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),g=null}const ze=new Tu;ze.setAnimationLoop(we),this.setAnimationLoop=function(q){be=q},this.dispose=function(){}}}const A1=new vt,th=new at;th.set(-1,0,0,0,1,0,0,0,1);function T1(i,e){function t(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function n(d,p){p.color.getRGB(d.fogColor.value,pu(i)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function s(d,p,M,y,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(d,p):p.isMeshLambertMaterial?(r(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(d,p),m(d,p)):p.isMeshPhongMaterial?(r(d,p),h(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(d,p),u(d,p),p.isMeshPhysicalMaterial&&f(d,p,_)):p.isMeshMatcapMaterial?(r(d,p),g(d,p)):p.isMeshDepthMaterial?r(d,p):p.isMeshDistanceMaterial?(r(d,p),x(d,p)):p.isMeshNormalMaterial?r(d,p):p.isLineBasicMaterial?(a(d,p),p.isLineDashedMaterial&&o(d,p)):p.isPointsMaterial?l(d,p,M,y):p.isSpriteMaterial?c(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,t(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===sn&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,t(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===sn&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,t(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,t(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);const M=e.get(p),y=M.envMap,_=M.envMapRotation;y&&(d.envMap.value=y,d.envMapRotation.value.setFromMatrix4(A1.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(th),d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,d.aoMapTransform))}function a(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform))}function o(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function l(d,p,M,y){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*M,d.scale.value=y*.5,p.map&&(d.map.value=p.map,t(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function c(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function h(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function m(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function u(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function f(d,p,M){d.ior.value=p.ior,p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.retroreflectivity>0&&(d.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=M.texture,d.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,p){p.matcap&&(d.matcap.value=p.matcap)}function x(d,p){const M=e.get(p).light;d.referencePosition.value.setFromMatrixPosition(M.matrixWorld),d.nearDistance.value=M.shadow.camera.near,d.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function R1(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,w){const b=w.program;n.uniformBlockBinding(_,b)}function c(_,w){let b=s[_.id];b===void 0&&(d(_),b=h(_),s[_.id]=b,_.addEventListener("dispose",M));const R=w.program;n.updateUBOMapping(_,R);const v=e.render.frame;r[_.id]!==v&&(u(_),r[_.id]=v)}function h(_){const w=m();_.__bindingPointIndex=w;const b=i.createBuffer(),R=_.__size,v=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,R,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,b),b}function m(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return xt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){const w=s[_.id],b=_.uniforms,R=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let v=0,S=b.length;v<S;v++){const E=b[v];if(Array.isArray(E))for(let C=0,D=E.length;C<D;C++)f(E[C],v,C,R);else f(E,v,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,w,b,R){if(x(_,w,b,R)===!0){const v=_.__offset,S=_.value;if(Array.isArray(S)){let E=0;for(let C=0;C<S.length;C++){const D=S[C],T=p(D);g(D,_.__data,E),typeof D!="number"&&typeof D!="boolean"&&!D.isMatrix3&&!ArrayBuffer.isView(D)&&(E+=T.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(S,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,_.__data)}}function g(_,w,b){typeof _=="number"||typeof _=="boolean"?w[0]=_:_.isMatrix3?(w[0]=_.elements[0],w[1]=_.elements[1],w[2]=_.elements[2],w[3]=0,w[4]=_.elements[3],w[5]=_.elements[4],w[6]=_.elements[5],w[7]=0,w[8]=_.elements[6],w[9]=_.elements[7],w[10]=_.elements[8],w[11]=0):ArrayBuffer.isView(_)?w.set(new _.constructor(_.buffer,_.byteOffset,w.length)):_.toArray(w,b)}function x(_,w,b,R){const v=_.value,S=w+"_"+b;if(R[S]===void 0)return typeof v=="number"||typeof v=="boolean"?R[S]=v:ArrayBuffer.isView(v)?R[S]=v.slice():R[S]=v.clone(),!0;{const E=R[S];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return R[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function d(_){const w=_.uniforms;let b=0;const R=16;for(let S=0,E=w.length;S<E;S++){const C=Array.isArray(w[S])?w[S]:[w[S]];for(let D=0,T=C.length;D<T;D++){const I=C[D],P=Array.isArray(I.value)?I.value:[I.value];for(let F=0,H=P.length;F<H;F++){const U=P[F],B=p(U),k=b%R,z=k%B.boundary,Q=k+z;b+=z,Q!==0&&R-Q<B.storage&&(b+=R-Q),I.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=b,b+=B.storage}}}const v=b%R;return v>0&&(b+=R-v),_.__size=b,_.__cache={},this}function p(_){const w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=48,w.storage=48):_.isMatrix4?(w.boundary=64,w.storage=64):_.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(w.boundary=16,w.storage=_.byteLength):it("WebGLRenderer: Unsupported uniform value type.",_),w}function M(_){const w=_.target;w.removeEventListener("dispose",M);const b=a.indexOf(w.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function y(){for(const _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:y}}const C1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let qn=null;function P1(){return qn===null&&(qn=new Oc(C1,16,16,wi,hn),qn.name="DFG_LUT",qn.minFilter=Qt,qn.magFilter=Qt,qn.wrapS=ni,qn.wrapT=ni,qn.generateMipmaps=!1,qn.needsUpdate=!0),qn}class nh{constructor(e={}){const{canvas:t=Nd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:u=!1,outputBufferType:f=xn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const x=f,d=new Set([Ha,Ga,za]),p=new Set([xn,zn,Cs,Ps,Oa,Ba]),M=new Uint32Array(4),y=new Int32Array(4),_=new N;let w=null,b=null;const R=[],v=[];let S=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let C=!1,D=null,T=null,I=null,P=null;this._outputColorSpace=vn;let F=0,H=0,U=null,B=-1,k=null;const z=new Dt,Q=new Dt;let ae=null;const be=new Ge(0);let we=0,ze=t.width,q=t.height,le=1,me=null,Ie=null;const Ee=new Dt(0,0,ze,q),de=new Dt(0,0,ze,q);let Ae=!1;const J=new Ko;let j=!1,ge=!1;const G=new vt,_e=new N,Ue=new Dt,Be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ke=!1;function qe(){return U===null?le:1}let W=n;function nt(L,Y){return t.getContext(L,Y)}let je,O,A,K,ie,ce,Me,Te,fe,X,he,$,ee,te,xe,ve,Le,V,ye,oe,Re,Z,ne;try{const L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${xa}`),t.addEventListener("webglcontextlost",st,!1),t.addEventListener("webglcontextrestored",yt,!1),t.addEventListener("webglcontextcreationerror",bn,!1),W===null){const Y="webgl2";if(W=nt(Y,L),W===null)throw nt(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pe()}catch(L){throw t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",yt,!1),t.removeEventListener("webglcontextcreationerror",bn,!1),xt("WebGLRenderer: "+L.message),L}function Pe(){je=new Pm(W),je.init(),Re=new y1(W,je),O=new Mm(W,je,e,Re),A=new _1(W,je),O.reversedDepthBuffer&&u&&A.buffers.depth.setReversed(!0),T=W.createFramebuffer(),I=W.createFramebuffer(),P=W.createFramebuffer(),K=new Nm(W),ie=new r1,ce=new M1(W,je,A,ie,O,Re,K),Me=new Cm(E),Te=new mp(W),Z=new vm(W,Te),fe=new Im(W,Te,K,Z),X=new Um(W,fe,Te,Z,K),V=new Dm(W,O,ce),xe=new ym(ie),he=new s1(E,Me,je,O,Z,xe),$=new T1(E,ie),ee=new o1,te=new f1(je),Le=new xm(E,Me,A,X,g,l),ve=new v1(E,X,O),ne=new R1(W,K,O,A),ye=new _m(W,je,K),oe=new Lm(W,je,K),K.programs=he.programs,E.capabilities=O,E.extensions=je,E.properties=ie,E.renderLists=ee,E.shadowMap=ve,E.state=A,E.info=K}x!==xn&&(S=new Om(x,t.width,t.height,o,s,r));const Ne=new w1(E,W);this.xr=Ne,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const L=je.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=je.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(L){L!==void 0&&(le=L,this.setSize(ze,q,!1))},this.getSize=function(L){return L.set(ze,q)},this.setSize=function(L,Y,ue=!0){if(Ne.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}ze=L,q=Y,t.width=Math.floor(L*le),t.height=Math.floor(Y*le),ue===!0&&(t.style.width=L+"px",t.style.height=Y+"px"),S!==null&&S.setSize(t.width,t.height),this.setViewport(0,0,L,Y)},this.getDrawingBufferSize=function(L){return L.set(ze*le,q*le).floor()},this.setDrawingBufferSize=function(L,Y,ue){ze=L,q=Y,le=ue,t.width=Math.floor(L*ue),t.height=Math.floor(Y*ue),this.setViewport(0,0,L,Y)},this.setEffects=function(L){if(x===xn){xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let Y=0;Y<L.length;Y++)if(L[Y].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(z)},this.getViewport=function(L){return L.copy(Ee)},this.setViewport=function(L,Y,ue,se){L.isVector4?Ee.set(L.x,L.y,L.z,L.w):Ee.set(L,Y,ue,se),A.viewport(z.copy(Ee).multiplyScalar(le).round())},this.getScissor=function(L){return L.copy(de)},this.setScissor=function(L,Y,ue,se){L.isVector4?de.set(L.x,L.y,L.z,L.w):de.set(L,Y,ue,se),A.scissor(Q.copy(de).multiplyScalar(le).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(L){A.setScissorTest(Ae=L)},this.setOpaqueSort=function(L){me=L},this.setTransparentSort=function(L){Ie=L},this.getClearColor=function(L){return L.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(L=!0,Y=!0,ue=!0){let se=0;if(L){let re=!1;if(U!==null){const ke=U.texture.format;re=d.has(ke)}if(re){const ke=U.texture.type,Ve=p.has(ke),Fe=Le.getClearColor(),Ye=Le.getClearAlpha(),Ze=Fe.r,ht=Fe.g,pt=Fe.b;Ve?(M[0]=Ze,M[1]=ht,M[2]=pt,M[3]=Ye,W.clearBufferuiv(W.COLOR,0,M)):(y[0]=Ze,y[1]=ht,y[2]=pt,y[3]=Ye,W.clearBufferiv(W.COLOR,0,y))}else se|=W.COLOR_BUFFER_BIT}Y&&(se|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ue&&(se|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),se!==0&&W.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),D=L},this.dispose=function(){t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",yt,!1),t.removeEventListener("webglcontextcreationerror",bn,!1),Le.dispose(),ee.dispose(),te.dispose(),ie.dispose(),Me.dispose(),X.dispose(),Z.dispose(),ne.dispose(),he.dispose(),Ne.dispose(),Ne.removeEventListener("sessionstart",Oh),Ne.removeEventListener("sessionend",Bh),Vi.stop()};function st(L){L.preventDefault(),gc("WebGLRenderer: Context Lost."),C=!0}function yt(){gc("WebGLRenderer: Context Restored."),C=!1;const L=K.autoReset,Y=ve.enabled,ue=ve.autoUpdate,se=ve.needsUpdate,re=ve.type;Pe(),K.autoReset=L,ve.enabled=Y,ve.autoUpdate=ue,ve.needsUpdate=se,ve.type=re}function bn(L){xt("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ei(L){const Y=L.target;Y.removeEventListener("dispose",ei),Vx(Y)}function Vx(L){Wx(L),ie.remove(L)}function Wx(L){const Y=ie.get(L).programs;Y!==void 0&&(Y.forEach(function(ue){he.releaseProgram(ue)}),L.isShaderMaterial&&he.releaseShaderCache(L))}this.renderBufferDirect=function(L,Y,ue,se,re,ke){Y===null&&(Y=Be);const Ve=re.isMesh&&re.matrixWorld.determinantAffine()<0,Fe=Yx(L,Y,ue,se,re);A.setMaterial(se,Ve);let Ye=ue.index,Ze=1;if(se.wireframe===!0){if(Ye=fe.getWireframeAttribute(ue),Ye===void 0)return;Ze=2}const ht=ue.drawRange,pt=ue.attributes.position;let $e=ht.start*Ze,bt=(ht.start+ht.count)*Ze;ke!==null&&($e=Math.max($e,ke.start*Ze),bt=Math.min(bt,(ke.start+ke.count)*Ze)),Ye!==null?($e=Math.max($e,0),bt=Math.min(bt,Ye.count)):pt!=null&&($e=Math.max($e,0),bt=Math.min(bt,pt.count));const Ht=bt-$e;if(Ht<0||Ht===1/0)return;Z.setup(re,se,Fe,ue,Ye);let Ut,Ct=ye;if(Ye!==null&&(Ut=Te.get(Ye),Ct=oe,Ct.setIndex(Ut)),re.isMesh)se.wireframe===!0?(A.setLineWidth(se.wireframeLinewidth*qe()),Ct.setMode(W.LINES)):Ct.setMode(W.TRIANGLES);else if(re.isLine){let nn=se.linewidth;nn===void 0&&(nn=1),A.setLineWidth(nn*qe()),re.isLineSegments?Ct.setMode(W.LINES):re.isLineLoop?Ct.setMode(W.LINE_LOOP):Ct.setMode(W.LINE_STRIP)}else re.isPoints?Ct.setMode(W.POINTS):re.isSprite&&Ct.setMode(W.TRIANGLES);if(re.isBatchedMesh)if(je.get("WEBGL_multi_draw"))Ct.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{const nn=re._multiDrawStarts,He=re._multiDrawCounts,un=re._multiDrawCount,Mt=Ye?Te.get(Ye).bytesPerElement:1,Pn=ie.get(se).currentProgram.getUniforms();for(let ti=0;ti<un;ti++)Pn.setValue(W,"_gl_DrawID",ti),Ct.render(nn[ti]/Mt,He[ti])}else if(re.isInstancedMesh)Ct.renderInstances($e,Ht,re.count);else if(ue.isInstancedBufferGeometry){const nn=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,He=Math.min(ue.instanceCount,nn);Ct.renderInstances($e,Ht,He)}else Ct.render($e,Ht)};function Fh(L,Y,ue,se){D!==null&&L.isNodeMaterial&&D.setObject(se,L),j===!0&&xe.setState(L,ue,!1),L.transparent===!0&&L.side===Ft&&L.forceSinglePass===!1?(L.side=sn,L.needsUpdate=!0,ga(L,Y,se),L.side=hi,L.needsUpdate=!0,ga(L,Y,se),L.side=Ft):ga(L,Y,se)}this.compile=function(L,Y,ue=null){ue===null&&(ue=L),D!==null&&D.renderStart(L,Y,ue),b=te.get(ue),b.init(Y),v.push(b),ue.traverseVisible(function(re){re.isLight&&re.layers.test(Y.layers)&&(b.pushLight(re),re.castShadow&&b.pushShadow(re))}),L!==ue&&L.traverseVisible(function(re){re.isLight&&re.layers.test(Y.layers)&&(b.pushLight(re),re.castShadow&&b.pushShadow(re))}),b.setupLights(),D!==null&&D.updateLights(b.state.lightsArray),ge=this.localClippingEnabled,j=xe.init(this.clippingPlanes,ge),j===!0&&xe.setGlobalState(this.clippingPlanes,Y),D!==null&&ve.render(b.state.shadowsArray,ue,Y);const se=new Set;return L.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;const ke=re.material;if(ke)if(Array.isArray(ke))for(let Ve=0;Ve<ke.length;Ve++){const Fe=ke[Ve];Fh(Fe,ue,Y,re),se.add(Fe)}else Fh(ke,ue,Y,re),se.add(ke)}),b=v.pop(),D!==null&&D.renderEnd(),se},this.compileAsync=function(L,Y,ue=null){const se=this.compile(L,Y,ue);return new Promise(re=>{function ke(){if(se.forEach(function(Ve){const Ye=ie.get(Ve).currentProgram;(Ye===void 0||Ye.isReady())&&se.delete(Ve)}),se.size===0){re(L);return}setTimeout(ke,10)}je.get("KHR_parallel_shader_compile")!==null?ke():setTimeout(ke,10)})};let jl=null;function Xx(L){jl&&jl(L)}function Oh(){Vi.stop()}function Bh(){Vi.start()}const Vi=new Tu;Vi.setAnimationLoop(Xx),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(L){jl=L,Ne.setAnimationLoop(L),L===null?Vi.stop():Vi.start()},Ne.addEventListener("sessionstart",Oh),Ne.addEventListener("sessionend",Bh),this.render=function(L,Y){if(Y!==void 0&&Y.isCamera!==!0){xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;D!==null&&D.renderStart(L,Y);const ue=Ne.enabled===!0&&Ne.isPresenting===!0,se=S!==null&&(U===null||ue)&&S.begin(E,U);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Ne.enabled===!0&&Ne.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(Ne.cameraAutoUpdate===!0&&Ne.updateCamera(Y),Y=Ne.getCamera()),L.isScene===!0&&L.onBeforeRender(E,L,Y,U),b=te.get(L,v.length),b.init(Y),b.state.textureUnits=ce.getTextureUnits(),v.push(b),G.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),J.setFromProjectionMatrix(G,Gn,Y.reversedDepth),ge=this.localClippingEnabled,j=xe.init(this.clippingPlanes,ge),w=ee.get(L,R.length),w.init(),R.push(w),Ne.enabled===!0&&Ne.isPresenting===!0){const Ve=E.xr.getDepthSensingMesh();Ve!==null&&ec(Ve,Y,-1/0,E.sortObjects)}ec(L,Y,0,E.sortObjects),w.finish(),D!==null&&D.updateLights(b.state.lightsArray),E.sortObjects===!0&&w.sort(me,Ie),Ke=Ne.enabled===!1||Ne.isPresenting===!1||Ne.hasDepthSensing()===!1,Ke&&Le.addToRenderList(w,L),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),j===!0&&xe.beginShadows();const re=b.state.shadowsArray;if(ve.render(re,L,Y),j===!0&&xe.endShadows(),(se&&S.hasRenderPass())===!1){const Ve=w.opaque,Fe=w.transmissive;if(b.setupLights(),Y.isArrayCamera){const Ye=Y.cameras;if(Fe.length>0)for(let Ze=0,ht=Ye.length;Ze<ht;Ze++){const pt=Ye[Ze];zh(Ve,Fe,L,pt)}Ke&&Le.render(L);for(let Ze=0,ht=Ye.length;Ze<ht;Ze++){const pt=Ye[Ze];kh(w,L,pt,pt.viewport)}}else Fe.length>0&&zh(Ve,Fe,L,Y),Ke&&Le.render(L),kh(w,L,Y)}U!==null&&H===0&&(ce.updateMultisampleRenderTarget(U),ce.updateRenderTargetMipmap(U)),se&&S.end(E),L.isScene===!0&&L.onAfterRender(E,L,Y),Z.resetDefaultState(),B=-1,k=null,v.pop(),v.length>0?(b=v[v.length-1],ce.setTextureUnits(b.state.textureUnits),j===!0&&xe.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,R.pop(),R.length>0?w=R[R.length-1]:w=null,D!==null&&D.renderEnd()};function ec(L,Y,ue,se){if(L.visible===!1)return;if(L.layers.test(Y.layers)){if(L.isGroup)ue=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Y);else if(L.isLightProbeGrid)b.pushLightProbeGrid(L);else if(L.isLight)b.pushLight(L),L.castShadow&&b.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||L.intersectsFrustum(J)){se&&Ue.setFromMatrixPosition(L.matrixWorld).applyMatrix4(G);const Ve=X.update(L),Fe=L.material;Fe.visible&&w.push(L,Ve,Fe,ue,Ue.z,null,Y)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||L.intersectsFrustum(J))){const Ve=X.update(L),Fe=L.material;if(se&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Ue.copy(L.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),Ue.copy(Ve.boundingSphere.center)),Ue.applyMatrix4(L.matrixWorld).applyMatrix4(G)),Array.isArray(Fe)){const Ye=Ve.groups;for(let Ze=0,ht=Ye.length;Ze<ht;Ze++){const pt=Ye[Ze],$e=Fe[pt.materialIndex];$e&&$e.visible&&w.push(L,Ve,$e,ue,Ue.z,pt,Y)}}else Fe.visible&&w.push(L,Ve,Fe,ue,Ue.z,null,Y)}}const ke=L.children;for(let Ve=0,Fe=ke.length;Ve<Fe;Ve++)ec(ke[Ve],Y,ue,se)}function kh(L,Y,ue,se){const{opaque:re,transmissive:ke,transparent:Ve}=L;b.setupLightsView(ue),j===!0&&xe.setGlobalState(E.clippingPlanes,ue),se&&A.viewport(z.copy(se)),re.length>0&&ma(re,Y,ue),ke.length>0&&ma(ke,Y,ue),Ve.length>0&&ma(Ve,Y,ue),A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),A.setPolygonOffset(!1)}function zh(L,Y,ue,se){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[se.id]===void 0){const $e=je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[se.id]=new on(1,1,{generateMipmaps:!0,type:$e?hn:xn,minFilter:bi,samples:Math.max(4,O.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}const ke=b.state.transmissionRenderTarget[se.id],Ve=se.viewport||z;ke.setSize(Ve.z*E.transmissionResolutionScale,Ve.w*E.transmissionResolutionScale);const Fe=E.getRenderTarget(),Ye=E.getActiveCubeFace(),Ze=E.getActiveMipmapLevel();E.setRenderTarget(ke),E.getClearColor(be),we=E.getClearAlpha(),we<1&&E.setClearColor(16777215,.5),E.clear(),Ke&&Le.render(ue);const ht=E.toneMapping;E.toneMapping=kn;const pt=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),b.setupLightsView(se),j===!0&&xe.setGlobalState(E.clippingPlanes,se),ma(L,ue,se),ce.updateMultisampleRenderTarget(ke),ce.updateRenderTargetMipmap(ke),je.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let bt=0,Ht=Y.length;bt<Ht;bt++){const Ut=Y[bt],{object:Ct,geometry:nn,material:He,group:un}=Ut;if(He.side===Ft&&Ct.layers.test(se.layers)){const Mt=He.side;He.side=sn,He.needsUpdate=!0,Gh(Ct,ue,se,nn,He,un),He.side=Mt,He.needsUpdate=!0,$e=!0}}$e===!0&&(ce.updateMultisampleRenderTarget(ke),ce.updateRenderTargetMipmap(ke))}E.setRenderTarget(Fe,Ye,Ze),E.setClearColor(be,we),pt!==void 0&&(se.viewport=pt),E.toneMapping=ht}function ma(L,Y,ue){const se=Y.isScene===!0?Y.overrideMaterial:null;for(let re=0,ke=L.length;re<ke;re++){const Ve=L[re],{object:Fe,geometry:Ye,group:Ze}=Ve;let ht=Ve.material;ht.allowOverride===!0&&se!==null&&(ht=se),Fe.layers.test(ue.layers)&&Gh(Fe,Y,ue,Ye,ht,Ze)}}function Gh(L,Y,ue,se,re,ke){D!==null&&re.isNodeMaterial&&D.setObject(L,re),L.onBeforeRender(E,Y,ue,se,re,ke),L.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),re.onBeforeRender(E,Y,ue,se,L,ke),re.transparent===!0&&re.side===Ft&&re.forceSinglePass===!1?(re.side=sn,re.needsUpdate=!0,E.renderBufferDirect(ue,Y,se,re,L,ke),re.side=hi,re.needsUpdate=!0,E.renderBufferDirect(ue,Y,se,re,L,ke),re.side=Ft):E.renderBufferDirect(ue,Y,se,re,L,ke),L.onAfterRender(E,Y,ue,se,re,ke)}function ga(L,Y,ue){Y.isScene!==!0&&(Y=Be);const se=ie.get(L),re=b.state.lights,ke=b.state.shadowsArray,Ve=re.state.version,Fe=he.getParameters(L,re.state,ke,Y,ue,b.state.lightProbeGridArray),Ye=he.getProgramCacheKey(Fe);let Ze=se.programs;se.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?Y.environment:null,se.fog=Y.fog;const ht=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;se.envMap=Me.get(L.envMap||se.environment,ht),se.envMapRotation=se.environment!==null&&L.envMap===null?Y.environmentRotation:L.envMapRotation,Ze===void 0&&(L.addEventListener("dispose",ei),Ze=new Map,se.programs=Ze);let pt=Ze.get(Ye);if(pt!==void 0){if(se.currentProgram===pt&&se.lightsStateVersion===Ve)return Vh(L,Fe),pt}else Fe.uniforms=he.getUniforms(L),D!==null&&L.isNodeMaterial&&D.build(L,ue,Fe),L.onBeforeCompile(Fe,E),pt=he.acquireProgram(Fe,Ye),Ze.set(Ye,pt),se.uniforms=Fe.uniforms;const $e=se.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&($e.clippingPlanes=xe.uniform),Vh(L,Fe),se.needsLights=Kx(L),se.lightsStateVersion=Ve,se.needsLights&&($e.ambientLightColor.value=re.state.ambient,$e.lightProbe.value=re.state.probe,$e.sunLights.value=re.state.sun,$e.sunLightShadows.value=re.state.sunShadow,$e.directionalLights.value=re.state.directional,$e.directionalLightShadows.value=re.state.directionalShadow,$e.spotLights.value=re.state.spot,$e.spotLightShadows.value=re.state.spotShadow,$e.rectAreaLights.value=re.state.rectArea,$e.ltc_1.value=re.state.rectAreaLTC1,$e.ltc_2.value=re.state.rectAreaLTC2,$e.pointLights.value=re.state.point,$e.pointLightShadows.value=re.state.pointShadow,$e.hemisphereLights.value=re.state.hemi,$e.sunShadowMatrix.value=re.state.sunShadowMatrix,$e.sunShadowCascade.value=re.state.sunShadowCascade,$e.directionalShadowMatrix.value=re.state.directionalShadowMatrix,$e.spotLightMatrix.value=re.state.spotLightMatrix,$e.spotLightMap.value=re.state.spotLightMap,$e.pointShadowMatrix.value=re.state.pointShadowMatrix),se.lightProbeGrid=b.state.lightProbeGridArray.length>0,se.currentProgram=pt,se.uniformsList=null,pt}function Hh(L){if(L.uniformsList===null){const Y=L.currentProgram.getUniforms();L.uniformsList=Qr.seqWithValue(Y.seq,L.uniforms)}return L.uniformsList}function Vh(L,Y){const ue=ie.get(L);ue.outputColorSpace=Y.outputColorSpace,ue.batching=Y.batching,ue.batchingColor=Y.batchingColor,ue.instancing=Y.instancing,ue.instancingColor=Y.instancingColor,ue.instancingMorph=Y.instancingMorph,ue.skinning=Y.skinning,ue.morphTargets=Y.morphTargets,ue.morphNormals=Y.morphNormals,ue.morphColors=Y.morphColors,ue.morphTargetsCount=Y.morphTargetsCount,ue.numClippingPlanes=Y.numClippingPlanes,ue.numIntersection=Y.numClipIntersection,ue.vertexAlphas=Y.vertexAlphas,ue.vertexTangents=Y.vertexTangents,ue.toneMapping=Y.toneMapping}function qx(L,Y){if(L.length===0)return null;if(L.length===1)return L[0].texture!==null?L[0]:null;_.setFromMatrixPosition(Y.matrixWorld);for(let ue=0,se=L.length;ue<se;ue++){const re=L[ue];if(re.texture!==null&&re.boundingBox.containsPoint(_))return re}return null}function Yx(L,Y,ue,se,re){Y.isScene!==!0&&(Y=Be),ce.resetTextureUnits();const ke=Y.fog,Ve=se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial?Y.environment:null,Fe=U===null?E.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:mt.workingColorSpace,Ye=se.isMeshStandardMaterial||se.isMeshLambertMaterial&&!se.envMap||se.isMeshPhongMaterial&&!se.envMap,Ze=Me.get(se.envMap||Ve,Ye),ht=se.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,pt=!!ue.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),$e=!!ue.morphAttributes.position,bt=!!ue.morphAttributes.normal,Ht=!!ue.morphAttributes.color;let Ut=kn;se.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ut=E.toneMapping);const Ct=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,nn=Ct!==void 0?Ct.length:0,He=ie.get(se),un=b.state.lights;if(j===!0&&(ge===!0||L!==k)){const Nt=L===k&&se.id===B;xe.setState(se,L,Nt)}let Mt=!1;se.version===He.__version?(He.needsLights&&He.lightsStateVersion!==un.state.version||He.outputColorSpace!==Fe||re.isBatchedMesh&&He.batching===!1||!re.isBatchedMesh&&He.batching===!0||re.isBatchedMesh&&He.batchingColor===!0&&re._colorsTexture===null||re.isBatchedMesh&&He.batchingColor===!1&&re._colorsTexture!==null||re.isInstancedMesh&&He.instancing===!1||!re.isInstancedMesh&&He.instancing===!0||re.isSkinnedMesh&&He.skinning===!1||!re.isSkinnedMesh&&He.skinning===!0||re.isInstancedMesh&&He.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&He.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&He.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&He.instancingMorph===!1&&re.morphTexture!==null||He.envMap!==Ze||se.fog===!0&&He.fog!==ke||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==xe.numPlanes||He.numIntersection!==xe.numIntersection)||He.vertexAlphas!==ht||He.vertexTangents!==pt||He.morphTargets!==$e||He.morphNormals!==bt||He.morphColors!==Ht||He.toneMapping!==Ut||He.morphTargetsCount!==nn||!!He.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(Mt=!0):(Mt=!0,He.__version=se.version);let Pn=He.currentProgram;Mt===!0&&(Pn=ga(se,Y,re),D&&se.isNodeMaterial&&D.onUpdateProgram(se,Pn,He));let ti=!1,_i=!1,Ss=!1;const wt=Pn.getUniforms(),zt=He.uniforms;if(A.useProgram(Pn.program)&&(ti=!0,_i=!0,Ss=!0),se.id!==B&&(B=se.id,_i=!0),He.needsLights){const Nt=qx(b.state.lightProbeGridArray,re);He.lightProbeGrid!==Nt&&(He.lightProbeGrid=Nt,_i=!0)}if(ti||k!==L){A.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),wt.setValue(W,"projectionMatrix",L.projectionMatrix),wt.setValue(W,"viewMatrix",L.matrixWorldInverse);const yi=wt.map.cameraPosition;yi!==void 0&&yi.setValue(W,_e.setFromMatrixPosition(L.matrixWorld)),O.logarithmicDepthBuffer&&wt.setValue(W,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&wt.setValue(W,"isOrthographic",L.isOrthographicCamera===!0),k!==L&&(k=L,_i=!0,Ss=!0)}if(He.needsLights&&(un.state.sunShadowMap.length>0&&wt.setValue(W,"sunShadowMap",un.state.sunShadowMap,ce),un.state.directionalShadowMap.length>0&&wt.setValue(W,"directionalShadowMap",un.state.directionalShadowMap,ce),un.state.spotShadowMap.length>0&&wt.setValue(W,"spotShadowMap",un.state.spotShadowMap,ce),un.state.pointShadowMap.length>0&&wt.setValue(W,"pointShadowMap",un.state.pointShadowMap,ce)),re.isSkinnedMesh){wt.setOptional(W,re,"bindMatrix"),wt.setOptional(W,re,"bindMatrixInverse");const Nt=re.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),wt.setValue(W,"boneTexture",Nt.boneTexture,ce))}re.isBatchedMesh&&(wt.setOptional(W,re,"batchingTexture"),wt.setValue(W,"batchingTexture",re._matricesTexture,ce),wt.setOptional(W,re,"batchingIdTexture"),wt.setValue(W,"batchingIdTexture",re._indirectTexture,ce),wt.setOptional(W,re,"batchingColorTexture"),re._colorsTexture!==null&&wt.setValue(W,"batchingColorTexture",re._colorsTexture,ce));const Mi=ue.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&V.update(re,ue,Pn),(_i||He.receiveShadow!==re.receiveShadow)&&(He.receiveShadow=re.receiveShadow,wt.setValue(W,"receiveShadow",re.receiveShadow)),(se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial)&&se.envMap===null&&Y.environment!==null&&(zt.envMapIntensity.value=Y.environmentIntensity),zt.dfgLUT!==void 0&&(zt.dfgLUT.value=P1()),_i){if(wt.setValue(W,"toneMappingExposure",E.toneMappingExposure),He.needsLights&&$x(zt,Ss),ke&&se.fog===!0&&$.refreshFogUniforms(zt,ke),$.refreshMaterialUniforms(zt,se,le,q,b.state.transmissionRenderTarget[L.id]),He.needsLights&&He.lightProbeGrid){const Nt=He.lightProbeGrid;zt.probesSH.value=Nt.texture,zt.probesMin.value.copy(Nt.boundingBox.min),zt.probesMax.value.copy(Nt.boundingBox.max),zt.probesResolution.value.copy(Nt.resolution)}Qr.upload(W,Hh(He),zt,ce)}if(se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(Qr.upload(W,Hh(He),zt,ce),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&wt.setValue(W,"center",re.center),wt.setValue(W,"modelViewMatrix",re.modelViewMatrix),wt.setValue(W,"normalMatrix",re.normalMatrix),wt.setValue(W,"modelMatrix",re.matrixWorld),se.uniformsGroups!==void 0){const Nt=se.uniformsGroups;for(let yi=0,bs=Nt.length;yi<bs;yi++){const Xh=Nt[yi];ne.update(Xh,Pn),ne.bind(Xh,Pn)}}return Pn}function $x(L,Y){L.ambientLightColor.needsUpdate=Y,L.lightProbe.needsUpdate=Y,L.sunLights.needsUpdate=Y,L.sunLightShadows.needsUpdate=Y,L.directionalLights.needsUpdate=Y,L.directionalLightShadows.needsUpdate=Y,L.pointLights.needsUpdate=Y,L.pointLightShadows.needsUpdate=Y,L.spotLights.needsUpdate=Y,L.spotLightShadows.needsUpdate=Y,L.rectAreaLights.needsUpdate=Y,L.hemisphereLights.needsUpdate=Y}function Kx(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(L,Y,ue){const se=ie.get(L);se.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),ie.get(L.texture).__webglTexture=Y,ie.get(L.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:ue,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,Y){const ue=ie.get(L);ue.__webglFramebuffer=Y,ue.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(L,Y=0,ue=0){U=L,F=Y,H=ue;let se=null,re=!1,ke=!1;if(L){const Fe=ie.get(L);if(Fe.__useDefaultFramebuffer!==void 0){A.bindFramebuffer(W.FRAMEBUFFER,Fe.__webglFramebuffer),z.copy(L.viewport),Q.copy(L.scissor),ae=L.scissorTest,A.viewport(z),A.scissor(Q),A.setScissorTest(ae),B=-1;return}else if(Fe.__webglFramebuffer===void 0)ce.setupRenderTarget(L);else if(Fe.__hasExternalTextures)ce.rebindTextures(L,ie.get(L.texture).__webglTexture,ie.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const ht=L.depthTexture;if(Fe.__boundDepthTexture!==ht){if(ht!==null&&ie.has(ht)&&(L.width!==ht.image.width||L.height!==ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(L)}}const Ye=L.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(ke=!0);const Ze=ie.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Ze[Y])?se=Ze[Y][ue]:se=Ze[Y],re=!0):L.samples>0&&ce.useMultisampledRTT(L)===!1?se=ie.get(L).__webglMultisampledFramebuffer:Array.isArray(Ze)?se=Ze[ue]:se=Ze,z.copy(L.viewport),Q.copy(L.scissor),ae=L.scissorTest}else z.copy(Ee).multiplyScalar(le).floor(),Q.copy(de).multiplyScalar(le).floor(),ae=Ae;if(ue!==0&&(se=T),A.bindFramebuffer(W.FRAMEBUFFER,se)&&A.drawBuffers(L,se),A.viewport(z),A.scissor(Q),A.setScissorTest(ae),re){const Fe=ie.get(L.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Fe.__webglTexture,ue)}else if(ke){const Fe=Y;for(let Ye=0;Ye<L.textures.length;Ye++){const Ze=ie.get(L.textures[Ye]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Ye,Ze.__webglTexture,ue,Fe)}}else if(L!==null&&ue!==0){const Fe=ie.get(L.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Fe.__webglTexture,ue)}B=-1};function Wh(L){const Y=ie.get(L);return(Y.__readFormat!==L.format||Y.__readType!==L.type)&&(Y.__readFormat=L.format,Y.__readType=L.type,Y.__formatReadable=O.textureFormatReadable(L.format),Y.__typeReadable=O.textureTypeReadable(L.type)),Y}this.readRenderTargetPixels=function(L,Y,ue,se,re,ke,Ve,Fe=0){if(!(L&&L.isWebGLRenderTarget)){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=ie.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ve!==void 0&&(Ye=Ye[Ve]),Ye){A.bindFramebuffer(W.FRAMEBUFFER,Ye);try{const Ze=L.textures[Fe],ht=Ze.format,pt=Ze.type;L.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Fe);const $e=Wh(Ze);if($e.__formatReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($e.__typeReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=L.width-se&&ue>=0&&ue<=L.height-re&&W.readPixels(Y,ue,se,re,Re.convert(ht),Re.convert(pt),ke)}finally{const Ze=U!==null?ie.get(U).__webglFramebuffer:null;A.bindFramebuffer(W.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(L,Y,ue,se,re,ke,Ve,Fe=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=ie.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ve!==void 0&&(Ye=Ye[Ve]),Ye)if(Y>=0&&Y<=L.width-se&&ue>=0&&ue<=L.height-re){A.bindFramebuffer(W.FRAMEBUFFER,Ye);const Ze=L.textures[Fe],ht=Ze.format,pt=Ze.type;L.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Fe);const $e=Wh(Ze);if($e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const bt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,bt),W.bufferData(W.PIXEL_PACK_BUFFER,ke.byteLength,W.STREAM_READ),W.readPixels(Y,ue,se,re,Re.convert(ht),Re.convert(pt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);const Ht=U!==null?ie.get(U).__webglFramebuffer:null;A.bindFramebuffer(W.FRAMEBUFFER,Ht);const Ut=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Dd(W,Ut,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,bt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,ke),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(bt),W.deleteSync(Ut),ke}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,Y=null,ue=0){const se=Math.pow(2,-ue),re=Math.floor(L.image.width*se),ke=Math.floor(L.image.height*se),Ve=Y!==null?Y.x:0,Fe=Y!==null?Y.y:0;ce.setTexture2D(L,0),W.copyTexSubImage2D(W.TEXTURE_2D,ue,0,0,Ve,Fe,re,ke),A.unbindTexture()},this.copyTextureToTexture=function(L,Y,ue=null,se=null,re=0,ke=0){let Ve,Fe,Ye,Ze,ht,pt,$e,bt,Ht;const Ut=L.isCompressedTexture?L.mipmaps[ke]:L.image;if(ue!==null)Ve=ue.max.x-ue.min.x,Fe=ue.max.y-ue.min.y,Ye=ue.isBox3?ue.max.z-ue.min.z:1,Ze=ue.min.x,ht=ue.min.y,pt=ue.isBox3?ue.min.z:0;else{const zt=Math.pow(2,-re);Ve=Math.floor(Ut.width*zt),Fe=Math.floor(Ut.height*zt),L.isDataArrayTexture?Ye=Ut.depth:L.isData3DTexture?Ye=Math.floor(Ut.depth*zt):Ye=1,Ze=0,ht=0,pt=0}se!==null?($e=se.x,bt=se.y,Ht=se.z):($e=0,bt=0,Ht=0);const Ct=Re.convert(Y.format),nn=Re.convert(Y.type);let He;Y.isData3DTexture?(ce.setTexture3D(Y,0),He=W.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(ce.setTexture2DArray(Y,0),He=W.TEXTURE_2D_ARRAY):(ce.setTexture2D(Y,0),He=W.TEXTURE_2D),A.activeTexture(W.TEXTURE0),A.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,Y.flipY),A.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),A.pixelStorei(W.UNPACK_ALIGNMENT,Y.unpackAlignment);const un=A.getParameter(W.UNPACK_ROW_LENGTH),Mt=A.getParameter(W.UNPACK_IMAGE_HEIGHT),Pn=A.getParameter(W.UNPACK_SKIP_PIXELS),ti=A.getParameter(W.UNPACK_SKIP_ROWS),_i=A.getParameter(W.UNPACK_SKIP_IMAGES);A.pixelStorei(W.UNPACK_ROW_LENGTH,Ut.width),A.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ut.height),A.pixelStorei(W.UNPACK_SKIP_PIXELS,Ze),A.pixelStorei(W.UNPACK_SKIP_ROWS,ht),A.pixelStorei(W.UNPACK_SKIP_IMAGES,pt);const Ss=L.isDataArrayTexture||L.isData3DTexture,wt=Y.isDataArrayTexture||Y.isData3DTexture;if(L.isDepthTexture){const zt=ie.get(L),Mi=ie.get(Y),Nt=ie.get(zt.__renderTarget),yi=ie.get(Mi.__renderTarget);A.bindFramebuffer(W.READ_FRAMEBUFFER,Nt.__webglFramebuffer),A.bindFramebuffer(W.DRAW_FRAMEBUFFER,yi.__webglFramebuffer);for(let bs=0;bs<Ye;bs++)Ss&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ie.get(L).__webglTexture,re,pt+bs),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ie.get(Y).__webglTexture,ke,Ht+bs)),W.blitFramebuffer(Ze,ht,Ve,Fe,$e,bt,Ve,Fe,W.DEPTH_BUFFER_BIT,W.NEAREST);A.bindFramebuffer(W.READ_FRAMEBUFFER,null),A.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(re!==0||L.isRenderTargetTexture||ie.has(L)){const zt=ie.get(L),Mi=ie.get(Y);A.bindFramebuffer(W.READ_FRAMEBUFFER,I),A.bindFramebuffer(W.DRAW_FRAMEBUFFER,P);for(let Nt=0;Nt<Ye;Nt++)Ss?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,zt.__webglTexture,re,pt+Nt):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,zt.__webglTexture,re),wt?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Mi.__webglTexture,ke,Ht+Nt):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Mi.__webglTexture,ke),re!==0?W.blitFramebuffer(Ze,ht,Ve,Fe,$e,bt,Ve,Fe,W.COLOR_BUFFER_BIT,W.NEAREST):wt?W.copyTexSubImage3D(He,ke,$e,bt,Ht+Nt,Ze,ht,Ve,Fe):W.copyTexSubImage2D(He,ke,$e,bt,Ze,ht,Ve,Fe);A.bindFramebuffer(W.READ_FRAMEBUFFER,null),A.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else wt?L.isDataTexture||L.isData3DTexture?W.texSubImage3D(He,ke,$e,bt,Ht,Ve,Fe,Ye,Ct,nn,Ut.data):Y.isCompressedArrayTexture?W.compressedTexSubImage3D(He,ke,$e,bt,Ht,Ve,Fe,Ye,Ct,Ut.data):W.texSubImage3D(He,ke,$e,bt,Ht,Ve,Fe,Ye,Ct,nn,Ut):L.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,ke,$e,bt,Ve,Fe,Ct,nn,Ut.data):L.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,ke,$e,bt,Ut.width,Ut.height,Ct,Ut.data):W.texSubImage2D(W.TEXTURE_2D,ke,$e,bt,Ve,Fe,Ct,nn,Ut);A.pixelStorei(W.UNPACK_ROW_LENGTH,un),A.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Mt),A.pixelStorei(W.UNPACK_SKIP_PIXELS,Pn),A.pixelStorei(W.UNPACK_SKIP_ROWS,ti),A.pixelStorei(W.UNPACK_SKIP_IMAGES,_i),ke===0&&Y.generateMipmaps&&W.generateMipmap(He),A.unbindTexture()},this.initRenderTarget=function(L){ie.get(L).__webglFramebuffer===void 0&&ce.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?ce.setTextureCube(L,0):L.isData3DTexture?ce.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?ce.setTexture2DArray(L,0):ce.setTexture2D(L,0),A.unbindTexture()},this.resetState=function(){F=0,H=0,U=null,A.reset(),Z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}}function I1(i,e){const{unit:t,index:n}=e,s=i.userData.molecule;if(s==="channel"){const h=e.section??!!t.userData.representative,m={unit:t,section:!h};return{labels:["完整","剖面"],options:h?[m,e]:[e,m],active:h?1:0}}const r=s==="glycan"?"anchoredToProtein":s==="lipid"?"explodeY":"leaflet",a=h=>Number(h.userData[r])>0,o=t.parent?.children.filter(h=>h.userData[r]!==void 0&&a(h)!==a(t));if(!o?.length)return null;const l=h=>t.position.distanceToSquared(h.position),c={unit:o.sort((h,m)=>l(h)-l(m))[0],index:n};return{labels:s==="glycan"?["糖蛋白","糖脂"]:["外层","内层"],options:a(t)?[e,c]:[c,e],active:a(t)?0:1}}function L1(i,e){const t=document.createElement("div");t.className="membrane-compare",t.setAttribute("role","group"),t.setAttribute("aria-label","对照观察"),t.hidden=!0;let n=null;const s=[0,1].map(a=>{const o=document.createElement("button");return o.type="button",o.onclick=()=>{if(!n||a===n.active)return;n.active=a;const l=n.options[a];e(l)},t.append(o),o});t.addEventListener("pointerdown",a=>a.stopPropagation()),i.append(t);function r(a,o){if(!a||!o){t.hidden=!0;return}if((!n||n.options[n.active]!==o)&&(n=I1(a,o)),t.hidden=!n,!!n)for(const[l,c]of s.entries())c.textContent=n.labels[l],c.setAttribute("aria-pressed",String(l===n.active))}return{update:r,dispose(){t.remove(),n=null}}}const N1={membrane:[10,.127,.58,.47],head:[20,.058,.28,.77],protein:[15,.116,.49,.32],tissue:[11,.119,.46,.23],sugar:[32,.077,.28,.54],chain:[29,.06,.16,.3]},ih=`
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
float bioNoise(vec3 q){return bioSample(q).w;}`,D1=`
varying vec3 bioPosition;
uniform mat3 normalMatrix;
uniform vec4 uBioProfile;
// optical depth, scattering, wetness, transmission through the core
uniform vec4 uBioMedium;
${ih}
`,U1=`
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
`,F1=`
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
`,O1={head:[.77,.62,.62,.19],protein:[1.22,.51,.82,.05],tissue:[1.27,.4,.69,.08],sugar:[.64,.67,.53,.14],chain:[.78,.32,.48,.04],membrane:[.79,.48,.96,.12]};function _t(i,e){const t=e==="head"||e==="sugar"?"#define BIO_POLAR":e==="membrane"?"#define BIO_SHEET":"";return i.customProgramCacheKey=()=>"atlas-bio-3-"+t,i.onBeforeCompile=n=>{n.uniforms.uBioProfile={value:new Dt(...N1[e])},n.uniforms.uBioMedium={value:new Dt(...O1[e])},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 bioPosition;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        bioPosition=position;
        #ifdef USE_INSTANCING
          bioPosition=(instanceMatrix*vec4(position,1.)).xyz;
        #endif`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+t+`
`+D1).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+U1).replace("#include <opaque_fragment>",F1+`
#include <opaque_fragment>`)},i}const er=new N;function Rn(i,e,t,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;er.copy(e),er[n]=0,er.normalize();const c=.5*a/(a+o),h=1-er.angleTo(i)/l;return Math.sign(er[t])===1?h*c:o/(a+o)+c+c*(1-h)}class yl extends wn{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new N,c=new N,h=new N(e,t,n).divideScalar(2).subScalar(r),m=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,g=m.length/6,x=new N,d=.5/a;for(let p=0,M=0;p<m.length;p+=3,M+=2)switch(l.fromArray(m,p),c.copy(l),c.x-=Math.sign(c.x)*d,c.y-=Math.sign(c.y)*d,c.z-=Math.sign(c.z)*d,c.normalize(),m[p+0]=h.x*Math.sign(l.x)+c.x*r,m[p+1]=h.y*Math.sign(l.y)+c.y*r,m[p+2]=h.z*Math.sign(l.z)+c.z*r,u[p+0]=c.x,u[p+1]=c.y,u[p+2]=c.z,Math.floor(p/g)){case 0:x.set(1,0,0),f[M+0]=Rn(x,c,"z","y",r,n),f[M+1]=1-Rn(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),f[M+0]=1-Rn(x,c,"z","y",r,n),f[M+1]=1-Rn(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),f[M+0]=1-Rn(x,c,"x","z",r,e),f[M+1]=Rn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[M+0]=1-Rn(x,c,"x","z",r,e),f[M+1]=1-Rn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[M+0]=1-Rn(x,c,"x","y",r,e),f[M+1]=1-Rn(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),f[M+0]=Rn(x,c,"x","y",r,e),f[M+1]=1-Rn(x,c,"y","x",r,t);break}}static fromJSON(e){return new yl(e.width,e.height,e.depth,e.segments,e.radius)}}function B1(i=1,e=.12,t=0){const n=new Pt(i,40,28),s=n.attributes.position;for(let r=0;r<s.count;r++){const a=s.getX(r)/i,o=s.getY(r)/i,l=s.getZ(r)/i,c=Math.sin(a*4.1+t)*Math.cos(o*3.3-l*2.7)+.4*Math.sin(l*9+o*5+t)*Math.cos(a*7-o*2),h=1+e*c;s.setXYZ(r,a*i*h,o*i*h,l*i*h)}return n.computeVertexNormals(),n}function k1(i,e,t,n=.15,s=0){const r=new Pt(1,40,20),a=r.attributes.position;for(let o=0;o<a.count;o++){const l=a.getX(o),c=a.getY(o),h=a.getZ(o),m=1+.065*Math.sin(l*5+s)*Math.cos(h*6);a.setXYZ(o,l*i*m,c*t+n*(l*l+.4*h*h)+t*.3*Math.sin(l*5+h*3+s),h*e*m)}return r.computeVertexNormals(),r}function ki(i,e,t,n=48){return new ln([new pe(e,-t/2),new pe(i,-t/2),new pe(i,t/2),new pe(e,t/2),new pe(e,-t/2)],n)}function It(i,e,t,n,s=[1,1,1],r=""){const a=new fn(new Pt(t,12,8),new ui({color:n,roughness:.62,metalness:.02}),e.length),o=new At;return o.scale.set(...s),e.forEach((l,c)=>{o.position.fromArray(l),o.updateMatrix(),a.setMatrixAt(c,o.matrix)}),a.name=r,i.add(a),a}function ea(i,{width:e,depth:t,y:n=0,half:s=.23,spacing:r=.22,holes:a=[],ellipse:o=!1,mosaic:l=!1,transport:c=!1}){const h=new Oe;h.name="phospholipid-bilayer",h.position.y=n;const m=[],u=Math.floor(e/r),f=Math.floor(t/r);for(let w=0;w<=u;w++)for(let b=0;b<=f;b++){const R=-e/2+w*e/u+Math.sin(w*7+b*11)*r*.08,v=-t/2+b*t/f+Math.cos(w*9-b*4)*r*.08;c&&v>0&&a.slice(0,2).some(([S,,E])=>Math.abs(R-S)<E+.08*v)||o&&(R/(e/2))**2+(v/(t/2))**2>1||a.some(([S,E,C])=>Math.hypot(R-S,v-E)<C)||m.push([R,v])}const g=l||c,x=g?r*.488:Math.min(r*.411,s*.63),d=s-x*.61,p=x*(g?.16:.206),M=new An(l?[new N(0,s-x*.45,0),new N(-.065*x,d*.76,.04*x),new N(-.036*x,d*.48,-.045*x),new N(-.095*x,d*.25,.01*x),new N(-.1*x,p*1.33,.016*x)]:[new N(0,d,0),new N(-.07*x,d*.78,.065*x),new N(-.038*x,d*.53,-.035*x),new N(-.13*x,d*.27,.06*x),new N(-.08*x,.012,0)]),y=new An(l?[new N(0,s-x*.45,0),new N(-.04*x,d*.78,.036*x),new N(-.12*x,d*.52,-.066*x),new N(.24*x,d*.36,-.018*x),new N(.56*x,p*2.85,.12*x)]:[new N(0,d,0),new N(-x*.034,d*.82,.01),new N(.022*x,d*.55,-.01),new N(x*.51,d*.32,.02),new N(x*.62,.013,.012)]);for(const w of l?[[1],[-1]]:[[-1,1]]){const b=[],R=[],v=[],S=l?new Oe:h;l&&(S.userData.explodeY=w[0]*1.35,h.add(S));for(const[C,D]of m)for(const T of w)b.push([C,T*s,D]),R.push([C-x*.45,D,T]),v.push([C+x*.45,D,T]);const E=It(S,b,x,l?4431574:4235167,[1,l?1:.85,1],"polar-heads");if(g){E.material.dispose(),E.geometry.dispose(),E.geometry=new Pt(x,22,15),E.material=new hs({color:16777215,roughness:.192,metalness:.013,clearcoat:.95,clearcoatRoughness:.129,ior:1.38,vertexColors:!0});const C=E.geometry.attributes.position,D=new Float32Array(C.count*3),T=new Ge;for(let H=0;H<C.count;H++){const U=Math.abs(C.getY(H)/x);T.setRGB(.46+.54*U,.6+.4*U,.65+.35*U).toArray(D,H*3)}E.geometry.setAttribute("color",new dn(D,3));const I=new Ge(c?747118:939656),P=new Ge(c?6673349:7851245),F=new At;b.forEach(([H,U,B],k)=>{const z=.38+.086*Math.cos(k*2.63)+.068*Math.sin(B*9)+.036*Math.sign(U),Q=.978+.034*Math.cos(2.39*k);F.position.set(H,U+x*.143*Math.sin(3.8*H+2.1*B+.6*Math.cos(k)),B),F.scale.set(Q,.95+.061*Math.sin(k*1.31),Q),F.updateMatrix(),E.setMatrixAt(k,F.matrix),E.setColorAt(k,T.copy(I).lerp(P,z))})}else E.material.roughness=.32,E.material.metalness=.09,E.material.color.setHex(2849927);_t(E.material,"head");for(const[C,D,T]of[[R,M,"saturated-tails"],[v,y,"kinked-tails"]]){const I=l?_(D,p):new Vn(D,g?15:6,p,g?8:5,!1),P=new fn(I,new ui({color:g?16777215:2583929,roughness:g?.38:.7,metalness:.07}),C.length),F=T==="kinked-tails",H=c?F?4624028:7524300:F?4490666:8236748;l&&(P.userData.tailPigment=H);const U=new Ge;if(g&&!l){const k=P.geometry.attributes.position;for(let z=0;z<k.count;z++){const Q=P.geometry.attributes.uv.getX(z),ae=D.getPointAt(Q),be=(1-.16*Q)*(.97+.057*Math.cos(34*Q)),we=new N().fromBufferAttribute(k,z).sub(ae).multiplyScalar(be).add(ae);k.setXYZ(z,we.x,we.y,we.z)}P.geometry.computeVertexNormals()}g&&_t(P.material,"chain");const B=new At;C.forEach(([k,z,Q],ae)=>{if(B.position.set(k,0,z),B.rotation.x=Q<0?Math.PI:0,g){const be=.66*Math.sin(ae*2.3+.9*Math.sign(Q))+.11*Math.cos(k*4.7+z*3.1),we=(T==="kinked-tails"?1:-1)*x*.45;B.position.set(k+we*(Math.cos(be)-1),0,z-Q*we*Math.sin(be)),B.rotation.set(Q<0?Math.PI:0,be,0),B.scale.y=1+.034*Math.sin(ae*2.835)+.018*Q*Math.sin(3.8*k+2.1*z);const ze=Math.max(Math.abs(z*2/t),Math.abs(k*2/e)),q=.091+.909*Ot.smoothstep(ze,.76,l?.97:1);P.setColorAt(ae,U.setHex(H).multiplyScalar(q))}B.updateMatrix(),P.setMatrixAt(ae,B.matrix)}),P.name=T,S.add(P)}}return h.userData.leafletHalfThickness=s,h.userData.lipidCount=m.length*2,i.add(h),h;function _(w,b){const S=w.computeFrenetFrames(17,!1),E=[],C=[],D=[],T=new N,I=new N;w.getPointAt(0,T).addScaledVector(S.tangents[0],-.86*b),E.push(T.x,T.y,T.z),C.push(0,.5);for(let F=0;F<=18;F++){const H=Math.min(F,17),U=H/17;w.getPointAt(U,I);const B=F>17;B&&I.addScaledVector(S.tangents[H],.64*b);const k=b*(1-.14*U)*(.97+.06*Math.cos(10*Math.PI*U))*(B?.71:1);for(let z=0;z<10;z++){const Q=2*Math.PI*z/10;T.copy(I).addScaledVector(S.normals[H],-k*Math.cos(Q)).addScaledVector(S.binormals[H],k*Math.sin(Q)),E.push(T.x,T.y,T.z),C.push(U,z/10);const ae=1+F*10+z,be=1+F*10+(z+1)%10;F===0?D.push(0,ae,be):D.push(ae-10,ae,be-10,ae,be,be-10),B&&D.push(be,ae,191)}}w.getPointAt(1,T).addScaledVector(S.tangents[17],.9*b),E.push(T.x,T.y,T.z),C.push(1,.5);const P=new Tt;return P.setAttribute("position",new Je(E,3)),P.setAttribute("uv",new Je(C,2)),P.setIndex(D),P.computeVertexNormals(),P}}const We=Math.PI*2;function Xe(i,e={}){return new ui({color:i,roughness:e.roughness??.36,metalness:e.metalness??.18,transparent:e.transparent??!1,opacity:e.opacity??1,emissive:e.emissive??0,emissiveIntensity:e.emissiveIntensity??1,side:e.side??hi})}function ta(i,e=1.6){return new ui({color:i,emissive:i,emissiveIntensity:e,roughness:.28,metalness:.1,transparent:!0,opacity:.92})}function Jt(i,e=.18,t={}){return new hs({color:i,transparent:!0,opacity:e,roughness:.16,metalness:.05,clearcoat:1,clearcoatRoughness:.2,ior:1.33,side:Ft,depthWrite:!1,...t})}function Se(i,e,t,n,s,r){const a=new kt(i,e);return t&&a.position.set(t[0],t[1],t[2]),n&&a.rotation.set(n[0],n[1],n[2]),r&&a.scale.set(r[0],r[1],r[2]),s.add(a),a}function Qe(i,e,t,n,s={}){const r=s.glass?Jt(t,s.opacity??.3):s.glow?ta(t,s.glow):Xe(t,s);return Se(new Pt(e,s.segments??24,s.rings??16),r,n,null,i,s.scale)}function zi(i,e,t,n,s,r=null,a={}){return Se(new Gr(e,t,6,14),a.glass?Jt(n,a.opacity??.2):Xe(n,a),s,r,i,a.scale)}function et(i,e,t,n,s,r,a=null,o={}){const l=o.glass?Jt(s,o.opacity??.2):o.glow?ta(s,o.glow):Xe(s,o),c=Math.min(e,t,n)*.16;return Se(new yl(e,t,n,2,c),l,r,a,i)}function Et(i,e,t,n,s=[1,1,1],r=0,a={}){const o=Se(B1(e,a.strength??.1,r),a.glass?Jt(t,a.opacity??.2):Xe(t,{roughness:.65,metalness:.02,...a}),n,null,i,s);if(a.glass||_t(o.material,e>.5?"tissue":"protein"),a.granular){const l=o.geometry.attributes.position,c=[];for(let h=3;h<26;h+=2)for(let m=h%3;m<40;m+=3){const u=h*41+m;c.push([l.getX(u)*.985,l.getY(u)*.985,l.getZ(u)*.985])}It(o,c,e*.045,t,[1,1,1],"molecular-surface-relief")}return o}function Sl(i,e,t,n,s,r,a=.15,o=0){return Se(k1(e,t,n,a,o),_t(Xe(s,{roughness:.49,metalness:.02,transparent:!0,opacity:.89}),"tissue"),r,null,i)}function gt(i,e,t,n,s,r=null,a={}){return Se(new Oi(e,t,12,40,a.arc??We),a.glow?ta(n,a.glow):Xe(n,a),s,r,i)}function ft(i,e,t,n,s={}){const r=new An(e.map(o=>new N(...o)),!1,"catmullrom",.4),a=new Vn(r,s.segments??64,t,8,!1);return Se(a,s.glow?ta(n,s.glow):Xe(n,s),null,null,i)}function ot(i,e,t){const n=new Oe;return n.userData.dissection={title:e,note:t},i.add(n),n}function Ce(i,e,t,n=""){i.userData.labels||(i.userData.labels=[]),i.userData.labels.push({text:e,sub:n,position:new N(...t)})}function pn(i){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function bl(i,e){return i.userData.distance=e,i}function El(i,e,t,n,s,r=[0,0,0]){const a=new Oe;a.position.set(...s),a.rotation.set(...r);const o=Array.from({length:34},(c,h)=>{const m=h%17/16,u=h<17?m:(33-h)/16,f=h<17?-1:1;return new pe(e*u,f*t*(.17+.4*(1-u*u)))}),l=new ln(o,48);return Se(l,Jt(n,.275,{roughness:.08,clearcoatRoughness:.11,ior:1.52,iridescence:.24,iridescenceIOR:1.35,iridescenceThicknessRange:[135,330]}),null,null,a),gt(a,e+.015,.018,12582128,[0,t/2,0],[Math.PI/2,0,0],{transparent:!0,opacity:.5}),gt(a,e+.015,.018,12582128,[0,-t/2,0],[Math.PI/2,0,0],{transparent:!0,opacity:.5}),i.add(a),a}function wl(i,e,t,n,s,r=[0,0,0]){const a=new Oe;return a.position.set(...s),a.rotation.set(...r),et(a,e+.12,t+.12,.055,662304,[0,0,0],null,{metalness:.45}),et(a,e,t,.045,n,[0,0,.01],null,{glow:.45}),i.add(a),a}function Al(i,e,t,n,s,r=[0,0,0],a=.2){return Se(new rt(e*.55,e,t,16,1,!0),new Wt({color:n,transparent:!0,opacity:a,side:Ft,depthWrite:!1,blending:gn}),s,r,i)}function sh(i,e,t,n,s){const o=[],l=[],c=[],h=new Ge,m=s?1:.92;for(let g=0;g<=52;g++){const x=Math.PI*g/52,d=Math.cos(x),p=g===0||g===52,M=p?0:Math.pow(Math.sin(x),.49),y=.733*d,_=Math.exp(-Math.pow((Math.abs(y)-.52)/.205,2)),w=Ot.smoothstep(Math.abs(y),.115,.71),b=.134+.113*w,R=m*(.454+.138*_+.041*w+.022*Math.sin(6*y+e)),v=.095*Math.sin(4.5*y)+.031*Math.sin(7*y+e);for(let S=0;S<(p?1:48);S++){const E=We*S/48,C=Math.cos(E),D=Math.sin(E),T=M*C*(1+.45*D*D),I=M*D*(1+.45*C*C),P=i+v+T*(.607+.107*_+.025*Math.cos(7*y+e)),F=Math.cos(10*T+4*y+e),H=Math.sin(9*y+e-4*T)*Math.cos(5*T+1.6*y),U=.024*H+.013*F+.006*Math.sin(23*y-7*T+e),B=.5*(b+R+I*(R-b))+M*U*(.65+.5*I)+.005*T*Math.sin(13*y+e),k=y*(1+.034*Math.cos(e))+M*(.041*T*Math.sin(5*y+e)+.064*I*(.3+d)+.015*H);o.push(B*Math.cos(P),k,B*Math.sin(P));const z=Math.max(0,-I),Q=Math.pow(Math.max(0,T*n),7)*Math.exp(-30*(I+.32)**2),ae=1-.49*T*T-.36*z*(1-w);h.copy(t[0]).lerp(t[1],.23+.36*_+.15*d+.08*Math.sin(e)).multiplyScalar(ae*(1+.09*F+.13*H)).lerp(t[2],.55*Q+z*(.055+.41*w)),h.toArray(l,l.length)}}const u=o.length/3-1;for(let g=0;g<52;g++)for(let x=0;x<48;x++){const d=(x+1)%48,p=1+48*(g-1),M=p+x,y=p+d;g===0?c.push(0,M+48,y+48):g===51?c.push(M,u,y):c.push(M,M+48,y,y,M+48,y+48)}const f=new Tt;return f.setAttribute("position",new Je(o,3)),f.setAttribute("color",new Je(l,3)),f.setIndex(c),f.computeVertexNormals(),f}function rh(i){return{violet:[3675231,11367399,14531839],indigo:[1319810,5728237,8513791],blue:[602500,2392528,7466239]}[i].map(e=>new Ge(e))}function ah(i,e,t,n=0){const s=rh(t),r=new Oe;r.name="channel-lumen",i.add(r);const a=e?4:6,o=e?t==="blue"?Math.PI/2:1.25:.72+n*.31;r.userData.pore={offset:o,seed:n,palette:t};const l=_t(new hs({vertexColors:!0,roughness:.305,metalness:.036,clearcoat:.71,clearcoatRoughness:.2}),"protein");for(let c=0;c<a;c++){const h=o+(e?c+1.5:c)*We/6,m=e?c===0?-1:c===a-1?1:0:0,u=sh(h,c*1.3+n,s,m,e),f=Se(u,l,null,null,r);f.name="pore-subunit-"+c}return r}function z1(i,e){const t=i.children[0],{offset:n,seed:s,palette:r}=t.userData.pore;if(e&&t.children.length===6){const a=(Math.round((1.25-n)*6/We-.5)+6)%6;t.remove(t.children[a],t.children[(a+1)%6])}else if(!e&&t.children.length===4){const a=rh(r),o=t.children[0].material;for(let l=4;l<6;l++){const c=sh(n+(l+1.5)*We/6,l*1.3+s,a,0,!0),h=new kt(c,o);h.userData.inspectionGeometry=!0,h.name="pore-subunit-"+l,t.add(h)}}i.userData.representative=e}function Tl(i,e){let t=e?.object;if(i.userData.molecule==="lipid"){const n=i.children[0];return t?.parent?.parent===n&&e?.instanceId!==void 0?{unit:t.parent,index:e.instanceId}:{unit:n.children[0],index:0}}for(;t&&t.parent!==i;)t=t.parent||void 0;return{unit:t||i.children.find(n=>n.userData.representative)||i}}function G1(i,e){const t=new Oe,n=new vt,s=new Ge;t.userData.leaflet=Math.sign(i.userData.explodeY);for(const r of i.children){if(!(r instanceof fn))continue;if(e<0||e>=r.count)throw RangeError("Lipid index outside leaflet");const a=new fn(r.geometry,r.material,1);r.getMatrixAt(e,n),a.setMatrixAt(0,n),r.instanceColor&&(r.userData.tailPigment!==void 0?s.setHex(r.userData.tailPigment):r.getColorAt(e,s),a.setColorAt(0,s)),a.name=r.name,t.add(a)}return t}function H1(i){const e=i.unit.clone(!0);return e.position.setScalar(0),e.quaternion.identity(),e.scale.setScalar(1),z1(e,i.section??!!i.unit.userData.representative),e}function Rl(i){i.traverse(e=>{e instanceof fn&&e.dispose(),e instanceof kt&&e.userData.inspectionGeometry&&e.geometry.dispose()}),i.removeFromParent()}function oh(i,e){switch(i){case"lipid":return{text:e.userData.leaflet>0?"这枚磷脂来自外层。蓝色的亲水头朝向细胞外液，两条疏水尾链伸向膜中央。":"这枚磷脂来自内层。蓝色的亲水头朝向细胞质，两条疏水尾链伸向膜中央。",tip:"比较两条尾链。一条较直，另一条有折角。转动分子，观察折角如何影响相邻尾链的紧密排列。"};case"channel":return e.userData.representative?{text:"这是通道蛋白的局部剖面。模型省去了两个亚基，便于从侧面看到中央的亲水孔道。",tip:"切到俯视，沿孔道看进去。两端的开口较宽，中间较窄。"}:{text:"这条通道由六个亚基围成。它们的外侧接触膜脂，内侧围出亲水孔道。",tip:"切到俯视，找出六个亚基之间的孔口。侧面看不到孔道，是因为近侧的亚基挡住了视线。"};case"sterol":return{text:(e.userData.leaflet>0?"外层":"内层")+"的胆固醇插在磷脂尾链之间。浅黄色的羟基靠近亲水头部，四环骨架和短烃链伸入疏水区。",tip:"从羟基沿着分子看，三个六元环与一个五元环连成刚性骨架。"};case"glycan":return{text:e.userData.anchoredToProtein?"这条糖链连接在膜蛋白上，形成糖蛋白。展开时它和膜蛋白留在一起。":"这条糖链连接在外层膜脂上，形成糖脂。展开时它随外层磷脂一起移动。",tip:"从连接端沿分支走到糖链末端。这些分支伸向细胞外，参与细胞识别。"}}}const Cl="#83dcff",lh="#d0b7ff",V1="#ffcd78",ch="#f7a3e1";function na(i,e){const t=new vt;return i.getMatrixAt(e,t),new N().setFromMatrixPosition(t)}function uh(i,e){const{position:t,uv:n}=i.geometry.attributes;let s=1/0,r=0;const a=new N,o=new N,l=new vt;for(let c=0;c<t.count;c++){const h=Math.abs(n.getX(c)-e);h<s-1e-6&&(s=h,r=0,a.setScalar(0)),h<=s+1e-6&&(a.add(o.fromBufferAttribute(t,c)),r++)}return i.getMatrixAt(0,l),a.divideScalar(r).applyMatrix4(l)}function hh(i,e){if(i==="lipid"){const[t,n,s]=e.children;return[{name:"亲水头部",at:na(t,0),hue:Cl,owner:t},{name:"较直的尾链",at:uh(n,.75),hue:Cl,owner:n},{name:"弯折的尾链",at:uh(s,.54),hue:"#60c4ee",owner:s}]}if(i==="sterol"){const t=e.children[0];return[{name:"羟基",at:na(t,0),hue:"#fff2ae",owner:t,atoms:[0,0]},{name:"四环骨架",at:na(t,9),hue:V1,owner:t,atoms:[1,17]},{name:"烃链",at:na(t,24),hue:"#ffaf62",owner:t,atoms:[20,27]}]}if(i==="glycan"){const t=e.children.filter(n=>n instanceof kt&&n.geometry.type==="SphereGeometry");return[{name:"糖链末端",at:t.at(-1).position,hue:ch,owner:t.at(-1)},{name:"分支点",at:t[1].position,hue:ch,owner:t[1]},{name:e.userData.anchoredToProtein?"连接蛋白质":"连接膜脂",at:new N,hue:lh,owner:e.children[0]}]}if(i==="channel"){const t=e.children[0].children.map(n=>{const s=n.geometry;return s.boundingBox||s.computeBoundingBox(),s.boundingBox.getCenter(new N)});return[{name:e.userData.representative?"亲水孔道":"孔口",at:new N,hue:Cl},{name:"通道亚基",at:t[0],hue:lh,candidates:t}]}return[]}function W1(i,e,t,n=hh(t,e)){const s=new ul,r=new pe;s.layers.mask=i.layers.mask;const a=i.getWorldDirection(new N).negate().transformDirection(e.matrixWorld.clone().invert());function o(c){const h=c.clone().applyMatrix4(e.matrixWorld);return{world:h,screen:h.clone().project(i)}}function l({world:c,screen:h}){return s.setFromCamera(r.set(h.x,h.y),i),s.far=c.distanceTo(s.ray.origin),s.intersectObject(e,!0)[0]}return n.map((c,h)=>{if(t==="channel"){if(h===0){if(e.userData.representative){const d=o(c.at);if(!l(d))return{screen:d.screen,name:"亲水孔道"}}if(Math.abs(a.y)<.25)return null;const x=o(new N(0,Math.sign(a.y)*.61,0));return l(x)?null:{screen:x.screen,name:"孔口"}}const f=o(new N).screen,g=(c.candidates||[]).map((x,d)=>{const p=o(x),M=x.dot(a),_=p.screen.distanceTo(f)+M*.24-(p.screen.x>f.x?.04:0);return{point:p,j:d,score:_}});g.sort((x,d)=>d.score-x.score);for(const{j:x,point:d}of g)if(l(d)?.object===e.children[0].children[x])return{screen:d.screen,name:c.name};return null}const m=o(c.at),u=l(m);return u&&u.object!==c.owner||u&&c.atoms&&(u.instanceId===void 0||u.instanceId<c.atoms[0]||u.instanceId>c.atoms[1])?null:{screen:m.screen,name:c.name}})}function X1(i){const e=document.createElementNS("http://www.w3.org/2000/svg","svg");e.setAttribute("class","molecule-marks"),e.setAttribute("aria-hidden","true"),e.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:hidden;z-index:1",i.append(e);const t=Array.from({length:3},()=>{const a=document.createElementNS(e.namespaceURI,"g");return a.innerHTML='<path fill="none" stroke-width="1" stroke-opacity=".68"/><circle r="3" stroke-width="1.4" fill="#092031"/><text font-weight="500" fill="#ecf8ff" stroke="#061420" stroke-width="4" stroke-linejoin="round" paint-order="stroke" dominant-baseline="central"/>',e.append(a),{el:a,line:a.children[0],dot:a.children[1],text:a.children[2]}});let n=null,s=[];function r(a,o,l){if(n!==o&&(n=o,s=o&&l?hh(l,o):[]),e.style.display=s.length?"block":"none",!o||!s.length)return;const c=i.clientWidth,h=i.clientHeight,m=c<460?12:c<760?13:15,u=i.querySelector("#backToAssembly:not([hidden]),.membrane-compare:not([hidden])")?54:18,f=[[],[]],g=W1(a,o,l,s),x=[];t.forEach(({el:d,line:p,dot:M,text:y},_)=>{d.style.display="none";const w=s[_],b=g[_];if(!b)return;const{screen:R,name:v}=b;if(Math.abs(R.z)>1||Math.abs(R.x)>.97||Math.abs(R.y)>.96)return;const S=c*(1+R.x)/2,E=h*(1-R.y)/2;if(x.some(k=>Math.hypot(k.x-S,k.y-E)<m*.88))return;const C=g[3-_],D=l==="lipid"&&_>0&&C?R.x<C.screen.x?-1:1:Math.abs(R.x)>.12?Math.sign(R.x):_%2===0?1:-1,T=v.length*m+16;let I=D;(I>0?c-S:S)<T+28&&(I=-D);const P=f[I>0?1:0],F=Ot.clamp(S+I*Math.min(.24*c,.38*h),T,c-T);if((F-S)*I<24)return;const H=[0,30,-30,60,-60],U=Ot.clamp(E+(E-h*.5)*.17,u,h-18),B=H.map(k=>U+k).find(k=>k>=u&&k<=h-16&&P.every(z=>Math.abs(z-k)>=27));B!==void 0&&(x.push(new pe(S,E)),P.push(B),p.setAttribute("d",`M${S} ${E} L${S+I*Math.min(Math.abs(F-S)*.58,Math.abs(B-E)+12)} ${B} H${F}`),p.setAttribute("stroke",w.hue),M.setAttribute("cx",String(S)),M.setAttribute("cy",String(E)),M.setAttribute("stroke",w.hue),y.setAttribute("x",String(F+I*7)),y.setAttribute("y",String(B)),y.setAttribute("text-anchor",I>0?"start":"end"),y.setAttribute("font-size",String(m)),y.textContent=v,d.style.display="")})}return{draw:r,dispose(){e.remove()}}}function dh(i,e){const t=new Uo;t.background=new Ge(1055022);const n=(a,o,l,c,h,m,u)=>{const f=new kt(new Fi(c,h),new Wt({color:new Ge(m).multiplyScalar(u),toneMapped:!1}));f.position.set(a,o,l),f.lookAt(0,0,0),t.add(f)};n(-3.8,5.8,3.4,6.4,1.38,16772569,12),n(5.6,1.8,2,1.16,4.4,11658495,8.1),n(-5.2,.5,-3.3,1.1,5,9945087,8),n(.2,4,-5.5,7,1.45,13037311,11),n(.8,-4,2,5,.75,13479423,2.8),n(-3.6,1.9,-4.2,4.55,.46,16755656,11),n(-3.3,2.3,4.9,1.08,.34,15924479,13),n(4,-1.5,-4.6,3.5,.41,16759498,7);const s=new gl(i),r=s.fromScene(t,.025);for(const a of t.children)a instanceof kt&&(a.geometry.dispose(),a.material.dispose());return s.dispose(),e.environment=r.texture,e.environmentIntensity=.44,r}function q1(i,e,t=!0){const n=dh(i,e);e.add(new xu(14808063,7821193,.25));const s=new ds(16773861,2.04);s.position.set(-5.9,7.1,4.8),t&&(s.castShadow=!0,s.shadow.mapSize.set(1024,1024),s.shadow.intensity=.86,s.shadow.radius=2,s.shadow.normalBias=.005,s.shadow.bias=-24e-5,Object.assign(s.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.1,far:24}),s.shadow.camera.updateProjectionMatrix()),e.add(s);const r=new ds(10475007,.44);r.position.set(6,1,4);const a=new ds(10082047,3.08);a.position.set(2.5,3,-5);const o=new ds(16746674,.65);return o.position.set(-3,-3,-2),e.add(r,a,o),n}const ia={正视:[.06,-.12,0],侧视:[0,-Math.PI/2,0],俯视:[Math.PI/2,0,0]};function Pl(i,e){const t=i.clone(!0);e.matrixWorld.clone().invert().multiply(i.matrixWorld).decompose(t.position,t.quaternion,t.scale);const s=new Oe;s.add(t);const r=new Zt().setFromObject(t);return t.position.sub(r.getCenter(new N)),s}function Il(i,e,t,n){if(i.userData.molecule){if(n??=Tl(i,t),i.userData.molecule==="channel")return new Oe().add(H1(n));const{unit:r,index:a}=n;if(a===void 0)return Pl(r,e);const o=G1(r,a),l=new Zt().setFromObject(o).getCenter(new N),c=new Oe;return o.position.sub(l),c.add(o),c}let s;return i.traverse(r=>{r.userData.representative&&(s=r)}),Pl(s||i,e)}function Y1(i,e,t){const n=i.clone(!0);n.updateMatrixWorld(!0);const s=new Map;let r=n;n.traverse(u=>{e&&u.userData.specimen===e&&(r=u)}),r.traverse(u=>{u.userData.dissection&&s.set(u.userData.dissection.title,u)});const a=[];function o(u,f,g,x,d,p){const M=u.parent,y=u.position.clone(),_=M.worldToLocal(f.clone()),w=M.worldToLocal(g.clone()).addScaledVector(y.clone().sub(_),x);a.push({node:u,origin:y,target:w,scale:u.scale.clone(),factor:x,delay:d,duration:p})}const l=new Zt().setFromObject(r),c=l.getCenter(new N),h=t.map(u=>new Zt().setFromObject(s.get(u)).getSize(new N).y);t.forEach((u,f)=>{const g=s.get(u);if(g.userData.partIndex=f,!e)return;const x=new Zt().setFromObject(g),d=x.getCenter(new N),p=x.getSize(new N),M=e==="真核细胞",y=t.length-1-f,_=M?new N(c.x+.14*(y-3),l.min.y+.38+p.y/2+h.slice(f+1).reduce((R,v)=>R+v+.27,0),c.z):new N(c.x+(f%2-.5)*4.85,l.min.y+1.28+(2-Math.floor(f/2))*3,c.z),w=1,b=.5*f/Math.max(1,t.length-1);if(o(g,d,_,w,b,.5),u==="细胞质基质"||u==="拟核 DNA")for(const R of r.children.filter(v=>v.isMesh&&!v.userData.dissection))o(R,d,_,w,b,.5)}),e||n.traverse(u=>{const f=u.userData.explodeY;if(!f)return;const g=u.getWorldPosition(new N),x=g.clone();x.y+=f,o(u,g,x,1,f>0?0:.39,.61)});function m(u){for(const f of a){const g=Ot.smoothstep(u,f.delay,f.delay+f.duration);f.node.position.lerpVectors(f.origin,f.target,g),f.node.scale.copy(f.scale).multiplyScalar(Ot.lerp(1,f.factor,g))}}return{model:n,seek:m}}function tr(i,e){const t=document.createElement("button");return t.type="button",t.textContent=i,t.addEventListener("click",e),t}function $1(i,e){const t=tr("结构分解",W);t.className="cm-dissect-open",t.setAttribute("aria-haspopup","dialog");const n=document.createElement("dialog");n.className="ca-dissection",n.setAttribute("aria-label","模型结构分解"),n.innerHTML=`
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
          <div class="cad-controls"><span>三视图</span><button type="button" class="cad-back" aria-label="返回展开图" hidden>返回展开图</button><div class="cad-angles" aria-label="观察角度"></div></div>
          <div class="cad-caption" aria-live="polite"><h3></h3><p></p></div>
        </section>
        <aside class="cad-rail"><div class="cad-rail-head"><h3>结构分解</h3><div class="cad-subjects"></div></div><div class="cad-parts"></div></aside>
      </div>
    </div>`,i.append(t,n);const s=X=>n.querySelector(X),r=s(".cad-stage");let a=null,o=null;const l=s(".cad-back"),c=new Uo,h=new Zs(-1,1,1,-1,.01,220);h.position.z=90;const m=new Oe;c.add(m,new xu(15398655,4864610,.68));const u=new ds(16773605,1.7);u.position.set(4,6,7);const f=new ds(10731007,1.1);f.position.set(-5,3,-4),c.add(u,f);let g,x,d,p,M,y,_;const w=[],b=s(".cad-scrub"),R=b.querySelector("input"),v=new pe;let S,E,C,D=0,T=null,I=null;function P(){cancelAnimationFrame(E),E=null}function F(X){D=X,I=null,S.seek(X),R.value=Math.round(X*100),b.querySelector("output").value=R.value+"%"}function H(){if(P(),z="展开",!S){ge();return}const X=matchMedia("(prefers-reduced-motion: reduce)").matches;if(F(X?1:0),ge(),X)return;let he;function $(ee){he??=ee;const te=Math.min(1,(ee-he)/3400);F(te),J(),te<1?E=requestAnimationFrame($):E=null}E=requestAnimationFrame($)}R.addEventListener("input",()=>{S&&(P(),F(Number(R.value)/100),J())});let U=[],B=[],k=0,z="整体",Q="正视";const ae=new Mn,be=new Mn,we=new ul,ze=new Mn,q=new Map,le=new pe;let me=1,Ie=!1,Ee;function de(){le.set(0,0),me=1,be.copy(ae),I=null}function Ae(X,he,$,ee,te,xe=!1){m.clear(),m.add(X);let ve=xe?I:null;if(!ve){m.rotation.copy(xe?be:ee);const oe=new Zt().setFromObject(m);if(ve={size:oe.getSize(new N),center:m.worldToLocal(oe.getCenter(new N))},xe&&z==="单件"&&U[k]?.kind){m.rotation.set(0,0,0);const Z=new Zt().setFromObject(m,!0).getSize(new N).length()*.5;ve.center.setScalar(0),ve.size.setScalar(2*Z)}xe&&(I=ve)}m.rotation.copy(ee);const Le=m.localToWorld(ve.center.clone()),V=he/$,ye=Math.max(ve.size.y,ve.size.x/V,.01)*te/(xe?2*me:2);xe&&(Le.x-=2*ye*le.x,Le.y+=2*ye*le.y),h.left=-ye*V,h.right=ye*V,h.top=ye,h.bottom=-ye,h.position.set(Le.x,Le.y,Le.z+90),h.updateProjectionMatrix(),g.getSize(v),(v.x!==he||v.y!==$)&&g.setSize(he,$,!1),g.render(c,h)}function J(){if(!g||!n.open||!U.length)return;const X=z==="整体"?d:z==="展开"?p:U[k].model;Ae(X,Math.max(1,r.clientWidth),Math.max(1,r.clientHeight),ae,1.1,!0),a?.draw(h,z==="单件"?X.children[0]:null,U[k].kind)}function j(X,he){for(const $ of s(X).children)$.setAttribute("aria-pressed",String($.textContent===he))}function ge(X=!1){b.hidden=!(S&&z==="展开"),l.hidden=!(z==="单件"&&T),s(".cad-controls > span").hidden=!l.hidden;const he=z==="整体"?d:z==="展开"?p:U[k].model;if(s(".cad-identities").hidden=!(z==="整体"&&B.length===2&&(Q==="正视"||Q==="斜视")),C!==he){X||de();const ee=z==="展开"&&S;ee&&S.seek(1);for(const te of s(".cad-angles").children)Ae(he,136,66,new Mn(...ia[te.textContent]),1.1),te.querySelector("img").src=g.domElement.toDataURL();ee&&S.seek(D),C=he}r.classList.toggle("cad-mounted",z!=="单件"&&B.length===2),j(".cad-modes",z),j(".cad-angles",Q),j(".cad-subjects",_.userData.specimen),Array.from(s(".cad-parts").children).forEach((ee,te)=>ee.setAttribute("aria-pressed",String(te===k&&z==="单件")));const $=U[k];z==="单件"&&$.kind?o?.update($.source,$.pick):o?.update(),s(".cad-caption h3").textContent=z==="整体"?y.title:z==="展开"?(_.userData.specimen||y.title)+" · 展开":$.title,s(".cad-caption p").textContent=z==="整体"?y.summary:z==="展开"&&y.id==="membrane-mosaic"?"上下两个叶层沿膜法线分开，紫色膜蛋白和金色胆固醇留在中间。观察朝向细胞外的糖链，连在脂质上的随外侧叶层上移，连在膜蛋白上的留在原处。":z==="展开"&&S?"展开按顺序平移各部件，保留原有大小与朝向。拖动进度可以停在中间观察。":z==="展开"?"各结构已分开并独立缩放，便于辨认。点选部件可查看其形态与功能。":$.note,J()}function G(){const X=z==="单件"?U[k]:null;n.dispatchEvent(new CustomEvent("dissectionchange",{bubbles:!0,detail:X?{title:X.title,note:X.note,specimen:_.userData.specimen||y.title}:null}))}function _e(X){const he=U[k];Rl(he.model),he.pick=X,he.model=Il(he.source,he.basis,null,X),he.note=oh(he.kind,he.model.children[0]).text,ge(!0),G()}function Ue(X,he,$){P(),z==="展开"&&(T={progress:D,view:Q,rotation:ae.clone(),fitAngles:be.clone(),pan:le.clone(),zoom:me,panMode:Ie});const ee=U[X];ee.kind&&(he&&(Rl(ee.model),ee.source=he,ee.basis=p,ee.pick=Tl(he,$),ee.model=Il(he,p,$,ee.pick)),ee.note=oh(ee.kind,ee.model.children[0]).text,ie(!1)),k=X,z="单件",ge(),G()}function Be(){T&&(z="展开",Q=T.view,ae.copy(T.rotation),be.copy(T.fitAngles),le.copy(T.pan),me=T.zoom,ie(T.panMode),I=null,S&&F(T.progress),T=null,ge(!0),G())}l.onclick=Be;function Ke(X){P(),T=null,_=X;const he=[];if(_.traverse(ve=>{ve.userData.dissection&&he.push(ve)}),_.userData.specimen==="真核细胞"){const ve=["细胞膜","细胞核（含核仁）","内质网","高尔基体","线粒体","溶酶体","细胞质基质"];he.sort((Le,V)=>ve.indexOf(Le.userData.dissection.title)-ve.indexOf(V.userData.dissection.title))}U=he.map(ve=>{const Le=ve.userData.molecule,V=Le?Tl(ve):null;return{...ve.userData.dissection,kind:Le,pick:V,source:ve,basis:M,model:Il(ve,M,null,V)}}),k=0,S=y.id==="membrane-mosaic"||_.userData.specimen?Y1(d,_.userData.specimen,U.map(ve=>ve.title)):null,p=S?.model||new Oe;const ee=U.length>4?3:2,te=Math.ceil(U.length/ee),xe=U.map((ve,Le)=>{if(!S){const oe=ve.model.clone(!0),Re=new Zt().setFromObject(oe).getSize(new N);oe.scale.setScalar(Math.min(2.4/Math.max(Re.x,Re.z,.01),1.55/Math.max(Re.y,.01)));const Z=Math.floor(Le/ee),ne=Math.min(ee,U.length-Z*ee);oe.position.set((Le%ee-(ne-1)/2)*3,((te-1)/2-Z)*2.05,.34*Math.cos(Le*2)),oe.userData.partIndex=Le,p.add(oe)}const V=tr(ve.title,()=>Ue(Le));Ae(ve.model,160,88,new Mn(.14,-.19,0),1.18);const ye=document.createElement("img");return ye.alt="",ye.src=g.domElement.toDataURL(),V.prepend(ye),V});s(".cad-parts").replaceChildren(...xe),z==="展开"?H():ge()}function qe(X){Q=X,ae.set(...ia[X]),de(),ge()}function W(){if(n.open||t.hidden)return;if({model:M,spec:y}=e(),M.updateWorldMatrix(!0,!0),d=Pl(M,M),B=M.children.filter($=>$.userData.specimen),y.id==="membrane-mosaic"&&(a=X1(r),o=L1(r,_e)),r.classList.toggle("cad-mounted",B.length===2),B.length===2){const $=d.children[0].children.filter(ee=>ee.userData.specimen);d.updateMatrixWorld(!0);for(const[ee,te]of $.entries()){const xe=new Zt().setFromObject(te,!0);te.position.y-=1.78+xe.min.y,te.position.x+=ee?-.24:.24;const ve=te.children.find(Re=>["细胞膜","荚膜与细胞壁"].includes(Re.userData.dissection?.title));te.updateWorldMatrix(!0,!0);const Le=new Zt().setFromObject(ve,!0).getCenter(new N),V=ee?2.25:2.38,ye=[[0,-.23],[V-.06,-.23],[V,-.18],[V,-.035],[V-.04,0],[0,0]],oe=new kt(new ln(ye.map(([Re,Z])=>new pe(Re,Z)),96),new ui({color:1055524,metalness:.18,roughness:.55}));oe.position.set(Le.x,-1.87,Le.z),d.add(oe),w.push(oe)}}const X=B.at(-1)||M;s(".cad-head h2").textContent=y.title,s(".cad-subjects").replaceChildren(...B.map($=>tr($.userData.specimen,()=>{z="展开",Ke($),G()}))),z="整体";const he=["membrane-mosaic","prokaryote-eukaryote"].includes(y.id);Q=he?"斜视":"正视",ae.set(...y.id==="membrane-mosaic"?[.31,-.38,.065]:he?[.19,-.1,.01]:ia[Q]),Ee=Q,ze.copy(ae),ie(!1),n.showModal();try{g=new nh({antialias:!0,alpha:!0}),g.setClearColor(398366,0),g.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),g.toneMapping=Rs,g.toneMappingExposure=1.08,x=dh(g,c),r.append(g.domElement),Ke(X)}catch($){throw je(),$}}function nt(){P(),S=null,T=I=null,q.clear(),m.clear(),a?.dispose(),o?.dispose(),o=a=null;for(const X of U)X.kind&&Rl(X.model);U=[],B=[],C=null,d=p=M=_=null,s(".cad-parts").replaceChildren(),s(".cad-subjects").replaceChildren();for(const X of w.splice(0))X.geometry.dispose(),X.material.dispose();c.environment=null,x?.dispose(),x=null,g&&(g.domElement.remove(),g.dispose(),g.forceContextLoss(),g=null)}function je(){n.open&&(n.close(),z="整体",G()),nt()}s(".cad-close").addEventListener("click",je),n.addEventListener("cancel",X=>{X.preventDefault(),je()}),n.addEventListener("keydown",X=>X.stopPropagation());for(const X of["整体","展开","单件"])s(".cad-modes").append(tr(X,()=>{if(X==="单件")return Ue(k);if(X==="展开"&&T)return Be();T=null,X==="展开"?H():(P(),z=X,ge()),G()}));for(const X of Object.keys(ia)){const he=tr(X,()=>qe(X)),$=document.createElement("img");$.alt="",he.prepend($),s(".cad-angles").append(he)}const[O,A,K]=s(".cad-motion").children;function ie(X){Ie=X,O.setAttribute("aria-pressed",String(!X)),A.setAttribute("aria-pressed",String(X)),r.classList.toggle("cad-panning",X)}O.onclick=()=>ie(!1),A.onclick=()=>ie(!0),K.onclick=()=>{Q=Ee,ae.copy(ze),de(),ge()};function ce(){Q&&(Q="",s(".cad-identities").hidden=!0,j(".cad-angles",Q)),J()}function Me(X,he,$){const ee=r.getBoundingClientRect(),te=new pe(ee.left+ee.width/2,ee.top+ee.height/2),xe=Ot.clamp(me*$,.18,15)/me;le.multiplyScalar(xe).addScaledVector(X.clone().sub(te),-xe/ee.height).addScaledVector(he.clone().sub(te),1/ee.height),me*=xe}r.addEventListener("contextmenu",X=>X.preventDefault()),r.addEventListener("wheel",X=>{X.preventDefault();const he=X.deltaY*(X.deltaMode===1?16:X.deltaMode===2?r.clientHeight:1),$=new pe(X.clientX,X.clientY);Me($,$,Math.exp(-he*.0015)),ce()},{passive:!1}),r.addEventListener("pointerdown",X=>{if(![0,2].includes(X.button)||q.size>=2)return;const he=new pe(X.clientX,X.clientY),$=X.button===2||X.shiftKey;if(q.set(X.pointerId,{point:he,pan:Ie||$,moved:!1,pick:!$}),q.size>1)for(const ee of q.values())ee.pick=!1;r.setPointerCapture(X.pointerId)}),r.addEventListener("pointermove",X=>{const he=q.get(X.pointerId);if(!he)return;const $=new pe(X.clientX,X.clientY);if(q.size===2){const ee=Array.from(q.values()).find(ve=>ve!==he).point,te=Math.max(1,he.point.distanceTo(ee)),xe=Math.max(1,$.distanceTo(ee));Me(he.point.clone().lerp(ee,.5),$.clone().lerp(ee,.5),xe/te)}else{if(!he.moved&&he.point.distanceTo($)<4)return;he.pan?Me(he.point,$,1):(ae.y+=($.x-he.point.x)*.008,ae.x+=($.y-he.point.y)*.008)}he.moved=!0,he.point.copy($),ce()}),r.addEventListener("pointerup",X=>{const he=q.get(X.pointerId);if(q.delete(X.pointerId),!he?.pick||he.moved||z!=="展开"||Math.hypot(X.clientX-he.point.x,X.clientY-he.point.y)>=4)return;const $=r.getBoundingClientRect();we.setFromCamera(new pe((X.clientX-$.left)/$.width*2-1,1-(X.clientY-$.top)/$.height*2),h);const ee=we.intersectObjects(p.children,!0)[0];let te=ee?.object;for(;te&&te.userData.partIndex===void 0;)te=te.parent;te&&Ue(te.userData.partIndex,te,ee)});const Te=X=>q.delete(X.pointerId);r.addEventListener("pointercancel",Te),r.addEventListener("lostpointercapture",Te);const fe=new ResizeObserver(J);return fe.observe(r),{open:W,close:je,get visible(){return n.open},setAvailable(X){t.hidden=!X,!X&&n.open&&je()},dispose(){je(),fe.disconnect(),n.remove(),t.remove()}}}const sa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class vs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const K1=new Zs(-1,1,1,-1,0,1);class Z1 extends Tt{constructor(){super(),this.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Je([0,2,0,0,2,0],2))}}const J1=new Z1;class Ll{constructor(e){this._mesh=new kt(J1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,K1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Q1 extends vs{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof $t?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ks.clone(e.uniforms),this.material=new $t({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ll(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class fh extends vs{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class j1 extends vs{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class ex{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new pe);this._width=n.width,this._height=n.height,t=new on(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:hn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Q1(sa),this.copyPass.material.blending=Bn,this.timer=new up}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}fh!==void 0&&(a instanceof fh?n=!0:a instanceof j1&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new pe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class tx extends vs{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ge}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const nx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ge(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class _s extends vs{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new pe(e.x,e.y):new pe(256,256),this.clearColor=new Ge(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new on(r,a,{type:hn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const m=new on(r,a,{type:hn,depthBuffer:!1});m.texture.name="UnrealBloomPass.h"+h,m.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(m);const u=new on(r,a,{type:hn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}const o=nx;this.highPassUniforms=Ks.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new $t({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new pe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ks.clone(sa.uniforms),this.blendMaterial=new $t({uniforms:this.copyUniforms,vertexShader:sa.vertexShader,fragmentShader:sa.fragmentShader,premultipliedAlpha:!0,blending:gn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ge,this._oldClearAlpha=1,this._basic=new Wt,this._fsQuad=new Ll(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new pe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=_s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=_s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);const s=[],r=[];for(let a=1;a<e;a+=2){const o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new $t({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new pe(.5,.5)},direction:{value:new pe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}}_s.BlurDirectionX=new pe(1,0),_s.BlurDirectionY=new pe(0,1);const ra={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class ix extends vs{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ks.clone(ra.uniforms),this.material=new mu({name:ra.name,uniforms:this.uniforms,vertexShader:ra.vertexShader,fragmentShader:ra.fragmentShader}),this._fsQuad=new Ll(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},mt.getTransfer(this._outputColorSpace)===St&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===wa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Aa?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ta?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Rs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ca?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Pa?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ra&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function sx(i,e,t){const n=document.createElement("section"),s=n.attachShadow({mode:"open"});s.innerHTML=`<style>
    :host{display:block;color:#e7f3f5;font:14px/1.5 system-ui,"Microsoft YaHei",sans-serif}
    :host([hidden]){display:none}article{padding:12px 14px;border:1px solid #3b5967;border-radius:9px;background:#0b202bf2}
    nav{display:flex;gap:5px;flex-wrap:wrap}button{border:1px solid #476573;background:#0f2936;color:#c8e0e6;padding:4px 8px;border-radius:5px;cursor:pointer;font:inherit}
    button[aria-current=step]{background:#1d4651;color:#c2fff6;border-color:#79d5c7}
    h2{font-size:16px;margin:9px 0 5px}dl{margin:0}dt{font-size:12px;color:#94d7c9;margin-top:4px}dd{margin:0}
  </style><article><nav aria-label="教学阶段"></nav><h2></h2><dl></dl></article>`,i.append(n);const r=s.querySelector("nav"),a=s.querySelector("h2"),o=s.querySelector("dl"),l=e.stages.map(u=>{const f=document.createElement("button");return f.type="button",f.textContent=u.label,f.onclick=()=>t(u.start),r.append(f),f});let c;const h=e.stages[0].label==="第一轮";function m(u){const f=qh(e,u),g=f.title+(h?" · "+Yh(u):"");if(a.textContent!==g&&(a.textContent=g),f!==c){c=f,l.forEach((x,d)=>x.setAttribute("aria-current",e.stages[d]===f?"step":"false")),o.replaceChildren();for(const[x,d]of f.rows){const p=document.createElement("dt"),M=document.createElement("dd");if(p.textContent=x,h&&x!=="本轮样品")for(const y of Wi.filter(_=>d.includes(_.name))){const _=document.createElement("div"),w=document.createElement("span");w.style.cssText="display:inline-block;width:.6em;height:.6em;margin-right:.45em;border-radius:50%;background:#"+y.color.toString(16).padStart(6,"0"),_.append(w,y.name),M.append(_)}else M.textContent=d;o.append(p,M)}}}return m(0),{panel:n,update:m}}function ph(i){return new $t({uniforms:{tint:{value:new Ge(i)}},transparent:!0,depthWrite:!1,blending:gn,vertexShader:`varying vec3 n; varying vec3 eye; varying vec3 local;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        n = normalMatrix * normal; eye = -mv.xyz; local = position;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`${ih}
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
      }`})}function aa(i,e,t){const n=i.attributes.position,s=i.attributes.normal,r=[],a=new Ge(e);for(let o=0;o<n.count;o++){const l=n.getX(o),c=n.getY(o),h=n.getZ(o),m=.68*Math.sin(3*c+4*h)+.53*Math.cos(5*l+3*c),u=Math.sin(7*l+2*c+m)*Math.cos(6*c-3*h)+.43*Math.sin(15*h+8*l+4*c+m),f=.5+.5*Math.sin(35*l+13*c)*Math.cos(23*h-19*c),g=t*(u+.22*f);n.setXYZ(o,l+g*s.getX(o),c+g*s.getY(o),h+g*s.getZ(o));const x=.69+.17*u+.24*f;r.push(a.r*x,a.g*x,a.b*(x+.08*f))}return i.setAttribute("color",new Je(r,3)),i.computeVertexNormals(),i}function oa(i=1){const e=new hs({vertexColors:!0,roughness:.345,metalness:.014,clearcoat:.46,clearcoatRoughness:.23,ior:1.39,side:Ft,transparent:i<1,opacity:i,depthWrite:i===1});return _t(e,"membrane")}function Nl(i,e,t,n){const s=e.getIndex(),r=e.getAttribute("position"),a=new N,o=new N,l=new N;function c(w){a.fromBufferAttribute(r,s.getX(w*3)),o.fromBufferAttribute(r,s.getX(w*3+1)).sub(a),l.fromBufferAttribute(r,s.getX(w*3+2)).sub(a)}const h=new Float32Array(s.count/3),m=new N,u=new N(0,0,1);let f=0;for(let w=0;w<h.length;w++)c(w),f+=m.crossVectors(o,l).length(),h[w]=f;const g=pn(8703+t),x=new ui({roughness:.24,metalness:.034,transparent:!0,depthWrite:!1,opacity:.48}),d=new fn(new ll(1,0),x,t),p=new At,M=new Ge,y=new Ge(10403299),_=new Ge(13796279);for(let w=0;w<t;w++){let b=0,R=h.length-1;const v=g()*f;for(;b<R;){const T=b+R>>1;h[T]<v?b=T+1:R=T}c(b);const S=Math.sqrt(g()),E=g(),C=p.position.copy(a).addScaledVector(o,S*(1-E)).addScaledVector(l,S*E);m.crossVectors(o,l).normalize();const D=n*(.42+1.24*g()**3);p.quaternion.setFromUnitVectors(u,m),p.rotateZ(We*g()),p.scale.set(D*(1+.73*g()),D*.91,D*(.32+.47*g())),p.updateMatrix(),d.setMatrixAt(w,p.matrix),M.copy(_).lerp(y,Ot.clamp(.42+.31*C.y+.17*g(),0,1)),d.setColorAt(w,M.multiplyScalar(.42+1.35*g()))}d.name="hydrated-surface-grain",d.raycast=()=>{},i.add(d)}function Dl(i,e,t,n,s,r,a,o){const c=new Pt(e,112,56,0,We,t,Math.PI-t);c.rotateX(Math.PI/2-n);const h=aa(c,s,a);Se(h,oa(o),null,null,i),e>1.5?Nl(i,h,2450,.018):e>.94&&Nl(i,h,540,.011);const m=Array.from({length:112},(f,g)=>new N().fromBufferAttribute(h.attributes.position,g)),u=new An(m,!0);return Se(new Vn(u,176,e*(e>1.5?.01:.014),8,!0),Xe(r,{roughness:.27,metalness:.08}),null,null,i),h}function rx(i,e){const t=new Oe;t.userData.specimen="原核细胞",t.rotation.set(.08,-.1,.21),t.position.set(-3.13,-.21,0);const n=ot(t,"荚膜与细胞壁","半透明荚膜覆盖在细胞壁外。向内看，细胞壁支撑杆状外形；这幅剖面保留了后半侧的壁层。"),s=ot(t,"细胞膜","细胞壁内侧的薄膜包围细胞质，并选择性地运输物质。"),r=ot(t,"菌毛","密布于表面的短突起可参与黏附。它们比伸出一端的运动鞭毛短得多。"),a=24,o=80,l=42,c=P=>new Gr(P,1.94,a,o,l).rotateZ(Math.PI/2);function h(P,F,H,U,B){const k=aa(c(F),H,.012),z=k.attributes.position,Q=[],ae=[],be=a*2+l,we=[];for(let q=0;q<=be;q++){const le=q*(o+1),me=z.getX(le),Ee=Math.min(1,Math.sin(Math.PI*q/be)*2.8)*(1.155+.071*Math.sin(3.7*me)),de=.26+.105*Math.sin(me*2.1);for(let Ae=0;Ae<=o;Ae++){const J=le+Ae,j=Math.PI/2+Ee-de-2*Ee*Ae/o,ge=z.getY(J),G=z.getZ(J);if(z.setXYZ(J,z.getX(J),ge*Math.cos(j)+G*Math.sin(j),-ge*Math.sin(j)+G*Math.cos(j)),q===be||Ae===o)continue;const _e=J+o+1;q!==0&&we.push(J,J+1,_e),q!==be-1&&we.push(J+1,_e+1,_e)}Q.push(new N().fromBufferAttribute(z,le)),q!==0&&q!==be&&ae.push(new N().fromBufferAttribute(z,le+o))}k.setIndex(we),k.computeVertexNormals(),Se(k,oa(U),null,null,P),P===n&&Nl(P,k,1680,.014);const ze=new An(Q.concat(ae.reverse()),!0);Se(new Vn(ze,256,.014,8,!0),Xe(B,{roughness:.22,opacity:.77,transparent:!0}),null,null,P)}h(n,1.01,4936584,.53,12563690),h(s,.94,8538230,.38,16230086);const m=aa(c(1.066),9344204,.009);Se(m,oa(.032),null,null,n).raycast=()=>{},Se(m,ph(11919359),null,null,n).raycast=()=>{};const u=ot(t,"拟核 DNA","金色长链在拟核区内反复盘曲，周围没有核膜。"),f=[];for(let P=0;P<1056;P++){const F=P*We/1056,H=40*F+2.2*Math.sin(5*F)+.82*Math.sin(13*F)+.44*Math.sin(23*F),U=.28+.052*Math.sin(7*F)+.058*Math.cos(19*F);f.push(new N(Math.asin(.965*Math.cos(F))+.148*Math.sin(H+2*F+1.2*Math.sin(5*F))+.051*Math.sin(3*H+11*F),.14*Math.sin(3*F)+U*Math.cos(H)+.069*Math.sin(2*H+7*F)+.074*Math.cos(13*F),.32*Math.sin(F)+U*Math.sin(H)+.063*Math.cos(3*H-5*F)))}const g=new An(f,!0);g.arcLengthDivisions=3e3;const x=new Vn(g,1820,.016,8,!0),d=[];for(let P=0;P<x.attributes.position.count;P++){const F=x.attributes.position.getZ(P),H=.31+1.11*Ot.smoothstep(F,-.46,.44);d.push(H,.86*H+.16*F,.58*H)}x.setAttribute("color",new Je(d,3));const p=Xe(16752664,{roughness:.26,metalness:.085,emissive:14903296,emissiveIntensity:.24});p.vertexColors=!0,Se(x,_t(p,"chain"),null,null,u);const M=pn(19),y=[],_=[];for(let P=0;P<693;P++){const F=M()*We,H=(M()-.5)*3.99,U=Ot.clamp(H,-.97,.97),B=Math.sqrt(1.047**2-(H-U)**2),k=new N(H,Math.cos(F)*B,Math.sin(F)*B);if(k.z>.52-.21*k.y&&Math.abs(H)<1.76||(y.push(k.toArray()),P%4||H<-1.94))continue;const z=k.clone().sub(new N(U,0,0)).normalize(),Q=k.clone().addScaledVector(z,.15+.18*M());Q.x+=.068*Math.sin(F*3)+.03;const ae=k.clone().lerp(Q,.56).add(new N(.023*Math.sin(H*8),-.024*Math.sin(F),.024*Math.cos(F)));ft(r,[k.toArray(),ae.toArray(),Q.toArray()],.016,11444683,{roughness:.32,segments:7}),_.push(Q.toArray())}It(r,_,.026,13675737),It(n,y,.013,14793169);const w=new Oe;w.position.set(-1.99,.05,.18);const b=new ln([[.059,-.19],[.082,-.136],[.095,-.077],[.175,-.012],[.184,.03],[.131,.075],[.087,.175],[.048,.18]].map(([P,F])=>new pe(P,F)),36);Se(b,_t(Xe(6901157,{roughness:.26}),"protein"),null,[0,0,-Math.PI/2],w);for(const[P,F]of[[-.068,.108],[.017,.179],[.094,.13]])gt(w,F,.014,9427455,[P,0,0],[0,Math.PI/2,0],{roughness:.24});Qe(w,.07,10481663,[0,0,0],{glow:.8,segments:8,rings:6});const R=ot(t,"鞭毛","长丝与基部马达相连，旋转时可推动细菌。");R.add(w);const v=ot(t,"70S 核糖体","大小亚基一同读取 mRNA 并合成蛋白质。"),S=[],E=[];for(let P=0;P<108;P++){const F=M()*We,H=(M()-.5)*3.4,U=(.55+.28*M())*Math.sqrt(1-Math.max(0,Math.abs(H)-.97)**2),B=U*Math.cos(F),k=U*Math.sin(F);S.push([H,B,k]),E.push([H+.034*Math.cos(P),B+.036*Math.sin(P),k+.012])}It(v,S,.036,13990023),It(v,E,.026,16761205);const C=[];for(let P=0;P<=64;P+=1){const F=P/64,H=F*We*1.12,U=Math.min(1,F*5);C.push([-1.99-F*1.43,.05+Math.sin(H)*.29*U,.18+(Math.cos(H)-1)*.26*U])}const D=ft(R,C,.054,7903700,{roughness:.26,segments:90}),T=D.geometry.attributes.position;for(let P=0;P<T.count;P++){const F=D.geometry.attributes.uv.getX(P),H=D.geometry.parameters.path.getPointAt(F),U=new N().fromBufferAttribute(T,P).sub(H);H.addScaledVector(U,1.45-.55*F+.48*Math.exp(-F*22)),T.setXYZ(P,H.x,H.y,H.z)}D.geometry.computeVertexNormals(),_t(D.material,"chain"),i.add(t);const I=S.reduce((P,F)=>F[2]-F[1]*.4>P[2]-P[1]*.4?F:P);if(e==="prokaryote"){t.position.set(0,0,0);const P=[["拟核 DNA",[-.38,.16,.21],"橙色长链是折叠的染色体 DNA。它集中在拟核区，周围没有核膜与细胞质相隔。"],["鞭毛",C[48],"沿着细胞一端看，伸出表面的长丝是鞭毛。在这类细菌中，基部的马达带动鞭毛旋转，推动细胞在液体中游动。"],["细胞壁与荚膜",[1.32,.91,.32],"从外向内看，这个细菌模型的最外层是荚膜，有助于黏附和保护。它下面的细胞壁维持细胞形状，帮助抵抗渗透压。并非所有细菌都有荚膜。"],["70S 核糖体",I,"细胞质中的小颗粒是核糖体。它们读取信使 RNA，按顺序连接氨基酸，合成蛋白质。70S 指核糖体的沉降系数。"]];for(const[F,H,U]of P)Ce(i,F,new N(...H).applyQuaternion(t.quaternion).toArray()),i.userData.labels.at(-1).explanation=U}else{const P=(F,H,U)=>{Ce(i,F,new N(...H).applyQuaternion(t.quaternion).add(t.position).toArray(),U)};P("原核细胞",[.85,1.04,0],"PROKARYOTE"),P("拟核 DNA",[-.38,.16,.21],"NUCLEOID"),P("70S 核糖体",I,"RIBOSOME"),P("细胞壁 / 荚膜",[-.46,.95,.36],"CELL WALL / CAPSULE"),P("鞭毛",C[20],"FLAGELLUM")}}function ax(i){const e=new Oe;if(e.userData.focusedCell=i==="prokaryote"||i==="eukaryote",i!=="eukaryote"&&rx(e,i),i==="prokaryote")return bl(e,9.6);const t=i==="eukaryote",n=new Oe;n.userData.specimen="真核细胞",t||n.position.set(2.85,.1,0);function s(U){const B=new Oe;return B.name=U,t&&(B.userData.pick={structure:U}),n.add(B),B}const r=s("细胞核"),a=s("线粒体"),o=s("内膜系统");r.userData.dissection={title:"细胞核（含核仁）",note:"双层核膜包围染色质，内部的核仁参与核糖体亚基的形成。"},a.userData.dissection={title:"线粒体",note:"橙色细胞器内膜折叠成嵴，为氧化磷酸化提供表面。"},t&&(r.position.set(-.4,.38,0),a.position.set(.03,.06,.02),o.position.set(-.08,-.14,0)),r.position.add(new N(-.12,.16,-.29));const l=ot(n,"细胞膜","半透明外层围出细胞边界，选择性地交换物质。"),c=ot(o,"内质网","青蓝色膜片上可见核糖体，粗面内质网参与分泌蛋白的合成。"),h=ot(o,"高尔基体","扁平膜囊成叠排列，对运来的蛋白质进行加工和分选。"),m=ot(n,"细胞质基质","剖面上细胞器之间的区域是细胞质基质，许多代谢反应在这里进行。底层切片显示它与细胞器的位置关系。"),u=new Oe;l.add(u),u.scale.set(1.04,.91,1);const f=Dl(u,2.1,1.19,.49,6502512,12749242,.047,.73);Se(f,ph(11722751),null,null,u);const g=new Pt(1.92,80,42),x=U=>-.48-.218*U*U+.17*U,d=g.attributes.position;for(let U=0;U<d.count;U++)d.setZ(U,x(d.getZ(U)));g.computeVertexNormals();const p=Se(aa(g,4208219,.028),oa(.94),null,null,m,[1,.87,1]),M=[],y=pn(725);for(let U=0;U<340;U++){const B=y()*We,k=Math.sqrt(y())*1.9;M.push([k*Math.cos(B),k*Math.sin(B),x(Math.sqrt(1.92**2-k*k))+.018])}It(p,M,.025,12548500);const _=new Oe;_.position.set(.2,.25,.05),r.add(_),Dl(_,.96,1.19,.35,8537517,14131950,.016,1);const w=new Oe;_.add(w),Dl(w,.903,1.18,.35,6039421,11957711,.012,1),Et(r,.35,9840535,[.29,.3,.26],[1,.96,1],3,{granular:!0,roughness:.4});for(let U=0;U<46;U++){const B=U*2.39996,k=1-2*(U+.5)/46,z=Math.sqrt(1-k*k),Q=new N(z*Math.cos(B),k,z*Math.sin(B));if(Q.y*Math.sin(.35)+Q.z*Math.cos(.35)>.28)continue;Se(new Oi(.048,.015,6,14),Xe(13802712),Q.clone().multiplyScalar(.962).toArray(),null,_).quaternion.setFromUnitVectors(new N(0,0,1),Q)}for(let U=0;U<4;U++){const B=[];for(let k=0;k<=120;k++){const z=k/120*We+U*1.51,Q=U*2.4,ae=.53+.115*Math.sin((3+U)*z+Q)+.064*Math.cos(11*z-Q)+.035*Math.sin(17*z+Q);B.push([ae*Math.cos(z)+.072*Math.cos(9*z+Q),ae*Math.sin(z),-.18+.27*Math.sin(3*z+U)+.07*Math.cos(11*z)])}ft(_,B,.013,U%2?12150215:9981359,{roughness:.45,segments:142}),It(_,B.filter((k,z)=>z%5===1),.032,U%2?13274589:8733858,[1,.86,1])}function b(){const U=new Oe,B=de=>.49*de*de+.009*Math.cos(de*14),k=de=>1+.4*(de/.54)**2,z=Math.acos(.22),Q=new Pt(1,64,28,0,We,z,Math.PI-z);Q.rotateX(Math.PI/2);const ae=Q.attributes.position;for(let de=0;de<ae.count;de++){const Ae=.54*ae.getX(de),J=k(Ae);ae.setXYZ(de,Ae,.252*ae.getY(de)*J+B(Ae),.307*ae.getZ(de)*J)}Q.computeVertexNormals();const be=_t(Xe(15229732,{roughness:.35,metalness:.035,side:Ft,emissive:12071949,emissiveIntensity:.19}),"tissue");Se(Q,be,null,null,U);const we=Array.from({length:64},(de,Ae)=>new N().fromBufferAttribute(ae,Ae)),ze=new An(we,!0);Se(new Vn(ze,96,.014,7,!0),Xe(16751691,{roughness:.39}),null,null,U);const q=[];for(const de of[1,-1])for(let Ae=0;Ae<144;Ae++){const J=Math.PI*Ae/144,j=de*.495*Math.cos(J),ge=.206*Math.sin(J)*k(j);let G=0;for(let _e=0;_e<3;_e++){const Ue=de*((_e-1)*.264+.066),Be=(j-Ue)/(.036+.004*Math.cos(_e+de));G+=(1.28+.17*Math.sin(_e*5+de))*Math.exp(-Math.pow(Be,4))}q.push(new N(j+.012*G,B(j)+de*ge*(1-G),.051*k(j)+.012*Math.cos(J*8)))}const le=new An(q,!0);le.arcLengthDivisions=960,Se(new Vn(le,320,.013,7,!0),Xe(16761950,{roughness:.33}),null,null,U);const me=new Fi(1,1,320,6),Ie=[];for(let de=0;de<me.attributes.position.count;de++){const Ae=le.getPointAt(me.attributes.uv.getX(de)),J=me.attributes.uv.getY(de),j=Math.sqrt(Math.max(0,1-(Ae.x/.54)**2-((Ae.y-B(Ae.x))/(.252*k(Ae.x)))**2));me.attributes.position.setXYZ(de,Ae.x,Ae.y,Ot.lerp(Ae.z,-.292*j*k(Ae.x),J)),Ie.push(1-.77*J,.97-.82*J,.74-.57*J)}me.setAttribute("color",new Je(Ie,3)),me.computeVertexNormals();const Ee=_t(Xe(16483116,{roughness:.41,side:Ft}),"tissue");return Ee.vertexColors=!0,Se(me,Ee,null,null,U),U}const R=b();for(const[U,B,k,z,Q,ae]of[[1.31,.84,-.18,-.75,-.51,.81],[1.07,-.66,1.16,.59,-.75,1.11],[-1.41,-.18,.98,-1.02,-.68,1.02]]){const be=k<0?R:R.clone();be.userData.representative=k<0,be.position.set(U,B,k),be.rotation.set(Q,-.085,z,"ZYX"),be.scale.setScalar(ae),a.add(be)}const v=[],S=[],E=_.position.clone().add(r.position).sub(o.position),C=18,D=100,T=new N;for(let U=0;U<6;U++){const B=new Pt(1,C,D),k=B.attributes.position,z=[];for(let ae=0;ae<=D;ae++){const be=ae/D,we=(be-.5)*(3.97-.09*U)+.08*Math.sin(U*1.4),ze=Math.sin(Math.PI/2*Math.min(1,Math.min(be,1-be)*16)),q=.03*Math.sin(6*we+.56*U)+.014*Math.cos(11*we-.44*U),le=.063-.127*U-(.351-.018*U)*Math.cos(we)+q,me=1.08-.056*U+.046*Math.sin(5*we+.84*U),Ie=(.203-.009*U+.033*Math.cos(4*we-.76*U))*ze;for(let Ee=0;Ee<=C;Ee++){const de=We*(Ee/C-.5),Ae=Math.cos(de),J=Math.sin(de),j=me+Ie*Ae;let ge=.064+1.035*j*Math.sin(we),G=-.145+j*Math.cos(we);const _e=le+(.04+.034*Ae*Ae)*J*ze-.077*(j-me),Ue=ge-E.x,Be=G-E.z,Ke=Math.sqrt(Math.max(0,.985**2-(_e-E.y)**2)),qe=Math.max(1,Ke/Math.hypot(Ue,Be));ge=E.x+Ue*qe,G=E.z+Be*qe,k.setXYZ(ae*(C+1)+Ee,ge,_e,G);const W=Ot.smoothstep(Ae,.46,1),nt=.62+.2*J+.1*Math.cos(3*we+2*U);z.push(.014*nt+.064*W,.19*nt+.131*W,.32*nt+.16*W)}}B.computeVertexNormals(),U===0&&T.fromBufferAttribute(k,34*(C+1)+C/2),B.setAttribute("color",new Je(z,3));const Q=_t(Xe(16777215,{metalness:.05,roughness:.38,emissive:1069937,emissiveIntensity:.19}),"tissue");Q.vertexColors=!0,Se(B,Q,null,null,c);for(let ae=0;ae<32;ae++){const be=4+Math.floor((ae+y())*92/32),we=8+Math.floor(y()*8),ze=be*(C+1)+we,q=new N().fromBufferAttribute(k,ze),le=new N().fromBufferAttribute(B.attributes.normal,ze);v.push(q.addScaledVector(le,.02).toArray()),S.push(q.addScaledVector(le,.022).toArray())}}It(c,v,.025,10274509),It(c,S,.016,16764057),t&&h.position.set(.08,.14,.04);const I=[];for(let U=0;U<5;U++){const B=Sl(h,.492-.014*U,.21,.031,U%2?15295778:16351272,[-.424+.019*U,-1.091+U*.098,1.118+.014*U],.095,U*.52),k=B.geometry.attributes.position;for(let z=0;z<k.count;z++){const Q=B.geometry.attributes.uv.getY(z),ae=Math.sin(Q*Math.PI),be=1+.35*(1-ae*ae),we=k.getX(z)*be,ze=k.getZ(z)*be,q=-Math.cos(Q*Math.PI)*(.024+.026*ae*ae);k.setXYZ(z,we,q+.42*we*we+.014*Math.sin(we*10+ze*6+U*.41),ze)}B.geometry.computeVertexNormals(),B.rotation.set(-.3,.13,-.153),B.material.transparent=!1,B.material.opacity=1,B.material.roughness=.43,B.updateMatrix();for(const z of[-1,1]){const Q=new N(z*(.54-.014*U),.102,.046*Math.sin(U*2));I.push(Q.applyMatrix4(B.matrix).toArray())}}It(h,I,.038,16749102,[1.1,.94,1]);const P=ot(n,"溶酶体","酸性腔室内的水解酶参与分解和回收大分子。");for(const[U,B,k,z,Q]of[[P,-1.045,-.876,1.305,12801982],[n,.33,-1.105,1.25,12605065],[n,.26,-.65,1.28,4958673]]){const ae=Qe(U,.14,Q,[B,k,z],{roughness:.28,segments:28,rings:20});_t(ae.material,"sugar"),Qe(U,.162,Q,[B,k,z],{glass:!0,opacity:.47,segments:22,rings:16});for(let be=0;be<4;be+=1){const we=be/4*We;Qe(U,.022,16770731,[B+Math.cos(we)*.07,k+Math.sin(we)*.06,z+.123],{glow:.17,segments:6,rings:4})}}const F=[];for(let U=0;U<115;U++){const B=y()*We,k=1.38+.47*y();F.push([k*Math.cos(B),k*.88*Math.sin(B),(y()-.5)*1.38])}if(It(m,F,.034,15768464),e.add(n),t){const U=[[r,[-.22,.9,.61],"淡紫色球体是细胞核，双层核膜将核内空间与细胞质隔开。细胞的大部分 DNA 保存在这里。信使 RNA 在核内转录、加工，经核孔进入细胞质后由核糖体翻译。"],[a,R.position.toArray(),"橙色短棒是线粒体。它的内膜向内折叠成嵴，增加了可容纳呼吸链和 ATP 合酶的膜面积。细胞有氧呼吸产生的大部分 ATP 在这里合成。"],[o,T.toArray(),"沿青绿色膜片看，标线指向粗面内质网。附着的核糖体合成分泌蛋白，蛋白质进入内质网后由囊泡送往高尔基体加工、分拣。这些协作的膜性区室属于内膜系统。"]];for(const[B,k,z]of U){const Q=new N(...k).add(B.position);Ce(e,B.name,Q.toArray()),e.userData.labels.at(-1).explanation=z}return bl(e,10.2)}const H=v.reduce((U,B)=>B[2]+B[0]*.35>U[2]+U[0]*.35?B:U);return Ce(e,"真核细胞",[2.85,1.98,0],"EUKARYOTE"),Ce(e,"细胞核",[2.93,.51,-.24],"NUCLEUS"),Ce(e,"线粒体",a.children[1].position.clone().add(n.position).toArray(),"MITOCHONDRION"),Ce(e,"内膜系统",T.add(n.position).toArray(),"ENDOMEMBRANE"),Ce(e,"80S 核糖体",new N(...H).add(n.position).toArray(),"80S RIBOSOME"),bl(e,20.2)}function ox(){const i=new Oe,e=new N(0,0,1),t=[[1,1.73,0],[-1,0,.15],[-.5,.87,-.13],[.5,.87,.12],[1,0,-.16],[.5,-.87,0],[1,-1.73,0],[.5,-2.6,.18],[-.5,-2.6,-.13],[-1,-1.73,.12],[-.5,-.87,-.09],[-2,-1.73,-.16],[-2.5,-2.6,.12],[-2,-3.46,-.1],[-1,-3.46,.16],[-.69,-4.41,-.1],[-1.5,-5,.19],[-2.31,-4.41,.03],[-2.15,-3.35,-1.06],[-.56,-.8,-1.04],[-3.27,-4.67,.11],[-3.76,-4.07,.8],[-3.56,-5.58,-.18],[-4.48,-5.91,.03],[-4.73,-6.81,.36],[-5.67,-7.1,.15],[-5.95,-8.02,.43],[-6.31,-6.44,-.21]].map(([c,h,m])=>new N(c-1,h-1.73,m).applyAxisAngle(e,.54).multiplyScalar(.033)),n=[[0,3],[1,2,3,4,5,10,1],[5,6,7,8,9,10],[9,11,12,13,14,8],[14,15,16,17,13],[13,18],[10,19],[17,20,21],[20,22,23,24,25,26],[25,27]],s=new At,r=new N(0,1,0),a=new fn(new Pt(1,12,8),_t(new ui({roughness:.27,metalness:.065}),"sugar"),t.length);a.name="sterol-sites",t.forEach((c,h)=>{s.position.copy(c),s.scale.setScalar(h===0?.03:h===18||h===19?.022:.016),s.updateMatrix(),a.setMatrixAt(h,s.matrix),a.setColorAt(h,new Ge(h===0?16770698:h>19?16028942:16758036))});const o=new fn(new rt(1,1,1,8,1,!0),new ui({color:14513415,roughness:.32}),n.reduce((c,h)=>c+h.length-1,0)+1);o.name="sterol-bonds";let l=0;for(const c of n)for(let h=1;h<c.length;h++){const m=t[c[h-1]],u=t[c[h]],f=u.clone().sub(m),g=c[h-1]===5&&c[h]===6,x=g?.004:.0098;s.scale.set(x,f.length(),x),s.quaternion.setFromUnitVectors(r,f.normalize());for(const d of g?[-.007,.007]:[0])s.position.lerpVectors(m,u,.5),s.position.z+=d,s.updateMatrix(),o.setMatrixAt(l++,s.matrix)}return i.add(a,o),i}function lx(i){const e=new Oe;e.userData.distance=11.2;const t=ot(e,"磷脂分子","单件显示一个磷脂：蓝色亲水头和两条疏水尾链。许多磷脂排成双层，头部朝向两侧水相，尾链在膜中央相对。"),n=[[-1.65,.38,.6],[.22,1.09,.7],[1.85,.18,.61],[-.45,-.76,.58],[1.03,-.78,.58]];ea(t,{width:6.25,depth:2.35,half:.5,spacing:.255,holes:n,mosaic:!0});const s=ot(e,"膜蛋白","蓝紫色跨膜蛋白嵌入双层。这里的通道由多个亚基围成，中央亲水孔贯穿膜的两面。前排紫色通道展示局部剖面，从侧面也能看到孔壁。"),r=ot(e,"胆固醇","金色胆固醇插在脂肪酸尾链之间，羟基靠近亲水头部。刚性环系限制局部运动，也能阻碍低温下的紧密排列。"),a=ot(e,"糖链","洋红色分支伸向细胞外，连接在蛋白质或脂质上，共同构成糖萼，参与细胞识别。");t.userData.molecule="lipid",s.userData.molecule="channel",r.userData.molecule="sterol",a.userData.molecule="glycan";for(const[m,[u,f]]of n.entries()){const g=new Oe;g.position.set(u,0,f),g.userData.representative=m===1,m===1&&(g.userData.observationAnchor="cut-channel"),s.add(g),ah(g,m===1,m%2?"violet":"indigo",m)}const o=ox(),l=[[-2.86,1.21,1],[-2.19,1.22,-1],[-1.29,1.21,1],[-.49,1.2,-1],[1.08,1.2,-1],[1.78,1.22,1],[2.73,1.21,-1],[-2.87,-.41,-1],[-2.06,-.58,1],[-1.3,-.52,-1],[.32,-.39,1],[2.68,-.43,1]];for(const[m,[u,f,g]]of l.entries()){const x=m===0?o:o.clone();x.position.set(u,g*.424,f),x.rotation.set(0,.46*Math.sin(1.82*m),.27*Math.cos(2.44*m)+(g<0?Math.PI:0)),x.userData.representative=m===0,x.userData.leaflet=g,x.userData.observationAnchor=m<2?"bilayer-edge":void 0,r.add(x)}const c=[[-1.94,.626,.61],[-.74,.681,-.99],[1.34,.626,-.56],[2.61,.53,.4],[-2.87,.55,.13]];for(const[m,[u,f,g]]of c.entries()){const x=new Oe;x.position.set(u,f,g),x.rotation.y=.22+Math.sin(m*2.17)*.44,x.rotation.z=.26*Math.sin(m*3.6),x.scale.setScalar(.92+.13*Math.cos(m*1.63)),x.userData.representative=m===0,x.userData.anchoredToProtein=m<3,x.userData.anchoredToProtein||(x.userData.explodeY=1.35),a.add(x);const d=[.083,.277,0],p=[[0,0,0],[.005,.15,.02],d,[.15,.408,.03],[.235,.53,.06]];m!==3&&p.push([.27,.674,-.013]);const M=[d,[-.045,.338,.044],[-.168,.43,.082]];m!==4&&M.push([-.238,.56,.11]);const y=[p,M];(m===0||m===3)&&y.push([p[3],[.08,.491,-.077],[.022,.61,-.16]]);for(const _ of y){ft(x,_,.026,13193134,{roughness:.32,segments:16});for(const[w,b]of _.slice(1).entries()){const R=b===_.at(-1),v=Qe(x,R?.072:.061,R?14911480:w%2?11809445:14701243,b,{roughness:.218,metalness:.045,segments:20,rings:14,scale:[1,.97+.085*Math.cos(m+w),1]});_t(v.material,"sugar")}}}for(let m=0;m<7;m+=1){const u=Qe(e,.079,16752331,[-1.16+m*.17,-.55,-.12],{glow:.45,segments:8,rings:6});u.userData.explodeY=-1.35}const h=[];for(let m=0;m<7;m+=1){const u=Qe(e,.039,16765806,[-2.25+m*.72,.629,.72],{glow:1,segments:8,rings:6});u.userData.explodeY=1.35,h.push({mesh:u,baseX:u.position.x,phase:m*.7})}return Ce(e,"磷脂双分子层",[-2.7,-.5,1.16],"PHOSPHOLIPID BILAYER"),Ce(e,"整合膜蛋白",[1.85,.53,.24],"INTEGRAL PROTEIN"),Ce(e,"通道蛋白",[.22,.63,1.09],"CHANNEL"),Ce(e,"糖萼",[-1.96,1.04,.6],"GLYCOCALYX"),Ce(e,"胆固醇",[-.49,-.24,1.2],"CHOLESTEROL"),Ce(e,"磷脂酰丝氨酸",[-.18,-.55,-.12],"PS · INNER LEAFLET"),Ce(e,"脂质侧向扩散",[2.07,.63,.72],"LATERAL DIFFUSION"),e.userData.update=m=>{h.forEach(({mesh:u,baseX:f,phase:g},x)=>{u.position.x=f+Math.sin(m*.45+g)*.24,u.position.z=.72+Math.cos(m*.32+g+x)*.1,u.material.emissiveIntensity=.8+Math.sin(m*1.8+x)*.3})},e}const Yn={id:"transport",course:"细胞生物学",chapter:"第四章",section:"第二节",title:"ATP 驱动泵与主动运输",en:"PRIMARY ACTIVE TRANSPORT",pages:"pp. 62–68",duration:"10–15 min",objectives:["区分通道蛋白与 ATP 驱动泵在方向、能量和速度上的差异。","按 E1 → E2 → E1 循环说明 Na⁺/K⁺ 泵的构象变化。","用 3 Na⁺ / 2 K⁺ / 1 ATP 的化学计量解释泵的工作。","预测 ATP 供应或 Na⁺ 梯度改变时，泵速率和膜电位会怎样变化。"],structures:[{id:"membrane",label:"磷脂双分子层",en:"PHOSPHOLIPID BILAYER",tag:"屏障",position:[0,0,0],summary:"疏水尾部构成通透性屏障，亲水头部面向两侧水相。",detail:"离子不能自由穿过疏水核心；膜蛋白为离子提供选择性通路。膜的流动性允许蛋白 lateral diffusion，但不等于离子可以自由通过。",fact:"主动运输的前提，是膜先成为一个“可被泵维持梯度”的屏障。"},{id:"channel",label:"通道蛋白",en:"ION CHANNEL",tag:"被动运输",position:[-1.65,0,.05],summary:"形成亲水孔道，离子顺电化学梯度快速通过。",detail:"通道有选择性，但不直接消耗 ATP。开放状态受门控调节；它只能降低活化能、加快平衡，不能逆梯度建立新的浓度差。",fact:"通道与泵的区别不是“有没有蛋白”，而是“是否直接耦合能量、能否逆梯度”。"},{id:"pump",label:"Na⁺/K⁺ 泵",en:"Na⁺/K⁺-ATPase",tag:"原发性主动运输",position:[1.65,.05,.05],summary:"每水解 1 个 ATP，泵出 3 个 Na⁺、泵入 2 个 K⁺。",detail:"泵在 E1 与 E2 两种构象间循环。E1 对 Na⁺ 亲和力高，磷酸化后转为 E2，对 Na⁺ 亲和力降低、对 K⁺ 亲和力升高；去磷酸化后回到 E1。",fact:"每循环净泵出 1 个正电荷，因此是生电性泵，参与维持膜电位。"},{id:"atp",label:"ATP",en:"ENERGY COUPLING",tag:"能量",position:[1.65,-.75,.35],summary:"ATP 水解为泵的构象循环提供自由能。",detail:"ATP 的 γ-磷酸基转移至泵蛋白，形成磷酸化中间体。这里的能量不是“直接推动离子”，而是改变泵对离子的亲和力和构象。",fact:"ATP 不足时，泵循环停止，Na⁺/K⁺ 梯度会被其他漏通道逐渐耗散。"}],mechanism:{title:"Na⁺/K⁺ 泵的 E1–E2 循环",note:"每一步先看高亮结构，再读一句话解释。示意模型不按真实时间比例。",steps:[{id:"na-bind",title:"3 Na⁺ 从胞质侧结合 E1",body:"E1 构象对 Na⁺ 亲和力高。三个 Na⁺ 从细胞质一侧进入泵的结合位点。",key:"方向：Na⁺ 由内向外；这是逆电化学梯度的主动运输。",highlight:"pump",state:0},{id:"phosphorylation",title:"ATP 磷酸化泵蛋白",body:"ATP 水解，γ-磷酸基转移到泵的催化位点，形成高能磷酸中间体。",key:"能量耦合：磷酸化改变结合位点的亲和力，而不是直接“搬运”离子。",highlight:"atp",state:1},{id:"e2",title:"E1 → E2，3 Na⁺ 释放到胞外",body:"磷酸化驱动构象由 E1 转为 E2。E2 对 Na⁺ 亲和力降低，三个 Na⁺ 释放到细胞外。",key:"化学计量：3 个 Na⁺ 出，形成 outward-facing 状态。",highlight:"pump",state:2},{id:"k-bind",title:"2 K⁺ 从胞外结合 E2",body:"E2 对 K⁺ 亲和力高。两个 K⁺ 从细胞外进入结合位点。",key:"方向：K⁺ 由外向内；与 Na⁺ 的方向相反。",highlight:"pump",state:3},{id:"dephosphorylation",title:"去磷酸化，E2 → E1",body:"K⁺ 结合促进去磷酸化，泵回到 E1 构象，两个 K⁺ 释放到细胞质。循环完成。",key:"净结果：3 Na⁺ 出、2 K⁺ 入、1 ATP 水解，净泵出 1 个正电荷。",highlight:"pump",state:4}]},experiment:{taskId:"atp-depletion",initialConditions:{atp:60,gradient:60,inhibitor:!1},targetConditions:{atp:0,gradient:60,inhibitor:!1},title:"改变条件，预测泵速率",prompt:"相对于初始条件（ATP 60%、Na⁺ 梯度相对充足度 60%、不加抑制剂），把 ATP 调到 0，保持其余条件不变。泵的相对速率会怎样？",predictionOptions:[{id:"unchanged",label:"基本不变：泵不依赖 ATP"},{id:"decrease",label:"下降或停止：ATP 是构象循环的能量来源"},{id:"increase",label:"上升：没有 ATP 时泵转得更快"}],correctPrediction:"decrease",assumptions:["这是相对速率模型，不是分子动力学模拟。","温度、pH、膜电位和其它转运蛋白保持恒定。","Na⁺/K⁺ 梯度用“相对充足度”表示，不计算真实离子浓度。","哇巴因（ouabain）被简化为直接抑制泵循环。"],explanation:"ATP 水解驱动磷酸化与构象循环。ATP 为 0 时，泵不能完成 E1→E2 的循环，主动运输停止；原有 Na⁺/K⁺ 梯度会因漏通道而逐渐下降。",lowAtp:"低 ATP 时，泵仍可能偶发循环，但速率显著降低；梯度维持能力下降。",zeroAtp:"ATP 为 0 时，磷酸化循环停止：泵不能完成 E1→E2，主动运输速率为 0；原有梯度会被漏通道逐渐耗散。",normal:"ATP 与梯度都充足时，泵以较高相对速率运行，维持胞内高 K⁺、胞外高 Na⁺。",inhibited:"哇巴因抑制后，泵速率归零；膜电位和 Na⁺/K⁺ 梯度逐渐失去主动维持。"},exercises:[{type:"identify",prompt:"隐藏标签后，点击模型中的 Na⁺/K⁺ 泵。",answer:"pump",success:"正确。你点到的是 Na⁺/K⁺-ATPase；它每循环水解 1 个 ATP，泵出 3 个 Na⁺、泵入 2 个 K⁺。",failure:"再看一眼：泵位于膜右侧，具有较大的跨膜主体和 ATP 结合位点；通道是左侧的贯穿孔道。"},{type:"ordering",prompt:"把 Na⁺/K⁺ 泵的一个循环排成正确顺序。",steps:[{id:"phosphorylation",label:"ATP 磷酸化泵蛋白"},{id:"k-bind",label:"2 K⁺ 从胞外结合 E2"},{id:"na-bind",label:"3 Na⁺ 从胞质侧结合 E1"},{id:"dephosphorylation",label:"去磷酸化，E2 → E1"},{id:"e2",label:"E1 → E2，3 Na⁺ 释放到胞外"}],answer:["na-bind","phosphorylation","e2","k-bind","dephosphorylation"],success:"顺序正确：Na⁺ 结合 → 磷酸化 → E2 释放 Na⁺ → K⁺ 结合 → 去磷酸化回到 E1。",failure:"顺序还不对。提示：先有 Na⁺ 结合，ATP 才能推动 E1→E2；K⁺ 在 E2 状态结合。"},{type:"analysis",prompt:"用 1 mmol/L 哇巴因处理细胞后，最可能观察到什么？",options:[{id:"a",label:"Na⁺/K⁺ 泵速率上升，胞内 K⁺ 继续增加"},{id:"b",label:"泵被抑制，Na⁺/K⁺ 梯度逐渐下降，膜电位受影响"},{id:"c",label:"通道蛋白立刻关闭，离子完全不能通过膜"}],answer:"b",success:"正确。哇巴因抑制 Na⁺/K⁺ 泵；主动维持的梯度会因漏通道而耗散，生电性泵的贡献也下降。",failure:"哇巴因不是通道阻断剂。它抑制的是泵，因此首先失去的是“逆梯度维持”，不是所有离子通透性。"}],completion:{title:"样板课完成",body:"你已经完成结构辨认、机制观察、条件实验和三项练习。可以回看各阶段巩固理解，也可以重新学习，再检验一次自己的判断。"}};function la(i){return Yn.structures.find(e=>e.id===i)||null}function mh(i){return!Number.isFinite(i)||i<0||i>100?{id:"pending",label:"待运行",stepSeconds:0}:i===0?{id:"stopped",label:"停止",stepSeconds:0}:i<35?{id:"slow",label:"低速",stepSeconds:2.4}:{id:"fast",label:"较快",stepSeconds:1.2}}function cx(i,e,t,n=!1){const{stepSeconds:s}=mh(t);if(!s||n)return 0;const r=Number.isFinite(e)?Math.max(0,Math.min(e,.05)):0;return(i+r/s)%5}function ux(i){const e=new Oe;e.userData.distance=11.4;const t=ot(e,"磷脂双层","膜内的疏水区域阻碍离子自由穿过。前排局部剖开，露出后方的离子通道与钠钾泵。");ea(t,{width:6.2,depth:1.88,half:.285,transport:!0,spacing:.241,holes:[[-1.65,0,.64],[1.65,0,.54],[-2.62,.55,.14],[-2.2,-.72,.14],[.15,.72,.14],[2.55,-.6,.14]]});for(const[E,C,D]of[[-2.62,.55,5228984],[-2.2,-.72,6674628],[.15,.72,5228984],[2.55,-.6,6674628]]){zi(t,.085,.5,D,[E,-.02,C],[0,0,E*.035],{transparent:!0,opacity:.85});for(let T=0;T<3;T++)Qe(t,.038,6081729,[E+[.04,.07,.015][T],.33+T*.12,C+.03*T],{roughness:.29,segments:10,rings:7});ft(t,[[E,.26,C],[E+.07,.43,C+.02],[E+.015,.58,C+.06]],.012,10223593,{glow:.5})}const n=ot(e,"离子通道","蓝色亚基围成亲水孔，浅蓝色窄环标出选择性滤过区。离子沿电化学梯度通过孔道。"),s=ah(n,!0,"blue",1);s.position.x=-1.65,s.scale.set(1.09,.88,1.09),gt(s,.164,.016,8709375,[0,.14,0],[Math.PI/2,0,0],{roughness:.22});for(let E=0;E<6;E++){const C=E*We/6;Qe(s,.027,10481663,[Math.cos(C)*.155,.14,Math.sin(C)*.155],{glow:.51,segments:12,rings:8})}const r=new Oe;r.position.set(1.65,0,0);const a=Et(r,.33,11883047,[0,.12,0],[1,1.48,.85],3,{roughness:.34,strength:.15});a.name="pump-transmembrane-core";const o=Et(r,.29,14252070,[-.25,-.64,0],[.88,1.25,1],1,{roughness:.34,strength:.16});o.name="pump-cytoplasmic-domain-left";const l=Et(r,.28,16756559,[.27,-.59,0],[1,1.18,1],4,{roughness:.35,strength:.18});l.name="pump-cytoplasmic-domain-right";const c=Qe(r,.16,16770726,[0,-.65,0],{glow:1.8});for(let E=0;E<10;E+=1){const C=E/10*We,D=[];for(let I=0;I<=24;I++){const P=I/24,F=C+.19*Math.sin(P*4.9)+.039*Math.sin(5.6*E+6*P),H=P*We*4.3+E,U=.329+.045*Math.sin(P*7+E)+.025*Math.cos(H)+.012*Math.cos(22*P-5*E);D.push([Math.cos(F)*U+.025*Math.sin(H),-.49+P*(.91+.08*Math.cos(E*3)),Math.sin(F)*U])}const T=ft(r,D,.097,E%2?14902565:16224042,{roughness:.365,segments:54});if(_t(T.material,"protein"),!(E%2)){const I=D.at(-1),P=C+We/10-.2;ft(r,[I,[I[0]*1.06,.51,I[2]*1.03],[.34*Math.cos(P),.53,.34*Math.sin(P)],[.33*Math.cos(P),.31,.33*Math.sin(P)]],.059,16751925,{segments:16})}}Et(r,.22,15437891,[-.17,.49,-.19],[1.29,.94,1.01],2,{roughness:.36}),Et(r,.19,15297059,[.23,.46,.13],[1,.87,.92],3,{roughness:.3}),Qe(r,.055,10354656,[0,-.48,.3],{glow:1.1,segments:8,rings:6}).name="pump-phosphorylation-site",gt(r,.25,.018,16769711,[0,.22,0],[Math.PI/2,0,0],{transparent:!0,opacity:.55});const h=new Oe;for(let E=0;E<3;E+=1)Qe(h,.042,16766071,[-.11+E*.11,-.66+Math.sin(E*1.7)*.025,.02],{glow:1.1,segments:7,rings:5});gt(h,.09,.012,16770726,[0,-.7,0],[Math.PI/2,0,0],{glow:.7,transparent:!0,opacity:.8}),r.add(h),e.add(r),r.userData.dissection={title:"钠钾泵",note:"泵利用 ATP 改变构象，每循环运出三个钠离子、运入两个钾离子。"};const m=[],u=[7919871,16765580,11707135],f=pn(77);for(let E=0;E<18;E+=1){const C=E<4,D=C?-1.65:-2.8+f()*5.6,T=C?1.7-E*.85:(E%2?1:-1)*(.86+f()*.81),I=C?0:-.74+f()*1.48,P=Qe(e,.076,C?6479871:u[E%3],[D,T,I],{glow:.48,segments:22,rings:16});_t(P.material,"sugar"),P.name=C?"permeating-ion-"+E:"solvent-ion-"+E,m.push({mesh:P,x:D,y:T,z:I,phase:f()*We,speed:.3+f()*.6})}const g={active:!1,step:0,atp:1,gradient:1,inhibitor:!1,experimentRate:null,phase:0},x=new Oe;x.visible=!1,e.add(x);const d=[[1.35,-.72,.2],[1.62,-.92,-.16],[1.92,-.72,.3]].map(E=>new N(...E)),p=[[1.5,-.38,.15],[1.65,-.5,-.1],[1.82,-.38,.22]].map(E=>new N(...E)),M=[[1.3,.75,.1],[1.62,.9,-.12],[1.94,.76,.25]].map(E=>new N(...E)),y=[[1.42,.86,.22],[1.86,.74,-.1]].map(E=>new N(...E)),_=[[1.54,.35,.15],[1.78,.28,-.08]].map(E=>new N(...E)),w=[[1.4,-.55,.18],[1.82,-.72,-.12]].map(E=>new N(...E)),b=[];for(let E=0;E<3;E+=1){const C=Qe(x,.075,7919871,d[E].toArray(),{glow:1.45,segments:10,rings:8});b.push({mesh:C,target:d[E].clone()})}for(let E=0;E<2;E+=1){const C=Qe(x,.08,16765580,y[E].toArray(),{glow:1.35,segments:10,rings:8});b.push({mesh:C,target:y[E].clone()})}const R=Qe(x,.12,16764786,[1.65,-.82,.35],{glow:1.8,segments:12,rings:8});function v(E){const C=E<=0?d:E===1?p:M,D=E<=2?y:E===3?_:w;C.forEach((T,I)=>b[I].target.copy(T)),D.forEach((T,I)=>b[3+I].target.copy(T)),R.visible=E<=1,R.position.set(E<=0?1.65:1.52,E<=0?-.82:-.42,.35)}v(0),e.userData.picks={membrane:{...la("membrane"),position:new N(0,0,0)},channel:{...la("channel"),position:new N(-1.65,0,.05)},pump:{...la("pump"),position:new N(1.65,.05,.05)},atp:{...la("atp"),position:new N(1.65,-.75,.35)}};function S(E,C,D){const T=new kt(E,new Wt({transparent:!0,opacity:0,depthWrite:!1}));return T.position.set(...C),T.userData.pick=e.userData.picks[D],e.add(T),T}return S(new wn(6.4,.28,2.5),[0,0,0],"membrane"),S(new Pt(.7,10,8),[-1.65,0,.05],"channel"),S(new Pt(.82,10,8),[1.65,.08,.05],"pump"),S(new Pt(.26,10,8),[1.65,-.82,.35],"atp"),e.userData.applyLesson=(E={})=>{g.active=!!E.active,g.step=E.step!==void 0&&Number.isInteger(E.step)?Math.max(0,Math.min(4,E.step)):0,g.experimentRate=E.experimentRate!=null&&Number.isFinite(E.experimentRate)?E.experimentRate:null,g.phase=0,x.visible=g.active,m.forEach(C=>{C.mesh.visible=!g.active}),v(g.step)},e.userData.applyExperiment=(E={})=>{g.atp=E.atp!=null&&Number.isFinite(E.atp)?Math.max(0,Math.min(1,E.atp)):1,g.gradient=E.gradient!=null&&Number.isFinite(E.gradient)?Math.max(0,Math.min(1,E.gradient)):1,g.inhibitor=!!E.inhibitor,c.material.emissiveIntensity=g.inhibitor?.15:1.2+g.atp*1.4,c.visible=g.atp>0&&!g.inhibitor,h.visible=c.visible},e.userData.update=(E,C=0,{reducedMotion:D=!1}={})=>{if(g.active&&g.experimentRate!==null){g.phase=cx(g.phase,C,g.experimentRate,D);const T=Math.floor(g.phase);T!==g.step&&(T===0&&(v(0),b.forEach(({mesh:I,target:P})=>I.position.copy(P))),g.step=T,v(T))}if(!g.active)m.forEach((T,I)=>{const P=E*T.speed+T.phase;if(I<4){const F=1.7-(E*.425+I*.85)%3.4,H=.014+.23*Ot.smoothstep(Math.abs(F),.62,1.7);T.mesh.position.set(T.x+H*Math.sin(P),F,H*Math.cos(P))}else T.mesh.position.set(T.x+.09*Math.sin(P),T.y+.12*Math.cos(P),T.z+.11*Math.cos(2*P));T.mesh.material.emissiveIntensity=.49+Math.sin(E*2+I)*.16}),o.rotation.z=-.35+Math.sin(E*.9)*.08,l.rotation.z=.35-Math.sin(E*.9)*.08;else{const T=D?1:1-Math.exp(-7*C);b.forEach(({mesh:P,target:F})=>P.position.lerp(F,T));const I=g.step===1||g.step===2?.52:g.step===3?.18:-.35;o.rotation.z+=(-I-o.rotation.z)*T,l.rotation.z+=(I-l.rotation.z)*T,R.material.emissiveIntensity=D||g.experimentRate===0?1.2:1.2+Math.sin(E*2.1)*.45,R.visible=g.step<=1&&g.atp>0&&!g.inhibitor}a.material.emissiveIntensity=.3+(g.active?.25:0)},Ce(e,"通道蛋白",[-1.91,.43,.23],"CHANNEL"),Ce(e,"Na⁺/K⁺ 泵",[1.51,.56,-.04],"P-TYPE PUMP"),Ce(e,"3 Na⁺ 出",[2.04,.81,.25],"3 Na⁺ OUT"),Ce(e,"2 K⁺ 入",[2.09,-.92,.25],"2 K⁺ IN"),Ce(e,"1 ATP",[1.65,-.65,.07],"ENERGY"),Ce(e,"膜电位",[2.86,-.29,.94],"MEMBRANE POTENTIAL"),Ce(e,"细胞外",[-2.9,1.55,.1],"EXTRACELLULAR"),Ce(e,"细胞质",[-2.9,-1.6,.1],"CYTOPLASM"),e}function Ul(i,e,t){const n=t?1.13-e*.045:1.02-e*.026,s=e*.84,r=(f,g,x)=>{const d=f*f+x*x,p=Math.sin(6*f+s)*Math.cos(7*x-s)+.47*Math.cos(14*x-8*f+s),M=1+d*(.072*p+.05*Math.sin(4*x+s)),y=(t?.36:.16)*(f*f+.31*x*x)+.049*Math.sin(f*4+x*2+s)+.024*p+.075*f*Math.cos(s*.6),_=g*(.04+d*d*d*(.205+.037*p));return[n*f*M,y+_,.77*x*M+.19*f*f]},a=new Pt(1,92,36),o=a.attributes.position,l=[],c=new Ge(t?11021588:1066612),h=new Ge(t?15890460:2208439);for(let f=0;f<o.count;f++){const g=o.getX(f),x=o.getY(f),d=o.getZ(f),[p,M,y]=r(g,x,d);o.setXYZ(f,p,M,y);const _=Math.pow(1-x*x,3),w=t?e===0:e===3,b=c.clone().lerp(h,_*(.83+.15*Math.sin(8*g+d*4+s)));b.multiplyScalar((w?.91:.51+.52*_)*(1+.17*x+.08*Math.cos(g*11-d*8+s))),l.push(...b.toArray())}a.setAttribute("color",new Je(l,3)),a.computeVertexNormals();const m=Xe(16777215,{roughness:.37,metalness:.045});m.vertexColors=!0,_t(m,"tissue");const u=Se(a,m,t?[.2+e*.055,.55-e*.27,0]:[-2.38,-.34+e*.31,0],null,i);if(u.name=t?"golgi-cisterna":"er-cisterna",t)for(const f of[-.63,.37,2.58]){const g=f+.34*Math.sin(s*2+f),x=Math.cos(g),d=Math.sin(g),p=r(x,0,d),M=.5+.5*Math.cos(s*3+f*2),y=.053+.045*M,_=r(x*.91,.21,d*.91),w=[p[0]+x*y,p[1]+.048*M,p[2]+d*y];ft(u,[_,p,w],.032+.018*(1-M),14570777,{segments:8,metalness:.02});const b=Qe(u,y,15562526,w,{segments:16,rings:10,metalness:.035});_t(b.material,"sugar")}else{const f=pn(244+e),g=[],x=[];for(let d=0;d<50;d++){const p=d*2.4+s+(f()-.5)*.082,M=Math.sqrt((d+.4)/50)*.91,[y,_,w]=r(M*Math.cos(p),Math.sqrt(1-M*M),M*Math.sin(p));g.push([y,_+.04,w]),x.push([y+.016,_+.093,w+f()*.028])}It(u,g,.049,6703268,[1,.9,1],"bound-ribosome-large"),It(u,x,.036,13535706,[1,.82,.9],"bound-ribosome-small")}return(f,g)=>new N().fromArray(r(f,-Math.sqrt(1-f*f-g*g),g)).add(u.position).toArray()}function hx(i){const e=new Oe;e.userData.distance=12.6;const t=ot(e,"内质网","成片的内质网膜参与新生蛋白质的折叠。"),n=Ul(t,0,!1);for(let x=1;x<4;x++)Ul(t,x,!1);const s=[];for(let x=0;x<4;x++){const d=-.45+.32*x,p=[n(-.54,d),[-3.13,-.56,d],[-2.98,-.85,d],[-2.62,-.83,d],[-2.24,-.93,d],[-1.86,-.71,d],n(.53,d)];p.slice(1,-1).forEach((y,_)=>{y[0]+=.13*Math.cos(2.75*x+_),y[1]+=.14*Math.sin(2.23*_+x*1.6),y[2]+=.089*Math.sin(x*2+_)});const M=ft(t,p,.066,1346205,{segments:65,metalness:.035});_t(M.material,"tissue"),s.push(p)}for(let x=0;x<3;x++)for(const d of x===1?[1,3,5]:[2,4]){const p=s[x][d],M=s[x+1][d],y=[(p[0]+M[0])*.5+.058,(p[1]+M[1])*.5-.062,(p[2]+M[2])*.5],_=ft(t,[p,y,M],.058,1477273,{segments:16,metalness:.035});_t(_.material,"tissue")}const r=ot(e,"高尔基体","弯曲膜囊组成具有方向性的加工和分选系统。");for(let x=0;x<5;x++)Ul(r,x,!0);const a=new An([new N(-1.58,.65,.17),new N(-1.03,1.02,.27),new N(-.5,.92,.57),new N(.5,-.42,.81),new N(1.49,-.63,.38),new N(2.11,-.15,.24)]),o=Array.from({length:7},(x,d)=>{const p=Qe(e,.152,6020814,[0,0,0],{glass:!0,opacity:.56,segments:20,rings:14});p.userData.observationAnchor="vesicles",p.material.emissive.set(1127473),_t(p.material,"head");const M=[];for(let _=0;_<30;_++){const w=-.98+_*.054,b=.153*Math.sqrt(1-w*w);M.push([b*Math.cos(_*2.4),.153*w,b*Math.sin(_*2.4)])}const y=It(p,M,.019,10215131,[1.25,.98,1],"vesicle-coat");_t(y.material,"sugar");for(let _=0;_<4;_++)Qe(p,.048,16759651,[Math.cos(_*2.4)*.06,Math.sin(_*2.4)*.06,.035*(_-1.5)],{segments:8,rings:6});return{mesh:p,offset:d/7}}),l=ot(e,"溶酶体","膜包围的酸性腔室容纳水解酶。");l.position.set(2.56,.05,.1);const c=Et(l,.89,9979326,[0,0,0],[1,.98,1],2,{glass:!0,opacity:.32,strength:.048});c.material.roughness=.19,c.material.opacity=.28,c.material.vertexColors=!0;const h=c.geometry.attributes.position,m=[];for(let x=0;x<h.count;x++){const d=.5+.5*Math.sin(7*h.getY(x)+4*h.getX(x))*Math.cos(6*h.getZ(x));m.push(.39+.6*d,.33+.48*d,.68+.3*d)}c.geometry.setAttribute("color",new Je(m,3)),_t(c.material,"head");const u=pn(146),f=[];for(let x=0;x<76;x++){const d=u()*We,p=2*u()-1,M=.7*Math.cbrt(u()),y=M*Math.sqrt(1-p*p),_=[Math.cos(d)*y,M*p,Math.sin(d)*y];if(x<7){const w=Et(l,.12+u()*.065,x%2?14901674:7419315,_,[1,.83,1.1],x,{strength:.24});w.rotation.set(x*1.35,x*.78,x*.52),Et(w,.092,x%2?11809921:11229663,[-.08,.064,.064],[1.21,.68,1],x+3,{strength:.19})}else f.push(_)}const g=It(l,f,.046,16758615,[1,.85,.82],"hydrolases");_t(g.material,"sugar");for(const[x,d,p]of[[1.64,-.86,.68],[2.05,-1,.35]])Se(new Pt(.2,20,14),Jt(8581100,.3),[x,d,p],null,e),Se(new Pt(.235,20,14),Jt(6008503,.2),[x,d,p],null,e),Et(e,.119,14845275,[x,d,p],[1,.8,.9],3,{strength:.24});return e.userData.update=x=>{o.forEach(({mesh:d,offset:p})=>{const M=(p+x*.035)%1;d.position.copy(a.getPoint(M)),d.material.color.set(M<.4?4248783:16750400),d.material.emissiveIntensity=.4+.24*Math.sin(x*2.5+p*8),d.rotation.y=x*.55+p*5})},e.userData.update(0),Ce(e,"内质网",[-2.7,1.45,.2],"ENDOPLASMIC RETICULUM"),Ce(e,"高尔基体",[.35,1.25,.1],"GOLGI APPARATUS"),Ce(e,"顺面 / 反面",[.35,1.78,.1],"CIS / TRANS"),Ce(e,"转运膜泡",[.95,-.95,.5],"TRANSPORT VESICLE"),Ce(e,"COPI / COPII",[1.45,-.38,.55],"COATOMER"),Ce(e,"溶酶体",[2.65,-.95,.2],"LYSOSOME"),e}function gh(i,e){const t=[];for(const s of[!0,!1]){const r=s?1:.91,a=new Pt(1,96,50,0,We,1.15,Math.PI-1.15);a.rotateX(Math.PI/2);const o=a.attributes.position,l=[],c=[];for(let u=0;u<o.count;u++){const f=o.getX(u),g=o.getY(u),x=o.getZ(u),d=Math.sin(f*14+g*13)*Math.cos(g*11-x*9)+.35*Math.sin(f*30-x*27),p=1+.011*d+.017*Math.sin(f*6-x*3)*Math.cos(g*5)+(s?.005:-.005)*Math.sin(18*g-8*x+7*f),M=e?1.97:1.28*(1+.26*g*g),y=f*M*p+(e?.12*g:.3*g*g-.09),_=g*p*(e?1.56:2.13),w=x*p*(e?1.2:1.13);o.setXYZ(u,y*r,_*r,w*r),!s&&!e&&w>.13&&t.push(new N(y*r,_*r,w*r)),u<=96&&l.push([y*r,_*r,w*r]);const b=new Ge(e?s?1345625:811592:s?12862496:9775130),R=Ot.smoothstep(x,.29,.41);b.lerp(new Ge(e?3911281:16739360),R*.42),b.multiplyScalar(.89+d*.14+.38*x),c.push(...b.toArray())}a.setAttribute("color",new Je(c,3)),a.computeVertexNormals();const h=_t(Xe(16777215,{roughness:.34,metalness:.03,side:Ft}),"tissue");h.vertexColors=!0,Se(a,h,null,null,i).name=s?"outer-envelope":"inner-envelope";const m=ft(i,l,s?.031:.024,e?s?6670203:2794614:s?16747070:15094048,{segments:150,metalness:.03,roughness:.38});_t(m.material,"tissue")}return t}function dx(i){const e=new Oe;e.userData.distance=12;const t=new Oe;t.position.set(-2.25,.1,0);const n=gh(t,!1),s=ot(t,"线粒体嵴","内膜的折叠扩展了呼吸链与 ATP 合酶所在的表面。"),r=[],a=new N;for(let T=0;T<7;T++){const I=T%2?1:-1,P=(T-3)*.425+.013*Math.sin(T*1.96),F=.83-.124*Math.abs(P)+.074*Math.sin(T*2.13+.35),H=.155*I+.09*P*P,U=Sl(s,F,.625,.103,15492888,[H,P,-.08],.062,T*.5);U.name="crista-membrane",U.rotation.z=I*(.109+.031*Math.sin(T*1.6)),U.rotation.x=.11+.093*Math.cos(T*2.44),U.material.transparent=!1,U.material.opacity=1,U.material.roughness=.39;const B=U.geometry.attributes.position,k=new N(I*1.09,P+.15,.245),z=n.reduce((de,Ae)=>Ae.distanceToSquared(k)<de.distanceToSquared(k)?Ae:de),Q=410+(I>0?20:0),ae=new N().fromBufferAttribute(B,Q),be=z.clone().sub(U.position).applyQuaternion(U.quaternion.clone().invert()).sub(ae),we=[];for(let de=0;de<B.count;de++){const Ae=Ot.smoothstep(B.getX(de)/ae.x,.16,1),J=B.getX(de)/F,j=B.getZ(de)/.625,ge=(.054*Math.sin(3.1*J-T*.8)+.034*Math.sin(5*j+3*J+T))*(1-Ae),G=Math.floor(de/41),_e=.043*Math.sin((10-G)*.36)*(J*J+j*j),Ue=.06*Math.sin(8*J+T*1.72)*Math.cos(5*j+T)*(1-Ae);B.setXYZ(de,B.getX(de)+be.x*Ae,B.getY(de)+be.y*Ae+ge+_e,B.getZ(de)+be.z*Ae+j*Ue);const Be=.57+.15*Math.cos(G*.23)+.26*j-.18*Ae+.08*Math.sin(J*7+T);we.push(Be,Be*(.76+.16*j),Be*.74)}U.geometry.setAttribute("color",new Je(we,3)),U.material.vertexColors=!0;const ze=U.geometry.index.array,q=[];for(let de=0;de<ze.length;de+=3){const Ae=[ze[de],ze[de+1],ze[de+2]];Ae.every(J=>J>=287&&J<574&&J%41>=4&&J%41<=16)||q.push(...Ae)}U.geometry.setIndex(q),U.geometry.computeVertexNormals();const le=Xe(7478029,{side:sn,roughness:.55,metalness:.015});le.vertexColors=!0,Se(U.geometry,_t(le,"tissue"),null,null,U);const me=[],Ie=(de,Ae)=>new N().fromBufferAttribute(B,de*41+Ae);for(let de=4;de<=16;de++){const Ae=Ie(7,de);if(me.push(Ae.toArray()),T===4&&de===14&&a.copy(Ae).applyQuaternion(U.quaternion).add(U.position),de%2===0&&(T!==4||de<12)){const J=Ae.applyQuaternion(U.quaternion).add(U.position);for(const j of[-.029,.029])r.push([J.x+j,J.y+.049,J.z])}}for(let de=8;de<13;de++)me.push(Ie(de,16).toArray());for(let de=16;de>=4;de--)me.push(Ie(13,de).toArray());for(let de=12;de>=7;de--)me.push(Ie(de,4).toArray());const Ee=ft(U,me,.018,16749097,{segments:90,roughness:.37,metalness:.04});_t(Ee.material,"tissue"),Ee.name="crista-cut-edge"}It(s,r.map(([T,I,P])=>[T,I-.024,P]),.016,15177517,[.9,1.95,.9],"crista-ridge-stalks");const o=It(s,r,.026,16762214,[1,1.15,1],"crista-ridge-complexes");_t(o.material,"sugar");const l=pn(232),c=Array.from({length:64},()=>{const T=2.9*l()-1.45;return[(l()-.5)*1.6*Math.sqrt(1-T*T/3),T,l()*.45-.1]});It(t,c,.037,9628113,[1,.9,1],"matrix-granules");const h=[];for(let T=0;T<=36;T++){const I=T/36*We;h.push([-.21+.36*Math.cos(I)+.06*Math.sin(3*I),-.74+.102*Math.sin(2*I)+.042*Math.sin(I),.49+.097*Math.sin(I)+.04*Math.cos(3*I)])}ft(t,h,.018,5819323,{segments:76}),e.add(t);const m=new Oe;m.position.copy(a),m.rotation.set(.62,-.16,-.16),gt(m,.2,.03,7861730,[0,0,0],[Math.PI/2,0,0],{glow:.9,transparent:!0,opacity:.82}),gt(m,.12,.018,16765326,[0,0,0],[Math.PI/2,0,0],{glow:.65,transparent:!0,opacity:.75}),Se(new rt(.045,.045,.2,12),Xe(12910578,{metalness:.25,emissive:2322276,emissiveIntensity:.5}),[0,.14,0],null,m);const u=new Oe;u.name="atp-synthase-fixed-head",u.position.y=.3;const f=zi(m,.038,.26,14282191,[0,.18,0],[.1,0,.15],{metalness:.02});f.name="atp-synthase-rotating-shaft",ft(m,[[.19,0,0],[.23,.23,0],[.13,.37,0]],.018,11390390);for(let T=0;T<6;T++){const I=T/6*We;Et(u,.075,T%2?5292241:4357039,[Math.cos(I)*.11,0,Math.sin(I)*.11],[.85,1.1,.85],T)}gt(u,.14,.028,16761461,[0,0,0],[Math.PI/2,0,0],{glow:.8,transparent:!0,opacity:.8}),m.userData.dissection={title:"ATP 合酶",note:"质子沿电化学梯度流动，驱动 ATP 合成。"};const g=[];for(let T=0;T<3;T+=1){const I=T/3*We;Qe(u,.04,16769188,[Math.cos(I)*.13,0,Math.sin(I)*.13],{glow:1.1,segments:8,rings:6});const P=Qe(u,.032,9435135,[Math.cos(I)*.19,0,Math.sin(I)*.19],{glow:.9,segments:7,rings:5});g.push({mesh:P,phase:T/3})}m.add(u),Se(new rt(.08,.11,.08,16),Xe(16765071,{metalness:.3,emissive:9063448,emissiveIntensity:.5}),[0,.38,0],null,m),t.add(m);const x=[],d=[];for(let T=0;T<6;T+=1){const I=Qe(m,.03,7072506,[.12,0,.1],{glow:1,segments:8,rings:6});x.push({mesh:I,phase:T/6})}for(let T=0;T<4;T+=1){const I=Qe(m,.052,16755763,[0,.31,.09],{glow:1.2,segments:10,rings:7});d.push({mesh:I,phase:T/4})}Ce(e,"ATP 合酶",[-1.5,1.2,.85],"ATP SYNTHASE"),Ce(e,"H⁺ 回流",[-1.45,.28,.82],"H⁺ FLOW"),Ce(e,"F₁ 中央轴旋转",[-.72,1.02,.8],"F₁ · CENTRAL SHAFT"),Ce(e,"ADP + Pi → ATP",[-1.15,-1.12,.72],"ATP SYNTHESIS");const p=new Oe;p.position.set(2.15,.05,0),gh(p,!0),p.rotation.x=.18;const M=ot(p,"基粒","类囊体层层堆叠，膜上有参与光反应的蛋白质。"),y=[[-1.01,-.48,-.04,6],[.02,-.78,.32,8],[1.04,-.53,.04,6],[-.51,.1,-.52,5],[.56,.27,-.55,5]],_=[],w=[],b=[[0,-.048],[.55,-.049],[.83,-.055],[.941,-.05],[.986,-.036],[1,0],[.986,.036],[.941,.05],[.83,.055],[.55,.049],[0,.048]].map(([T,I])=>new pe(T,I)),R=_t(Xe(16777215,{roughness:.4,metalness:.04}),"tissue");R.vertexColors=!0;const v=new Ge(944446),S=new Ge(8111153);for(const[T,I,P,F]of y){const H=[];w.push(H);for(let U=0;U<F;U++){const B=I+U*.151,k=.39+Math.sin(U*.8+T)*.033,z=new ln(b,44),Q=z.attributes.position,ae=[],be=.126*Math.cos(1.6*T),we=.088*Math.sin(T*1.9),ze=(me,Ie)=>be*me+we*Ie+.015*Math.sin(6*me-4*Ie+T)+.011*Math.cos(9*Ie+5*me+T);for(let me=0;me<Q.count;me++){const Ie=Q.getX(me),Ee=Q.getZ(me),de=Q.getY(me),Ae=1+.046*Math.sin(4*Ie+3*Ee+T)*Math.cos(Ee*6+U*.54)+.018*Math.cos(9*Ee-7*Ie+U*.69),J=Ie*k*Ae,j=Ee*.373*Ae;Q.setXYZ(me,J,de+ze(J,j),j);const ge=1-Math.abs(de)/.055,G=U===F-1&&de>0,_e=v.clone().lerp(S,.75*ge+.08);_e.multiplyScalar((G?1:.49+.32*ge)*(1+.13*Math.sin(5*Ie+2*Ee+U*.87+T)+de*4)*(P<-.25?.66:1)),ae.push(..._e.toArray())}z.setAttribute("color",new Je(ae,3)),z.computeVertexNormals();const q=T+.037*Math.sin(U*.73+T);H.push({x:q,y:B,z:P,width:k,bend:ze});const le=Se(z,R,[q,B,P],null,M);le.name="thylakoid-sac";for(let me=0;me<(U===F-1?24:11);me++){const Ie=me*2.4+U*.77+T,Ee=Math.sqrt((me+.35)/(U===F-1?24:11))*.93,de=Math.cos(Ie)*k*Ee,Ae=Math.sin(Ie)*.373*Ee;_.push([q+de,B+ze(de,Ae)+.055,P+Ae])}}}It(M,_,.019,9815862,[1.38,.77,.87],"photosystem-complexes");function E(T,I){const P=I.x-T.x,F=I.z-T.z,H=.8/Math.hypot(P/T.width,F/.373),U=P*H,B=F*H;return new N(T.x+U,T.y+T.bend(U,B),T.z+B)}for(const[T,I,P,F]of[[0,1,0,2],[0,1,3,5],[1,2,2,1],[1,2,6,4],[3,4,2,1],[3,0,1,4],[3,1,1,6],[4,2,0,4]]){const H=w[T][P],U=w[I][F],B=E(H,U),k=E(U,H),z=k.clone().sub(B),Q=Sl(M,z.length()/2,.149,.034,4562528,B.clone().lerp(k,.5).toArray(),0,T),ae=Q.geometry.attributes.position;for(let be=0;be<ae.count;be++){const we=2*ae.getX(be)/z.length();ae.setY(be,ae.getY(be)+.026*(1-we*we)*Math.sin(2*we+T+P))}Q.geometry.computeVertexNormals(),Q.material.transparent=!1,Q.material.opacity=1,Q.rotation.order="YXZ",Q.rotation.y=-Math.atan2(z.z,z.x),Q.rotation.z=Math.atan2(z.y,Math.hypot(z.x,z.z)),Q.name="stroma-lamella"}const C=[];for(let T=0;T<=38;T++){const I=T*We/38;C.push([-.36+.43*Math.cos(I)+.084*Math.cos(3*I),.79+.128*Math.sin(I)+.06*Math.sin(3*I),.2+.19*Math.sin(2*I)+.065*Math.cos(I)])}ft(p,C,.017,10148490,{segments:80}),Et(p,.24,15914392,[.68,-.74,.23],[1.36,.67,.84],6,{strength:.058});const D=Array.from({length:95},()=>{const T=We*l(),I=.75+.25*l();return[Math.cos(T)*1.39*I,Math.sin(T)*1.15*I,(l()-.5)*.75]});return It(p,D,.024,9687411,[1,1,1],"stroma-granules"),e.add(p),e.userData.update=T=>{t.rotation.z=Math.sin(T*.25)*.03,p.rotation.y=Math.sin(T*.22)*.08,f.rotation.y=T*1.7,g.forEach(({mesh:I,phase:P})=>{I.material.emissiveIntensity=.6+Math.sin(T*3+P*We)*.55,I.scale.setScalar(.85+Math.sin(T*3+P*We)*.25)}),x.forEach(({mesh:I,phase:P})=>{const F=((T*.26+P)%1+1)%1;I.position.set(.105+.13*F*F,-.12+.35*F,.09+.12*F*F),I.scale.setScalar(.65+Math.sin(F*Math.PI)*.5)}),d.forEach(({mesh:I,phase:P})=>{const F=((T*.34+P)%1+1)%1;I.position.set(-.04-.34*F,.34+.36*F,.09+.09*F),I.scale.setScalar(.7+Math.sin(F*Math.PI)*.45),I.material.opacity=.35+Math.sin(F*Math.PI)*.6})},e.userData.update(0),Ce(e,"线粒体",[-2.25,1.85,.2],"MITOCHONDRION"),Ce(e,"嵴",[-2.55,.82,.55],"CRISTAE"),Ce(e,"叶绿体",[2.15,2.25,.2],"CHLOROPLAST"),Ce(e,"类囊体 / 基粒",[2.8,-.9,.6],"THYLAKOID / GRANA"),e}function xh(i){const e=new Pt(1,18,13),t=e.attributes.position,n=[],s=a=>Math.sign(a)*Math.abs(a)**.76,r=i?1:-1;for(let a=0;a<t.count;a++){const o=t.getX(a),l=t.getY(a),c=t.getZ(a),h=Math.exp(-24*(o+.28*c-.16*r)**2)*Math.max(0,l),m=Math.exp(-6*((o-.34*r)**2+(l-.24)**2)),u=.064*Math.sin(4*o+r)*Math.cos(5*c-l*3)+.044*Math.sin(7*o-3*l)*Math.cos(c*6+r);t.setXYZ(a,.086*s(o)*(1+.55*u),.085*s(l)*(1-.31*h+u+.09*m)+o*c*.011,.077*s(c)*(1+u+.12*m)+.009*l*r);const f=1-.34*h+.13*l+.24*m+.35*u;n.push(f,f,f)}return e.setAttribute("color",new Je(n,3)),e.computeVertexNormals(),e}function fx(i){const e=new Oe;e.userData.distance=12.2;const t=ot(e,"微丝","两股肌动蛋白丝缠绕，可参与细胞运动。");for(let d=0;d<2;d++){const p=[],M=[];for(let _=0;_<36;_++){const w=(_+d*.5)/35.5,b=w*We*2.8+d*Math.PI,R=1.21+.15*Math.cos(w*We);p.push([-3+6*w,R+.1*Math.cos(b),.1*Math.sin(b)]),M.push([-3+6*w+.052,R+.141*Math.cos(b+.46),.141*Math.sin(b+.46)])}const y=It(t,p,.113,d?757639:6282185,[1,.94,1],"actin-strand-"+d);y.material.roughness=.32,It(t,M,.072,d?4045471:9563861,[.96,.81,1],"actin-domains-"+d)}const n=ot(e,"微管","微管蛋白原纤丝围成中空管壁。"),s=[],r=[],a=[],o=[xh(!1),xh(!0)],c=[1926587,8116477].map(d=>{const p=Xe(d,{metalness:.03,roughness:.39});return p.vertexColors=!0,_t(p,"protein")});for(let d=0;d<13;d++){const p=We*d/13,M=Math.cos(p),y=Math.sin(p);for(let _=0;_<18;_++)(_%2?r:s).push([-2.92+_*.165+d*.004,-.55+M*.3,y*.3]);for(let _=0;_<8;_++){const w=new Oe;w.name="plus-end-dimer-"+d+"-"+_,n.add(w);for(let b=0;b<2;b++)Se(o[b],c[b],[b*.165,0,0],[p,0,0],w);a.push({pair:w,row:_,strand:d,angle:p,x:.05+_*.33+d*.004,y:M,z:y})}}[s,r].forEach((d,p)=>{const M=new fn(o[p],c[p],d.length);M.name=p?"beta-tubulin":"alpha-tubulin";const y=new vt;d.forEach(([_,w,b],R)=>{y.makeRotationX(Math.atan2(b,w+.55)),y.setPosition(_,w,b),M.setMatrixAt(R,y)}),n.add(M)});const h=gt(n,.36,.025,5109976,[0,-.55,0],[0,Math.PI/2,0],{glow:.6});h.name="GTP-cap-indicator";function m(d){const p=Ot.smoothstep;for(const{pair:M,row:y,strand:_,angle:w,x:b,y:R,z:v}of a){const S=.65*y+_%5*.14,E=9+(7-y)*.49+_%5*.11,C=1-p(d,S,S+1.15),D=p(d,E,E+1.03),T=C+D,I=Math.sin(D*Math.PI),P=.535+.093*Math.sin(2.1*y+_),F=w+.19*T*Math.sin(2.37*y+_);M.position.set(b+T*(.48+.48*Math.cos(y+_)),-.55+Math.cos(F)*(.3+T*P),Math.sin(F)*(.3+T*P*1.65)),M.quaternion.setFromAxisAngle(new N(0,-v,R),I*1.35+T*.63*Math.sin(w+y))}h.position.x=.02+2.56*p(d,0,6.5),h.scale.setScalar(1-.99999*p(d,7,9))}e.userData.protofilaments=13;const u=ot(e,"中间丝","多股纤维聚集形成抗拉的支撑结构。"),f=[14906729,16755564,13653878,15833702];for(let d=0;d<8;d++)for(let p=0;p<2;p++){const M=[];for(let y=0;y<=132;y++){const _=y/132,w=_*We*3.3+d*We/8,b=We*_*13+p*Math.PI+d,R=.127+Math.pow(Math.abs(2*_-1),6)*.085;M.push([-3+6*_,-1.82+Math.cos(w)*R+.031*Math.cos(b),Math.sin(w)*R+.031*Math.sin(b)])}ft(u,M,.034,f[d%2*2+p],{roughness:.36,metalness:.045,segments:204})}const g=[],x=[16765806,16765806,16752585];for(let d=0;d<3;d+=1){const p=new Oe;p.position.set(-2.2+d*1.5,-.29,d===2?-.21:.22),Et(p,.085,x[d],[-.09,.025,0],[1.1,.7,1],d),Et(p,.085,x[d],[.09,.025,0],[1.1,.7,1],d+2),zi(p,.025,.24,x[d],[0,.28,0],null,{metalness:.02}),Et(p,.198,d===2?14759569:16093991,[0,.568,0],[1.1,.97,1],d,{glass:!0,opacity:.58}),Et(p,.095,x[d],[.026,.568,-.025],[1,.84,1],d,{strength:.25}),ft(p,[[-.06,.4,0],[0,.368,0],[.06,.4,0]],.024,x[d],{segments:10}),zi(p,.035,.16,x[d],[-.08,.12,0],[0,0,-.45],{}),zi(p,.035,.16,x[d],[.08,.12,0],[0,0,.45],{}),Qe(p,.045,16773309,[0,.16,0],{glow:.7,segments:8,rings:5}),e.add(p),g.push({group:p,phase:d===2?.14:d*.42,speed:.1+d*.012,direction:d===2?-1:1})}return Ce(e,"微丝",[-2,1.55,.4],"ACTIN FILAMENT · 7 nm"),Ce(e,"微管",[-1.6,-.98,.55],"MICROTUBULE · 24 nm"),Ce(e,"中间丝",[2.2,-1.35,.4],"INTERMEDIATE FILAMENT · 10 nm"),Ce(e,"分子马达",[-1.6,.36,.45],"MOLECULAR MOTOR"),Ce(e,"驱动蛋白 →",[1.25,.05,.55],"KINESIN · + END"),Ce(e,"动力蛋白 ←",[-1.8,-.18,.55],"DYNEIN · − END"),e.userData.update=d=>{const p=Math.min(d,Es.cytoskeleton.duration);m(p),g.forEach(({group:M,phase:y,speed:_,direction:w})=>{const b=((d*_+y)%1+1)%1;M.position.x=w>0?-2.85+b*2.7:-.15-b*2.7,M.position.y=-.29+Math.sin(b*We*4+y)*.035,M.rotation.z=w>0?.05:-.05})},e.userData.update(0),e}function px(i){const e=new Oe;e.userData.distance=11.6;const t=ot(e,"核被膜","内外两层膜分隔核内空间与细胞质。"),n=new N(.867,.396,.296).normalize(),s=new N(.072,.11,1).normalize(),r=new Ri().setFromUnitVectors(new N(0,1,0),s),a=[];for(let v=0;v<82;v++){const S=1-(v+.5)/41,E=Math.sqrt(1-S*S),C=new N(E*Math.cos(v*2.4),S,E*Math.sin(v*2.4));C.dot(s)<.53&&C.dot(n)<.93&&a.push(C)}for(const v of[!0,!1]){const S=v?2.21:2.08,E=new Pt(S,128,80,0,We,.92,Math.PI-.92);E.applyQuaternion(r);const C=E.attributes.position,D=[],T=[],I=new N,P=[];for(let B=0;B<C.count;B++){I.fromBufferAttribute(C,B).normalize();const{x:k,y:z,z:Q}=I,ae=Math.sin(k*16+z*13)*Math.cos(z*21+Q*10)+.5*Math.sin(k*38-z*30+Q*35);P.push(I.dot(n)>.991||a.some(we=>we.dot(I)>.9991)),I.multiplyScalar(S+.018*ae),C.setXYZ(B,I.x,I.y,I.z),B<=128&&D.push(I.toArray());const be=new Ge(v?7947438:5122164);be.multiplyScalar(1+.16*ae+.32*Q),T.push(...be.toArray())}const F=E.index.array,H=[];for(let B=0;B<F.length;B+=3)!P[F[B]]&&!P[F[B+1]]&&!P[F[B+2]]&&H.push(F[B],F[B+1],F[B+2]);E.setIndex(H),E.setAttribute("color",new Je(T,3)),E.computeVertexNormals();const U=Xe(16777215,{roughness:.41,metalness:.045,side:Ft});U.vertexColors=!0,Se(E,U,null,null,t).name=v?"outer-nuclear-membrane":"inner-nuclear-membrane",ft(t,D,.033,v?14916575:12217535,{segments:144})}const o=new fn(new Oi(.12,.041,8,24),Xe(14651854),a.length),l=new fn(new rt(.138,.145,.157,16,1,!0),Xe(8210847,{side:Ft}),a.length),c=new At,h=[];a.forEach((v,S)=>{c.quaternion.setFromUnitVectors(new N(0,0,1),v),c.position.copy(v).multiplyScalar(2.217),c.updateMatrix(),o.setMatrixAt(S,c.matrix);for(let E=0;E<8;E++){const C=E*We/8;h.push(new N(.145*Math.cos(C),.145*Math.sin(C),.02).applyMatrix4(c.matrix).toArray())}c.quaternion.setFromUnitVectors(new N(0,1,0),v),c.position.copy(v).multiplyScalar(2.144),c.updateMatrix(),l.setMatrixAt(S,c.matrix)}),t.add(o,l),It(t,h,.042,12222925,[1,1,1],"pore-octamers");const m=new Oe;m.position.copy(n.clone().multiplyScalar(2.2)),m.quaternion.setFromUnitVectors(new N(0,0,1),n),gt(m,.38,.03,9428223,[0,0,0],[0,0,0],{glow:.9,transparent:!0,opacity:.82}),gt(m,.24,.022,16762602,[0,0,0],[0,0,0],{glow:.55,transparent:!0,opacity:.68}),gt(m,.46,.008,13170687,[0,0,0],[0,0,0],{glow:.35,transparent:!0,opacity:.28});const u=new Oe;u.name="nuclear-pore-scaffold";for(let v=0;v<8;v+=1){const S=v/8*We;Se(new rt(.018,.018,.27,6),Xe(13169919,{transparent:!0,opacity:.78,emissive:3115936,emissiveIntensity:.5}),[Math.cos(S)*.3,Math.sin(S)*.3,0],[0,0,S-Math.PI/2],u),Qe(u,.045,10284287,[Math.cos(S)*.37,Math.sin(S)*.37,0],{glow:.8,segments:8,rings:5})}Se(new rt(.19,.19,.3,16,1,!0),Jt(10217727,.32),[0,0,0],[Math.PI/2,0,0],m);for(const v of[-.1,.1])gt(u,.33,.035,11584982,[0,0,v],null,{roughness:.6});for(let v=0;v<8;v++){const S=v/8*We,E=Math.cos(S),C=Math.sin(S);Et(u,.113,4360872,[E*.315,C*.315,.02],[1,.92,1.38],v,{roughness:.39}),ft(u,[[E*.32,C*.32,-.1],[E*.27,C*.27,-.35],[E*.16,C*.16,-.48]],.012,11642061,{segments:12}),ft(u,[[E*.32,C*.32,.1],[E*.39,C*.39,.26],[E*.43,C*.43,.33]],.014,10933467,{segments:12})}gt(u,.16,.015,11642061,[0,0,-.48]),m.add(u);const f=[];for(let v=0;v<4;v+=1){const S=v/4*We+.4,E=v%2===1,C=Qe(m,.055,E?16761466:7727359,[Math.cos(S)*.11,Math.sin(S)*.11,E?.52:-.52],{glow:1.15,segments:10,rings:7});f.push({mesh:C,phase:v/4,speed:.32+v%2*.12,dir:E?1:-1})}e.add(m),m.userData.dissection={title:"核孔复合体",note:"跨越核被膜的通道调节核质之间的大分子运输。"};const g=pn(505);for(let v=0;v<14;v+=1){const S=g()*We,E=Math.acos(2*g()-1),C=.9+g()*.85;Qe(e,.032,8257476,[Math.cos(S)*Math.sin(E)*C,Math.cos(E)*C,Math.sin(S)*Math.sin(E)*C],{glow:.75,segments:7,rings:5})}const x=new N(-n.y,n.x,0).normalize(),d=new N().crossVectors(n,x).normalize();for(let v=0;v<8;v+=1){const S=m.position.clone().addScaledVector(n,.3+g()*.35).addScaledVector(x,(g()-.5)*.8).addScaledVector(d,(g()-.5)*.8);Qe(e,.032,16757611,[S.x,S.y,S.z],{glow:.8,segments:7,rings:5})}const p=ot(e,"染色质","DNA 与蛋白质结合，形成可进一步折叠的纤维。"),M=new ln([[0,-.044],[.039,-.043],[.062,-.033],[.067,0],[.062,.033],[.039,.043],[0,.044]].map(([v,S])=>new pe(v,S)),12);for(let v=0;v<6;v++){const S=[];for(let I=0;I<=64;I++){const P=I/64*We,F=P*.178+v*We/6,H=1.29+.27*Math.sin(P*3+v)+.125*Math.sin(P*6+2*v);S.push([H*Math.cos(F),H*Math.sin(F),.31+.69*Math.sin(P*2+v*.4)+.16*Math.cos(P*7+v)])}const E=new An(S.map(I=>new N(...I))),C=Math.round(E.getLength()/.254),D=new fn(M,Xe(v%2?8540590:12535686,{roughness:.54,metalness:.03}),C);D.name="chromatin-nucleosomes",p.add(D);const T=[];for(let I=0;I<C;I++){const P=(I+.5)/C,F=E.getPointAt(P),H=E.getTangentAt(P),U=new N().crossVectors(H,F);U.lengthSq()<1e-8&&U.crossVectors(H,new N(0,1,0)),U.normalize().applyAxisAngle(H,I*.42);const B=new N().crossVectors(U,H),k=new vt().makeBasis(U,H,B).setPosition(F);D.setMatrixAt(I,k);for(let z=0;z<=23;z++){const Q=z/23,ae=1.65*We*Q;T.push(new N(.071*Math.cos(ae),.095*(Q-.5),.071*Math.sin(ae)).applyMatrix4(k).toArray())}}ft(p,T,.014,v%2?14394079:16755828,{segments:C*36,roughness:.41}).name="nucleosomal-dna"}const y=ot(e,"核仁","核内的小体参与 rRNA 加工和核糖体亚基组装。");y.position.set(-.14,-.09,.24);const _=Et(y,.624,10230111,[0,0,0],[1,.97,.93],4,{strength:.144,roughness:.39}),w=pn(605),b=_.geometry.attributes.position,R=[];for(let v=0;v<300;v++){const E=41*(1+Math.floor(Math.acos(1-2*w())*26/Math.PI))+Math.floor(40*w());R.push([b.getX(E),b.getY(E),b.getZ(E)])}It(_,R,.038,13976195,[1,1,.96],"nucleolar-granules");for(let v=0;v<4;v++){const S=v*2.4;Et(y,.127,15895722,[Math.cos(S)*.392,Math.sin(S)*.39,.414],[.87,1,1],v,{strength:.17})}for(let v=0;v<6;v++){const S=[];for(let E=0;E<=26;E++){const C=(E/26-.5)*1.86+v*We/6,D=.47+.08*Math.cos(7*C+2*v);S.push([Math.cos(C)*D,Math.sin(C)*D,.31+.105*Math.sin(5*C+v)])}ft(y,S,.018,16289946,{segments:56})}for(let v=0;v<13;v++){const S=[];for(let E=0;E<=60;E++){const C=We*E/60,D=1+v*.132+Math.sin(C*7+v)*.047,T=Math.sin(D);S.push(new N(Math.cos(C)*T,Math.cos(D),Math.sin(C)*T).applyQuaternion(r).multiplyScalar(2.036).toArray())}ft(t,S,.014,9923262,{segments:98})}return Ce(e,"核被膜",[-2.25,1.25,.4],"NUCLEAR ENVELOPE"),Ce(e,"核孔复合体",[1.89,1.18,.69],"NUCLEAR PORE COMPLEX"),Ce(e,"核质交换",[1.72,.92,.9],"IMPORT / EXPORT"),Ce(e,"Ran-GTP 梯度",[-1.35,-1.6,.8],"RAN-GTP GRADIENT"),Ce(e,"染色质",[-.9,-.85,1.3],"CHROMATIN"),Ce(e,"核仁",[-.14,-.09,.88],"NUCLEOLUS"),e.userData.update=v=>{f.forEach(({mesh:S,phase:E,speed:C,dir:D})=>{const T=((v*C+E)%1+1)%1;S.position.z=D>0?-.56+T*1.12:.56-T*1.12,S.scale.setScalar(.8+Math.sin(T*Math.PI)*.4),S.material.opacity=.45+Math.sin(T*Math.PI)*.5})},e}function vh(i,e){const t=pn(e?811:812),n=e?7749805:1477778,s=Et(i,1,n,[0,0,-.15],e?[1.44,.79,1.04]:[1.33,.52,.94],e?2:4,{strength:.163,roughness:.42}),r=s.geometry.attributes.position,a=[];for(let l=0;l<r.count;l++){const c=r.getX(l),h=r.getY(l),m=r.getZ(l),u=Math.exp(-c*c*2.2)*Math.max(e?.57-h:.57+h,0),f=1+.032*Math.sin(14*c+8*m)*Math.cos(11*h-6*c),g=m>0?m*Math.min(.59,.61*u):0;r.setXYZ(l,c*f,h*f,m*f-g),l%3===0&&Math.abs(h)<.94&&a.push([r.getX(l),r.getY(l),r.getZ(l)])}s.geometry.computeVertexNormals();const o=It(s,a,.057,e?9918396:4830118,[1,.94,1],"molecular-surface-relief");o.material.roughness=.36;for(let l=0;l<17;l++){const c=l*We/17,h=Math.cos(c),m=Math.sin(c),u=.21+t()*.144;if(m>.5&&Math.abs(h)<.59)continue;const f=(t()-.5)*.47;Et(i,u,l%2?n:e?11496654:4832685,[h*(e?1.31:1.19),f,m*(e?.89:.79)-.15],[1,.87+t()*.52,.89],l,{strength:.24,roughness:.4})}for(let l=0;l<7;l++){const c=l*We/7+.25,h=Math.cos(c);if(!(Math.sin(c)>.4&&Math.abs(h)<.45))for(let u=0;u<2;u++){const f=[];for(let g=0;g<=32;g++){const x=g/32,d=x*We*1.44+u*Math.PI,p=.76+Math.sin(x*Math.PI)*.34+Math.sin(d)*.066,M=c+(x-.5)*.63;f.push([Math.cos(M)*p*(e?1.32:1.24),(e?.25:-.18)+Math.sin(x*We)*.12+Math.cos(d)*.068,Math.sin(M)*p*(e?.98:.91)-.13])}ft(i,f,.04,e?14521053:8118741,{segments:40,roughness:.36})}}}function mx(i){const e=new Oe;e.userData.distance=10.8;const t=ot(e,"mRNA","密码子的先后顺序决定多肽的氨基酸顺序。"),n=[];for(let u=0;u<=72;u++){const f=-3.55+(u-1)*7.1/72,g=Math.max(0,Math.abs(f)-.98);n.push([f,-.255+Math.sin(2.3*g)*.249*Math.sign(f),.676-.104*g*g])}ft(t,n,.069,15239992,{segments:160,roughness:.38});const s=[5822667,16757833,11111405,16747442];for(let u=0;u<36;u++){const[f,g,x]=n[2*u+1],d=Qe(t,.076,s[u%4],[f,g+.097,x],{segments:9,rings:6,scale:[.8,1.34,.8]});d.rotation.z=Math.atan2(n[2*u+2][1]-n[2*u][1],n[2*u+2][0]-n[2*u][0])}const r=ot(e,"大亚基","大亚基催化相邻氨基酸之间的肽键形成。");r.position.set(.11,.71,0),vh(r,!0),Et(r,.405,9983677,[-.35,.61,-.1],[1.07,1,.95],2,{strength:.2,roughness:.39});const a=ot(e,"小亚基","小亚基帮助 mRNA 密码子与 tRNA 反密码子配对。");a.position.set(.1,-.71,0),vh(a,!1),Et(a,.407,2531992,[-.84,.045,-.26],[1.1,1,1],3,{strength:.24});for(let u=0;u<3;u++)gt(e,.185,.018,16762707,[-.592+u*.592,.048,.733],null,{transparent:!0,opacity:.65});for(let u=0;u<2;u++){const f=u?.592:0,g=u?1:-1,x=u?15746693:3722221,d=[[f-.175,.09,.723],[f,.035,.73],[f+.175,.09,.723],[f+.068,.35,.785],[f+g*.176,.707,.83],[f+g*.24,.84,.805],[f+g*.064,.938,.747],[f-g*.18,.938,.61]],p=ft(e,d,.066,x,{segments:64,roughness:.35});p.userData.observationAnchor="trna",ft(e,[[f-.175,.09,.723],[f-.068,.35,.785],[f+g*.042,.716,.827],[f+g*.069,.817,.789],[f-g*.18,.83,.59]],.052,u?16747966:10282751,{segments:54});for(let M=0;M<3;M++)Qe(e,.048,x,[f+(M-1)*.197,-.019,.712],{segments:10,rings:7});Qe(e,.114,u?16289098:16761678,[f-g*.18,.91,.59],{segments:16,rings:10})}const o=ot(e,"新生肽链","多肽随翻译延长，从核糖体出口伸出。"),l=[];for(let u=0;u<=30;u++){const f=u/30;l.push([.18+f*1.19+.18*Math.sin(f*We*1.7),.91+f*1.6,.59+.19*Math.cos(f*We)-.19])}ft(o,l,.05,16750400,{segments:68,roughness:.34});const c=gt(r,.16,.047,11892443,[.481,.53,.399],null,{roughness:.42});c.rotation.x=-1.18;for(let u=0;u<15;u++){const f=Qe(o,.095,[16022582,16432220,16148280,16757592][u%4],l[u*2],{segments:12,rings:9,scale:[1,.85,1]});Qe(f,.052,16758366,[.079*Math.cos(u*2.4),.033,.074*Math.sin(u*2.4)],{segments:8,rings:6})}const h=Qe(o,.098,16759620,l[30],{glow:.28,segments:14,rings:10}),m=[];for(let u=0;u<3;u+=1){const f=Qe(e,.055,u===1?16756950:9431039,[-.35+u*.34,.28,.86],{glow:.9,segments:9,rings:6});m.push({mesh:f,phase:u/3})}return e.userData.update=u=>{r.rotation.z=Math.sin(u*.35)*.015,a.rotation.z=-Math.sin(u*.35)*.01,h.position.y=2.5+Math.sin(u*.8)*.08,h.scale.setScalar(.85+Math.sin(u*.8)*.15),m.forEach(({mesh:f,phase:g},x)=>{const d=((u*.12+g)%1+1)%1;f.position.x=.63-d*1.25,f.position.y=.18+Math.sin(d*Math.PI)*.18,f.position.z=.86+Math.sin(d*We+x)*.04})},Ce(e,"大亚基",[.9,1.45,.4],"LARGE SUBUNIT"),Ce(e,"小亚基",[-.45,-.9,.4],"SMALL SUBUNIT"),Ce(e,"mRNA",[-2.5,-.4,.4],"MESSENGER RNA"),Ce(e,"tRNA",[-.24,.84,.81],"TRANSFER RNA"),Ce(e,"新生肽链",[1.8,1.8,.3],"POLYPEPTIDE"),Ce(e,"A / P / E 位点",[.55,.1,.95],"SITES"),Ce(e,"肽键形成",[.29,.91,.63],"PEPTIDYL TRANSFER"),Ce(e,"mRNA 5′→3′",[-2.55,.4,.5],"TRANSLATION DIRECTION"),e}const lt=10204611,Rt=1452603,Ms=3237237,nr=13208658;function tt(i,e,t,n,s=lt,r=0){const a=n/2,o=Math.min(n*.22,(t-r)*.25,.038),l=[[r,-a],[t-o,-a],[t,-a+o],[t,a-o],[t-o,a],[r,a]];return r>0&&l.push([r,-a]),Se(new ln(l.map(([c,h])=>new pe(c,h)),48),Xe(s,{metalness:.59,roughness:.29}),e,null,i)}function On(i,e,t,n){const s=new fn(new wn,Xe(t,{roughness:.38,metalness:.24}),e),r=new At;for(let a=0;a<e;a++)n(r,a),r.updateMatrix(),s.setMatrixAt(a,r.matrix);return i.add(s),s}function Cn(i,e,t,n,s,r=36){const a=On(i,r,s,(o,l)=>{const c=We*l/r;o.position.set(t*Math.sin(c),0,t*Math.cos(c)),o.rotation.y=c,o.scale.set(2.5*t/r,n,.052*t)});return a.position.set(...e),a}function $n(i,e,t,n=[Math.PI/2,0,0]){const s=new Oe;return s.position.set(...e),s.rotation.set(...n),s.scale.setScalar(t),i.add(s),tt(s,[0,-.12,0],1.13,.25,lt),tt(s,[0,.29,0],1,.65,Rt),Cn(s,[0,.3,0],1,.53,4809840,40),tt(s,[0,.63,0],.88,.1,lt),tt(s,[0,.69,0],.7,.07,Ms),et(s,.09,.05,.55,15910787,[0,.735,-.51],null,{glow:.3}),s}function ys(i,e,t,n,s=Rt){const r=new Wr,a=e/2-.045,o=t/2-.045,l=.23;r.moveTo(a-l,o),r.lineTo(-a+l,o),r.quadraticCurveTo(-a,o,-a,o-l),r.lineTo(-a,-o+l),r.quadraticCurveTo(-a,-o,-a+l,-o),r.lineTo(a-l,-o),r.quadraticCurveTo(a,-o,a,-o+l),r.lineTo(a,o-l),r.quadraticCurveTo(a,o,a-l,o);for(const[c,h,m,u,f]of[[-.125,.09,1,s,.042],[-.017,.018,.994,lt,.006],[.018,.055,.99,s,.022]]){const g=new cs(r,{depth:h,bevelSegments:3,bevelSize:f,bevelThickness:f,curveSegments:8});Se(g,Xe(u,{metalness:.42,roughness:.35}),[0,n+c,0],[-Math.PI/2,0,0],i,[m,m,1])}}function _h(i,e,t,n,s){const r=new Oe;return r.position.set(...e),r.scale.set(t,n,t),i.add(r),tt(r,[0,.065,0],.71,.13,Rt,.48),tt(r,[0,.17,0],.8,.085,lt,.48),tt(r,[0,.413,0],.94,.4,lt,.48),tt(r,[0,.277,0],.96,.068,s,.93),tt(r,[0,.713,0],1,.2,Rt,.48),Cn(r,[0,.713,0],1,.154,6452355,48),tt(r,[0,.86,0],.94,.09,lt,.48),tt(r,[0,.953,0],.77,.1,nr,.48),Se(new Pt(.49,32,16),new hs({color:2318987,clearcoat:1,roughness:.14,iridescence:.72,emissive:467251}),[0,.036,0],null,r,[1,.124,1]),r}function Mh(i,e,t){et(i,e+.151,t+.151,.106,lt,[0,0,-.082],null,{metalness:.58}),et(i,e+.113,t+.113,.068,Rt,[0,0,-.026]),et(i,e,t,.037,398622,[0,0,.009],null,{roughness:.73,metalness:0}).material.emissive.setHex(400675);for(let s=0;s<4;s++){const r=(s%2?1:-1)*(e/2+.03),a=(s>1?1:-1)*(t/2+.03);Se(new rt(.015,.015,.009,6),Xe(lt),[r,a,.01],[Math.PI/2,0,0],i)}}class gx extends hs{onBeforeCompile(e){e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`
      float edge = pow(1.0 - clamp(abs(dot(normal, geometryViewDir)), 0.0, 1.0), 2.6);
      float glint = smoothstep(0.045, 0.62, max(max(totalSpecular.r, totalSpecular.g), totalSpecular.b));
      outgoingLight += edge * vec3(0.11, 0.24, 0.38);
      diffuseColor.a = min(0.88, diffuseColor.a + 0.42 * edge + 0.29 * glint);
      #include <opaque_fragment>
    `)}}function Kn(i,e){return new gx({color:i,opacity:e,transparent:!0,depthWrite:!1,side:Ft,roughness:.089,ior:1.47,clearcoat:1,clearcoatRoughness:.07,specularIntensity:1.28})}function xx(i){const e=new Oe;e.userData.distance=12.4;for(const l of[-1.9,1.9])for(const c of[-.85,.85])Se(new rt(.2,.24,.18,18),Xe(860968,{metalness:.5}),[l,-2.05,c],null,e);ys(e,4.7,2.5,-1.86),et(e,4.23,.17,2.14,6654873,[0,-1.69,0],null,{metalness:.38}),$n(e,[1.63,-1.81,1.23],.147),On(e,14,462617,(l,c)=>{l.position.set(-1.96+c*.079,-1.81,1.24),l.scale.set(.041,.135,.022)});const t=ot(e,"照明光源","照明系统将光引向样品。");Se(new rt(.5,.55,.28,32),Xe(1058862,{metalness:.6}),[0,-1.5,0],null,t),Se(new rt(.34,.34,.16,32),Xe(9368319,{emissive:1997713,emissiveIntensity:.9}),[0,-1.33,0],null,t),El(t,.42,.08,10152703,[0,-1.18,0]);const n=new Wr;n.moveTo(-2.03,-1.58),n.lineTo(-2.03,.79),n.bezierCurveTo(-2.03,1.31,-1.79,1.51,-1.31,1.51),n.lineTo(.15,1.51),n.lineTo(.15,1.05),n.lineTo(-1.04,1.05),n.quadraticCurveTo(-1.5,1.05,-1.5,.52),n.lineTo(-1.5,-1.07),n.quadraticCurveTo(-1.5,-1.48,-1.06,-1.58),n.closePath(),Se(new cs(n,{depth:.59,bevelThickness:.07,bevelSize:.07,bevelSegments:5}),Xe(9022132,{metalness:.37,roughness:.32}),[0,0,-.295],null,e),et(e,.16,1.76,.55,Rt,[-1.4,-.3,0]),et(e,.21,1.58,.44,lt,[-1.39,-.3,0]),et(e,1,.35,.79,Ms,[0,1.02,0],null,{metalness:.5}),$n(e,[-1.77,-.59,.36],.33),$n(e,[-1.77,-.59,.614],.165),$n(e,[-1.77,-.59,-.36],.31,[-Math.PI/2,0,0]),tt(e,[0,-1.43,0],.57,.09,lt,.4),Cn(e,[0,-1.525,0],.52,.11,Ms,48);const s=ot(e,"载物台与样品","载玻片固定在台面上，孔径允许光线通过。");for(const l of[-1.01,1.01])et(s,1.13,.14,1.95,1986646,[l,-.43,0],null,{metalness:.55});for(const l of[-.71,.71])et(s,.9,.14,.53,1986646,[0,-.43,l],null,{metalness:.55});Se(ki(.45,.35,.14),Xe(5535352,{metalness:.65}),[0,-.43,0],null,s).name="stage-light-aperture",et(s,1.9,.045,1,11137775,[0,-.33,.05],null,{glass:!0,opacity:.2}),et(s,1.4,.025,.62,13237503,[.05,-.3,.05],null,{glass:!0,opacity:.24}),et(s,.34,.045,.62,7051934,[-.75,-.3,.05],null,{metalness:.5}),et(s,.34,.045,.62,7051934,[.78,-.3,.05],null,{metalness:.5}),et(s,.19,.18,.89,Rt,[1.56,-.47,.37]),$n(s,[1.54,-.56,.58],.15,[Math.PI,0,0]),$n(s,[1.54,-.684,.58],.115,[Math.PI,0,0]),et(s,2.59,.033,.16,Rt,[0,-.35,.79]),On(s,49,lt,(l,c)=>{const h=c%5===4?.123:.061;l.scale.set(.011,.006,h),l.position.set((c-24)*.05,-.332,.72+h/2)});const r=pn(91);for(let l=0;l<24;l+=1){const c=-.55+r()*1.1,h=-.22+r()*.48,m=Qe(s,.04+r()*.022,l%4?6681261:16745405,[c,-.275,h],{glow:.6,segments:10,rings:7});m.scale.y=.55}Se(ki(.46,.27,.3),Xe(2843240,{metalness:.55}),[0,-.72,0],null,e),El(e,.27,.04,12967639,[0,-.57,0]),gt(e,.4,.025,10155759,[0,-.58,0],[Math.PI/2,0,0],{transparent:!0,opacity:.55});for(let l=0;l<5;l+=1)gt(e,.34-l*.02,.01,8579300,[0,-.83+l*.035,0],[Math.PI/2,0,0],{transparent:!0,opacity:.28});const a=Se(new jo(.62,1.2,32,1,!0),new Wt({color:9103871,transparent:!0,opacity:.075,side:Ft,depthWrite:!1,blending:gn}),[0,-.95,0],[0,Math.PI,0],e);a.renderOrder=-1;const o=new Oe;o.position.set(0,.7,0),Se(new rt(.62,.52,.18,32),Xe(2842469,{metalness:.6}),[0,0,0],null,o),gt(o,.55,.025,9300964,[0,-.09,0],[Math.PI/2,0,0],{transparent:!0,opacity:.45}),Cn(o,[0,.013,0],.593,.105,lt,52),tt(o,[0,.118,0],.49,.076,lt,.17);for(const[l,c,h,m]of[[-.38,-.12,.48,16761669],[.38,-.12,.4,15290698],[0,0,.78,3317245]]){const u=_h(o,[l,-.084-h,c],.17,h,m);u.rotation.z=l*.58,u.position.x+=Math.sin(u.rotation.z)*h}e.add(o),o.userData.dissection={title:"物镜转盘",note:"转盘用于选择不同倍率的物镜。"},Se(ki(.3,.18,1.25),Xe(2842469,{metalness:.55}),[0,1.65,0],null,e),tt(e,[0,1.62,0],.389,.14,Rt,.18),tt(e,[0,2.06,0],.337,.072,lt,.18),et(e,1.07,.34,.74,8494508,[0,2.28,0],null,{metalness:.43});for(const l of[-.269,.269]){const c=new Oe;c.position.set(l,2.38,0),c.rotation.set(.4,0,-l*.36),e.add(c),tt(c,[0,.06,0],.24,.15,Rt),tt(c,[0,.25,0],.18,.27,lt),tt(c,[0,.36,0],.205,.166,Rt),Cn(c,[0,.36,0],.205,.109,4806507),tt(c,[0,.49,0],.22,.12,Rt,.145),El(c,.132,.028,3246251,[0,.517,0])}Se(new rt(.2,.24,.42,22),Xe(1918282,{metalness:.55}),[0,2.2,-.48],[Math.PI/2,0,0],e),Se(new rt(.14,.14,.08,20),Xe(6806757,{emissive:1925488,emissiveIntensity:.4}),[0,2.2,-.72],[Math.PI/2,0,0],e),et(e,1.1,.78,.9,1853004,[1.25,.45,.72],null,{transparent:!0,opacity:.62}),et(e,.78,.035,.55,10325247,[1.25,.45,.72],[0,0,.72],{glow:.5,transparent:!0,opacity:.68});for(const l of[.043,.856])et(e,1.12,.053,.94,Rt,[1.25,l,.72]);for(const l of[.724,1.776])et(e,.042,.8,.044,lt,[l,.45,.267]);Al(e,.054,.94,6482431,[1.719,.45,.72],[0,0,Math.PI/2],.61),Al(e,.07,.72,6482431,[1.25,.09,.72],[0,0,0],.43),Al(e,.061,.99,16744628,[1.25,.945,.72],[0,0,0],.56),tt(e,[1.25,.886,.72],.244,.054,nr,.185),tt(e,[1.25,.003,.72],.244,.054,lt,.185);for(const l of[-1.94,1.94])for(const c of[-.86,.86])tt(e,[l,-1.594,c],.072,.026,lt,.03),et(e,.079,.009,.018,Rt,[l,-1.58,c]);return Ce(e,"光源 / 视场光阑",[-1.25,-1.42,.55],"LIGHT SOURCE"),Ce(e,"聚光镜 / 载物台",[1.05,-.38,.65],"CONDENSER / STAGE"),Ce(e,"物镜转盘",[-.82,.72,.48],"NOSEPIECE"),Ce(e,"荧光滤块",[1.65,.75,.65],"FILTER CUBE"),Ce(e,"目镜 / 相机",[0,2.95,.1],"EYEPIECE / CAMERA"),Ce(e,"样品 / 荧光标记",[0,.12,.72],"SAMPLE"),e.userData.update=l=>{a.material.opacity=.055+Math.sin(l*2)*.018},e}function vx(i){const e=new Oe;e.userData.distance=12.8;for(const l of[-1.7,1.7])for(const c of[-1,1])Se(new rt(.18,.22,.18,16),Xe(726056,{metalness:.5}),[l,-2.05,c],null,e);ys(e,4.4,2.91,-1.86,1912912),et(e,3.94,.24,2.41,4940421,[0,-1.65,0],null,{metalness:.53}),et(e,3.38,.72,.28,Rt,[0,-1.23,1.22],null,{metalness:.5});const t=wl(e,1.24,.48,734785,[.86,-1.19,1.377]);On(t,23,8645338,(l,c)=>{const h=.063+.25*Math.exp(-((c-11)**2)/12);l.position.set((c-11)*.048,h/2-.17,.036),l.scale.set(.026,h,.009)});for(let l=0;l<3;l++)$n(e,[-1.31+l*.55,-1.22,1.355],l===0?.21:.148);Se(new rt(1.04,1.04,4.4,64,1,!0),Kn(7572456,.032),[0,.68,0],null,e);for(let l=0;l<4;l++){const c=-.975+l*1.05,h=new rt(.995,.995,.93,36,1,!0,1.57,Math.PI);Se(h,Xe(3228777,{side:Ft,metalness:.47}),[0,c,0],null,e);for(const m of[-.992,.992])et(e,.055,.926,.047,lt,[m,c,0])}for(let l=0;l<5;l+=1){const c=-1.5+l*1.05;for(let h=0;h<8;h++){const m=h/8*We;Se(new rt(.035,.035,.05,6),Xe(9214381,{metalness:.65}),[Math.cos(m),c+.085,Math.sin(m)],null,e)}Se(ki(1.08,.82,.12),Xe(2898528,{metalness:.65}),[0,c,0],null,e),tt(e,[0,c-.036,0],1.09,.042,lt,1.052)}const n=ot(e,"电子枪","电子源提供形成图像所需的电子束。");Se(new rt(.34,.48,.68,28),Xe(6387888,{metalness:.55}),[0,3.48,0],null,n),Se(new rt(.16,.26,.36,20),Xe(2110048,{metalness:.6}),[0,3.9,0],null,n),Qe(n,.11,14148351,[0,3.62,0],{glow:1.2,segments:12,rings:8}),gt(n,.5,.04,11715583,[0,3.12,0],[Math.PI/2,0,0],{glow:.6}),gt(e,.66,.035,7374279,[0,2.55,0],[Math.PI/2,0,0],{transparent:!0,opacity:.5}),tt(n,[0,3.84,0],.318,.089,Rt),Cn(n,[0,3.56,0],.392,.237,lt,32),tt(n,[0,3.16,0],.503,.106,lt,.19),Se(new rt(.503,.91,.282,48,1,!0),Xe(5399945,{side:Ft,metalness:.66}),[0,2.962,0],null,n);const s=ot(e,"光阑","光阑限制通过的电子束范围。");for(let l=0;l<3;l+=1){const c=Se(ki(.48,.1,.025),Xe(3754876,{metalness:.4}),[0,2.18-l*.62,0],null,s);Qe(s,.055,9428991,[0,2.18-l*.62+.018,0],{glow:.6,segments:8,rings:5}),c.renderOrder=1}const r=ot(e,"电磁透镜","电磁场改变电子轨迹，使电子束聚焦。");for(const l of[1.44,-.035]){for(const c of[-.232,.232])tt(r,[0,l+c,0],.72,.073,lt,.51);for(let c=0;c<6;c++)gt(r,.658,.032,nr,[0,l-.165+c*.066,0],[Math.PI/2,0,0],{metalness:.51})}Se(new rt(.22,.22,.9,20),Kn(11846911,.11),[1.55,.38,0],[0,0,Math.PI/2],e),Se(new rt(.28,.28,.32,20),Xe(3031148,{metalness:.6}),[1.15,.38,0],[0,0,Math.PI/2],e),Se(ki(.45,.34,.05),Xe(9405542,{metalness:.55}),[0,.13,0],null,e);for(let l=-3;l<=3;l++){const c=l*.085,h=2*Math.sqrt(.34**2-c**2);et(e,h,.009,.008,11245428,[0,.14,c]),et(e,.008,.009,h,11245428,[c,.14,0])}ft(e,[[1.65,.38,0],[.75,.38,0],[.45,.13,0]],.045,8229032,{metalness:.6});for(let l=0;l<5;l+=1)Qe(e,.045,11070207,[-.48+l*.22,.13,-.1+l%2*.22],{glow:.7,segments:8,rings:5});for(let l=0;l<7;l+=1)for(let c=0;c<4;c+=1)Qe(e,.018,9431295,[-.42+l*.14,.145,-.28+c*.14],{glow:.45,segments:5,rings:4});$n(e,[1.966,.38,0],.249,[0,0,-Math.PI/2]);const a=new Oe;e.add(a),a.position.set(1.53,-.718,.437),a.rotation.set(Math.PI/2,-.1,.19),tt(a,[0,0,0],.341,.17,lt),tt(a,[0,.081,0],.302,.03,Rt),On(a,21,10282736,(l,c)=>{const h=(c-10)*.223;l.rotation.y=h,l.position.set(.238*Math.sin(h),.101,.238*Math.cos(h)),l.scale.set(.013,.009,c%5===0?.071:.036)}),et(a,.016,.014,.251,16750166,[.072,.114,.092],[0,.674,0],{glow:.37}),tt(a,[0,.119,0],.042,.025,lt),ft(e,[[1.5,-.718,.34],[1.49,-.718,.04],[1.04,-.718,0]],.079,lt,{segments:15}),Se(ki(.74,.17,.32),Xe(2109272,{metalness:.55}),[0,-.82,0],null,e),gt(e,.62,.04,8626431,[0,-.98,0],[Math.PI/2,0,0],{transparent:!0,opacity:.55}),et(e,1.65,.1,1.25,1120822,[0,-1.35,.08],null,{metalness:.5}),wl(e,1.25,.85,5238963,[0,-1.26,.42],[Math.PI/2,0,0]),Se(new rt(.35,.42,1,24),Xe(2769248,{metalness:.5}),[-1.65,-.75,.15],null,e),gt(e,.4,.05,6719400,[-1.65,-.3,.15],[Math.PI/2,0,0],{transparent:!0,opacity:.5}),ft(e,[[-1.65,-1.05,.1],[-1.3,-1.3,.1],[-.4,-1.5,.1]],.055,3495279,{metalness:.5,segments:20}),tt(e,[-1.65,-.297,.15],.405,.091,lt),tt(e,[-1.65,-1.38,.15],.44,.28,Rt),Cn(e,[-1.65,-.805,.15],.39,.717,5729412,22),ft(e,[[-1.65,-.27,.15],[-1.65,.24,.15],[-1.53,.483,.068],[-1,.483,0]],.121,lt,{segments:32,metalness:.54});for(let l=0;l<6;l++)tt(e,[-1.65,-.19+l*.076,.15],.15,.046,Rt,.116);const o=Se(new rt(.028,.1,4.5,16),new Wt({color:11188479,transparent:!0,opacity:.3,blending:gn,depthWrite:!1}),[0,1,0],null,e);return Ce(e,"电子枪 / 灯丝",[0,4.15,.2],"ELECTRON GUN"),Ce(e,"阳极 / 光阑",[-.95,2.75,.35],"ANODE / APERTURE"),Ce(e,"电磁透镜",[-1.2,1.25,.35],"MAGNETIC LENS"),Ce(e,"样品杆",[1.6,1,.3],"SPECIMEN HOLDER"),Ce(e,"观察屏 / 相机",[0,-1.75,.55],"VIEWING SCREEN"),Ce(e,"控制台",[.7,-1,1.35],"CONTROL CONSOLE"),o.name="electron-beam",e.userData.update=l=>{o.material.opacity=.22+Math.sin(l*4.2)*.06},e}function _x(i){const e=new Oe;e.userData.distance=11.8;for(const f of[-2,2])for(const g of[-1.1,1.1])Se(new rt(.18,.23,.2,16),Xe(794660,{metalness:.5}),[f,-2.1,g],null,e);ys(e,5.42,3.79,-1.94),tt(e,[0,-1.52,0],2.32,.51,Rt),tt(e,[0,-1.29,0],2.52,.07,lt),Se(new rt(2.988,2.513,.275,72),Xe(Ms,{metalness:.55}),[0,-1.152,0],null,e);const t=ot(e,"控制台","在控制台上设置离心运行参数。");et(t,2.78,.849,.48,Rt,[0,-1.386,2.582],null,{metalness:.54});const n=wl(t,1.18,.378,602427,[-.54,-1.352,2.842]),s=On(n,24,7856585,(f,g)=>{f.position.set(-.527+g*.046,0,.039),f.scale.set(.031,g%6===0?.232:.17,.011)});$n(t,[.573,-1.377,2.834],.206),$n(t,[1.065,-1.377,2.834],.128);const r=ot(e,"离心腔","离心腔围住高速旋转的部件。");Se(new rt(2.85,3,1.85,64,1,!0),Kn(8119516,.036),[0,-.15,0],null,r),gt(r,2.85,.06,6003102,[0,.78,0],[Math.PI/2,0,0],{metalness:.6,transparent:!0,opacity:.6}),gt(r,2.95,.05,6003102,[0,-1.02,0],[Math.PI/2,0,0],{metalness:.6,transparent:!0,opacity:.55}),tt(r,[0,-1.037,0],3.038,.122,lt,2.795),tt(r,[0,.765,0],2.924,.104,Rt,2.782),tt(r,[0,.825,0],2.932,.035,lt,2.776),tt(r,[0,-.89,0],.647,.48,lt);for(const f of[-.9,.9])et(r,.492,.186,.305,lt,[f,.698,-2.752]),tt(r,[f,.762,-2.856],.102,.53,Rt).rotation.z=Math.PI/2;Se(new rt(.18,.18,1.05,16),Xe(5144453,{metalness:.5}),[0,.25,0],null,e);const a=new Oe;a.position.y=-.4,Se(new rt(.52,.62,.55,32),Xe(4156531,{metalness:.65,roughness:.3}),[0,0,0],null,a),gt(a,.53,.05,9234137,[0,.25,0],[Math.PI/2,0,0],{transparent:!0,opacity:.55}),tt(a,[0,.31,0],.471,.125,Rt,.189),tt(a,[0,.405,0],.381,.077,lt,.189),tt(a,[0,.485,0],.291,.084,nr,.189);const o=[];for(let f=0;f<6;f+=1){const g=new Oe;g.rotation.y=f/6*We,et(g,.973,.16,.413,Ms,[.754,.045,0],null,{metalness:.6});for(const d of[-.286,.286])et(g,.69,.126,.098,lt,[1.4,.04,d]);for(const d of[-.24,.24])Se(new rt(.055,.055,.18,10),Xe(11989476,{metalness:.55}),[1.55,.04,d],[Math.PI/2,0,0],g);const x=new Oe;x.position.set(1.65,.1,0),x.rotation.z=.82,x.name="centrifuge-bucket",Se(new ln([new pe(0,-.84),new pe(.08,-.78),new pe(.2,-.55),new pe(.23,-.44),new pe(.24,.77)],32),Kn(11657199,.09),[0,.36,0],null,x),Se(new rt(.26,.24,.16,24),Xe(6065297,{metalness:.55}),[0,1.17,0],null,x),gt(x,.24,.025,12124146,[0,1.27,0],[Math.PI/2,0,0],{transparent:!0,opacity:.55}),Se(new rt(.18,.16,.69,18),Jt(7974606,.17),[0,.14,0],null,x),Cn(x,[0,1.17,0],.253,.12,8367033,24),tt(x,[0,.005,0],.266,.139,lt,.233),Se(new Hr(.176,32),Jt(8181229,.38),[0,.485,0],[-Math.PI/2,0,0],x),g.add(x),a.add(g),o.push(x)}e.add(a),a.userData.dissection={title:"转子与吊桶",note:"转子带动吊桶与管中样品旋转。"},Se(new rt(2.85,2.85,.055,64),Kn(10351848,.032),[0,.81,0],null,r),tt(r,[0,.872,0],.536,.09,lt),tt(r,[0,.976,0],.373,.138,Rt),Cn(r,[0,.976,0],.375,.101,Ms),tt(r,[0,1.06,0],.24,.05,nr),Ce(e,"转子 / 吊桶",[-1.9,1.25,.3],"ROTOR / BUCKET");const l=ot(e,"四轮分离管","从左至右，只把上一管的上清液送入下一管；各管底部保留本轮沉淀。"),c=[-2.4,-.8,.8,2.4],h=1.42,m=c.map(f=>{const g=new Oe;l.add(g);const x=[[0,0],[.054,.006],[.095,.022],[.17,.069],[.327,.237],[.354,.274],[.367,.302],[.37,.336],[.37,1.49],[.374,1.51],[.387,1.529],[.39,1.55],[.358,1.55],[.352,1.517]].map(([b,R])=>new pe(b,R));Se(new ln(x,72),Kn(10672107,.041),[f,h,0],null,g),gt(l,.37,.019,10739693,[f,h+1.55,0],[Math.PI/2,0,0]),gt(g,.367,.009,14544639,[f,h+1.488,0],[Math.PI/2,0,0]),On(g,11,11982568,(b,R)=>{b.rotation.y=.672,b.position.set(f+.233,h+.418+R*.094,.292),b.scale.set(R%5===0?.148:.072,.014,.009)});const d=Jt(1476285,.211,{roughness:.17,emissive:12627,emissiveIntensity:.42}),p=[[0,.02],[.081,.039],[.154,.085],[.312,.251],[.341,.294],[.35,.328]].map(([b,R])=>new pe(b,R)),M=Se(new ln(p,52),d,[f,h,0],null,g),y=Se(new rt(.35,.35,1,52,1,!0),d,[f,h+.328,0],null,g);y.geometry.translate(0,.5,0);const _=[[0,0],[.248,0],[.284,.002],[.311,.006],[.334,.016],[.344,.029],[.35,.049]].map(([b,R])=>new pe(b,R)),w=Se(new ln(_,52),Kn(8641279,.328),[f,h,0],null,g);return{liquid:y,lower:M,meniscus:w}}),u=[];for(const[f,g]of Wi.entries())for(let x=0;x<6;x++){const d=Qe(l,.094-f*.011,g.color,[0,0,0],{segments:20,rings:12,roughness:.27,metalness:.04,emissive:g.color,emissiveIntensity:.12});d.name="fraction-"+f+"-particle-"+x;const p=x*2.4+f*1.1;u.push({particle:d,kind:f,dx:.21*Math.cos(p),dz:.17*Math.sin(p),height:.52+(x*7+f*3)%17*.05})}return Ce(e,"四轮分离管",[0,3.28,0],"左 → 右 · 仅转移上清液"),Ce(e,"转速控制",[-1.65,-1.1,1.8],"SPEED CONTROL"),e.userData.update=f=>{const g=Math.min(f,24),x=Math.min(3,Math.floor(g/6)),d=g-x*6;a.rotation.y=f*1.15,o.forEach((w,b)=>{w.rotation.z=.82+Math.sin(f*2.2+b)*.018});const p=Ot.smoothstep(d,.3,2.7),M=x<3?Ot.smoothstep(d,4,5.9):0;s.count=Math.min(24,1+Math.floor(g));const y=Ot.smoothstep(M,0,.3),_=Ot.smoothstep(M,.7,1);m.forEach(({liquid:w,lower:b,meniscus:R},v)=>{const S=v===x?1-y:v===x+1?_:0;b.visible=w.visible=R.visible=S>.002,w.scale.y=Math.max(.001,S*1.039),R.position.y=h+.328+w.scale.y});for(const{particle:w,kind:b,dx:R,dz:v,height:S}of u){const E=b<x?1:b===x?p:0,C=b>x?M:0,D=1-E*.54,T=Ot.smoothstep(C,.3,.7),I=Ot.smoothstep(C,0,.3)*(1-Ot.smoothstep(C,.7,1));w.position.set(c[Math.min(b,x)]+R*D+1.6*T,h+S*(1-E)+(.13+Math.abs(v)*.4)*E+1.32*I,v*D)}},e.userData.update(0),e}function Mx(i){const e=new Oe;e.userData.distance=11.2,ys(e,5.61,3.27,-1.278),et(e,4.52,.157,2.497,2113098,[-.034,-1.102,0],null,{metalness:.35});const t=new Wr;t.moveTo(-2,-.916),t.quadraticCurveTo(-2,-1.05,-1.866,-1.05),t.lineTo(1.18,-1.05),t.quadraticCurveTo(1.6,-.95,2.18,-.32),t.lineTo(2.18,.32),t.quadraticCurveTo(1.6,.95,1.18,1.05),t.lineTo(-1.866,1.05),t.quadraticCurveTo(-2,1.05,-2,.916),t.closePath();const n=new cs(t,{depth:1.15,steps:1,bevelEnabled:!0,bevelSize:.06,bevelThickness:.04,bevelSegments:3,curveSegments:12});n.rotateX(-Math.PI/2);const s=ot(e,"培养瓶","瓶体为培养液和细胞提供容纳空间。");Se(n,Kn(10080997,.043),[0,-.98,0],null,s).name="culture-flask-shell";const r=(M,y,_,w,b,R)=>{const v=t.getSpacedPoints(144);v.pop();const S=new An(v.map(E=>new N(E.x*_,y,-E.y)),!0);Se(new Vn(S,188,b,7,!0),Jt(w,R),null,null,M)};r(s,.17,1.023,11656435,.018,.34),r(s,-.975,1.023,11656435,.019,.34);const a=[[.315,-.752],[.353,-.673],[.38,-.563],[.35,-.39],[.312,-.169],[.299,.321],[.303,.526],[.283,.526],[.281,.321],[.294,-.169],[.329,-.394]].map(([M,y])=>new pe(M,y));Se(new ln(a,48),Kn(11001066,.064),[2.25,.65,0],[0,0,-.56],s),Se(new rt(.38,.35,.28,36),Xe(2846057,{metalness:.35}),[2.56,1.13,0],[0,0,-.56],s);const o=new Oe;o.position.set(2.63,1.26,0),o.rotation.z=-.56,tt(o,[0,0,0],.402,.343,1670289),Cn(o,[0,.009,0],.404,.262,5485510,44),tt(o,[0,-.184,0],.398,.052,2250352),tt(o,[0,.187,0],.327,.048,1333365,.223),Se(new rt(.219,.219,.035,36),Xe(11650247,{roughness:.87}),[0,.177,0],null,o),e.add(o),o.userData.dissection={title:"滤膜盖",note:"滤膜盖允许气体交换。"};const l=new Oe;l.position.set(2.25,.65,0),l.rotation.z=-.56,s.add(l);for(let M=0;M<3;M++)Se(new rt(.343+M*.005,.35+M*.005,.036,36,1,!0),Jt(12642539,.44),[0,.348-M*.079,0],null,l);On(s,13,11788269,(M,y)=>{const _=y%4===0?.358:.17;M.scale.set(_,.017,.009),M.position.set(-1.829+_/2,-.843+y*.073,1.114)});const c=ot(e,"培养基","液体为培养的细胞提供营养物质。"),h=new cs(t,{depth:.48,steps:1,bevelEnabled:!1,curveSegments:14});h.rotateX(-Math.PI/2),h.scale(.993,1,.993);const m=h.getAttribute("position"),u=h.getAttribute("normal"),f=new Float32Array(4*m.count),g=new Ge;for(let M=0;M<m.count;M++){const y=Math.abs(u.getY(M))<.5,_=m.getY(M)>.4;g.setHex(y?_?16748163:13709908:16750203),g.toArray(f,M*4),f[M*4+3]=y?_?.35:.49:_?.089:.225}h.setAttribute("color",new dn(f,4)),Se(h,Jt(16777215,1,{vertexColors:!0,roughness:.123,emissive:4657176,emissiveIntensity:.45}),[0,-.94,0],null,c),r(c,-.45,.989,16751746,.021,.44),r(c,-.419,.994,16760982,.008,.39);const x=pn(222);for(let M=0;M<18;M++){const y=-1.831+x()*3.22,_=(M%2?1:-1)*(.812+x()*.137);Qe(c,.015+x()*.032,16772044,[y,-.46,_],{glass:!0,opacity:.36,segments:12,rings:8})}for(let M=0;M<62;M++){const y=Math.floor(M/10),_=-1.724+M%10*.334+y%2*.132+(x()-.5)*.159,w=-.822+y*.273+(x()-.5)*.14,b=-.909+(x()-.5)*.012,R=M%9===0,v=R?13334428:M%3?6864305:5676715,S=Et(e,.101,v,[_,b,w],[R?1.01:1.37+x()*.267,.315,.838+x()*.182],M,{strength:.195,roughness:.47});if(S.userData.observationAnchor="attached-cells",S.rotation.y=(x()-.5)*1.746,!R)for(const C of[-1,1])ft(S,[[C*.054,0,-.025],[C*.083,-.01,.006],[C*(.111+x()*.04),-.032,.042]],.008,v,{segments:6});const E=Qe(e,.044,10060235,[_-.01,b+.022,w],{roughness:.32,segments:14,rings:9,scale:[1.17,.634,1]});E.rotation.y=S.rotation.y,Qe(e,.014,16758500,[_+.008,b+.043,w+.009],{segments:8,rings:5}),R&&(Qe(e,.074,14128811,[_+.129,b+.007,w+.05],{scale:[1.125,.624,1],segments:14,rings:9}),Qe(e,.034,10060235,[_+.135,b+.036,w+.05],{scale:[1,.703,1],segments:10,rings:7}))}for(let M=0;M<7;M+=1)Qe(e,.05,10148036,[-1.2+x()*2.4,-.74+x()*.18,-.4+x()*.8],{glow:.18,segments:8,rings:6});const d=new Oe;d.position.set(-2.65,1.6,.25),d.rotation.z=.3;const p=[[.021,-1.223],[.048,-1.05],[.101,-.83],[.101,.7],[.157,.76],[.16,.88]].map(([M,y])=>new pe(M,y));return Se(new ln(p,32),Kn(12577273,.12),null,null,d),tt(d,[0,.754,0],.166,.158,1205624),Cn(d,[0,.754,0],.166,.103,2592660,26),Qe(d,.234,2524570,[0,1.069,0],{scale:[1,1.64,1],roughness:.48}),Se(new rt(.086,.084,.872,22),Jt(16144200,.515),[0,-.398,0],null,d),Se(new rt(.084,.018,.38,22),Jt(16748149,.448),[0,-1.024,0],null,d),On(d,16,11721444,(M,y)=>{M.position.set(0,-.677+y*.079,.102),M.scale.set(y%5===0?.136:.069,.012,.01)}),Qe(d,.068,16749936,[0,-1.303,0],{glass:!0,opacity:.655,scale:[1,1.43,1]}),e.add(d),d.userData.dissection={title:"移液管",note:"移液管用于转移液体。"},Ce(e,"T 培养瓶",[-1.7,1.15,.5],"T-FLASK"),Ce(e,"滤膜盖",[2.85,1.65,.2],"FILTER CAP"),Ce(e,"培养基 / 液面",[.35,-.3,.8],"MEDIUM / MENISCUS"),Ce(e,"贴壁细胞单层",[-.8,-1.05,.5],"CELL MONOLAYER"),Ce(e,"移液管（分开展示）",[-2.1,2.35,.3],"PIPETTE"),e.userData.update=M=>{d.position.y=1.6+Math.sin(M*.5)*.02},e}const Sn={id:"frap",course:"细胞生物学",chapter:"第二章 · 第三章",section:"第四节 · 第二节",title:"膜的流动性与 FRAP",en:"MEMBRANE FLUIDITY & FRAP",pages:"pp. 35–39 · 49–55",duration:"10–15 min",objectives:["在膜平面内辨认荧光标记分子、漂白区域与恢复曲线。","按漂白前 → 局部漂白 → 分子交换 → 恢复平台解释 FRAP。","区分可移动比例对恢复平台的影响与交换快慢对恢复时间的影响。","用对照记录说明：短时间内没有恢复完全，不能直接证明分子永久不动。"],structures:[{id:"membrane",label:"流动的膜平面",en:"MEMBRANE PLANE",tag:"侧向运动",position:[-1.75,-.6,.15],summary:"膜脂和部分膜蛋白能够在膜平面内侧向运动。",detail:"本课把膜局部展开，观察被标记分子的侧向运动。膜骨架、结合伙伴和局部环境可限制运动；并非所有膜分子都具有相同的活动范围。",fact:"膜的流动性不等于物质可以自由穿过膜，也不等于所有分子都自由扩散。"},{id:"fluorophore",label:"荧光标记分子",en:"LABELED MOLECULE",tag:"示踪",position:[-1.25,-.4,.55],summary:"荧光标记把一类目标分子的运动转化为可观察的光信号。",detail:"光漂白使标记失去发光能力。这里假定漂白不改变目标分子的运动、没有可逆光开关：漂白后分子仍在，失去的只是可见荧光。",fact:"恢复的亮度来自未漂白分子进入观察区域，不是原来的荧光标记自行修复。"},{id:"bleach-region",label:"局部漂白区域",en:"BLEACHED ROI",tag:"固定观察区",position:[.72,-.4,.08],summary:"先用强光漂白一小片区域，再用弱光连续测量同一区域。",detail:"ROI 是选定的观察区域。本课保持它的大小与漂白深度不变，只改变可移动比例或相对交换速度，从而做单一变量对照。",fact:"漂白区是测量位置，不是膜上被挖出的洞；恢复过程也不是细胞补膜。"},{id:"recovery-curve",label:"荧光恢复曲线",en:"RECOVERY CURVE",tag:"定量读图",position:[2.25,-.05,.15],summary:"横轴是漂白后的相对时间，纵轴是相对荧光强度。",detail:"在本课模型中，恢复平台反映可移动比例；到达恢复幅度一半的时间反映交换快慢。真实实验还需校正背景、采集漂白并检查观察时间是否足够。",fact:"可移动比例 =（平台 − 漂白后强度）÷（漂白前强度 − 漂白后强度）；它不直接等于平台读数。"}],mechanism:{note:"这是局部膜面的 FRAP 示意。漂白前强度归一为 100，漂白后为 20；被漂白标记不自行恢复，亮度恢复来自分子交换。",steps:[{id:"baseline",title:"记录漂白前的荧光",state:0,highlight:"fluorophore",body:"选定膜上的一小片观察区域，在弱光下记录荧光基线，并把该强度归一为 100。",key:"同一观察区、同一测量尺度，才能比较后续强度。"},{id:"bleach",title:"强光局部漂白",state:1,highlight:"bleach-region",body:"短暂强光使区域内一部分标记失去发光能力，示意强度降至 20。膜和目标分子仍然存在。",key:"漂白降低的是荧光信号，不是把分子从膜上清除。"},{id:"exchange",title:"未漂白分子进入区域",state:2,highlight:"membrane",body:"在膜平面内，未漂白的可移动分子进入观察区域，漂白分子也可离开，区域内荧光逐渐回升。",key:"观察到的是分子交换。真实 FRAP 的恢复还可能受到结合与解离过程影响。"},{id:"plateau",title:"比较恢复平台与快慢",state:3,highlight:"recovery-curve",body:"交换持续后，强度趋于平台。本课中可移动比例决定平台高度，交换速度决定趋近平台的快慢。",key:"平台是长期极限；曲线末端的有限时间读数不一定已达到平台。"}]},experiment:{taskId:"mobile-fraction-reduction",initialConditions:{mobileFraction:80,exchangeRate:100},targetConditions:{mobileFraction:40,exchangeRate:100},title:"可移动比例与恢复平台",prompt:"相对于初始条件（可移动比例 80%、相对交换速度 100%），把可移动比例调到 40%，保持交换速度为 100%。长期恢复平台会怎样变化？",predictionOptions:[{id:"unchanged",label:"不变：只改变恢复快慢"},{id:"decrease",label:"降低：可交换的分子比例减少"},{id:"increase",label:"升高：不可移动分子越多，恢复越多"}],correctPrediction:"decrease",assumptions:["这是单指数概念模型，时间是相对单位；曲线不是实测数据，交换速度也不等于真实扩散系数。","漂白前强度固定为 100，漂白后固定为 20；漂白区域、温度和其余条件保持不变。","假定周围未漂白分子库足够大，漂白不改变运动；忽略背景、采集漂白、可逆光开关和新分子合成。","“不可移动”限定在选定实验时间尺度内；30 个相对时间单位的记录末端不一定等于长期平台。"],explanation:"保持交换速度为 100% 时，可移动比例由 80% 降至 40%，理论平台由 84 降至 52，恢复半时仍约为 3.47 个相对时间单位。若只减慢交换，平台不变，但相同时间内恢复更少。",zeroMobile:"可移动比例为 0% 时，本模型没有可交换的荧光贡献，曲线保持在 20；恢复幅度为零，因此恢复半时没有定义。",normal:"把当前曲线与初始条件对照：先比较长期平台，再比较达到各自恢复幅度一半所需的时间。",slowExchange:"较慢交换会使曲线更缓。有限时间内恢复不足，可能只是尚未到达平台，不能直接判断所有未恢复分子永久固定。"},exercises:[{type:"identify",prompt:"隐藏标签后，点击模型中的局部漂白区域。",answer:"bleach-region",success:"正确。这是固定的观察区域；漂白后继续测量同一区域内的荧光强度。",failure:"再找一找：目标是膜面上圈出的局部观察区域，不是单个荧光分子，也不是旁边的恢复曲线。"},{type:"ordering",prompt:"把一次 FRAP 实验按观察顺序排列。",steps:[{id:"exchange",label:"未漂白分子进入区域，荧光回升"},{id:"baseline",label:"记录漂白前荧光基线"},{id:"plateau",label:"比较恢复平台与恢复快慢"},{id:"bleach",label:"强光局部漂白，荧光骤降"}],answer:["baseline","bleach","exchange","plateau"],success:"顺序正确：先记录基线，再局部漂白，观察分子交换引起的恢复，最后解读曲线。",failure:"先知道漂白前有多亮，才能解释漂白后的下降与恢复；平台需要在恢复过程之后判断。"},{type:"analysis",prompt:"两组可移动比例均为 80%，其他条件相同，B 组交换速度更慢。观察到 B 组在第 30 个相对时间单位更暗，最合理的判断是什么？",options:[{id:"a",label:"B 组一定有更多永久不动的分子"},{id:"b",label:"B 组可能尚未接近平台；应延长观察，不能只凭末端亮度判断可移动比例"},{id:"c",label:"漂白标记正在自行修复，修复速度决定平台"}],answer:"b",success:"正确。在本模型中，两组长期平台相同；较慢交换会延缓恢复。真实实验还需检查背景、采集漂白、区域大小和结合动力学。",failure:"把“恢复得慢”和“最终能恢复多少”分开。短时间读数偏低不必然代表可移动比例更低，漂白标记也不是自行修复。"}],completion:{title:"膜的流动性与 FRAP · 已完成",body:"你已完成结构辨认、四步机制、对照实验与三项练习。现在可以用恢复平台和恢复快慢这两个不同指标，解释膜分子的运动证据。"}};function yx(i){return Sn.structures.find(e=>e.id===i)||null}const yh=20,Zn=30;function Sh(i){return!!(i&&Number.isInteger(i.mobileFraction)&&i.mobileFraction>=0&&i.mobileFraction<=100&&i.mobileFraction%10===0&&Number.isInteger(i.exchangeRate)&&i.exchangeRate>=25&&i.exchangeRate<=200&&i.exchangeRate%25===0)}function Fl(i,e){return yh+.8*i.mobileFraction*(1-Math.exp(-i.exchangeRate/100*Math.max(0,e)/5))}function Ol(i,e){if(!Sh(i))throw new TypeError("Invalid FRAP conditions");if(!Sn.experiment.predictionOptions.some(s=>s.id===e))throw new TypeError("Choose a prediction before running the experiment");const t=Sn.experiment.targetConditions,n=i.mobileFraction===t.mobileFraction&&i.exchangeRate===t.exchangeRate;return{plateau:yh+.8*i.mobileFraction,halfTime:i.mobileFraction===0?null:Math.round(Math.LN2*5/(i.exchangeRate/100)*100)/100,samples:Array.from({length:Zn+1},(s,r)=>({time:r,intensity:Fl(i,r)})),conditionsMet:n,predictionCorrect:n?e===Sn.experiment.correctPrediction:null}}function Sx(i){const e=new Oe;e.userData.distance=11,ys(e,6.1,3.32,-1.35),et(e,5.28,.09,2.95,6861507,[0,-1.215,0],null,{glass:!0,opacity:.21}),On(e,51,12050911,(S,E)=>{S.position.set((E-25)*.1,-1.161,1.375),S.scale.set(.012,.005,E%5===0?.119:.051)}),Se(new Pt(2,56,34),Jt(5544633,.082),[0,-.74,0],null,e,[1.275,.244,.671]),gt(e,1,.01,8843223,[0,-.74,0],[Math.PI/2,0,0],{transparent:!0,opacity:.4}).scale.set(2.55,1.342,1),ea(e,{width:4.2,depth:2.65,y:-.59,half:.1,spacing:.18,ellipse:!0});for(const[S,E]of[[.35,4966580],[2,6215362],[3.8,4173471],[5.1,6741194]]){const C=Math.cos(S)*1.16,D=Math.sin(S)*.82;zi(e,.06,.36,E,[C,-.47,D],[0,0,S*.24],{transparent:!0,opacity:.8}),ft(e,[[C,-.32,D],[C+.08,-.16,D+.03],[C+.02,-.02,D+.08]],.01,10092516,{glow:.4})}Et(e,.48,10585789,[-.58,-.89,.02],[1.1,.32,.85],3,{glass:!0,opacity:.55}),Et(e,.14,13933758,[-.58,-.87,.02],[1,.4,1],1);const n=pn(781);for(let S=0;S<110;S+=1){const E=n()*We,C=.55+Math.sqrt(n())*1.25,D=Math.cos(E)*C,T=Math.sin(E)*C*.72;Math.hypot(D-.72,T-.08)<.62||Qe(e,.023+n()*.019,4849580,[D,-.43+n()*.04,T],{glow:.65,segments:7,rings:5})}const s=new Oe;s.position.set(-1.25,-.39,.55);for(let S=0;S<5;S+=1)Qe(s,.048,4849580,[Math.cos(S*2.4)*.12,.02,Math.sin(S*2.4)*.09],{glow:.85,segments:10,rings:7});e.add(s),s.userData.dissection={title:"荧光标记",note:"荧光标记使分子的移动能够通过光强变化观察。"};const r=new Oe;r.position.set(.72,-.4,.08);const a=Se(new Hr(.5,40),new Wt({color:2883538,transparent:!0,opacity:.6,side:Ft,depthWrite:!1}),[0,0,0],[-Math.PI/2,0,0],r);a.name="frap-roi-fluorescence",gt(r,.56,.012,6356952,[0,.01,0],[Math.PI/2,0,0],{glow:.5,transparent:!0,opacity:.65}),gt(r,.76,.01,10485736,[0,.02,0],[Math.PI/2,0,0],{transparent:!0,opacity:.22}),et(r,1.16,.007,.009,11927536,[0,.035,0],null,{transparent:!0,opacity:.28}),et(r,.009,.007,1,11927536,[0,.035,0],null,{transparent:!0,opacity:.28});for(let S=0;S<4;S+=1){const E=S/4*We;Qe(r,.018,16777215,[Math.cos(E)*.65,.04,Math.sin(E)*.55],{glow:.6,segments:6,rings:4})}e.add(r),r.userData.dissection={title:"漂白区 ROI",note:"这是记录局部荧光强度随时间变化的区域。"};const o=[],l=[];for(let S=0;S<25;S+=1){const E=S*2.39996,C=.12+Math.sqrt((S+.5)/25)*.28,D=Math.cos(E)*C,T=Math.sin(E)*C,I=Qe(r,.036,4849580,[D,.055,T],{glow:.8,segments:8,rings:6});if(I.name=S<5?"frap-unbleached-resident":"frap-bleached-resident",o.push({mesh:I,x:D,z:T,angle:E}),S>=5){const P=Qe(r,.037,4849580,[Math.cos(E)*.9,.06,Math.sin(E)*.9],{glow:.8,segments:8,rings:6});P.name="frap-unbleached-arrival",l.push({mesh:P,x:D,z:T,angle:E})}}const c=ot(e,"物镜","物镜参与聚焦照明和收集来自样品的荧光。");_h(c,[.72,.94,.08],.437,.984,2537410);const h=Se(new rt(.02,.09,1.65,14),new Wt({color:16744392,transparent:!0,opacity:.57,blending:gn,depthWrite:!1}),[.72,.48,.08],null,e);h.name="frap-bleach-pulse";const m=new Oe;for(let S=0;S<3;S+=1)gt(m,.62+S*.13,.01,16752585,[.72,-.36+S*.1,.08],[Math.PI/2,0,0],{transparent:!0,opacity:.14});e.add(m);const u=new Oe;u.position.set(2.25,-.05,.15),u.rotation.y=-.32,u.scale.setScalar(1.168),Mh(u,1.16,.82),et(u,.012,.52,.012,7780522,[-.43,-.02,.045],null,{transparent:!0,opacity:.6}),et(u,.88,.01,.012,7780522,[0,-.27,.045],null,{transparent:!0,opacity:.6});for(let S=1;S<=3;S+=1)et(u,.82,.004,.006,3116927,[0,-.27+S*.12,.042],null,{transparent:!0,opacity:.24}),et(u,.004,.48,.006,3116927,[-.43+S*.2,-.02,.042],null,{transparent:!0,opacity:.2});const f=new Float32Array(189),g=new Tt;g.setAttribute("position",new dn(f,3));const x=new Vc(g,new Zo({color:8257486}));x.name="frap-recovery-curve",u.add(x);const d=new fn(new rt(.009,.009,1,6),new Wt({color:8257486}),62);d.frustumCulled=!1,u.add(d);const p=Qe(u,.035,16766078,[-.29,.23,.07],{glow:1,segments:10,rings:7});p.name="frap-recovery-marker",e.add(u),u.userData.dissection={title:"恢复曲线",note:"曲线记录漂白区域的荧光强度随时间的变化。"};const M={mobileFraction:80,exchangeRate:100},y={active:!1,mode:"mechanism",step:0,result:null,elapsed:0,signature:"",conditions:{...M}};let _=null,w=null;function b(S){if(_===S.mobileFraction&&w===S.exchangeRate)return;_=S.mobileFraction,w=S.exchangeRate,f.set([-.43,.23,.06,-.29,.23,.06]);for(let T=0;T<=60;T+=1){const I=Zn*T/60,P=(T+2)*3;f[P]=-.29+.72*T/60,f[P+1]=-.27+Fl(S,I)/200,f[P+2]=.06}g.attributes.position.needsUpdate=!0,g.computeBoundingSphere();const E=new N,C=new N,D=new At;for(let T=0;T<62;T++)E.fromArray(f,T*3),C.fromArray(f,(T+1)*3),D.position.lerpVectors(E,C,.5),D.scale.y=E.distanceTo(C),D.rotation.z=Math.atan2(E.x-C.x,C.y-E.y),D.updateMatrix(),d.setMatrixAt(T,D.matrix);d.instanceMatrix.needsUpdate=!0}e.userData.picks=Object.fromEntries([["membrane",[-1.75,-.6,.15]],["fluorophore",[-1.25,-.39,.55]],["bleach-region",[.72,-.4,.08]],["recovery-curve",[2.25,-.05,.15]]].map(([S,E])=>[S,{...yx(S),position:new N(...E)}]));const R=new Wt({transparent:!0,opacity:0,depthWrite:!1});function v(S,E,C,D=e){const T=Se(S,R,E,null,D);return T.userData.pick=e.userData.picks[C],T}return v(new wn(1,.4,1.4),[-1.95,-.64,-.05],"membrane"),v(new Pt(.32,12,8),[-1.25,-.39,.55],"fluorophore"),v(new Pt(.57,16,10),[.72,-.4,.08],"bleach-region"),v(new wn(1.25,.92,.16),[0,0,0],"recovery-curve",u),e.userData.applyExperiment=(S={})=>{y.conditions.mobileFraction=S.mobileFraction!=null&&Number.isFinite(S.mobileFraction)?Math.max(0,Math.min(100,S.mobileFraction)):M.mobileFraction,y.conditions.exchangeRate=S.exchangeRate!=null&&Number.isFinite(S.exchangeRate)?Math.max(25,Math.min(200,S.exchangeRate)):M.exchangeRate},e.userData.applyLesson=(S={})=>{const E=!!S.active,C=S.mode==="experiment"?"experiment":"mechanism",D=S.experimentResult||null,T=D?JSON.stringify([D.plateau,D.halfTime,D.runId,D.attemptId,y.conditions.mobileFraction,y.conditions.exchangeRate]):"";(E!==y.active||C!==y.mode||T!==y.signature)&&(y.elapsed=0),y.active=E,y.mode=C,y.result=D,y.signature=T,y.step=S.step!==void 0&&Number.isInteger(S.step)?Math.max(0,Math.min(3,S.step)):0},e.userData.update=(S,E=0,{reducedMotion:C=!1}={})=>{const D=y.active&&y.mode==="experiment"?y.conditions:M;b(D);let T=!1,I=!1,P=0;if(y.active&&y.mode==="experiment")T=!y.result,y.result&&(y.elapsed=C?Zn:Math.min(Zn,y.elapsed+Math.max(0,Math.min(E,.05))*4),P=y.elapsed,I=!C&&P<.8);else if(y.active)T=y.step===0,I=y.step===1,P=y.step<=1?0:y.step===2?5:Zn;else if(C)P=Zn;else{const U=S%10;T=U<2,I=U>=2&&U<2.25,P=Math.max(0,Math.min(Zn,(U-2.25)*4))}const F=T?100:Fl(D,P),H=T||D.mobileFraction===0?0:(F-20)/(.8*D.mobileFraction);a.material.opacity=.018+F*.0034,h.visible=I,m.visible=I,g.setDrawRange(0,T?2:3+Math.floor(P/Zn*60)),d.count=g.drawRange.count-1,p.position.set(T?-.29:-.29+P/Zn*.72,-.27+F/200,.075),o.forEach(({mesh:U,x:B,z:k,angle:z},Q)=>{const ae=!T&&Q>=5;U.material.emissiveIntensity=ae?.015:.8,U.material.color.setHex(ae?1055282:4849580);const we=Q>=5&&(Q-5)/20<D.mobileFraction/100&&!T?H*.7:0;U.position.set(B+Math.cos(z)*we,.055,k+Math.sin(z)*we)}),l.forEach(({mesh:U,x:B,z:k,angle:z},Q)=>{U.visible=!T&&Q/20<D.mobileFraction/100;const ae=Math.cos(z)*.9,be=Math.sin(z)*.9;U.position.set(ae+(B-ae)*H,.06,be+(k-be)*H)})},e.userData.update(0,0),Ce(e,"膜的侧向流动",[-1.85,.35,.4],"LATERAL DIFFUSION"),Ce(e,"荧光标记",[-1.35,-.85,.6],"FLUORESCENT LABEL"),Ce(e,"物镜",[1.45,1.45,.2],"OBJECTIVE"),Ce(e,"漂白区 ROI",[1.05,-.85,.2],"BLEACH ROI"),Ce(e,"激光脉冲",[1.55,1,.1],"LASER PULSE"),Ce(e,"恢复曲线",[2.65,-.85,.35],"RECOVERY"),e}function bx(i){const e=new Oe;e.userData.distance=11.4,ys(e,6.06,3.15,-1.45),et(e,5.55,.087,2.51,4886179,[0,-1.307,0],null,{glass:!0,opacity:.245}),ea(e,{width:5.1,depth:2,y:-.88,half:.14,spacing:.2,holes:[[-.42,0,.2],[.42,0,.2]]});for(const d of[-.42,.42]){const p=Math.sign(d),M=Array.from({length:57},(y,_)=>{const w=_*We/9;return[d+.094*Math.cos(w),-1.111+_*.017,.094*Math.sin(w)]});ft(e,M,.047,7830226,{segments:115,roughness:.48}),ft(e,[[d,-1.038,0],[d+p*.116,-1.147,.134],[d+p*.232,-1.183,.091],[d+p*.341,-1.164,.18]],.042,10916048,{segments:24}),Et(e,.245,5532335,[d,.016,.02],[.82,1.31,.78],d*4,{strength:.157}),Et(e,.303,7701692,[d,.411,.02],[.93,1.18,.88],d*4,{strength:.18}),Et(e,.173,9874641,[d+p*.117,.593,.018],[1,1.22,1],d*3),ft(e,[[d,-.184,.082],[d-p*.148,.03,.105],[d,.18,.239],[d+p*.2,.42,.197],[d,.562,.198],[d,.747,.129]],.045,11512278,{segments:32})}zi(e,.11,.5,9545196,[0,.16,0],[0,0,Math.PI/2],{transparent:!0,opacity:.7});const t=new Oe;t.position.set(-.42,.95,.12);const n=Qe(t,.137,1498111,[0,0,0],{glow:1,segments:28,rings:18});e.add(t),t.userData.dissection={title:"供体荧光团",note:"供体被激发后，可以将能量转移给邻近的受体。"};const s=new Oe;s.position.set(.42,.95,.12);const r=Qe(s,.137,16749634,[0,0,0],{glow:.5,segments:28,rings:18});e.add(s),s.userData.dissection={title:"受体荧光团",note:"受体获得能量后可以发出荧光。"};for(const[d,p]of[[t,2604521],[s,15960887]]){d.name="fluorescent-protein-beta-barrel";for(let y=0;y<11;y++){const _=[],w=[];for(let R=0;R<=12;R++){const v=R/12,S=(y%2===0?1:-1)*(v-.5)*.529,E=R===12?.018:R===10?.257:.147;for(const D of[-1,0,1]){const T=y*We/11+S*.715+D*E,I=.191+.043*Math.sin(v*Math.PI)+(D===0?.01:0);_.push(Math.cos(T)*I,S,Math.sin(T)*I)}if(R===0)continue;const C=(R-1)*3;w.push(C,C+1,C+3,C+3,C+1,C+4,C+1,C+2,C+4,C+4,C+2,C+5)}const b=new Tt;b.setAttribute("position",new Je(_,3)),b.setIndex(w),b.computeVertexNormals(),Se(b,_t(Xe(p,{side:Ft,roughness:.28,metalness:.12}),"protein"),null,null,d)}const M=Array.from({length:34},(y,_)=>{const w=_*.59;return[.047*Math.sin(w),-.247+_*.015,.047*Math.cos(w)]});ft(d,M,.022,p,{segments:45})}const a=new Oe;a.name="fret-distance",e.add(a);const o=[t,s].map((d,p)=>{const M=p?16755540:5170431,y=Se(new Pt(.237,28,16),new Wt({color:M,transparent:!0,opacity:.12,blending:gn,depthWrite:!1}),null,null,d),_=gt(d,.261,.008,M,[0,0,0],[Math.PI/2,0,0],{transparent:!0,opacity:.52});return{halo:y,marker:_}});et(a,.84,.014,.014,12058610,[0,1.34,.12],null,{transparent:!0,opacity:.45});for(const d of[-.42,.42])et(a,.012,.12,.012,10483682,[d,1.3,.12],null,{transparent:!0,opacity:.45});for(let d=1;d<5;d+=1)et(a,.01,.045,.01,10483682,[-.42+d*.168,1.36,.12],null,{transparent:!0,opacity:.34});const l=ot(e,"滤光组件","不同滤光元件用于分开激发光和发射光。");et(l,.72,.46,.34,1523523,[1.45,.08,.98],null,{transparent:!0,opacity:.65,metalness:.25}),et(l,.58,.035,.24,6154495,[1.45,.08,.98],[0,0,.72],{glow:.6,transparent:!0,opacity:.7}),et(l,.58,.035,.24,16757854,[1.45,.08,.98],[0,0,-.72],{glow:.35,transparent:!0,opacity:.6});for(const d of[-.156,.316])et(l,.755,.037,.386,Rt,[1.45,d,.98]);const c=[];for(const[d,p]of[[-.42,6154495],[.42,16757854]])tt(e,[d,2.865,.12],.291,.201,Rt,.139),Cn(e,[d,2.865,.12],.291,.149,lt,33),tt(e,[d,2.747,.12],.238,.068,lt,.139),tt(e,[d,2.981,.12],.29,.051,lt,.139),Se(new rt(.14,.14,.048,32),Xe(p,{emissive:p,emissiveIntensity:.36}),[d,2.746,.12],null,e),c.push(et(e,.012,1,.012,p,[d,1.99,.12],null,{glow:.5}));const h=Se(new rt(.025,.115,1,32),new Wt({color:6154495,transparent:!0,opacity:.24,blending:gn,depthWrite:!1}),[-.42,1.95,.12],null,e),m=Se(new rt(.025,.13,1,32),new Wt({color:16757854,transparent:!0,opacity:.18,blending:gn,depthWrite:!1}),[.42,1.95,.12],null,e),u=new Oe;u.position.set(2.45,.15,.25),u.rotation.y=-.35,u.scale.setScalar(1.13),Mh(u,1.22,.9),On(u,6,3167326,(d,p)=>{d.position.set(0,-.264+p*.103,.033),d.scale.set(.922,.008,.006)}),et(u,.7,.01,.012,8439991,[0,-.27,.05],null,{transparent:!0,opacity:.5});const f=Se(new wn(.16,.5,.035),new Wt({color:4577791}),[-.19,-.27,.06],null,u),g=Se(new wn(.16,.5,.035),new Wt({color:16756050}),[.19,-.27,.06],null,u);f.geometry.translate(0,.25,0),g.geometry.translate(0,.25,0),e.add(u),u.userData.dissection={title:"光谱读数",note:"供体与受体的发射信号可用于观察能量转移。"},n.name="fret-donor",r.name="fret-acceptor",f.name="fret-donor-bar",g.name="fret-acceptor-bar";const x=[h,m];return e.userData.update=d=>{const p=1+.32*Math.sin(d*Math.PI/4),M=1/(1+p**6);a.scale.x=p;for(let y=0;y<2;y++){const _=y?s:t,w=y?M:1-M,b=y?.42:-.42,R=b*p;_.position.x=R,_.rotation.y=(y?-1:1)*d*.35;const v=b-R,S=2.722-.95;for(const E of[c[y],x[y]])E.position.set((b+R)*.5,.95+S*.5,.12),E.scale.y=Math.hypot(v,S),E.rotation.z=-Math.atan2(v,S);o[y].halo.material.opacity=.038+.28*w,o[y].marker.material.opacity=.18+.62*w}n.material.emissiveIntensity=.16+1.75*(1-M),r.material.emissiveIntensity=.16+1.75*M,m.material.opacity=.029+.45*M,f.scale.y=1-M,g.scale.y=M},e.userData.update(0),Ce(e,"供体荧光团",[-1.3,1.55,.3],"DONOR"),Ce(e,"受体荧光团",[1.35,1.55,.3],"ACCEPTOR"),Ce(e,"能量转移",[0,1.32,.4],"ENERGY TRANSFER"),Ce(e,"距离 1–10 nm",[0,-.28,.5],"DISTANCE"),Ce(e,"供体发射 ↓ / 受体发射 ↑",[2.35,-.4,.4],"SPECTRAL SHIFT"),e}const bh={"01":ax,"02":lx,"03":ux,"04":hx,"05":dx,"06":fx,"07":px,"08":mx,"09":xx,10:vx,11:_x,12:Mx,13:Sx,14:bx};function Ex(i,e){const t=Vt.find(s=>s.id===i);if(!t||!bh[t.no])throw new RangeError("Unknown model: "+i);const n=bh[t.no](e);return n.name=i,n}function Eh(i){i.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(n=>n.dispose())})}function wx(i,e={}){const{onReady:t,onError:n,onModelChange:s,onPick:r}=e,a=["prokaryote","eukaryote"].includes(e.focus)?1:320,o=()=>Math.max(a,i.clientWidth||window.innerWidth),l=()=>Math.max(a,i.clientHeight||window.innerHeight),c=new nh({antialias:!0,alpha:!1,powerPreference:"high-performance"});c.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),c.setSize(o(),l()),c.outputColorSpace=vn,c.toneMapping=Rs;const h=$=>$*2.22;c.toneMappingExposure=h(.42),c.domElement.className="cm-canvas",i.appendChild(c.domElement);const m=new Uo;m.background=new Ge(1057587),m.fog=new Do(1321785,.013);const u=new Tn(38,o()/l(),.1,80);u.position.set(0,2.4,13),u.lookAt(0,0,0);const f=q1(c,m,!1),g=new kt(new Oi(4.85,.01,6,120),new Wt({color:8386532,transparent:!0,opacity:.2}));g.position.y=-3.18,g.rotation.x=Math.PI/2,m.add(g);const x=Se(new Fi(16,16),new $t({transparent:!0,depthWrite:!1,blending:gn,vertexShader:`varying vec2 point;
      void main() { point = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,fragmentShader:`varying vec2 point;
      void main() {
        float r = length(point), angle = atan(point.y, point.x);
        float rings = abs(fract(r * 2.1)-.5);
        float line = 1.-smoothstep(.015,.02+fwidth(r)*1.6,rings);
        float arcs = smoothstep(.12,.38,cos(3.*angle + floor(r*2.1)*1.54));
        float fade = 1.-smoothstep(3.,7.3,r);
        float power = fade*(.08*exp(-.4*r)+line*(.16+.64*arcs)) + .5*exp(-1.8*r*r);
        gl_FragColor=vec4(.12,.66,1.,power);
      }`}),[0,-3.13,0],[-Math.PI/2,0,0],m),d=new fp(18,36,1391676,795684);d.position.y=-3.2,d.material.transparent=!0,d.material.opacity=.1,m.add(d);const p=new Tt,M=520,y=new Float32Array(M*3),_=pn(912);for(let $=0;$<M;$+=1)y[$*3]=(_()-.5)*22,y[$*3+1]=(_()-.5)*11,y[$*3+2]=(_()-.5)*18;p.setAttribute("position",new dn(y,3));const w=new Sf(p,new qc({color:10287337,size:.022,transparent:!0,opacity:.32,depthWrite:!1}));m.add(w);const b=new Oe;m.add(b);const R=new kt(new Oi(.58,.018,8,64),new Wt({color:10485736,transparent:!0,opacity:.9,depthWrite:!1,blending:gn}));R.visible=!1,m.add(R);let v=null;const S=new ul,E=new pe,C=new ex(c);C.addPass(new tx(m,u));const D=new _s(new pe(o(),l()),.16,.42,.97);C.addPass(D),C.addPass(new ix);const T=document.createElement("div");T.className="cm-label-layer",i.appendChild(T);const I=[];let P=null;const F=$1(i,()=>({model:P,spec:ir(P.userData.modelId)}));let H=[],U=13,B=13,k=.15,z=.15,Q=0,ae=0,be=!1,we=0,ze=0,q=0,le=0,me=0,Ie=!0,Ee=!1,de=!1;const Ae=new dp;function J(){T.textContent="",I.length=0}let j=null,ge=!1;const G=new N;function _e($){for(const ee of I)ee.el.setAttribute("aria-pressed",String(ee.item===$));e.onStructure?.($)}function Ue($){J(),H=$||[];const ee=P.userData.modelId==="prokaryote-eukaryote";if(ge=["membrane-mosaic","transport"].includes(P.userData.modelId),j=null,ee||ge){const te=document.createElement("canvas");te.setAttribute("aria-hidden","true"),te.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none",T.appendChild(te),j=te.getContext("2d")}if(H.forEach(te=>{const xe=document.createElement(te.explanation?"button":"div");xe.className=ee||ge?"cm-label cm-callout":"cm-label",xe.innerHTML=`<i></i><span><b>${te.text}</b>${te.sub?`<em>${te.sub}</em>`:""}</span>`,te.explanation&&(xe.type="button",xe.classList.add("cm-structure"),xe.dataset.explanation=te.explanation,xe.setAttribute("aria-pressed",String(I.length===0)),xe.addEventListener("click",()=>_e(te))),T.appendChild(xe),I.push({el:xe,item:te,position:te.position})}),ge)for(const te of I)te.top=te.position.y>.22;else if(j)for(const te of[!0,!1]){const xe=I.filter(ve=>ve.position.x<0===te).sort((ve,Le)=>Le.position.y-ve.position.y);xe.forEach((ve,Le)=>{ve.row=(Le+.5)/xe.length})}}function Be(){const $=o(),ee=l();j&&((j.canvas.width!==$||j.canvas.height!==ee)&&(j.canvas.width=$,j.canvas.height=ee),j.clearRect(0,0,$,ee),j.lineWidth=.85);for(const te of I){const xe=G.copy(te.position).applyMatrix4(b.matrixWorld).project(u);te.x=(xe.x*.5+.5)*$,te.y=(.5-xe.y*.5)*ee,te.visible=xe.z>-1&&xe.z<1&&Math.abs(xe.x)<1.1&&Math.abs(xe.y)<1.1}if(ge)for(const te of[!0,!1]){const xe=I.filter(ve=>ve.top===te).sort((ve,Le)=>ve.x-Le.x);xe.forEach((ve,Le)=>{ve.slot=(Le+.5)/xe.length})}I.forEach((te,xe)=>{const{x:ve,y:Le,visible:V}=te;if(te.el.style.opacity=V?"1":"0",!!V){if(ge){const ye=ee*(te.top?.2:.8),oe=$*te.slot;te.el.style.transform="translate("+oe+"px,"+ye+"px) translate(-50%,-50%)",j.strokeStyle="rgba(153,208,219,.64)",j.beginPath(),j.moveTo(oe,ye),j.lineTo(oe,ye+(te.top?20:-20)),j.lineTo(ve,Le),j.stroke(),j.fillStyle="#b1f6ff",j.beginPath(),j.arc(ve,Le,2,0,We),j.fill()}else if(j){const ye=P.userData.focusedCell,oe=ye?te.position.x<0:te.position.x*Math.cos(k)<0,Re=Math.min($*.24,Math.max(82,$*.16)),Z=ye?oe?12+te.el.offsetWidth:$-12-te.el.offsetWidth:oe?Re:$-Re,ne=ye?ee*(.21+(te.row-.25)*1.1):ee*.12+te.row*(ee*.71-12);te.el.style.transform=`translate(${Z}px,${ne}px) translate(${oe?"-100%":"0"},-50%)`;const Pe=te.el.getAttribute("aria-pressed")==="true";j.strokeStyle=Pe?"#f3c18b":"rgba(144,204,211,.65)",j.beginPath(),j.moveTo(Z,ne),j.lineTo(Z+(oe?10:-10),ne),j.lineTo(ve,Le),j.stroke(),j.fillStyle=Pe?"#ffcb92":"#9aefff",j.beginPath(),j.arc(ve,Le,Pe?3:1.65,0,We),j.fill()}else te.el.style.transform=`translate(${ve}px, ${Le}px) translate(-50%, -50%)`;te.el.style.zIndex=String(10+xe)}})}function Ke($){v=$?$.clone():null,R.visible=!!v}let qe=0,W,nt;function je($){nt?.remove(),W=null,nt=null,qe=0,F.visible&&F.close();const ee=ir($);Ke(null),P&&(b.remove(P),Eh(P)),P=Ex(ee.id,e.focus),x.visible=ee.id==="prokaryote-eukaryote"&&!P.userData.focusedCell,P.userData.modelId=ee.id;const te=Es[ee.id];if(te){nt=document.createElement("details"),nt.style.cssText="position:absolute;bottom:12px;left:12px;max-width:min(360px,94%);z-index:22;max-height:50%;overflow:auto";const xe=document.createElement("summary");xe.style.cssText="cursor:pointer;background:#0b202bef;color:#bdeee7;border-radius:5px;padding:5px 10px;width:fit-content",xe.textContent=ee.id==="centrifugation"?"四轮离心 · 查看组分":"微管动态 · 分步观察",nt.append(xe),i.append(nt),W=sx(nt,te,ve=>{qe=ve})}b.add(P),H=P.userData.labels||[],Ue(H),U=P.userData.distance||13,B=U,k=.15,z=.15,Q=0,ae=0,s&&s(ee),Ee||(Ee=!0,t&&t(ee))}function O(){z=.15,ae=0,B=P?.userData.distance||13}function A($){Ie=!!$}function K(){const $=o(),ee=l();c.setSize($,ee),C.setSize($,ee),u.aspect=$/ee,u.updateProjectionMatrix()}const ie=new ResizeObserver(K);ie.observe(i);function ce($){be=!0,we=$.clientX,ze=$.clientY,q=$.clientX,le=$.clientY,me=performance.now(),c.domElement.setPointerCapture?.($.pointerId)}function Me($){if(!be)return;const ee=$.clientX-we,te=$.clientY-ze;we=$.clientX,ze=$.clientY,z+=ee*.006,ae=Math.max(-.65,Math.min(.65,ae+te*.005))}function Te($){if(!be)return;be=!1;const ee=Math.hypot($.clientX-q,$.clientY-le),te=performance.now()-me;if(ee>6||te>550||!P||!r)return;const xe=c.domElement.getBoundingClientRect();E.set(($.clientX-xe.left)/xe.width*2-1,-(($.clientY-xe.top)/xe.height)*2+1),S.setFromCamera(E,u);const ve=S.intersectObjects(P.children,!0);for(const Le of ve){let V=Le.object;for(;V&&!V.userData.pick;)V=V.parent;if(!V?.userData.pick)continue;const ye=V.userData.pick;if(ye.structure){const oe=I.find(Re=>Re.item.text===ye.structure);oe&&_e(oe.item);return}ye.position&&Ke(ye.position),r(ye);return}}function fe($){$.preventDefault(),B=Math.max(7,Math.min(21,B+$.deltaY*.008))}c.domElement.addEventListener("pointerdown",ce),window.addEventListener("pointermove",Me),window.addEventListener("pointerup",Te),c.domElement.addEventListener("wheel",fe,{passive:!1});const X=window.matchMedia?.("(prefers-reduced-motion: reduce)");function he(){if(de)return;if(F.visible){requestAnimationFrame(he);return}const $=Math.min(Ae.getDelta(),.05),ee=Ae.elapsedTime,te=!!X?.matches;Ie&&!be&&!te&&(z+=$*.1),k+=(z-k)*.09,Q+=(ae-Q)*.09,U+=(B-U)*.08,b.rotation.y=k,b.rotation.x=Q;const xe=u.aspect<1?Math.min(1.8,1/Math.max(u.aspect,.55)):1,ve=j&&o()<520?1.2:1;if(u.position.z=U*xe*ve,u.position.y=2.4+Q*1.3,u.lookAt(0,0,0),b.updateMatrixWorld(!0),v&&P&&(R.position.copy(v).applyMatrix4(P.matrixWorld),R.quaternion.copy(u.quaternion),R.scale.setScalar(te?1:1+Math.sin(ee*3)*.08)),W){const Le=Es[P.userData.modelId].duration;te||(qe=(qe+$)%Le),P.userData.update(qe),W.update(qe)}else P?.userData.update&&P.userData.update(ee,$,{reducedMotion:te});te||(w.rotation.y=ee*.008),Be(),C.render(),c.setAnimationLoop(null),requestAnimationFrame(he)}return je(Vt[0].id),requestAnimationFrame(he),{setModel:je,resetView:O,setAutoRotate:A,setLessonState($={}){P?.userData.applyLesson&&P.userData.applyLesson($)},setExperiment($={}){P?.userData.applyExperiment&&P.userData.applyExperiment($)},openDissection:F.open,setLabelsVisible($){F.setAvailable($),T.style.visibility=$?"visible":"hidden"},clearHighlight(){Ke(null)},selectPick($){const ee=P?.userData.picks?.[$];ee&&(Ke(ee.position),r&&r(ee))},setExposure($){const ee=Math.max(.2,Math.min(.8,Number($)||.42));c.toneMappingExposure=h(ee)},getSpec:()=>P&&ir(P.userData.modelId),dispose(){de=!0,nt?.remove(),F.dispose(),ie.disconnect(),c.domElement.removeEventListener("pointerdown",ce),window.removeEventListener("pointermove",Me),window.removeEventListener("pointerup",Te),c.domElement.removeEventListener("wheel",fe),P&&Eh(P),c.setAnimationLoop(null),x.geometry.dispose(),x.material.dispose(),C.dispose(),c.dispose(),f.dispose(),c.domElement.parentNode===i&&i.removeChild(c.domElement),T.parentNode===i&&i.removeChild(T)}}}const Ax=[{id:"ch01",no:"第一章",title:"绪论",pages:"1–17",scene:0,overview:"从细胞的发现、细胞学说的建立到现代细胞生物学的形成，建立“细胞是生命活动基本单位”的框架，并认识细胞的同一性与多样性。",sections:[{no:"第一节",title:"细胞学与细胞生物学",pages:"1–5",outline:["细胞的发现","细胞学说的建立及其意义","从经典细胞学到实验细胞学时期","细胞生物学学科的形成与发展"],summary:"细胞生物学从显微形态描述发展而来，在细胞学说、实验细胞学和分子生物学的基础上，形成研究细胞结构、功能与生命活动规律的综合学科。",points:["1665 年 Hooke 观察到细胞壁并命名“cell”；Leeuwenhoek 随后观察到活细胞。","1838—1839 年 Schleiden 与 Schwann 建立细胞学说；Virchow 补充“细胞来自细胞”。","20 世纪中叶以后，电子显微镜、分子生物学和活细胞成像把细胞研究推进到细胞器与分子机制层面。"],terms:[{t:"细胞学说",d:"一切生物由细胞构成；细胞是结构和功能的基本单位；细胞来自已存在的细胞。"},{t:"细胞生物学",d:"应用现代物理、化学和分子生物学方法，在细胞水平研究生命活动的学科。"}],check:{q:"细胞学说为什么是生物学的基础理论？",a:"它把生物界的统一性建立在可观察的细胞单位上，并与进化论、遗传学一起构成现代生物学的基础；后续研究都可在细胞层面追溯结构与功能。"}},{no:"第二节",title:"细胞的同一性与多样性",pages:"5–17",outline:["细胞是生命活动的基本单位","细胞的基本类型","病毒及其与细胞的关系"],summary:"所有细胞共享遗传密码、膜结构和能量代谢等基本机制，但原核与真核细胞在核膜、内膜系统和细胞骨架上存在根本差异。",points:["原核细胞没有核膜包围的细胞核，DNA 集中在拟核；核糖体为 70S，无典型膜性细胞器。","真核细胞有真正的细胞核、内膜系统和细胞骨架，核糖体为 80S。","病毒没有细胞结构，只能依赖活细胞复制，是介于生命与非生命之间的非细胞形态。"],terms:[{t:"原核细胞",d:"无核膜和真正细胞核的细胞，代表为细菌与古菌。"},{t:"真核细胞",d:"具有核膜、细胞核和多种膜性细胞器的细胞。"}],check:{q:"为什么说“原核细胞没有细胞器”并不准确？",a:"原核细胞有核糖体，部分还有内膜褶皱；只是没有由膜包围的细胞核和典型膜性细胞器。"}}]},{id:"ch02",no:"第二章",title:"细胞生物学研究方法",pages:"18–39",scene:0,overview:"细胞生物学依赖“看得见、分得开、测得准、改得动”的方法体系：显微成像、亚细胞分离、细胞培养与分子干预共同构成证据链。",sections:[{no:"第一节",title:"细胞形态结构的观察方法",pages:"18–30",outline:["光学显微镜","电子显微镜","扫描隧道显微镜"],summary:"显微技术的关键指标是分辨率，而不只是放大倍数；不同显微方法在活细胞、超微结构和表面形貌之间各有取舍。",points:["光学显微镜分辨率的理论极限受衍射限制；荧光、共聚焦和超分辨技术提高了对比度与定位精度。","透射电镜（TEM）观察超薄切片的内部结构；扫描电镜（SEM）观察表面形貌。","扫描隧道显微镜和原子力显微镜可在纳米尺度探测表面，但样品与成像条件要求高。"],terms:[{t:"分辨率",d:"能区分两个相邻物点的最小距离；是显微成像的核心指标。"},{t:"荧光显微镜",d:"用荧光探针标记特定分子，在暗背景下观察其分布与动态。"}],check:{q:"为什么电子显微镜的分辨率高于光学显微镜？",a:"电子的德布罗意波长远小于可见光，受衍射限制更小；同时电镜用电磁透镜聚焦电子束。"}},{no:"第二节",title:"细胞及其组分的分析方法",pages:"30–32",outline:["用超离心技术分离细胞组分","特异蛋白抗原的定位与定性","细胞内特异核酸的定位与定性","细胞成分的分析与细胞分选技术"],summary:"把细胞破碎、分级分离，再结合抗体、核酸探针和流式分选，可在细胞器与单细胞水平建立成分—定位—功能对应关系。",points:["差速离心按颗粒大小和密度分离细胞核、线粒体、微粒体等组分；密度梯度离心可进一步纯化。","免疫荧光/免疫电镜用特异抗体定位蛋白；原位杂交用核酸探针定位 DNA 或 RNA。","流式细胞术可对单细胞进行定量分析与分选，组学方法可并行读取转录本、蛋白和代谢物。"],terms:[{t:"差速离心",d:"通过逐级提高离心力，把不同大小和密度的细胞组分依次沉淀分离。"},{t:"免疫细胞化学",d:"用带标记的抗体在细胞原位检测特定抗原的分布。"}],check:{q:"分离线粒体时为什么要使用等渗缓冲液和蛋白酶抑制剂？",a:"等渗条件保护细胞器形态与膜完整性，蛋白酶抑制剂减少蛋白降解；低温操作也有助于保持活性。"}},{no:"第三节",title:"细胞培养与细胞工程",pages:"32–35",outline:["细胞培养","细胞工程"],summary:"体外培养使细胞成为可操控的实验系统；细胞融合、基因转移和基因编辑则把观察推进到功能干预。",points:["原代培养来自组织直接分离的细胞，细胞系可长期传代但可能发生表型漂移。","培养需要合适的培养基、血清/生长因子、温度、pH 和无菌环境；接触抑制与密度限制影响生长。","细胞融合、转基因、RNA 干扰和 CRISPR 基因编辑可用于构建疾病模型、生产蛋白和解析基因功能。"],terms:[{t:"原代培养",d:"直接从组织分离并首次培养的细胞，通常更接近体内表型。"},{t:"细胞系",d:"能在体外长期传代、具有相对稳定表型的细胞群体。"}],check:{q:"原代细胞与连续细胞系各有什么优缺点？",a:"原代细胞更接近体内状态，但传代有限、批次差异大；连续细胞系可长期扩增、重复性好，但可能积累遗传与表型改变。"}},{no:"第四节",title:"细胞及生物大分子的动态变化",pages:"35–39",outline:["荧光漂白恢复技术","酵母双杂交技术","荧光共振能量转移技术","放射自显影技术"],summary:"活细胞动态研究要回答“分子在哪里、和谁作用、停留多久、如何移动”，需要时间分辨的标记与扰动方法。",points:["FRAP 用强光漂白局部荧光，测量荧光恢复速度，推断分子的扩散与结合动力学。","FRET 通过两个荧光基团的能量转移，检测纳米尺度的分子间距离与相互作用。","酵母双杂交筛选蛋白—蛋白相互作用；放射自显影追踪放射性标记分子的合成、运输与定位。"],terms:[{t:"FRAP",d:"荧光漂白后恢复技术，用恢复曲线评估分子运动与交换速率。"},{t:"FRET",d:"荧光共振能量转移，可报告纳米尺度内的分子邻近与构象变化。"}],check:{q:"FRAP 恢复很快是否一定说明分子扩散快？",a:"不一定。恢复速度还受结合/解离、细胞区室和光斑大小影响；需结合模型和对照实验解释。"}}]},{id:"ch03",no:"第三章",title:"细胞质膜",pages:"40–55",scene:1,overview:"细胞质膜是厚度约 7.5 nm 的流动镶嵌界面，由膜脂、膜蛋白和糖类组成，负责边界、运输、信号、识别与连接。",sections:[{no:"第一节",title:"细胞质膜的结构模型与基本成分",pages:"40–49",outline:["细胞质膜的结构模型","膜脂","膜蛋白"],summary:"从三明治模型、单位膜模型到流动镶嵌模型，实验证据逐步确立了“脂双层为骨架、蛋白质镶嵌其中”的膜结构。",points:["流动镶嵌模型由 Singer 与 Nicolson 于 1972 年提出：膜脂形成可流动的双层，膜蛋白以镶嵌或贯穿方式分布。","膜脂以磷脂为主，还含胆固醇和糖脂；亲水头部朝向水相，疏水尾部向内。","膜蛋白分为整合膜蛋白和外周膜蛋白，承担运输、受体、酶、识别和结构连接等功能。"],terms:[{t:"流动镶嵌模型",d:"膜脂双层为流动骨架、蛋白质镶嵌其中的不对称二维液体模型。"},{t:"整合膜蛋白",d:"嵌入或贯穿脂双层的膜蛋白，通常需要去垢剂才能分离。"}],check:{q:"红细胞膜脂铺展面积为细胞表面积的 2 倍，说明了什么？",a:"说明膜脂以双分子层排列：每一层的脂质铺展开来约为原细胞表面积，两层相加为 2 倍。"}},{no:"第二节",title:"细胞质膜的基本特征与功能",pages:"49–55",outline:["膜的流动性","膜的不对称性","细胞质膜相关的膜骨架","细胞质膜的基本功能"],summary:"膜是动态、不对称的二维流体；膜骨架和细胞骨架限制蛋白运动，使膜在保持流动性的同时具有区域秩序。",points:["膜脂的侧向运动受脂肪酸不饱和度、链长、温度和胆固醇影响；胆固醇对流动性有双向调节。","膜蛋白可在膜平面扩散，但常被膜骨架、细胞连接或脂筏限制在特定区域。","膜的不对称性体现在脂质、蛋白和糖链的分布差异；糖链主要位于细胞外侧，形成糖萼。","基本功能包括界定边界、选择性运输、信号接收、细胞识别与连接、维持膜电位。"],terms:[{t:"膜的流动性",d:"膜脂和膜蛋白在二维平面内的侧向运动能力。"},{t:"膜骨架",d:"附着在膜内侧、支撑膜形状并限制膜蛋白运动的蛋白网络。"}],check:{q:"胆固醇如何影响膜的流动性？",a:"在较高温度下胆固醇限制磷脂尾巴运动、降低流动性；在低温下它又能阻止脂质紧密堆积，维持流动状态，呈双向调节。"}}]},{id:"ch04",no:"第四章",title:"物质的跨膜运输",pages:"56–73",scene:1,overview:"细胞质膜的选择透过性由膜转运蛋白、离子梯度和膜电位共同实现；小分子运输与膜泡运输分工协作。",sections:[{no:"第一节",title:"膜转运蛋白与小分子及离子的跨膜运输",pages:"56–62",outline:["膜转运蛋白","小分子及离子的跨膜运输类型"],summary:"脂双层对带电和极性分子基本不通透；通道蛋白和载体蛋白使离子、糖和氨基酸能够顺浓度或电化学梯度跨膜。",points:["简单扩散适用于脂溶性小分子和小的不带电分子；协助扩散需要通道或载体，仍顺电化学梯度。","通道蛋白形成亲水孔道，载体蛋白通过构象变化转运底物；两者都具有选择性。","Na⁺/K⁺ 等离子的不均匀分布形成膜电位，静息时膜内负、膜外正。"],terms:[{t:"通道蛋白",d:"在膜上形成亲水孔道、允许特定离子或分子快速通过的膜蛋白。"},{t:"载体蛋白",d:"通过构象变化把底物跨膜转运的膜蛋白，可介导被动或主动运输。"}],check:{q:"协助扩散与简单扩散的根本共同点是什么？",a:"两者都顺电化学梯度、不需要细胞直接消耗 ATP；区别是协助扩散需要膜转运蛋白。"}},{no:"第二节",title:"ATP 驱动泵与主动运输",pages:"62–68",outline:["P 型泵","V 型质子泵和 F 型质子泵","ABC 超家族","离子跨膜转运与膜电位"],summary:"主动运输逆电化学梯度进行，需要 ATP 或其它能源；泵蛋白建立并维持离子梯度，是膜电位和次级运输的基础。",points:["P 型 ATP 酶在转运循环中发生磷酸化，如 Na⁺/K⁺-ATP 酶、Ca²⁺-ATP 酶。","V 型质子泵主要位于液泡/溶酶体膜；F 型质子泵利用质子梯度合成 ATP，也见于细菌质膜。","ABC 转运蛋白利用 ATP 转运多种底物；Na⁺/K⁺ 泵每水解 1 个 ATP 泵出 3 个 Na⁺、泵入 2 个 K⁺。"],terms:[{t:"P 型 ATP 酶",d:"在转运过程中形成磷酸化中间体的一类离子泵。"},{t:"Na⁺/K⁺-ATP 酶",d:"维持细胞内高 K⁺、细胞外高 Na⁺ 的主动运输泵，参与膜电位与次级运输。"}],check:{q:"为什么 Na⁺/K⁺ 泵是生电性的？",a:"每循环净泵出 1 个正电荷（3 Na⁺ 出、2 K⁺ 入），使膜外更正，参与维持静息膜电位。"}},{no:"第三节",title:"胞吞作用与胞吐作用",pages:"68–73",outline:["胞吞作用的类型","胞吞作用与细胞信号转导","胞吐作用"],summary:"大分子和颗粒不能直接穿过脂双层，细胞通过膜的内陷、囊泡形成和外排完成摄取与分泌。",points:["胞吞包括吞噬、胞饮和受体介导的胞吞；网格蛋白参与许多受体—配体复合物的内吞。","内体分选决定受体是被回收还是进入溶酶体降解；胞吞也参与信号转导的调控。","胞吐通过分泌囊泡与质膜融合，把内容物释放到细胞外，同时补充膜成分。"],terms:[{t:"胞吞作用",d:"质膜内陷形成囊泡，将细胞外物质摄入细胞的过程。"},{t:"胞吐作用",d:"细胞内囊泡与质膜融合，把内容物释放到细胞外的过程。"}],check:{q:"受体介导的胞吞为什么具有高度选择性？",a:"配体先与质膜上的特异受体结合，受体—配体复合物在膜微区富集后被网格蛋白等包被，形成富集特定货物的囊泡。"}}]},{id:"ch05",no:"第五章",title:"细胞质基质与内膜系统",pages:"74–99",scene:5,overview:"细胞质基质与内膜系统共同组织细胞内区室：内质网、高尔基体和溶酶体在结构、功能发生上相互关联。",sections:[{no:"第一节",title:"细胞质基质及其功能",pages:"75–78",outline:["细胞质基质的涵义","细胞质基质的功能"],summary:"细胞质基质不是“背景液体”，而是包含代谢酶、核糖体、细胞骨架和信号分子的高度组织化区室。",points:["细胞质基质占细胞体积的很大比例，是糖酵解、蛋白翻译和多种信号反应发生的场所。","细胞骨架和膜结合位点使基质中的酶和mRNA形成区域化组织，提高反应效率。","基质还参与蛋白质折叠、修饰、运输和降解，并调节细胞形态与运动。"],terms:[{t:"细胞质基质",d:"细胞质中除细胞器和内含物以外的胶状介质，含酶、核糖体、离子和代谢物。"},{t:"细胞质",d:"质膜以内、核膜以外的全部内容，包括细胞质基质与细胞器。"}],check:{q:"为什么说细胞质基质具有“区室化”特征？",a:"细胞骨架、膜表面和蛋白复合物把酶与底物组织成局部微区，使代谢和信号反应在空间上有序，而不是均匀稀释的溶液反应。"}},{no:"第二节",title:"细胞内膜系统及其功能",pages:"78–99",outline:["内质网的结构与功能","高尔基体的形态结构与功能","溶酶体的结构与功能"],summary:"内质网、高尔基体和溶酶体通过膜泡运输连成动态网络，完成蛋白质与脂质合成、修饰、分选和降解。",points:["粗面内质网附着核糖体，合成分泌蛋白和膜蛋白；光面内质网参与脂质合成、解毒和钙储存。","高尔基体由顺面、中间区、反面扁囊组成，是糖基化修饰、分选和包装的枢纽。","溶酶体含酸性水解酶，在低 pH 下降解内吞物、细胞器和大分子；自噬把细胞质成分送入溶酶体。"],terms:[{t:"内质网",d:"由管状和扁囊状膜构成的连续网络，参与蛋白质与脂质合成。"},{t:"溶酶体",d:"含酸性水解酶的膜性细胞器，是细胞内降解的主要场所。"}],check:{q:"为什么溶酶体酶不会在合成后立即消化细胞自身？",a:"这些酶在 ER/高尔基体中合成并标记，经 M6P 受体分选进入内体/溶酶体；只有在酸性环境中才充分激活，且多数以酶原形式存在。"}}]},{id:"ch06",no:"第六章",title:"蛋白质分选与膜泡运输",pages:"100–116",scene:5,overview:"蛋白质带有分选信号，细胞通过门控转运、跨膜转运和膜泡运输把它们送到正确区室；膜泡运输需要包被、Rab 和 SNARE 协同。",sections:[{no:"第一节",title:"细胞内蛋白质的分选",pages:"100–107",outline:["信号假说与蛋白质分选信号","蛋白质分选转运的基本途径与类型","蛋白质向线粒体和叶绿体的分选"],summary:"分选信号决定蛋白质的去向；分泌蛋白在翻译同时进入 ER，而线粒体/叶绿体蛋白多在后翻译阶段被转运。",points:["信号肽假说：N 端信号肽被 SRP 识别，SRP-核糖体复合体结合 ER 膜上的 SRP 受体，使新生肽链进入易位子。","蛋白质分选包括门控转运（核孔）、跨膜转运（ER、线粒体、叶绿体）和膜泡运输（内膜系统与分泌）。","线粒体蛋白通常带有 N 端的前导肽，在翻译完成后与线粒体外膜受体结合并被导入。"],terms:[{t:"信号肽",d:"引导新生蛋白进入特定区室的短肽序列，常位于 N 端。"},{t:"SRP",d:"信号识别颗粒，识别信号肽并暂停翻译、把核糖体带到 ER 膜。"}],check:{q:"分泌蛋白与线粒体蛋白进入相应区室的时间有什么不同？",a:"分泌蛋白在翻译同时（共翻译）进入 ER；线粒体蛋白多在翻译完成后（后翻译）进入线粒体。"}},{no:"第二节",title:"细胞内膜泡运输",pages:"107–116",outline:["膜泡运输概述","COPII 包被膜泡的装配及运输","COPI 包被膜泡的装配及运输","网格蛋白/接头蛋白包被膜泡的装配与运输","转运膜泡与靶膜的锚定和融合"],summary:"膜泡运输通过不同包被蛋白形成定向囊泡，再由 Rab 和 SNARE 保证停靠与融合的特异性，完成顺向与逆向运输。",points:["COPII 介导 ER→高尔基体的顺向运输；COPI 介导高尔基体→ER 的逆向运输，并回收 ER 驻留蛋白。","网格蛋白与接头蛋白介导 TGN→内体/溶酶体以及受体介导的内吞。","Rab 蛋白识别靶膜，SNARE 形成四螺旋束拉近并融合两层膜；M6P 标记把水解酶分选到溶酶体。"],terms:[{t:"COPII",d:"在 ER 出口位点形成、介导 ER→高尔基体顺向运输的包被蛋白复合体。"},{t:"SNARE",d:"介导膜泡与靶膜融合的蛋白家族，v-SNARE 与 t-SNARE 形成卷曲螺旋束。"}],check:{q:"COPII 与 COPI 的运输方向分别是什么？",a:"COPII 从 ER 到高尔基体（顺向）；COPI 从高尔基体回到 ER（逆向），也参与高尔基体内部的逆向运输。"}}]},{id:"ch07",no:"第七章",title:"线粒体和叶绿体",pages:"117–143",scene:3,overview:"线粒体和叶绿体是半自主性能量转换细胞器，分别通过氧化磷酸化和光合作用建立质子梯度并合成 ATP。",sections:[{no:"第一节",title:"线粒体与氧化磷酸化",pages:"117–126",outline:["线粒体的基本形态及动态特征","线粒体的超微结构","氧化磷酸化","线粒体与疾病"],summary:"线粒体由外膜、内膜、膜间隙和基质组成；电子传递链泵出质子，ATP 合酶利用质子回流合成 ATP。",points:["外膜含孔蛋白、通透性高；内膜富含心磷脂、通透性低，并折叠成嵴，显著扩大反应面积。","三羧酸循环在基质中进行，生成 NADH/FADH₂；电子经复合体 I–IV 传给 O₂，并泵出 H⁺。","H⁺ 经 ATP 合酶 F₀F₁ 回流，驱动 ADP + Pi 合成 ATP；线粒体功能障碍可导致多种疾病。"],terms:[{t:"嵴",d:"线粒体内膜向基质折叠形成的结构，扩大氧化磷酸化的反应面积。"},{t:"化学渗透",d:"跨内膜质子梯度驱动 ATP 合酶旋转、把 ADP 磷酸化为 ATP 的过程。"}],check:{q:"为什么线粒体内膜对质子低通透性是氧化磷酸化的前提？",a:"低通透性使电子传递泵出的 H⁺ 能在膜间隙积累，形成质子动力势；H⁺ 只能经 ATP 合酶回流，从而把能量耦合到 ATP 合成。"}},{no:"第二节",title:"叶绿体与光合作用",pages:"126–137",outline:["叶绿体的基本形态及动态特征","叶绿体的超微结构","光合作用"],summary:"叶绿体由双层膜、类囊体膜系统和基质组成；光反应在类囊体膜上生成 ATP 与 NADPH，暗反应在基质中固定 CO₂。",points:["类囊体膜上分布光系统 I、II、细胞色素 b6f 和 ATP 合酶；基粒由类囊体堆叠形成。","光系统吸收光能并推动电子传递，产生 ATP 和 NADPH，同时裂解水释放 O₂。","Calvin 循环利用 ATP 和 NADPH 固定 CO₂，生成三碳糖并再生 RuBP。"],terms:[{t:"类囊体",d:"叶绿体内部由膜围成的扁囊，堆叠形成基粒，是光反应的场所。"},{t:"Calvin 循环",d:"利用 ATP 与 NADPH 固定 CO₂、合成糖类的碳同化循环。"}],check:{q:"光合作用的光反应和暗反应分别发生在哪里？",a:"光反应在类囊体膜上进行；暗反应（Calvin 循环）在叶绿体基质中进行。"}},{no:"第三节",title:"线粒体和叶绿体的半自主性及其起源",pages:"137–143",outline:["线粒体和叶绿体的半自主性","线粒体和叶绿体的起源"],summary:"线粒体和叶绿体有自身 DNA、核糖体和部分基因表达系统，但多数蛋白由核基因编码；内共生学说解释其进化来源。",points:["线粒体/叶绿体 DNA 为环状，编码部分呼吸链或光合链蛋白以及 rRNA、tRNA。","绝大多数细胞器蛋白由核基因编码、在细胞质核糖体合成后被导入。","内共生学说认为它们起源于被真核细胞吞噬的细菌/蓝细菌；线粒体 DNA 多为母系遗传。"],terms:[{t:"半自主性",d:"细胞器拥有部分自身遗传系统，但多数蛋白仍依赖核基因。"},{t:"内共生学说",d:"线粒体和叶绿体起源于被宿主细胞吞噬的细菌或蓝细菌的学说。"}],check:{q:"线粒体“半自主”表现在哪些方面？",a:"它有自身环状 DNA、核糖体和部分基因表达，但多数线粒体蛋白由核基因编码并导入，复制与分裂也受核基因调控。"}}]},{id:"ch08",no:"第八章",title:"细胞骨架",pages:"144–176",scene:2,overview:"细胞骨架由微丝、微管和中间丝组成，维持形态、产生力、组织细胞器并支持运动；三类纤维的组成、极性和动力学各不相同。",sections:[{no:"第一节",title:"微丝与细胞运动",pages:"144–156",outline:["微丝的组成及其组装","微丝网络结构的调节与细胞运动","肌球蛋白：依赖于微丝的分子马达","肌细胞的收缩运动"],summary:"微丝是肌动蛋白组成的极性纤维，通过踏车行为和马达蛋白产生收缩、运动与形态变化。",points:["微丝直径约 7 nm，由 ATP-肌动蛋白聚合而成；正极聚合、负极解聚形成踏车行为。","肌球蛋白沿微丝运动，肌球蛋白 II 与肌动蛋白形成收缩系统，参与应力纤维和胞质分裂。","微丝网络在细胞皮层富集，通过成核、交联、切断和加帽蛋白动态重塑。"],terms:[{t:"微丝",d:"由肌动蛋白亚基组成的直径约 7 nm 的螺旋纤维。"},{t:"踏车行为",d:"微丝正极聚合、负极解聚，亚基持续流动而长度基本不变的现象。"}],check:{q:"为什么微丝需要 ATP 才能维持动态组装？",a:"ATP-肌动蛋白的聚合与 ATP 水解驱动亚基循环；ATP 结合状态促进正极添加，水解后促进负极解聚，形成踏车行为。"}},{no:"第二节",title:"微管及其功能",pages:"156–171",outline:["微管的结构组分与极性","微管的组装与解聚","微管组织中心","微管的动力学性质","微管结合蛋白","微管对细胞结构的组织作用","细胞内依赖于微管的物质运输","纤毛和鞭毛的结构与功能","纺锤体和染色体运动"],summary:"微管是 α/β 微管蛋白二聚体组成的中空管，具有动态不稳定性和极性，是运输轨道与纺锤体的核心。",points:["微管外径约 24 nm、内径约 15 nm，由 13 条原纤维围成；正极多朝向外周，负极靠近中心体。","微管正极在生长与快速解聚之间切换（动态不稳定性），受 GTP 帽和微管结合蛋白调控。","驱动蛋白多向正极、动力蛋白向负极运输货物；微管还构成纤毛、鞭毛和纺锤体。"],terms:[{t:"微管",d:"由 α/β 微管蛋白二聚体组成的极性中空管，直径约 24 nm。"},{t:"动态不稳定性",d:"微管正极在生长与快速解聚之间随机切换的行为。"}],check:{q:"紫杉醇为什么能抑制细胞分裂？",a:"紫杉醇稳定微管、抑制其解聚，使纺锤体微管无法正常重组，细胞停滞于 M 期并触发凋亡。"}},{no:"第三节",title:"中间丝",pages:"171–176",outline:["中间丝的主要类型和组成成分","中间丝的组装与表达","中间丝与其他细胞结构的联系"],summary:"中间丝是直径约 10 nm、无极性、抗拉力的绳索状纤维，主要承担机械支撑并把细胞与细胞、细胞与基质连接起来。",points:["中间丝由角蛋白、波形蛋白、结蛋白、神经丝蛋白和核纤层蛋白等组成，具有组织特异性。","中间丝无极性、不依赖分子马达，但能通过横向交联形成网络，抗机械应力。","角蛋白参与桥粒/半桥粒连接；核纤层蛋白组成核纤层，支撑核膜。"],terms:[{t:"中间丝",d:"直径约 10 nm、无极性、抗拉力的细胞骨架纤维。"},{t:"核纤层蛋白",d:"组成核纤层的一类中间丝蛋白，位于核膜内侧。"}],check:{q:"中间丝与微丝、微管在极性和马达使用上有什么不同？",a:"中间丝没有明显极性，也不作为分子马达的轨道；微丝和微管有极性，并分别与肌球蛋白、驱动蛋白/动力蛋白配合。"}}]}],Tx=[{id:"ch09",no:"第九章",title:"细胞核与染色质",pages:"177–212",scene:4,overview:"细胞核是遗传信息储存、复制与转录调控的中心；核被膜、染色质、核仁和核基质共同构成高度组织的核内空间。",sections:[{no:"第一节",title:"核被膜",pages:"178–185",outline:["核膜","核孔复合体","核纤层"],summary:"核被膜由内外两层膜组成，外膜与内质网连续；核孔复合体控制核质交换，核纤层为核膜提供机械支撑。",points:["核膜是双层膜，两层之间的核周间隙与内质网腔相通。","核孔复合体外径约 120 nm；小分子可扩散，大分子需核定位信号/核输出信号和 Ran-GTP 参与主动运输。","核纤层由 lamin 中间丝组成，位于内膜内侧，支撑核膜并参与染色质定位。"],terms:[{t:"核孔复合体",d:"跨越核被膜、介导核质交换的大型蛋白复合体。"},{t:"核纤层",d:"紧贴核膜内侧的 lamin 中间丝网络，为核膜提供支撑。"}],check:{q:"核孔复合体如何兼顾高通量与选择性？",a:"小分子和离子可经孔道被动扩散；大分子依赖核定位/输出信号、转运受体和 Ran-GTP 梯度进行主动运输。"}},{no:"第二节",title:"染色质",pages:"185–195",outline:["染色质 DNA","染色质蛋白","核小体","染色质组装","染色质类型"],summary:"染色质由 DNA、组蛋白和非组蛋白组成；核小体是基本结构单位，进一步折叠形成 30 nm 纤维和高级结构。",points:["核小体核心由 H2A、H2B、H3、H4 各两分子组成组蛋白八聚体，约 147 bp DNA 缠绕约 1.75 圈。","核小体串珠折叠成约 30 nm 螺线管，再形成环状结构域和更高层次的染色质。","常染色质较松散、转录活跃；异染色质较浓缩、转录受抑制。"],terms:[{t:"染色质",d:"DNA 与组蛋白、非组蛋白组成的复合物，是遗传信息的储存形式。"},{t:"核小体",d:"由组蛋白八聚体和约 147 bp DNA 组成的染色质基本结构单位。"}],check:{q:"核小体如何帮助 DNA 压缩？",a:"DNA 缠绕组蛋白八聚体形成 11 nm 串珠，再折叠成 30 nm 纤维，并通过环锚定等高级结构逐级压缩。"}},{no:"第三节",title:"染色质的复制与表达",pages:"195–203",outline:["染色质的复制与修复","染色质的激活与失活","染色质与基因表达调控","染色质的三维动态分布与细胞 ID"],summary:"染色质在 S 期复制、在损伤时修复，并通过组蛋白修饰、DNA 甲基化和三维折叠调控基因表达。",points:["DNA 复制从复制起点起始，双向进行；复制叉与组蛋白装配、染色质成熟耦合。","DNA 甲基化、组蛋白乙酰化/甲基化和染色质重塑改变可及性，构成表观遗传调控。","染色质形成拓扑关联结构域（TAD）和环，三维构象影响增强子—启动子通讯。"],terms:[{t:"复制起点",d:"DNA 复制起始的特定序列，染色体可含多个复制起点。"},{t:"表观遗传",d:"不改变 DNA 序列、但可遗传地影响基因表达的染色质修饰。"}],check:{q:"为什么同样的 DNA 序列可以产生不同细胞类型？",a:"不同细胞表达不同的转录因子，并建立不同的 DNA 甲基化、组蛋白修饰和染色质三维结构，使同一基因组的不同基因被选择性开启或关闭。"}},{no:"第四节",title:"染色体",pages:"203–208",outline:["染色体的形态结构","染色体的功能元件","染色体带型","特殊染色体"],summary:"染色体是分裂期高度凝缩的染色质，具有着丝粒、端粒和复制起点三个功能元件，可通过带型进行识别与核型分析。",points:["着丝粒连接动粒与纺锤体微管；端粒保护染色体末端并参与复制衰老；复制起点保证 DNA 复制。","人类体细胞有 46 条染色体（22 对常染色体 + XX/XY），核型分析用于检测数目和结构异常。","多线染色体和灯刷染色体是特殊发育阶段的巨大染色体，便于研究基因表达与染色体结构。"],terms:[{t:"着丝粒",d:"染色体上连接姐妹染色单体、组装动粒的区域。"},{t:"端粒",d:"染色体末端的重复序列与蛋白复合体，保护末端并限制复制性衰老。"}],check:{q:"染色体的三个功能元件是什么？",a:"DNA 复制起点、着丝粒和端粒；它们分别保证复制、分配和末端稳定。"}},{no:"第五节",title:"核仁与核体",pages:"208–211",outline:["核仁的结构","核仁的功能","核仁的动态周期变化","核体"],summary:"核仁是无膜结构的核内区域，围绕 rRNA 基因组织，完成 rRNA 转录、加工和核糖体亚基组装。",points:["核仁组织区（NOR）含 rRNA 基因；RNA 聚合酶 I 转录 rRNA 前体，加工后与核糖体蛋白组装。","核仁在细胞周期中动态变化：分裂期解体，分裂后重新形成。","核体是核内多种无膜小体，参与剪接、转录和应激反应的组织。"],terms:[{t:"核仁",d:"核内合成 rRNA、组装核糖体亚基的无膜结构。"},{t:"NOR",d:"含有 rRNA 基因、组织核仁形成的染色体区域。"}],check:{q:"核仁为什么没有膜却能被识别？",a:"核仁由 rRNA 基因、转录机器、rRNA、核糖体蛋白和多种核仁蛋白高度富集形成，具有不同于核基质的密度和分子组成，因此可在显微镜下识别。"}},{no:"第六节",title:"核基质",pages:"211–212",outline:["核基质"],summary:"核基质是核内除染色质、核膜和核仁外的蛋白性网络，参与染色质组织、转录、复制和 RNA 加工。",points:["核基质不是均匀溶液，而是由纤维蛋白和复合物构成的动态网络。","它与核纤层、核孔和染色质相互作用，为核内反应提供空间组织。","核基质蛋白参与基因表达调控和 DNA 复制，是核内结构研究的重要部分。"],terms:[{t:"核基质",d:"核内除染色质、核膜、核仁外的纤维蛋白网络与可溶性成分。"}],check:{q:"核基质与核纤层有什么区别？",a:"核纤层是紧贴核膜内侧的 lamin 中间丝网络；核基质是贯穿核内的更广泛蛋白网络，二者有联系但范围不同。"}}]},{id:"ch10",no:"第十章",title:"核糖体",pages:"213–223",scene:5,overview:"核糖体是把 mRNA 的遗传信息翻译成蛋白质的分子机器；原核与真核核糖体在大小、组成和 RNA 含量上有差异。",sections:[{no:"第一节",title:"核糖体的类型与结构",pages:"214–218",outline:["核糖体的基本类型与化学组成","核糖体的结构","核糖体蛋白质与 rRNA 的功能"],summary:"核糖体由大小两个亚基组成，含 rRNA 与核糖体蛋白；rRNA 不仅构建骨架，还直接参与肽键形成和翻译调控。",points:["原核核糖体为 70S（50S + 30S），真核核糖体为 80S（60S + 40S）。","核糖体有 A、P、E 三个 tRNA 结合位点，mRNA 结合位点位于小亚基。","rRNA 构成核糖体核心并催化肽键形成，核糖体蛋白多位于表面，参与组装与功能调节。"],terms:[{t:"核糖体",d:"由 rRNA 与蛋白质组成、执行蛋白质合成的核糖核蛋白复合体。"},{t:"rRNA",d:"核糖体 RNA，构成核糖体骨架并参与催化与识别。"}],check:{q:"为什么说核糖体是核酶？",a:"核糖体的催化核心由 rRNA 构成，肽键形成主要由 rRNA 催化；蛋白质更多参与结构和调节。"}},{no:"第二节",title:"多核糖体与蛋白质的合成",pages:"218–223",outline:["多核糖体","蛋白质的合成","核糖体与 RNA 世界"],summary:"多个核糖体可同时翻译同一条 mRNA 形成多核糖体；翻译分为起始、延伸和终止，需要 tRNA、起始因子和能量。",points:["起始阶段小亚基、起始 tRNA 与 mRNA 组装，识别起始密码子；延伸阶段按密码子—反密码子配对添加氨基酸。","终止密码子由释放因子识别，肽链释放，核糖体解体并可重复使用。","多核糖体能提高同一条 mRNA 的翻译效率；rRNA 的催化与信息识别支持“RNA 世界”假说。"],terms:[{t:"多核糖体",d:"同一条 mRNA 上多个核糖体同时翻译形成的复合体。"},{t:"核酶",d:"具有催化活性的 RNA 分子。"}],check:{q:"多核糖体如何提高蛋白质合成效率？",a:"多个核糖体同时结合同一条 mRNA，从不同位置并行翻译，显著提高单位时间内合成的蛋白量。"}}]},{id:"ch11",no:"第十一章",title:"细胞信号转导",pages:"224–260",scene:1,overview:"细胞通过信号分子、受体和胞内信号网络感知环境并作出反应；信号转导具有特异性、放大性和网络整合性。",sections:[{no:"第一节",title:"细胞通信与信号转导",pages:"224–233",outline:["细胞通信","细胞的信号分子与受体","信号转导系统及其特性"],summary:"细胞通信包括旁分泌、自分泌、内分泌和接触依赖等方式；受体把胞外信号转换为胞内第二信使和激酶级联。",points:["信号分子可为激素、生长因子、神经递质、气体分子或膜结合配体；受体包括 G 蛋白偶联受体、酶联受体和核受体。","信号转导具有特异性、放大性、适应性和网络整合性。","受体激活后常通过第二信使（cAMP、Ca²⁺、IP3、DAG）和蛋白磷酸化级联传递信号。"],terms:[{t:"受体",d:"特异性识别信号分子并将其转换为胞内信号的蛋白。"},{t:"第二信使",d:"受体激活后在细胞内生成、放大并传递信号的小分子。"}],check:{q:"为什么信号转导需要“放大”和“终止”两个环节？",a:"放大使少量配体产生显著细胞反应；终止（受体脱敏、磷酸酶、第二信使降解）保证信号有时限，避免持续激活。"}},{no:"第二节",title:"G 蛋白偶联受体及其介导的信号转导",pages:"233–244",outline:["G 蛋白偶联受体的结构与作用机制","G 蛋白偶联受体所介导的细胞信号通路"],summary:"GPCR 是七次跨膜受体，激活异三聚体 G 蛋白；不同 G 蛋白调节腺苷酸环化酶、磷脂酶 C 或离子通道。",points:["配体结合 GPCR 后，受体作为 GEF 促进 Gα 释放 GDP、结合 GTP，Gα 与 Gβγ 分离并激活下游效应器。","Gs 激活腺苷酸环化酶，提高 cAMP、激活 PKA；Gi 抑制腺苷酸环化酶；Gq 激活 PLC，产生 IP3 与 DAG，升高胞质 Ca²⁺。","GTP 水解使 Gα 失活并重新结合 Gβγ，信号终止。"],terms:[{t:"GPCR",d:"七次跨膜、偶联异三聚体 G 蛋白的受体家族。"},{t:"G 蛋白",d:"由 α、β、γ 亚基组成、结合 GTP/GDP 的分子开关。"}],check:{q:"G 蛋白如何充当分子开关？",a:"Gα 结合 GTP 时激活，结合 GDP 时失活；受体促进 GDP→GTP 交换，Gα 内在 GTP 酶活性使信号自动终止。"}},{no:"第三节",title:"介导并调控细胞基因表达的受体及其信号通路",pages:"244–257",outline:["酶联受体及其介导的细胞信号转导通路","其他调控基因表达的细胞表面受体及其介导的信号转导通路"],summary:"酶联受体（如 RTK）和多种发育信号通路通过激酶级联、转录因子入核，改变基因表达程序。",points:["RTK 配体结合导致受体二聚化、自磷酸化，招募 GRB2/SOS，激活 Ras-MAPK 级联，调控增殖与分化。","JAK-STAT、TGF-β/Smad、Wnt/β-catenin、Hedgehog、Notch 等通路把胞外信号转化为转录调控。","核受体可直接结合脂溶性配体并作为转录因子；信号最终汇聚到基因表达和细胞行为。"],terms:[{t:"RTK",d:"受体酪氨酸激酶，配体结合后自磷酸化并启动胞内信号级联。"},{t:"MAPK",d:"丝裂原活化蛋白激酶级联，调控增殖、分化和应激反应。"}],check:{q:"RTK 激活 Ras 的基本步骤是什么？",a:"配体诱导 RTK 二聚化与自磷酸化，磷酸酪氨酸招募 GRB2-SOS；SOS 促进 Ras 释放 GDP、结合 GTP，Ras 激活 Raf-MEK-ERK 级联。"}},{no:"第四节",title:"细胞信号转导的整合与控制",pages:"257–260",outline:["细胞对信号的应答反应具有发散性或收敛性特征","蛋白激酶的网络整合信息","信号的控制：受体的脱敏与下调"],summary:"信号通路不是线性管道，而是发散、收敛和交叉调控的网络；受体脱敏、内吞和降解控制信号强度与持续时间。",points:["一个受体可激活多条通路（发散），多条通路也可汇聚到同一效应器（收敛）。","蛋白激酶和磷酸酶网络通过正负反馈、支架蛋白和亚细胞定位整合信号。","受体磷酸化、抑制蛋白结合、内吞和降解使受体脱敏或下调，避免过度激活。"],terms:[{t:"信号发散",d:"一个信号或受体激活多条下游通路的现象。"},{t:"受体脱敏",d:"受体在持续刺激下反应性下降的过程。"}],check:{q:"受体脱敏和受体下调有什么区别？",a:"脱敏是受体功能在短期内被抑制（如磷酸化、抑制蛋白结合），受体数量未必减少；下调通常指受体内吞和降解导致数量下降。"}}]},{id:"ch12",no:"第十二章",title:"细胞周期与细胞分裂",pages:"261–285",scene:6,overview:"细胞周期按 G1→S→G2→M 有序推进，并由检验点监控；有丝分裂和减数分裂通过纺锤体与黏连蛋白完成染色体分配。",sections:[{no:"第一节",title:"细胞周期",pages:"261–269",outline:["细胞周期概述","细胞周期中各不同时相及其主要事件","细胞周期同步化","特殊的细胞周期"],summary:"细胞周期分为 G1、S、G2、M 四期；S 期完成 DNA 复制，G2/M 检验点决定是否进入分裂。",points:["G1 期细胞生长并准备复制；S 期 DNA 复制和组蛋白合成；G2 期检查复制完整性；M 期完成核分裂与胞质分裂。","G1/S、G2/M 和纺锤体组装检验点（SAC）监控关键事件。","细胞周期同步化和特殊细胞周期（如早期胚胎、休眠细胞）是研究周期调控的重要体系。"],terms:[{t:"细胞周期",d:"细胞从一次分裂结束到下一次分裂结束所经历的全过程。"},{t:"检验点",d:"监控关键事件是否完成、决定细胞周期是否继续的控制点。"}],check:{q:"DNA 复制发生在哪个时相？",a:"S 期；M 期只负责把已复制的染色体分配到子细胞。"}},{no:"第二节",title:"细胞分裂",pages:"269–285",outline:["有丝分裂","减数分裂"],summary:"有丝分裂通过前期凝缩、前中期捕获、中期排列、后期分离和末期重建完成染色体分配；减数分裂增加同源重组和两次分裂。",points:["前期由凝缩蛋白促进染色体凝缩；前中期核膜解体、动粒被微管捕获；中期染色体排列在赤道面。","SAC 监控动粒连接，全部正确连接后 APC/C 激活、separase 切割黏连蛋白，姐妹染色单体分离（后期 A/B）。","末期核膜重建、胞质分裂由肌动蛋白—肌球蛋白收缩环完成；减数分裂发生同源重组并有两次连续分裂。"],terms:[{t:"有丝分裂",d:"产生两个遗传物质相同的子细胞的核分裂过程。"},{t:"减数分裂",d:"发生一次 DNA 复制、两次连续分裂，产生单倍体细胞的特殊分裂。"}],check:{q:"为什么 SAC 失效会导致非整倍体？",a:"SAC 失效时未正确连接的染色体可能提前分离，子细胞获得错误数量的染色体，形成非整倍体。"}}]},{id:"ch13",no:"第十三章",title:"细胞增殖调控与癌细胞",pages:"287–306",scene:6,overview:"细胞增殖受 CDK-cyclin、检验点和信号网络严格控制；癌细胞突破这些限制，获得持续增殖、侵袭和转移能力。",sections:[{no:"第一节",title:"细胞增殖调控",pages:"287–298",outline:["MPF 的发现及其作用","p34cdc2 激酶的发现及其与 MPF 的关系","周期蛋白","CDK 和 CDK 抑制因子","细胞周期运转调控","其他因素在细胞周期调控中的作用"],summary:"MPF 由 CDK1 与 cyclin B 组成，驱动 G2/M 转换；不同 cyclin-CDK 组合和 CKI 精确控制各时相。",points:["CDK1-cyclin B（MPF）激活后磷酸化凝缩蛋白、核纤层蛋白等，推动染色体凝缩和核膜解体。","cyclin 的合成与降解决定 CDK 活性；CKI 抑制 CDK，检验点通过磷酸化调控 CDK 活性。","APC/C 泛素化 cyclin B 和 securin，使 CDK 失活、separase 释放，推动后期和周期退出。"],terms:[{t:"MPF",d:"CDK1 与 cyclin B 组成的促成熟/促分裂因子。"},{t:"CKI",d:"CDK 抑制因子，负调控细胞周期推进。"}],check:{q:"为什么 cyclin 必须被降解，细胞才能退出 M 期？",a:"cyclin B 降解使 CDK1 失活，染色体去凝缩、核膜重建和胞质分裂才能完成；否则细胞会停滞在有丝分裂状态。"}},{no:"第二节",title:"癌细胞",pages:"298–306",outline:["癌细胞的基本特征","癌基因与抑癌基因","肿瘤的发生是基因突变逐渐积累的结果","肿瘤干细胞","肿瘤的治疗"],summary:"癌细胞具有持续增殖、逃避生长抑制、抵抗凋亡、侵袭转移和基因组不稳定等特征，通常源于多步基因突变积累。",points:["癌基因功能获得性突变促进增殖；抑癌基因功能缺失解除生长抑制和凋亡。","肿瘤发生是多步突变积累的结果，涉及增殖、凋亡、DNA 修复、血管生成和免疫逃逸。","肿瘤干细胞假说认为部分细胞具有自我更新和分化能力；靶向治疗、免疫治疗和联合治疗是重要方向。"],terms:[{t:"癌基因",d:"促进细胞增殖或存活的基因，其激活可驱动肿瘤发生。"},{t:"抑癌基因",d:"正常情况下抑制增殖或促进凋亡、修复的基因，功能缺失易致癌。"}],check:{q:"为什么肿瘤通常需要多个基因突变才能形成？",a:"细胞有多重安全机制（增殖抑制、凋亡、DNA 修复、免疫监控），单一突变通常不足以突破全部限制；多步突变逐步积累才形成恶性表型。"}}]},{id:"ch14",no:"第十四章",title:"细胞分化与干细胞",pages:"307–322",scene:4,overview:"细胞分化是基因选择性表达产生特化细胞的过程；干细胞通过自我更新和多向分化维持组织修复与发育。",sections:[{no:"第一节",title:"细胞分化",pages:"308–313",outline:["细胞分化的基本概念","影响细胞分化的因素"],summary:"分化细胞形态、结构和功能特化，但通常保留完整基因组；转录因子、信号和表观遗传共同决定分化方向。",points:["细胞分化是基因选择性表达的结果，分化细胞核仍具有发育全能性（如植物细胞、克隆动物）。","细胞质决定子、诱导信号、位置信息和表观遗传修饰影响分化方向。","转分化/去分化是分化状态的可塑性表现，在再生和疾病中具有重要意义。"],terms:[{t:"细胞分化",d:"细胞在形态、结构和功能上产生稳定差异的过程。"},{t:"表观遗传",d:"不改变 DNA 序列而改变基因表达状态的染色质修饰。"}],check:{q:"为什么分化细胞通常仍含完整基因组？",a:"分化主要由基因选择性表达和染色质状态决定，DNA 序列通常不变；核移植实验也证明分化核可被重编程。"}},{no:"第二节",title:"干细胞",pages:"313–322",outline:["干细胞概念及其分类","胚胎干细胞","成体干细胞","细胞命运重编程与诱导性多能干细胞","谱系重编程","干细胞应用"],summary:"干细胞具有自我更新和多向分化能力；胚胎干细胞、成体干细胞和 iPSC 在再生医学与疾病建模中各有优势与限制。",points:["按发育潜能分为全能、多能、多能和单能干细胞；按来源分为胚胎干细胞和成体干细胞。","胚胎干细胞来自囊胚内细胞团，可分化成三个胚层；成体干细胞存在于多种组织，负责日常修复。","iPSC 通过导入重编程因子把体细胞转为多能状态；谱系重编程直接转为目标细胞类型，避免多能阶段。"],terms:[{t:"干细胞",d:"具有自我更新和分化潜能、能产生多种细胞的未分化细胞。"},{t:"iPSC",d:"诱导性多能干细胞，由体细胞重编程获得的多能细胞。"}],check:{q:"胚胎干细胞与 iPSC 的主要差别是什么？",a:"来源不同：ESC 来自胚胎内细胞团，iPSC 由体细胞重编程获得；iPSC 避免了胚胎来源的伦理问题，但需关注重编程完整性和致瘤性。"}}]},{id:"ch15",no:"第十五章",title:"细胞衰老与细胞程序性死亡",pages:"323–338",scene:0,overview:"细胞衰老是不可逆的增殖停滞；程序性死亡（尤其凋亡）是受基因调控的主动清除过程，对发育和组织稳态至关重要。",sections:[{no:"第一节",title:"细胞衰老",pages:"323–327",outline:["细胞衰老的概念","细胞复制衰老的特征","细胞复制衰老的机制","细胞衰老与个体衰老"],summary:"复制性衰老由端粒缩短、DNA 损伤反应和细胞周期抑制因子积累驱动；衰老细胞可分泌 SASP 影响组织微环境。",points:["端粒随复制缩短，触发 DNA 损伤反应，p53/p21 和 p16/Rb 通路使细胞周期停滞。","衰老细胞形态变大、增殖停止但仍存活，常出现 SA-β-gal 阳性和 SASP。","SASP 可招募免疫细胞清除衰老细胞，但长期积累会促进慢性炎症和个体衰老。"],terms:[{t:"复制性衰老",d:"细胞因端粒缩短和 DNA 损伤反应而永久退出细胞周期。"},{t:"SASP",d:"衰老相关分泌表型，衰老细胞分泌的炎症因子和基质酶。"}],check:{q:"为什么端粒缩短会触发细胞衰老？",a:"端粒过短会被识别为 DNA 双链断裂，激活 p53/p21 等通路，使细胞周期停滞；这是防止染色体不稳定的一种保护机制。"}},{no:"第二节",title:"细胞程序性死亡",pages:"327–338",outline:["多种形式的细胞死亡及其生物学意义","细胞凋亡的过程及分子机制","细胞程序性坏死的分子机制","植物细胞程序性死亡的分子机制"],summary:"凋亡具有细胞皱缩、染色质凝集、凋亡小体形成等特征，依赖 caspase 级联；程序性坏死是受调控的坏死样死亡。",points:["凋亡分为内源性（线粒体）和外源性（死亡受体）通路，caspase-8/9 激活执行者 caspase-3/7。","Bcl-2 家族调控线粒体外膜通透性；cytochrome c 释放促进凋亡体形成和 caspase 激活。","凋亡不引发炎症，而坏死/程序性坏死常伴随膜破裂和炎症；植物也存在程序性死亡。"],terms:[{t:"细胞凋亡",d:"受基因调控、不引起炎症的程序性细胞死亡。"},{t:"caspase",d:"半胱氨酸蛋白酶家族，执行凋亡的级联反应。"}],check:{q:"凋亡与坏死在形态和炎症反应上有什么不同？",a:"凋亡细胞皱缩、染色质凝集、形成凋亡小体，被吞噬后通常不引发炎症；坏死细胞肿胀、膜破裂、内容物释放，常引起炎症。"}}]},{id:"ch16",no:"第十六章",title:"细胞的社会联系",pages:"339–358",scene:1,overview:"多细胞生物通过细胞连接、细胞黏着分子和细胞外基质形成组织；这些结构既提供机械连接，也传递信号。",sections:[{no:"第一节",title:"细胞连接",pages:"339–345",outline:["封闭连接","锚定连接","通信连接"],summary:"细胞连接分为封闭连接、锚定连接和通信连接，分别控制物质通透、提供机械连接和实现细胞间通讯。",points:["紧密连接封闭细胞间隙、限制物质旁路扩散，并隔离顶端与基底膜区域。","锚定连接包括黏着带、桥粒和半桥粒，通过细胞骨架把相邻细胞或细胞与基质连接起来。","间隙连接由连接蛋白构成，允许离子和小分子在细胞间直接传递，协调组织反应。"],terms:[{t:"紧密连接",d:"封闭相邻细胞间隙、限制旁路扩散的细胞连接。"},{t:"间隙连接",d:"由连接蛋白构成的通道，允许小分子在细胞间直接交换。"}],check:{q:"桥粒和半桥粒在连接对象上有什么不同？",a:"桥粒连接相邻两个细胞的中间丝网络；半桥粒连接上皮细胞与基底膜，一侧是细胞中间丝，另一侧是细胞外基质。"}},{no:"第二节",title:"细胞黏着及其分子基础",pages:"345–350",outline:["钙黏蛋白","选择素","免疫球蛋白超家族","整联蛋白"],summary:"细胞黏着分子通过同亲或异亲结合介导细胞识别、组织构建和免疫细胞迁移；不同家族分工不同。",points:["钙黏蛋白依赖 Ca²⁺ 介导同亲性黏着，是组织形成和上皮完整性的核心。","选择素识别糖配体，参与白细胞滚动和炎症募集；免疫球蛋白超家族成员参与多种细胞识别。","整联蛋白介导细胞与细胞外基质的黏着，并连接细胞骨架与信号通路。"],terms:[{t:"钙黏蛋白",d:"Ca²⁺ 依赖的细胞—细胞黏着分子，介导同亲性结合。"},{t:"整联蛋白",d:"介导细胞与细胞外基质黏着、并传递胞内外信号的受体家族。"}],check:{q:"为什么选择素适合介导白细胞在血管内皮的滚动？",a:"选择素与糖配体的结合快速、低亲和力且可逆，适合在血流中形成短暂黏附与滚动，随后由整联蛋白介导稳定黏附。"}},{no:"第三节",title:"细胞外基质",pages:"350–358",outline:["胶原","弹性蛋白","糖胺聚糖和蛋白聚糖","纤连蛋白和层粘连蛋白","基膜与细胞外被","植物细胞壁"],summary:"细胞外基质由胶原、弹性蛋白、蛋白聚糖和黏着糖蛋白组成，提供机械支撑、组织分隔和信号调控。",points:["胶原是含量最丰富的结构蛋白，提供抗拉强度；弹性蛋白赋予组织弹性。","糖胺聚糖/蛋白聚糖高度水合，形成凝胶状基质并调节生长因子；纤连蛋白和层粘连蛋白介导细胞黏着。","基膜是特化的细胞外基质，支撑上皮并参与信号；植物细胞壁以纤维素为主，提供支持和形态。"],terms:[{t:"胶原",d:"细胞外基质中含量最丰富的纤维状结构蛋白，提供抗拉强度。"},{t:"层粘连蛋白",d:"基膜的主要糖蛋白，介导细胞与基质的黏着和信号。"}],check:{q:"细胞外基质只提供机械支撑吗？",a:"不只。它还能结合并储存生长因子、调节细胞黏着和信号、影响细胞增殖、分化、迁移和存活。"}}]}],ca=[...Ax,...Tx];ca.reduce((i,e)=>i+e.sections.length,0);const wh={id:"transport-lesson-v1",version:2,title:Yn.title,course:"cell-biology",lessonId:"transport",steps:[{id:"recognize",label:"认识结构",kind:"inspect",requirements:Yn.structures.map(i=>({type:"structure.selected",match:{id:i.id}}))},{id:"mechanism",label:"观察机制",kind:"observe",requirements:Yn.mechanism.steps.map((i,e)=>({type:"mechanism.step",match:{index:e}}))},{id:"explore",label:"动手探索",kind:"experiment",requirements:[{type:"experiment.prediction",match:{taskId:Yn.experiment.taskId}},{type:"experiment.run",match:{taskId:Yn.experiment.taskId,...Yn.experiment.targetConditions}}]},{id:"exercise",label:"场景练习",kind:"practice",requirements:[{type:"exercise.answer",match:{exercise:"identify",correct:!0}},{type:"exercise.answer",match:{exercise:"ordering",correct:!0}},{type:"exercise.answer",match:{exercise:"analysis",correct:!0}}]}]},Ah=2;function Jn(i){return i!==null&&typeof i=="object"&&Object.getPrototypeOf(i)===Object.prototype}function Qn(i,e=new Set){if(i===null||typeof i=="string"||typeof i=="boolean"||typeof i=="number"&&Number.isFinite(i))return i;if(!Array.isArray(i)&&!Jn(i)||e.has(i))throw new TypeError("Course data must contain only finite, acyclic JSON values");e.add(i);const t=Array.isArray(i)?Array.from(i,n=>Qn(n,e)):Object.fromEntries(Object.entries(i).map(([n,s])=>[n,Qn(s,e)]));return e.delete(i),t}function jn(i){return i&&typeof i=="object"&&(Object.values(i).forEach(jn),Object.freeze(i)),i}function Th(i,e){return!e||Object.keys(e).every(t=>i.payload[t]===e[t])}function Gi(i){return typeof i=="string"&&i.trim().length>0}function Bl(i){return typeof i=="number"&&Number.isFinite(i)&&i>=0}function Rx(i){if(!Jn(i)||!Gi(i.id)||!Array.isArray(i.steps)||!i.steps.length)throw new TypeError("CourseEngine requires a flow id and at least one step");if(i.version!==void 0&&!Gi(i.version)&&!(Number.isSafeInteger(i.version)&&i.version>0))throw new TypeError("Flow version must be a positive integer or nonempty string");const e=new Set;i.steps.forEach((t,n)=>{if(!Jn(t)||!Gi(t.id)||e.has(t.id))throw new TypeError(`Step ${n} requires a unique id`);if(e.add(t.id),t.requirements!==void 0&&!Array.isArray(t.requirements))throw new TypeError(`Step ${t.id} requirements must be an array`);for(const s of t.requirements||[])if(!Jn(s)||!Gi(s.type)||s.match!==void 0&&(!Jn(s.match)||Object.values(s.match).some(r=>r!==null&&typeof r=="object")))throw new TypeError(`Step ${t.id} has an invalid requirement`)})}class ua{#r;#e=0;#t=[];#n=!1;#l=new Set;#c=new Set;#o=0;#i=1;#a;constructor(e,t={}){const n=Qn(e);if(Rx(n),this.#r=jn(n),this.#a=t.startedAt??Date.now(),!Bl(this.#a))throw new TypeError("Invalid course start time")}get flow(){return this.#r}get steps(){return this.#r.steps}get stepIndex(){return this.#e}get currentStep(){return this.steps[this.#e]}get events(){return Object.freeze([...this.#t])}get courseComplete(){return this.#n}get sequence(){return this.#o}get attempt(){return this.#i}get startedAt(){return this.#a}get completed(){return new Set(this.steps.filter((e,t)=>this.isStepComplete(t)).map(e=>e.id))}get progress(){const e=this.completed.size;return{stepIndex:this.#e,stepNumber:this.#e+1,total:this.steps.length,completedSteps:e,currentStepComplete:this.isStepComplete(),canAdvance:this.canAdvance(),courseComplete:this.#n,percent:Math.round(e/this.steps.length*100)}}isStepComplete(e=this.#e){if(!Number.isInteger(e))return!1;const t=this.steps[e];return t?(t.requirements||[]).every(n=>this.#t.some(s=>s.active&&s.attempt===this.#i&&s.stepId===t.id&&s.type===n.type&&Th(s,n.match))):!1}canComplete(){return this.steps.every((e,t)=>this.isStepComplete(t))}canAdvance(){return this.#e===this.steps.length-1?this.canComplete():this.isStepComplete()}advance(){return this.canAdvance()?(this.#e===this.steps.length-1?this.#n||(this.#n=!0,this.#s({type:"course.completed",stepIndex:this.#e})):(this.#e+=1,this.#s({type:"step.advanced",stepIndex:this.#e})),!0):!1}goTo(e){return!Number.isInteger(e)||e<0||e>=this.steps.length?!1:(e===this.#e||(this.#e=e,this.#s({type:"step.changed",stepIndex:e})),!0)}dispatch(e,t={}){if(!Gi(e)||!Jn(t))throw new TypeError("An event requires a type and object payload");const n=Qn(t),s=jn({type:e,payload:n,sequence:++this.#o,ts:Date.now(),stepId:this.currentStep.id,attempt:this.#i,active:!0});return this.#t.push(s),this.#s({type:"course.event",event:s}),this.#s({type:"step.updated",stepIndex:this.#e,stepComplete:this.isStepComplete()}),jn(Qn(s))}revoke(e,t){if(!Gi(e)||t!==void 0&&!Jn(t))throw new TypeError("Revocation requires a type and optional object match");const n=t===void 0?void 0:Qn(t);let s=!1;return this.#t=this.#t.map(r=>!r.active||r.attempt!==this.#i||r.stepId!==this.currentStep.id||r.type!==e||!Th(r,n)?r:(s=!0,jn({...r,active:!1}))),s?(this.canComplete()||(this.#n=!1),this.#s({type:"course.event.revoked",eventType:e,match:n||null}),this.#s({type:"step.updated",stepIndex:this.#e,stepComplete:this.isStepComplete()}),!0):!1}subscribe(e){return typeof e!="function"?()=>{}:(this.#l.add(e),()=>this.#l.delete(e))}getTutorContext(){const e=this.currentStep;return jn({schemaVersion:1,flowId:this.#r.id,flowVersion:this.#r.version??1,currentStep:{id:e.id,label:typeof e.label=="string"?e.label:"",kind:typeof e.kind=="string"?e.kind:""},progress:{stepNumber:this.#e+1,total:this.steps.length,completedSteps:this.completed.size,currentStepComplete:this.isStepComplete(),courseComplete:this.#n}})}getTutorObserver(){return Object.freeze(Object.assign(Object.create(null),{getTutorContext:()=>this.getTutorContext(),subscribe:e=>{if(typeof e!="function")return()=>{};const t=n=>e(n);return this.#c.add(t),()=>this.#c.delete(t)}}))}#s(e){if(this.#c.size&&e.type!=="course.event"&&e.type!=="course.event.revoked"){const s=this.getTutorContext();for(const r of[...this.#c])try{Promise.resolve(r(s)).catch(()=>{})}catch{}}if(!this.#l.size)return;const t=jn(Qn({...e,attempt:this.#i})),n=jn({...this.getSnapshot(),progress:this.progress,currentStep:Qn(this.currentStep)});for(const s of[...this.#l])try{s(t,n)}catch{}}getSnapshot(){return Qn({version:Ah,flowId:this.#r.id,flowVersion:this.#r.version??1,stepIndex:this.#e,completed:[...this.completed],courseComplete:this.#n,events:this.#t,sequence:this.#o,attempt:this.#i,startedAt:this.#a})}static fromSnapshot(e,t){const n=Qn(t),s=new ua(e),r=()=>{throw new TypeError("Invalid course snapshot")};if(!Jn(n)||n.version!==Ah||n.flowId!==s.flow.id||n.flowVersion!==(s.flow.version??1))throw new Error("Snapshot does not belong to this course flow/version");(!Number.isInteger(n.stepIndex)||n.stepIndex<0||n.stepIndex>=s.steps.length||!Number.isSafeInteger(n.attempt)||n.attempt<1||!Number.isSafeInteger(n.sequence)||n.sequence<0||!Bl(n.startedAt)||typeof n.courseComplete!="boolean"||!Array.isArray(n.completed)||!Array.isArray(n.events))&&r();const a=new Set(s.steps.map(h=>h.id));let o=0,l=1;for(const h of n.events)(!Jn(h)||!Gi(h.type)||!Jn(h.payload)||!a.has(h.stepId)||!Bl(h.ts)||!Number.isSafeInteger(h.sequence)||h.sequence!==o+1||!Number.isSafeInteger(h.attempt)||h.attempt<l||h.attempt>n.attempt||typeof h.active!="boolean"||h.attempt<n.attempt&&h.active)&&r(),o=h.sequence,l=h.attempt;n.sequence!==o&&r(),s.#e=n.stepIndex,s.#i=n.attempt,s.#o=n.sequence,s.#a=n.startedAt,s.#t=n.events.map(jn);const c=[...s.completed];return(n.completed.length!==c.length||n.completed.some((h,m)=>h!==c[m])||n.courseComplete&&!s.canComplete())&&r(),s.#n=n.courseComplete,s}reset({discardHistory:e=!1}={}){this.#t=e?[]:this.#t.map(t=>t.active?jn({...t,active:!1}):t),this.#i=e?1:this.#i+1,e&&(this.#o=0),this.#e=0,this.#n=!1,this.#a=Date.now(),this.#s({type:"course.reset",stepIndex:0})}}function Rh({lesson:i,flow:e,runExperiment:t,validateConditions:n,storageKey:s,resultKeys:r}){const l=i.structures.map(({id:b})=>b),c=i.experiment.predictionOptions.map(({id:b})=>b),h=i.exercises[1].steps.map(({id:b})=>b),m=(b,R)=>JSON.stringify(b)===JSON.stringify(R),u=b=>Array.isArray(b)&&b.length<=h.length&&new Set(b).size===b.length&&b.every(R=>h.includes(R)),f=Object.keys(i.experiment.initialConditions),g=b=>Object.fromEntries(f.map(R=>[R,b?.[R]])),x=b=>b!==null&&typeof b=="object"&&!Array.isArray(b)&&n(g(b)),d=b=>{if(!b)throw new Error("Incompatible lesson progress")};function p(b){const R=b.payload;if(b.type==="structure.selected")d(b.stepId==="recognize"&&l.includes(R.id));else if(b.type==="mechanism.step")d(b.stepId==="mechanism"&&Number.isInteger(R.index)&&i.mechanism.steps[R.index]?.id===R.id);else if(b.type==="experiment.prediction")d(b.stepId==="explore"&&c.includes(R.id)&&R.taskId===i.experiment.taskId&&x(R.conditions)&&m(g(R.conditions),g(i.experiment.targetConditions)));else if(b.type==="experiment.run"){d(b.stepId==="explore"&&x(R)&&R.taskId===i.experiment.taskId&&c.includes(R.prediction));const v=t(g(R),R.prediction);d(r.every(S=>R[S]===v[S]))}else b.type==="exercise.answer"?(d(b.stepId==="exercise"),R.exercise==="identify"?d(l.includes(R.picked)&&R.correct===(R.picked===i.exercises[0].answer)):R.exercise==="ordering"?d(u(R.answer)&&R.answer.length===h.length&&R.correct===m(R.answer,i.exercises[1].answer)):R.exercise==="analysis"?d(i.exercises[2].options.some(({id:v})=>v===R.answer)&&R.correct===(R.answer===i.exercises[2].answer)):d(!1)):d(!1)}function M(b,R,v){return{version:1,course:b.getSnapshot(),view:{selected:R.selected,mechIndex:R.mechIndex,mechSpeed:v,exp:g(R.exp),order:[...R.order]}}}function y(b){d(typeof b=="string"&&b.length<=2e6);const R=JSON.parse(b);d(R?.version===1&&R.course?.events?.length<=1e4);const v=ua.fromSnapshot(e,R.course);v.events.forEach(p);const S=R.view;d(S&&x(S.exp)&&u(S.order)&&["normal","slow"].includes(S.mechSpeed)&&Number.isInteger(S.mechIndex)&&S.mechIndex>=0&&S.mechIndex<i.mechanism.steps.length);const E=v.events.filter(k=>k.active&&k.attempt===v.attempt),C=E.filter(k=>["experiment.prediction","experiment.run","exercise.answer"].includes(k.type)).map(k=>k.type+":"+(k.type==="exercise.answer"?k.payload.exercise:""));d(new Set(C).size===C.length);const D=(k,z)=>E.findLast(Q=>Q.type===k&&(!z||Q.payload.exercise===z))?.payload,T=new Set(E.filter(k=>k.type==="structure.selected").map(k=>k.payload.id));d(S.selected===null||T.has(S.selected)),d(S.mechIndex===0||E.some(k=>k.type==="mechanism.step"&&k.payload.index===S.mechIndex));const I=D("experiment.prediction")?.id??null,P=D("experiment.run");P&&d(P.prediction===I&&m(g(P),g(S.exp)));const F=D("exercise.answer","identify"),H=D("exercise.answer","ordering"),U=D("exercise.answer","analysis");H&&d(m(H.answer,S.order));const B=k=>k?k.correct?"ok":"bad":null;return{course:v,mechSpeed:S.mechSpeed,state:{stage:v.stepIndex,picked:T,selected:S.selected,mechIndex:S.mechIndex,prediction:I,exp:g(S.exp),expResult:P?t(g(P),P.prediction):null,identifyPicked:F?.picked??null,identifyResult:B(F),order:[...S.order],orderFeedback:B(H),analysisChoice:U?.answer??null,analysisResult:B(U)}}}function _(b){const R=b.events.filter(v=>v.type==="experiment.run");return R.slice(-20).map((v,S)=>({number:Math.max(0,R.length-20)+S+1,sequence:v.sequence,attempt:v.attempt,...g(v.payload),prediction:v.payload.prediction,...t(g(v.payload),v.payload.prediction)}))}function w(b=()=>globalThis.localStorage){let R=null,v=!1,S="进度自动保存在当前浏览器，不上传。";const E=()=>{const C=b();if(!C)throw new Error("Storage unavailable");return C};return{get message(){return S},load(){try{R=E().getItem(s)}catch{return S="浏览器无法读取本地记录；本次仍可学习，刷新可能丢失进度。",null}if(R===null)return null;try{const C=y(R);return S="已恢复上次进度。继续操作会自动保存到当前浏览器，不上传。",C}catch{return v=!0,S="旧存档版本不兼容或内容损坏，已保留原记录。本次可学习；清除本课记录后才能重新保存。",null}},save(C){if(v)return!1;try{const D=E();if(D.getItem(s)!==R)return v=!0,S="另一页面已更改本课记录，已暂停保存。请刷新继续，或清除本课记录后重新开始。",!1;d(C?.version===1&&C.course?.flowId===e.id&&C.course.flowVersion===(e.version??1));const T=JSON.stringify(C);if(T.length>2e6||C.course.events.length>1e4)throw new Error("Record too large");return T!==R&&D.setItem(s,T),R=T,S="已保存到当前浏览器，可刷新后继续；不上传学习记录。",!0}catch{return S="保存失败（存储不可用或空间不足）。当前仍可学习，最新进度可能无法在刷新后恢复。",!1}},clear(){try{return E().removeItem(s),R=null,v=!1,S="已清除本课记录。后续学习将从新一轮重新保存。",!0}catch{return S="无法删除本课记录，当前进度未重置。请检查浏览器存储设置后重试。",!1}}}}return{makeProgress:M,restoreProgress:y,createStore:w,getExperimentRecords:_,storageKey:s}}function Ch(i){if(!i||!["atp","gradient"].every(e=>Number.isFinite(i[e])&&i[e]>=0&&i[e]<=100)||typeof i.inhibitor!="boolean")throw new TypeError("Invalid experiment conditions");return i.inhibitor?0:Math.round(i.atp*(.45+.55*i.gradient/100))}function kl(i,e){const t=Yn.experiment,n=Ch(i);if(!t.predictionOptions.some(r=>r.id===e))throw new TypeError("Choose a prediction before running the experiment");const s=Object.entries(t.targetConditions).every(([r,a])=>i[r]===a);return{rate:n,conditionsMet:s,predictionCorrect:s?e===t.correctPrediction:null}}const zl=Rh({lesson:Yn,flow:wh,runExperiment:kl,validateConditions:i=>["atp","gradient"].every(e=>Number.isFinite(i[e])&&i[e]>=0&&i[e]<=100&&i[e]%5===0)&&typeof i.inhibitor=="boolean",storageKey:"cell-atlas.lesson.transport.progress",resultKeys:["rate"]}),Cx=zl.makeProgress,Px=zl.createStore,Ix=zl.getExperimentRecords,Ph={frap:[["选对照","选「初始对照」，记下可移动比例 80%、交换速度 100% 时的恢复平台。"],["只改比例","把可移动比例调到 40%，交换速度保持 100%，点「运行新实验」。"],["读平台","在「荧光强度」下对比两条曲线。分别读出长期平台和 t = 30 的值。"],["比快慢","切到「自身恢复百分比」，比较两条曲线的半恢复时间。平台降低时，恢复一定变慢吗？"]],transport:[["做预测","进入「动手探索」，先预测 ATP 耗尽时钠钾泵的相对速率会怎样变化。"],["测对照","把 Na⁺ 梯度设为 60%，不加抑制剂。将 ATP 调到 100%，点「运行模拟」。"],["撤去 ATP","只把 ATP 调到 0%，再次点「运行模拟」，观察泵的状态。"],["比速率","在「实验对照记录」中比较两次相对速率。梯度没变，为什么泵的状态变了？"]],osmosis:[["看起点","将外液设为 300 mOsm/kg。观察初始虚线和表示平衡体积的实线是否重合。"],["看低渗","将外液降到 200，点「将当前值设为对照」。看净水流箭头指向哪边。"],["换高渗","将外液调到 400。对照两幅图，看箭头和实线轮廓怎样变化。"],["读体积","比较两次平衡体积与初始体积的比值。哪次大于 1，哪次小于 1？"]],"fret-lab":[["设基准","把供受体距离调到 5 nm，点「将当前值设为对照」，记录转移效率。"],["拉远","将距离增至 6 nm，观察两个标记之间的间隔和金色效率条。"],["算差值","用对照效率减去当前效率。距离只增加 1 nm，效率降了几个百分点？"],["拉回验证","回到 5 nm，核对效率能否恢复到对照值。再试试比 5 nm 更近的距离。"]],mitosis:[["定起点","把亲代染色体数设为 4 条，从前期开始，找出凝缩的染色体。"],["认中期","点「下一期」，找出在赤道板排列的染色体，点「将当前值设为对照」。"],["看分离","再点「下一期」，追踪姐妹染色单体向两极移动。按着丝粒数一数整个细胞中的染色体。"],["查分配","继续到末期和胞质分裂完成。分别数两个子细胞的染色体，与亲代比较。"]],microscopy:[["低倍定位","选 4× 物镜，焦面偏移调到 0 μm。沿细胞壁辨认洋葱表皮的长格子。"],["记视野","点「将当前值设为对照」，记下视场直径和圈内细胞数。"],["换高倍","换成 40× 物镜。稍微偏离焦面，再调回 0 μm，观察细胞壁何时最清楚。"],["比视野","对照两组直径与细胞数。为什么每个细胞看起来更大，视野里的细胞却更少？"]],diffusion:[["定条件","固定膜通透性为 1 μm/s。膜内浓度为 5 mmol/L，先将膜外调到 8 mmol/L。"],["记流入","点「将当前值设为对照」，记录净通量和箭头方向。"],["看换向","把膜外降到 2 mmol/L。比较净通量的大小和方向，哪一项发生了变化？"],["验平衡","把膜外调到 5 mmol/L。净通量为零时，分子还会穿过细胞膜吗？"]],"frap-guide":[["做预测","进入「动手探索」，预测可移动比例降低后，荧光恢复平台会怎样变化。"],["测对照","可移动比例设为 80%，交换速度设为 100%，点「运行模拟」。"],["改比例","保持交换速度不变，把可移动比例调到 40%，再次点「运行模拟」。"],["比曲线","在「实验对照记录」中对比平台和恢复半时，区分恢复的幅度和速度。"]]};function Lx(i){return Object.hasOwn(Ph,i)?'<details class="lab-procedure" open><summary>实验流程<small>4 步</small></summary><ol>'+Ph[i].map(([e,t])=>"<li><b>"+e+"</b><span>"+t+"</span></li>").join("")+"</ol></details>":""}function Lt(i){return String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function Ih({getEngine:i,onOpen:e,onClose:t,getStorage:n,config:s,root:r=document,onBook:a}){const o=Z=>r.querySelector("#"+Z),{lesson:l,flow:c,createStore:h,makeProgress:m,getExperimentRecords:u,createExplore:f}=s,g=c.steps.map((Z,ne)=>({id:Z.id,label:Z.label,short:String(ne+1).padStart(2,"0")})),x=o("cmLearnEntry");let d=!1;const p=[],M=(Z,ne,Pe)=>{Z?.addEventListener(ne,Pe),p.push(()=>Z?.removeEventListener?.(ne,Pe))},y=Z=>Z+"「"+l.title+"」"+(Z==="进入"?"导学":""),_=o("cmLesson"),w=o("cmLessonBody"),b=o("cmLessonProcedure");b&&(b.innerHTML=Lx(l.id==="frap"?"frap-guide":l.id));const R=o("cmLessonProgress"),v=o("cmLessonNext"),S=o("cmLessonClose"),E=o("cmLessonPeek"),C=o("cmLessonRestart"),D=o("cmLessonRestartPrompt"),T=o("cmLessonRestartConfirm"),I=o("cmLessonRestartCancel"),P=o("cmLessonHistory"),F=o("cmLessonHelpToggle"),H=o("cmLessonHelp"),U=o("cmLessonHelpClose"),B=Array.from(r.querySelectorAll("[data-stage]")),k=o("cmLessonSaveStatus"),z=o("cmLessonClear"),Q=o("cmLessonClearPrompt"),ae=o("cmLessonClearCancel"),be=o("cmLessonClearConfirm"),we=h(n),ze=we.load(),q=ze?.course??new ua(c);let le=!1,me=0,Ie=!1,Ee=!1,de=!!ze;const Ae=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");let J=Ae?.matches?"slow":ze?.mechSpeed??"normal";const j=()=>J==="slow"?7600:3800,ge=()=>({open:!1,restartPending:!1,clearPending:!1,helpOpen:!1,stage:0,picked:new Set,selected:null,mechIndex:0,mechPlaying:!1,mechTimer:null,prediction:null,exp:{...l.experiment.initialConditions},expResult:null,identifyResult:null,identifyPicked:null,order:[],orderFeedback:null,analysisResult:null,analysisChoice:null}),G=Object.assign(ge(),ze?.state);k.textContent=we.message,ze&&(x.querySelector("b").textContent=q.courseComplete?y("复习"):y("继续学习"));function _e(){if(d||Ie||le||!de&&q.sequence===0&&G.stage===0)return;le=!0;const Z=me;queueMicrotask(()=>{le=!1,!(d||Z!==me||Ie)&&(we.save(m(q,G,J))&&(de=!0,x.querySelector("b").textContent=q.courseComplete?y("复习"):y("继续学习")),k.textContent=we.message)})}const Ue=()=>i(),Be=f({lesson:l,state:G,course:q,engine:Ue,body:w,$:o,esc:Lt,updateFooter:$,motionPreference:Ae,getExperimentRecords:u});G.expResult&&(G.expResult.observation=Be.observation(G.expResult)),x.querySelector("b").textContent=ze?q.courseComplete?y("复习"):y("继续学习"):y("进入"),x.querySelector("em").textContent=s.entryDescription,_.setAttribute("aria-label",l.title+"导学"),o("cmLessonTitle").textContent=l.title,o("cmLessonSubtitle").textContent=s.subtitle,o("cmLessonBook").textContent=s.bookLabel,o("cmLessonBook").href=s.bookHref,a&&M(o("cmLessonBook"),"click",Z=>{Z.preventDefault(),a()}),o("cmLessonHelpSteps").innerHTML=s.helpHTML,P.hidden=!0;function Ke(Z){x.hidden=!Z,!Z&&G.open&&nt()}function qe(Z){ce(!1),Te(!1),Me(!1),_.classList.toggle("is-peeking",!!Z),E.textContent=Z?"回到面板":"看模型",Z&&r.querySelector(".cm-view")?.scrollIntoView({block:"start",behavior:"auto"})}function W(Z){!Ue()||G.open||(G.open=!0,_.hidden=!1,qe(!1),Me(!1),Ue().setAutoRotate(!1),Ue().setLabelsVisible(!1),e?.(),je(Z??(q.courseComplete?0:G.stage),{resume:Z===void 0&&!q.courseComplete}))}function nt(){if(!G.open)return;G.open=!1,qe(!1),Me(!1),xe(),_.hidden=!0;const Z=Ue();Z&&(Z.setLabelsVisible(!0),Z.clearHighlight(),Z.setLessonState({active:!1}),Z.setExperiment({...s.sceneDefaults}),Z.setAutoRotate(!0)),_e(),t?.()}function je(Z,{resume:ne=!1}={}){if(!Number.isInteger(Z)||!q.goTo(Z))return;ce(!1),Te(!1),Me(!1);const Pe=Z;xe(),G.stage=Pe;const Ne=Ue();Ne&&(Ee=!0,Ne.setLabelsVisible(!1),Ne.setExperiment({...s.sceneDefaults}),Pe===0?(Ne.setLessonState({active:!1}),Ne.clearHighlight(),G.selected&&Ne.selectPick(G.selected)):Pe===1?(ne||(G.mechIndex=0),G.mechPlaying=!1,te(!ne)):Pe===2?(Be.sync(),Ne.selectPick(s.experimentPick)):(Ne.setLessonState({active:!1}),Ne.clearHighlight()),Ee=!1,O(),A(),$(),o("cmLesson").querySelector(".cm-lesson-scroll").scrollTop=0)}function O(){B.forEach(Z=>{Z.setAttribute("aria-selected",String(Number(Z.dataset.stage)===G.stage))})}function A(){if(b){b.hidden=G.stage===3;const Z=b.querySelector("details");Z&&b.dataset.stage!==String(G.stage)&&(Z.open=G.stage===2),b.dataset.stage=String(G.stage)}G.stage===0?ee():G.stage===1?V():G.stage===2?Be.render():oe()}function K(){return q.isStepComplete(3)}function ie(){return g.findIndex((Z,ne)=>!q.isStepComplete(ne))}function ce(Z,ne=!1){G.restartPending=Z,Z&&(Te(!1),Me(!1)),D.hidden=!Z,C.setAttribute("aria-expanded",String(Z)),Z?I.focus():ne&&C.focus()}function Me(Z,ne=!1){G.helpOpen=!!Z,H.hidden=!G.helpOpen,_.classList.toggle("is-help-open",G.helpOpen),F.setAttribute("aria-expanded",String(G.helpOpen)),G.helpOpen?(ce(!1),Te(!1),U.focus()):ne&&F.focus()}function Te(Z,ne=!1){G.clearPending=!!Z,Q.hidden=!G.clearPending,Z?(xe(),G.stage===1&&V(),ce(!1),Me(!1),ae.focus()):ne&&F.focus()}function fe(){if(!(!G.open||!G.clearPending)){if(!we.clear()){k.textContent=we.message;return}de=!1,me+=1,Ie=!0,xe(),q.reset({discardHistory:!0}),Object.assign(G,ge(),{open:!0}),qe(!1),je(0),Ie=!1,P.hidden=!0,k.textContent=we.message,x.querySelector("b").textContent=y("进入"),F.focus()}}function X(){G.open&&(xe(),G.stage===1&&V(),Me(!1),ce(!G.restartPending,G.restartPending))}function he(){!G.open||!G.restartPending||(xe(),q.reset(),Object.assign(G,ge(),{open:!0}),qe(!1),je(0),P.textContent="已开始第 "+q.attempt+" 轮学习，已保留历史尝试；保存状态见上方提示。",P.hidden=!1,C.focus())}function $(){_e();const Z=g[G.stage];R.textContent=`${Z.short} / 04 · ${Z.label}${q.courseComplete?" · 复习":""}`,v.disabled=G.stage===3?!K():!q.canAdvance(),G.stage===3?q.courseComplete?v.textContent="结束复习 →":q.canComplete()?v.textContent="完成并返回 →":K()?v.textContent=`继续${g[ie()].label} →`:v.textContent="完成练习后继续":v.textContent="下一步 →"}function ee(){const Z=l.structures.find(ne=>ne.id===G.selected);w.innerHTML=`
      <p class="cm-lsn-lead">先不看标签，直接点击左侧模型中的结构。认识四个关键角色后，再进入机制演示。</p>
      <div class="cm-lsn-objectives">
        <b>本课目标 / OBJECTIVES</b>
        <ul>${l.objectives.map(ne=>`<li>${Lt(ne)}</li>`).join("")}</ul>
      </div>
      <div class="cm-lsn-kicker">STEP 01 · CLICK TO IDENTIFY</div>
      <h3 class="cm-lsn-title">点击结构，打开知识卡</h3>
      <p class="cm-lsn-muted">已认识 ${G.picked.size} / ${l.structures.length}。也可以点击下面的名称作为辅助选择。</p>
      <div class="cm-lsn-picklist">
        ${l.structures.map(ne=>`
          <button type="button" class="cm-pick-btn${G.picked.has(ne.id)?" is-done":""}${G.selected===ne.id?" is-active":""}" data-pick="${ne.id}">
            <span><b>${Lt(ne.label)}</b><em>${Lt(ne.en)}</em></span>
            <span>${G.picked.has(ne.id)?"已认识 ✓":"点击查看 →"}</span>
          </button>
        `).join("")}
      </div>
      ${Z?`
        <article class="cm-lsn-card">
          <div class="cm-lsn-kicker">${Lt(Z.tag)} · STRUCTURE CARD</div>
          <h3>${Lt(Z.label)}</h3>
          <div class="cm-en-line">${Lt(Z.en)}</div>
          <p>${Lt(Z.summary)}</p>
          <p>${Lt(Z.detail)}</p>
          <div class="cm-lsn-fact">${Lt(Z.fact)}</div>
        </article>
      `:'<p class="cm-lsn-muted">'+Lt(s.pickHint)+"</p>"}
      <p class="cm-lsn-small">模型为教学示意，不按真实分子比例；点击空白处不会改变选择。</p>
    `,w.querySelectorAll("[data-pick]").forEach(ne=>{ne.addEventListener("click",()=>{const Pe=Ue();Pe&&Pe.selectPick(ne.dataset.pick)})})}function te(Z=!0){const ne=l.mechanism.steps[G.mechIndex],Pe=Ue();!Pe||!ne||(Pe.setLessonState({active:!0,mode:"mechanism",step:ne.state}),Pe.selectPick(ne.highlight),Z&&q.dispatch("mechanism.step",{index:G.mechIndex,id:ne.id}))}function xe(){G.mechPlaying=!1,G.mechTimer&&(clearTimeout(G.mechTimer),G.mechTimer=null)}function ve(){G.mechTimer&&clearTimeout(G.mechTimer),!(!G.mechPlaying||!G.open||G.stage!==1)&&(G.mechTimer=setTimeout(()=>{!G.open||!G.mechPlaying||G.stage!==1||(G.mechIndex<l.mechanism.steps.length-1?(G.mechIndex+=1,te(),V(),$(),ve()):(xe(),V()))},j()))}function Le(Z){const ne=l.mechanism.steps.length-1;G.mechIndex=Math.max(0,Math.min(ne,Z)),te(),V(),$(),G.mechPlaying&&ve()}function V(){const Z=l.mechanism.steps[G.mechIndex],ne=l.mechanism.steps.length;w.innerHTML=`
      <p class="cm-lsn-lead">${Lt(l.mechanism.note)}</p>
      <div class="cm-lsn-kicker">STEP 02 · MECHANISM PLAYBACK · ${String(G.mechIndex+1).padStart(2,"0")} / ${String(ne).padStart(2,"0")}</div>
      <h3 class="cm-lsn-title">${Lt(Z.title)}</h3>
      <p class="cm-lsn-muted">${Lt(Z.body)}</p>
      <div class="cm-lsn-card">
        <div class="cm-lsn-kicker">KEY POINT / 重点</div>
        <p>${Lt(Z.key)}</p>
      </div>
      <div class="cm-mech-dots" aria-hidden="true">
        ${l.mechanism.steps.map((Pe,Ne)=>`<i class="${Ne<G.mechIndex?"is-done":Ne===G.mechIndex?"is-current":""}"></i>`).join("")}
      </div>
      <div class="cm-lsn-speed" role="group" aria-label="机制播放速度">
        <span>播放速度</span>
        <button type="button" class="cm-lsn-btn" data-speed="normal" aria-pressed="${J==="normal"}">正常 · 3.8 秒/步</button>
        <button type="button" class="cm-lsn-btn" data-speed="slow" aria-pressed="${J==="slow"}">慢速 · 7.6 秒/步</button>
      </div>
      <div class="cm-lsn-controls">
        <button type="button" data-act="mech-prev" ${G.mechIndex===0?"disabled":""}>← 上一步</button>
        <button type="button" class="primary" data-act="mech-play">${G.mechPlaying?"⏸ 暂停":"▶ 播放"}</button>
        <button type="button" data-act="mech-next" ${G.mechIndex===ne-1?"disabled":""}>下一步 →</button>
        <button type="button" data-act="mech-replay">↺ 重播</button>
      </div>
      <p class="cm-lsn-small">播放时每 ${j()/1e3} 秒自动推进一步；切换速度从当前步重新计时。${Ae?.matches?"系统减少动态效果偏好已启用；可用慢速播放或手动逐步看。":""}看完 ${ne} 步后，底部「下一步」才会解锁。暂停、回看和重播都不会重置模型。高亮环指向当前步骤的重点结构。</p>
    `,w.querySelectorAll("[data-speed]").forEach(Pe=>{Pe.addEventListener("click",()=>{J=Pe.dataset.speed,_e(),V(),w.querySelector('[data-speed="'+J+'"]')?.focus()})}),w.querySelectorAll("[data-act]").forEach(Pe=>{Pe.addEventListener("click",()=>{const Ne=Pe.dataset.act;Ne==="mech-prev"?Le(G.mechIndex-1):Ne==="mech-next"?Le(G.mechIndex+1):Ne==="mech-replay"?(G.mechPlaying=!0,Le(0)):Ne==="mech-play"&&(G.mechPlaying=!G.mechPlaying,G.mechPlaying?ve():xe(),V())})}),G.mechPlaying&&ve()}function ye(){const Z=new Map(l.exercises[1].steps.map(ne=>[ne.id,ne]));return G.order.map(ne=>Z.get(ne)).filter(Boolean)}function oe(){const Z=l.exercises[0],ne=l.exercises[1],Pe=l.exercises[2],Ne=ye();w.innerHTML=`
      <p class="cm-lsn-lead">三个任务分别检查辨认、顺序和结果分析。答错可以重试；反馈会解释原因。</p>
      <div class="cm-lsn-kicker">STEP 04 · IN-SCENE EXERCISES</div>
      <h3 class="cm-lsn-title">把刚才的观察变成判断</h3>
      <div class="cm-lsn-card">
        <div class="cm-lsn-kicker">练习 01 · LABEL IDENTIFICATION</div>
        <p>${Lt(Z.prompt)}</p>
        ${G.identifyResult?`<div class="cm-lsn-feedback ${G.identifyResult}">${Lt(G.identifyResult==="ok"?Z.success:Z.failure)}</div>`:'<p class="cm-lsn-small">直接点击左侧模型中的目标结构。标签已隐藏。</p>'}
        ${G.identifyResult==="bad"?'<button type="button" class="cm-lsn-btn" data-act="retry-identify">再试一次</button>':""}
      </div>
      <div class="cm-lsn-card">
        <div class="cm-lsn-kicker">练习 02 · PROCESS ORDERING</div>
        <p>${Lt(ne.prompt)}</p>
        <div class="cm-lsn-order">
          ${ne.steps.filter(st=>!G.order.includes(st.id)).map(st=>`<button type="button" class="cm-order-chip" data-order="${st.id}">${Lt(st.label)}</button>`).join("")}
        </div>
        ${Ne.length?`<ol class="cm-order-selected">${Ne.map(st=>`<li>${Lt(st.label)}</li>`).join("")}</ol>`:'<p class="cm-lsn-small">点击上方步骤，把它们加入顺序。</p>'}
        <div class="cm-lsn-controls">
          <button type="button" class="cm-lsn-btn" data-act="order-check" ${Ne.length===ne.steps.length?"":"disabled"}>检查顺序</button>
          <button type="button" class="cm-lsn-btn" data-act="order-reset">清空</button>
        </div>
        ${G.orderFeedback?`<div class="cm-lsn-feedback ${G.orderFeedback}">${Lt(G.orderFeedback==="ok"?ne.success:ne.failure)}</div>`:""}
      </div>
      <div class="cm-lsn-card">
        <div class="cm-lsn-kicker">练习 03 · RESULT ANALYSIS</div>
        <p>${Lt(Pe.prompt)}</p>
        <div class="cm-lsn-choice">
          ${Pe.options.map(st=>`<button type="button" class="${G.analysisChoice===st.id?"is-selected":""}" data-analysis="${st.id}">${Lt(st.label)}</button>`).join("")}
        </div>
        ${G.analysisResult?`<div class="cm-lsn-feedback ${G.analysisResult}">${Lt(G.analysisResult==="ok"?Pe.success:Pe.failure)}</div>`:""}
      </div>
      ${q.canComplete()?`<div class="cm-lsn-complete"><h3>${Lt(l.completion.title)}</h3><p>${Lt(l.completion.body)}</p></div>`:K()?'<p class="cm-lsn-small">练习已完成。请用底部按钮补齐其它阶段，之后再结课。</p>':""}
    `,w.querySelectorAll("[data-order]").forEach(st=>{st.addEventListener("click",()=>{G.order.push(st.dataset.order),G.orderFeedback=null,q.revoke("exercise.answer",{exercise:"ordering"}),oe(),$()})}),w.querySelector('[data-act="order-reset"]')?.addEventListener("click",()=>{G.order=[],G.orderFeedback=null,q.revoke("exercise.answer",{exercise:"ordering"}),oe(),$()}),w.querySelector('[data-act="order-check"]')?.addEventListener("click",()=>{const st=ne.answer;G.orderFeedback=st.every((yt,bn)=>G.order[bn]===yt)&&G.order.length===st.length?"ok":"bad",q.revoke("exercise.answer",{exercise:"ordering"}),q.dispatch("exercise.answer",{exercise:"ordering",correct:G.orderFeedback==="ok",answer:[...G.order]}),oe(),$()}),w.querySelectorAll("[data-analysis]").forEach(st=>{st.addEventListener("click",()=>{G.analysisChoice=st.dataset.analysis,G.analysisResult=st.dataset.analysis===Pe.answer?"ok":"bad",q.revoke("exercise.answer",{exercise:"analysis"}),q.dispatch("exercise.answer",{exercise:"analysis",correct:G.analysisResult==="ok",answer:G.analysisChoice}),oe(),$()})}),w.querySelector('[data-act="retry-identify"]')?.addEventListener("click",()=>{G.identifyResult=null,G.identifyPicked=null,q.revoke("exercise.answer",{exercise:"identify"});const st=Ue();st&&st.clearHighlight(),oe(),$()})}function Re(Z){if(!(Ee||!G.open||!Z?.id)){if(G.stage===0){if(!l.structures.some(ne=>ne.id===Z.id))return;G.picked.add(Z.id),G.selected=Z.id,q.dispatch("structure.selected",{id:Z.id}),ee(),$(),_.classList.contains("is-peeking")&&qe(!1)}else if(G.stage===3&&!G.identifyResult){const ne=l.exercises[0];G.identifyPicked=Z.id,G.identifyResult=Z.id===ne.answer?"ok":"bad",q.revoke("exercise.answer",{exercise:"identify"}),q.dispatch("exercise.answer",{exercise:"identify",correct:G.identifyResult==="ok",picked:Z.id}),oe(),$(),_.classList.contains("is-peeking")&&qe(!1)}}}return M(Ae,"change",()=>{Ae.matches&&(J="slow",xe()),G.open&&G.stage===1&&V(),G.open&&G.stage===2&&Be.render()}),M(x,"click",()=>W()),M(z,"click",()=>Te(!0)),M(ae,"click",()=>Te(!1,!0)),M(be,"click",fe),M(E,"click",()=>qe(!_.classList.contains("is-peeking"))),M(S,"click",nt),M(C,"click",X),M(T,"click",he),M(I,"click",()=>ce(!1,!0)),M(F,"click",()=>Me(!G.helpOpen,G.helpOpen)),M(U,"click",()=>Me(!1,!0)),M(_,"keydown",Z=>{Z.key==="Escape"&&G.clearPending?(Z.stopPropagation(),Te(!1,!0)):Z.key==="Escape"&&G.helpOpen?(Z.stopPropagation(),Me(!1,!0)):Z.key==="Escape"&&G.restartPending&&(Z.stopPropagation(),ce(!1,!0))}),M(v,"click",()=>{if(G.stage<g.length-1){if(!q.advance())return;je(q.stepIndex)}else K()&&(q.canComplete()?q.advance()&&nt():je(ie()))}),B.forEach(Z=>M(Z,"click",()=>je(Number(Z.dataset.stage)))),{tutor:q.getTutorObserver(),dismiss:()=>{G.clearPending?Te(!1,!0):G.restartPending?ce(!1,!0):G.helpOpen?Me(!1,!0):nt()},dispose:()=>{d||(nt(),(de||q.sequence>0||G.stage>0)&&we.save(m(q,G,J)),d=!0,me+=1,xe(),p.forEach(Z=>Z()))},setAvailable:Ke,open:W,close:nt,handlePick:Re,isOpen:()=>G.open,refresh:()=>{G.open&&(A(),$())}}}function Nx({lesson:i,state:e,course:t,engine:n,body:s,$:r,esc:a,updateFooter:o,motionPreference:l,getExperimentRecords:c}){function h(){const d=n();d&&(d.setExperiment({atp:e.exp.atp/100,gradient:e.exp.gradient/100,inhibitor:e.exp.inhibitor}),d.setLessonState({active:!0,step:0,experimentRate:e.expResult?.rate??null}))}function m(){e.expResult=null,t.revoke("experiment.run"),h(),s.querySelector(".cm-lsn-result")?.setAttribute("hidden",""),s.querySelector(".cm-lsn-feedback")?.remove(),s.querySelector("#lsnPreviewResult")?.setAttribute("hidden","");const d=s.querySelector("#lsnPumpStatus");d&&(d.textContent=f()),o()}function u(d){return e.exp.inhibitor?i.experiment.inhibited:d===0?e.exp.atp===0?i.experiment.zeroAtp:i.experiment.lowAtp:d<35?"低速率：泵仍能工作，但不能充分维持 Na⁺/K⁺ 梯度；膜电位恢复变慢。":i.experiment.normal}function f(d=e.expResult?.rate){const p=mh(d);return p.id==="pending"?"模型状态：待运行。先运行模拟，修改条件后需重新运行。":"模型状态："+p.label+"。"+(l?.matches?"已按系统减少动态效果偏好显示静态示意；速率仍以数值为准。":"循环节奏按速率区间示意（0% 停止，1–34% 低速，35–100% 较快），不代表真实分子速度。")}function g(){const d=c(t),p=kl(i.experiment.initialConditions,"decrease").rate,M={decrease:"下降/停止",unchanged:"不变",increase:"上升"};return'<section class="cm-lsn-records"><h3>实验对照记录</h3><p class="cm-lsn-small">初始条件参考：ATP 60%、梯度 60%、无抑制剂 → '+p+"%。差值单位为百分点，所有数值均为模型结果。展示最近 20 次运行（含历史轮次）。复用条件后需重新运行；左右滑动表格可查看完整记录。</p>"+(d.length?'<div class="cm-lsn-table-scroll" role="region" aria-label="实验对照记录" tabindex="0"><table><thead><tr><th scope="col">记录 / 轮次</th><th scope="col">速率</th><th scope="col">较初始</th><th scope="col">ATP</th><th scope="col">梯度</th><th scope="col">抑制剂</th><th scope="col">预测</th><th scope="col">类型 / 操作</th></tr></thead><tbody>'+d.slice().reverse().map(y=>'<tr data-record="'+y.sequence+'"><th scope="row">#'+y.number+" / 第 "+y.attempt+" 轮</th><td>"+y.rate+"%</td><td>"+(y.rate>p?"+":"")+(y.rate-p)+"</td><td>"+y.atp+"%</td><td>"+y.gradient+"%</td><td>"+(y.inhibitor?"有":"无")+"</td><td>"+a(M[y.prediction])+"</td><td>"+(y.conditionsMet?"目标实验":"自由探索")+'<button type="button" class="cm-lsn-btn" data-reuse="'+y.sequence+'" aria-label="复用第 '+y.number+' 条记录的条件">复用条件</button></td></tr>').join("")+"</tbody></table></div>":'<p class="cm-lsn-small">运行一次模拟后，结果会自动加入这里。</p>')+"</section>"}function x(){const d=e.prediction,p=e.expResult;s.innerHTML=`
      <p class="cm-lsn-lead">先做一个预测，再改变条件并运行模拟。观察相对速率，再解释为什么。</p>
      <div class="cm-lsn-kicker">STEP 03 · PREDICT → RUN → OBSERVE → EXPLAIN</div>
      <h3 class="cm-lsn-title">${a(i.experiment.title)}</h3>
      <p class="cm-lsn-muted">${a(i.experiment.prompt)}</p>
      <div class="cm-lsn-choice">
        ${i.experiment.predictionOptions.map(y=>`
          <button type="button" class="${d===y.id?"is-selected":""}" data-prediction="${y.id}">${a(y.label)}</button>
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
      <button type="button" class="cm-lsn-btn primary" data-act="run-experiment" ${d?"":"disabled"}>运行模拟 →</button>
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
    `;const M=y=>{e.exp={atp:y.atp,gradient:y.gradient,inhibitor:y.inhibitor},m(),x(),s.querySelector('[data-act="run-experiment"]')?.focus()};s.querySelector('[data-act="restore-conditions"]').addEventListener("click",()=>{M(i.experiment.initialConditions)}),s.querySelectorAll("[data-reuse]").forEach(y=>{y.addEventListener("click",()=>{const _=c(t).find(w=>w.sequence===Number(y.dataset.reuse));_&&M(_)})}),s.querySelectorAll("[data-prediction]").forEach(y=>{y.addEventListener("click",()=>{e.prediction=y.dataset.prediction,m(),t.revoke("experiment.prediction"),t.dispatch("experiment.prediction",{id:e.prediction,taskId:i.experiment.taskId,conditions:{...i.experiment.targetConditions}}),x(),o()})}),s.querySelectorAll("[data-exp]").forEach(y=>{y.addEventListener("input",()=>{e.exp[y.dataset.exp]=Number(y.value);const _=r(`lsn${y.dataset.exp==="atp"?"Atp":"Gradient"}Out`);_&&(_.textContent=`${y.value}%`),m()})}),r("lsnInhibitor")?.addEventListener("change",y=>{e.exp.inhibitor=y.target.checked,m()}),s.querySelector('[data-act="preview-rate"]')?.addEventListener("click",()=>{const y=Ch(e.exp);r("lsnPreviewRate").textContent=y+"%",r("lsnPreviewObservation").textContent=e.exp.inhibitor||e.exp.atp===0?u(y):"ATP 为泵的运输循环供能。在这一教学模型中，固定 ATP 供应时，调高梯度相对充足度会提高模拟速率。",r("lsnPreviewResult").hidden=!1,r("lsnPumpStatus").textContent=f(y),n()?.setLessonState({active:!0,step:0,experimentRate:y})}),s.querySelector('[data-act="run-experiment"]')?.addEventListener("click",()=>{if(!e.prediction)return;const y=kl(e.exp,e.prediction);e.expResult={...y,observation:u(y.rate)},t.revoke("experiment.run"),t.dispatch("experiment.run",{taskId:i.experiment.taskId,rate:y.rate,atp:e.exp.atp,gradient:e.exp.gradient,inhibitor:e.exp.inhibitor,prediction:e.prediction}),h(),n()?.selectPick("pump"),x(),o()})}return{sync:h,render:x,observation:d=>u(d.rate)}}function Dx(i){return Ih({...i,config:{lesson:Yn,flow:wh,createStore:Px,makeProgress:Cx,getExperimentRecords:Ix,createExplore:Nx,sceneDefaults:{atp:1,gradient:1,inhibitor:!1},experimentPick:"pump",subtitle:"通道与泵 · Na⁺/K⁺ 泵的主动运输",entryDescription:"点结构 · 看机制 · 做实验 · 场景练习",bookLabel:"教材 pp. 62–68 · 回到对应小节 →",bookHref:"./textbook.html?book=3",pickHint:"提示：点击泵、通道、膜或 ATP。高亮环会跟随你的选择。",helpHTML:`
          <li><b>认识结构</b>：直接点模型里的膜、通道、泵、ATP；标签已隐藏，也可以点下方名称。四个都点过，底部「下一步」才解锁。</li>
          <li><b>观察机制</b>：可选「正常 / 慢速」播放，或用「下一步」逐步看；系统减少动态效果开启时默认慢速。5 个步骤都看过，底部「下一步」才解锁；暂停、回看、重播都不会清空进度。</li>
          <li><b>动手探索</b>：先选一个预测，再运行模拟。只有 <b>ATP = 0%、Na⁺ 梯度 = 60%、不加抑制剂</b> 的目标实验会解锁下一步；其它条件可以自由探索，但不计完成。改条件后要重新运行。每次运行加入对照记录，可复用条件或恢复初始条件；复用后仍需运行。运行后泵按「停止 / 低速 / 较快」演示；减少动态效果开启时显示静态示意。</li>
          <li><b>场景练习</b>：点击泵、排好 5 步顺序、选对结果分析；三项都正确才算完成。答错可重试。</li>
          <li><b>结课与复习</b>：可以点上方阶段回看；所有阶段完成后才能「完成并返回」。完成后再进入是复习，也可以「重新学习」。</li>
          <li><b>手机</b>：点「看模型」收起面板，直接点结构，选中后自动回到面板。重学会二次确认；进度保存在当前浏览器，刷新后可继续；重学保留历史，清除本课记录会删除所有轮次。</li>
        `}})}const Lh={id:"frap-lesson-v1",version:1,title:Sn.title,course:"cell-biology",lessonId:"frap",steps:[{id:"recognize",label:"认识结构",kind:"inspect",requirements:Sn.structures.map(i=>({type:"structure.selected",match:{id:i.id}}))},{id:"mechanism",label:"观察机制",kind:"observe",requirements:Sn.mechanism.steps.map((i,e)=>({type:"mechanism.step",match:{index:e}}))},{id:"explore",label:"动手探索",kind:"experiment",requirements:[{type:"experiment.prediction",match:{taskId:Sn.experiment.taskId}},{type:"experiment.run",match:{taskId:Sn.experiment.taskId,...Sn.experiment.targetConditions}}]},{id:"exercise",label:"场景练习",kind:"practice",requirements:[{type:"exercise.answer",match:{exercise:"identify",correct:!0}},{type:"exercise.answer",match:{exercise:"ordering",correct:!0}},{type:"exercise.answer",match:{exercise:"analysis",correct:!0}}]}]},Gl=Rh({lesson:Sn,flow:Lh,runExperiment:Ol,validateConditions:Sh,storageKey:"cell-atlas.lesson.frap.progress",resultKeys:["plateau","halfTime"]}),Ux=Gl.makeProgress,Fx=Gl.createStore,Ox=Gl.getExperimentRecords;function Bx({lesson:i,state:e,course:t,engine:n,body:s,esc:r,updateFooter:a,motionPreference:o,getExperimentRecords:l}){const c=i.experiment,h=Ol(c.initialConditions,c.correctPrediction),m=_=>_.halfTime===null?"无定义（无恢复）":_.halfTime+" 相对时间单位";function u(_){return _.halfTime===null?c.zeroMobile:e.exp.exchangeRate<100?c.slowExchange:c.normal}function f(){n()?.setExperiment({...e.exp}),n()?.setLessonState({active:!0,mode:"experiment",step:0,experimentResult:e.expResult?{...e.expResult,runId:t.sequence}:null})}function g(){return e.expResult?o?.matches?"模型状态：已按系统减少动态效果偏好显示观察末端的静态示意。":"模型状态：本次运行演示一次局部漂白与恢复，随后停在观察末端；动画节奏经过压缩，以曲线标注为准。":"模型状态：待运行。修改条件或预测后需重新运行。"}function x(){e.expResult=null,t.revoke("experiment.run"),f(),s.querySelector(".cm-lsn-result")?.setAttribute("hidden",""),s.querySelector(".cm-lsn-feedback")?.remove();const _=s.querySelector("#lsnFrapStatus");_&&(_.textContent=g()),a()}function d(_){const w=v=>42+v/Zn*270,b=v=>166-v*1.3,R=v=>v.map(({time:S,intensity:E})=>w(S).toFixed(2)+","+b(E).toFixed(2)).join(" ");return`<figure class="cm-frap-graph">
      <svg viewBox="0 0 336 210" role="img" aria-label="恢复曲线：当前实验与初始条件对照，横轴为相对时间，纵轴为归一化荧光强度">
        <text x="8" y="16">归一化荧光强度</text>
        ${[0,20,60,100].map(v=>`<line class="grid" x1="42" y1="${b(v)}" x2="312" y2="${b(v)}"/><text x="34" y="${b(v)+4}" text-anchor="end">${v}</text>`).join("")}
        <path class="axis" d="M42 30V166H312"/>
        <polyline class="reference" points="${R(h.samples)}"/>
        <polyline class="current" points="${R(_.samples)}"/>
        ${[0,10,20,30].map(v=>`<text x="${w(v)}" y="182" text-anchor="middle">${v}</text>`).join("")}
        <text x="180" y="203" text-anchor="middle">漂白后时间（相对单位）</text>
      </svg>
      <figcaption><span class="current-key">— 当前实验</span> <span class="reference-key">┄ 初始条件 80% / 100%</span><br/>两条曲线均从漂白后强度 20 开始；漂白前为 100。</figcaption>
    </figure>`}function p(){const _=l(t),w={decrease:"降低",unchanged:"不变",increase:"升高"};return'<section class="cm-lsn-records"><h3>实验对照记录</h3><p class="cm-lsn-small">初始条件参考：可移动比例 80%、交换速度 100% → 平台 84，恢复半时 3.47。平台差值为归一化强度差；展示最近 20 次运行（含历史轮次）。左右滑动可查看完整记录。</p>'+(_.length?'<div class="cm-lsn-table-scroll" role="region" aria-label="实验对照记录" tabindex="0"><table><thead><tr><th scope="col">记录 / 轮次</th><th scope="col">平台</th><th scope="col">较初始</th><th scope="col">恢复半时</th><th scope="col">可移动比例</th><th scope="col">交换速度</th><th scope="col">预测</th><th scope="col">类型 / 操作</th></tr></thead><tbody>'+_.slice().reverse().map(b=>'<tr data-record="'+b.sequence+'"><th scope="row">#'+b.number+" / 第 "+b.attempt+" 轮</th><td>"+b.plateau+"</td><td>"+(b.plateau>h.plateau?"+":"")+(b.plateau-h.plateau)+"</td><td>"+m(b)+"</td><td>"+b.mobileFraction+"%</td><td>"+b.exchangeRate+"%</td><td>"+r(w[b.prediction])+"</td><td>"+(b.conditionsMet?"目标实验":"自由探索")+'<button type="button" class="cm-lsn-btn" data-reuse="'+b.sequence+'" aria-label="复用第 '+b.number+' 条记录的条件">复用条件</button></td></tr>').join("")+"</tbody></table></div>":'<p class="cm-lsn-small">运行一次模拟后，结果会自动加入这里。</p>')+"</section>"}function M(_){e.exp={mobileFraction:_.mobileFraction,exchangeRate:_.exchangeRate},x(),y(),s.querySelector('[data-act="run-experiment"]')?.focus()}function y(){const _=e.expResult;s.innerHTML=`
      <p class="cm-lsn-lead">先预测，再改变一个条件并运行。将恢复平台与恢复快慢分别比较。</p>
      <div class="cm-lsn-kicker">STEP 03 · PREDICT → RUN → COMPARE → EXPLAIN</div>
      <h3 class="cm-lsn-title">${r(c.title)}</h3>
      <p class="cm-lsn-muted">${r(c.prompt)}</p>
      <div class="cm-lsn-choice">${c.predictionOptions.map(w=>`<button type="button" class="${e.prediction===w.id?"is-selected":""}" data-prediction="${w.id}">${r(w.label)}</button>`).join("")}</div>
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
      ${_?`<div class="cm-lsn-result">
        <div class="cm-lsn-kicker">OBSERVATION / 观察</div>
        <strong>长期恢复平台 ${_.plateau}</strong>
        <p>恢复半时：${m(_)}。指完成自身恢复幅度一半所需时间。</p>
        <p>观察末端（t = 30）强度：${_.samples.at(-1).intensity.toFixed(2)}。末端读数不等于长期平台。</p>
        ${d(_)}<p>${r(u(_))}</p>
      </div><div class="cm-lsn-feedback ${_.conditionsMet?_.predictionCorrect?"ok":"bad":""}">
        ${_.conditionsMet?(_.predictionCorrect?"预测正确。":"预测与结果不一致，可以据此修正理解。")+r(c.explanation):"这是自由探索结果，尚未验证题目中的预测。请将可移动比例调到 40%、交换速度保持 100%，再运行一次。"}
      </div>`:'<p class="cm-lsn-small">先选预测，再运行。改变条件后需重新运行，旧记录仍保留。</p>'}
      <p class="cm-lsn-small" id="lsnFrapStatus" role="status">${r(g())}</p>
      ${p()}
      <div class="cm-lsn-assumptions"><b>SIMULATION ASSUMPTIONS / 模拟假设</b><ul>${c.assumptions.map(w=>"<li>"+r(w)+"</li>").join("")}</ul></div>`,s.querySelector('[data-act="restore-conditions"]').addEventListener("click",()=>M(c.initialConditions)),s.querySelectorAll("[data-reuse]").forEach(w=>w.addEventListener("click",()=>{const b=l(t).find(R=>R.sequence===Number(w.dataset.reuse));b&&M(b)})),s.querySelectorAll("[data-prediction]").forEach(w=>w.addEventListener("click",()=>{e.prediction=w.dataset.prediction,x(),t.revoke("experiment.prediction"),t.dispatch("experiment.prediction",{id:e.prediction,taskId:c.taskId,conditions:{...c.targetConditions}}),y(),a()})),s.querySelectorAll("[data-exp]").forEach(w=>w.addEventListener("input",()=>{e.exp[w.dataset.exp]=Number(w.value),s.querySelector("#"+w.getAttribute("id")+"Out").textContent=w.value+"%",x()})),s.querySelector('[data-act="run-experiment"]').addEventListener("click",()=>{e.prediction&&(e.expResult=Ol(e.exp,e.prediction),t.revoke("experiment.run"),t.dispatch("experiment.run",{taskId:c.taskId,...e.exp,prediction:e.prediction,plateau:e.expResult.plateau,halfTime:e.expResult.halfTime}),f(),n()?.selectPick("bleach-region"),y(),a())})}return{sync:f,render:y,observation:u}}function kx(i){return Ih({...i,config:{lesson:Sn,flow:Lh,createStore:Fx,makeProgress:Ux,getExperimentRecords:Ox,createExplore:Bx,sceneDefaults:{...Sn.experiment.initialConditions},experimentPick:"bleach-region",subtitle:"第二节互动课 · 局部漂白、分子交换与恢复曲线",entryDescription:"点结构 · 看漂白与恢复 · 做对照实验 · 场景练习",bookLabel:"教材 pp. 35–39 · 49–55 · 回到实验方法 →",bookHref:"./textbook.html?book=1",pickHint:"提示：点击膜面、荧光标记、漂白区域或恢复曲线。高亮环会跟随选择。",helpHTML:`
      <li><b>认识结构</b>：点击膜面、荧光标记、漂白区域和恢复曲线，也可用名称按钮辅助选择。四个都认识后解锁下一步。</li>
      <li><b>观察机制</b>：依次看漂白前、局部漂白、分子交换、恢复平台这 4 步。可手动逐步看，或选正常 / 慢速播放。</li>
      <li><b>动手探索</b>：先预测平台变化，再调节条件并运行。目标实验是<b>可移动比例 40%、相对交换速度 100%</b>；其它条件是自由探索，不计本阶段完成。预测答错仍可通过实验修正理解。</li>
      <li><b>读曲线</b>：实线为当前实验，虚线为初始条件；平台是长期极限，曲线记录到 30 个相对时间单位。可移动比例影响平台，交换速度影响恢复半时；这些是教学模型结果。</li>
      <li><b>场景练习</b>：点击局部漂白区域、排好 4 步顺序、选对分析。三个任务都正确且前面阶段齐全后才能结课。</li>
      <li><b>继续学习</b>：两节课分别保存在当前浏览器。每次运行加入对照记录；复用条件后要重新运行。重学需确认并保留历史；清除本课记录只删除 FRAP。手机点「看模型」后可直接选结构。</li>`}})}const dt=i=>document.getElementById(i),Hi=new URLSearchParams(location.search),Hl=Hi.get("focus"),ha=Vt.some(i=>i.id===Hi.get("model"))?Hi.get("model"):Vt[0].id,Vl=Hi.get("book"),da=Vl===null||Vl===""?NaN:Number(Vl),zx=Hi.get("section")||"",Gx=[0,0,1,1,5,5,3,2,4,5,1,6,6,4,0,1];let Nh=Number.isInteger(da)&&da>=0&&da<ca.length?da:null,Wl=zx,Dh=ha,tn=null,mn=null,fa=null;const Xl={transport:Dx,frap:kx};function Hx(i){if(!tn)return;const e=Xl[i]?i:null;fa!==e&&(mn?.dispose(),fa=e,mn=e?Xl[e]({getEngine:()=>tn,onOpen:()=>dt("cmAuto").setAttribute("aria-pressed","false"),onClose:()=>dt("cmAuto").setAttribute("aria-pressed","true")}):null,dt("cmLearnEntry").hidden=!mn)}dt("cmModelList").innerHTML=Vt.map((i,e)=>`
  ${e===8?'<div class="cm-rail-sep">METHODS / 实验方法</div>':""}
  <button type="button" class="cm-model-btn${i.id===ha?" is-active":""}" data-model="${i.id}">
    <span style="--preview-x:${e*100/(Vt.length-1)}%">${String(e+1).padStart(2,"0")}</span>
    <b>${i.title}</b>
    <em>${i.en}</em>
  </button>
`).join("");const ql=Array.from(document.querySelectorAll("[data-model]"));dt("cmBatch").textContent=`BATCH 01–02 · ${String(Vt.length).padStart(2,"0")} MODELS`,dt("cmRailFoot").innerHTML=`结构模型 + 实验方法<br />${Vt.length} 个重点模型`;function Yl(i){const e=["prokaryote","eukaryote"].includes(Hl)&&i.id==="prokaryote-eukaryote";document.documentElement.classList.toggle("cell-focus",e);const t=Vt.findIndex(o=>o.id===i.id),n=Nh??i.book,s=ca[n]||ca[i.book];dt("cmAssetLink").href="./m.html#"+String(t+1).padStart(2,"0"),dt("cmAssetLink").textContent=["cytoskeleton","centrifugation"].includes(i.id)?"打开分步教学动画 →":"打开三维标本与拆解动画 →",dt("cmIndex").textContent=`${String(t+1).padStart(2,"0")} / ${String(Vt.length).padStart(2,"0")}`,dt("cmChapter").textContent=`${s.no} · ${s.title}${Wl?` · ${Wl}`:""}`,dt("cmTitle").textContent=e?Hl==="prokaryote"?"原核细胞":"真核细胞":i.title,dt("cmEn").textContent=i.en,dt("cmSummary").textContent=i.summary,dt("cmProcedure").hidden=e,Jh(dt("cmProcedure"),i.id),dt("cmPoints").innerHTML=i.points.map(o=>`<li>${o}</li>`).join(""),dt("cmBookLink").href=`./textbook.html?book=${n}`;const r=Gx[n];dt("cmSceneLink").href=r===void 0?"./index.html":`./index.html?chapter=${r}`,ql.forEach((o,l)=>{o.classList.toggle("is-active",l===t),o.setAttribute("aria-current",l===t?"true":"false")}),Hx(i.id),dt("cmLearnEntry").hidden=!mn,dt("cmInfoFoot").textContent=Xl[i.id]?"导学：点击结构 → 观察机制 → 动手探索 → 场景练习 · 手机端点「看模型」":"拖动模型观察结构关系 · 模型为示意性重建，不按真实比例",document.title=`${i.title} / Cell Atlas 3D Specimens`;const a=new URL(location.href);a.searchParams.set("model",i.id),a.searchParams.set("book",String(n)),history.replaceState(null,"",a)}function Uh(i,e=!1){const t=ir(i);mn?.isOpen()&&mn.close(),Dh=t.id,e&&(Nh=t.book,Wl=""),fa!==t.id&&(mn?.dispose(),mn=null,fa=null),tn&&tn.setModel(t.id),Yl(t)}ql.forEach(i=>{i.addEventListener("click",()=>Uh(i.dataset.model,!0))});try{tn=wx(dt("modelStage"),{focus:Hl,onStructure:()=>document.dispatchEvent(new Event("structurechange")),onReady:()=>dt("cmLoading").classList.add("is-hidden"),onError:i=>{dt("cmError").hidden=!1,dt("cmErrorText").textContent=String(i&&i.message?i.message:i).slice(0,500),dt("cmLoading").classList.add("is-hidden")},onModelChange:Yl,onPick:i=>mn?.handlePick(i)}),ha!==Vt[0].id?tn.setModel(ha):Yl(Vt[0]),document.documentElement.classList.contains("cell-focus")&&(tn.setAutoRotate(!1),dt("cmAuto").setAttribute("aria-pressed","false")),tn.setExposure(Number(dt("cmExposure").value)/100),mn&&Hi.get("learn")==="1"?mn.open():Hi.get("dissect")==="1"&&tn.openDissection()}catch(i){dt("cmError").hidden=!1,dt("cmErrorText").textContent=String(i&&i.message?i.message:i).slice(0,500),dt("cmLoading").classList.add("is-hidden")}dt("cmReset").addEventListener("click",()=>tn&&tn.resetView()),dt("cmExposure").addEventListener("input",i=>{const e=Number(i.target.value);dt("cmExposureValue").textContent=String(e),tn&&tn.setExposure(e/100)}),dt("cmAuto").addEventListener("click",()=>{if(!tn)return;const i=dt("cmAuto").getAttribute("aria-pressed")!=="true";dt("cmAuto").setAttribute("aria-pressed",String(i)),tn.setAutoRotate(i)}),dt("cmFull").addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen?.().catch(()=>{}):document.documentElement.requestFullscreen?.().catch(()=>{})}),dt("cmReload").addEventListener("click",()=>location.reload()),document.addEventListener("keydown",i=>{if(i.key==="Escape"&&mn?.isOpen()){mn.close();return}if(mn?.isOpen())return;const e=i.target;if(!(e?.matches("input, textarea, select, button, a")||e?.isContentEditable))if(i.key==="ArrowRight"||i.key==="ArrowLeft"){const n=(Vt.findIndex(s=>s.id===Dh)+(i.key==="ArrowRight"?1:-1)+Vt.length)%Vt.length;Uh(Vt[n].id,!0),ql[n].scrollIntoView({block:"nearest",inline:"nearest"})}else i.key.toLowerCase()==="r"?tn?.resetView():i.key.toLowerCase()==="f"&&dt("cmFull").click()}),console.log(`Cell Atlas specimens: ${Vt.length} models`)})();
