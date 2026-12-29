// These are camera directions and framing targets, not invented time points.
// The projected extent comes from the live objects. Keep their neighbours
// visible when observing a contact (tRNA, membrane surface, pore, etc.).
type Aim = {
  axis: [number,number,number];
  parts?: string[];
  anchor?: string;
  pad?: number;
};
const aims:Record<string,Aim[]> = {
  'prokaryote-eukaryote': [
    {axis:[0,0,1]},
    {axis:[0,.12,1],parts:['Nucleoid_DNA'],pad:1.55},
    {axis:[-.13,.26,1],parts:['Nucleus','Mitochondria'],pad:1.25},
    {axis:[-.06,.14,1]},
  ],
  'membrane-mosaic': [
    {axis:[-.23,.21,1]},
    {axis:[.03,.015,1],anchor:'bilayer-edge',pad:1.72},
    {axis:[0,.86,1],anchor:'cut-channel',pad:1.34},
    {axis:[.08,.15,1],parts:['Cholesterol','Carbohydrate_Chains'],pad:1.13},
  ],
  transport: [
    {axis:[.3,.24,1]},
    {axis:[-.17,.18,1],parts:['Ion_Channel'],pad:1.47},
    {axis:[.36,-.18,1],parts:['ATP_Pump'],pad:1.25},
    {axis:[0,0,1],parts:['ATP_Pump','Ion_Channel'],pad:1.35},
  ],
  endomembrane: [
    {axis:[-.4,.34,1],parts:['Endoplasmic_Reticulum'],pad:1.15},
    {axis:[.05,.36,1],anchor:'vesicles',pad:1.23},
    {axis:[.26,.16,1],parts:['Golgi_Apparatus'],pad:1.25},
    {axis:[.61,.3,1],parts:['Lysosome'],pad:1.52},
  ],
  'mito-chloro': [
    {axis:[0,.06,1]},
    {axis:[-.1,.23,1],parts:['Cristae'],pad:1.35},
    {axis:[.1,.22,1],parts:['Granum'],pad:1.35},
    {axis:[.06,.42,1],parts:['Cristae','Granum'],pad:1.24},
  ],
  nucleus: [
    {axis:[.42,.23,1],parts:['Nuclear_Envelope']},
    {axis:[.867,.396,.296],parts:['Nuclear_Pore'],pad:1.29},
    {axis:[.33,.13,1],parts:['Nuclear_Pore'],pad:1.56},
    {axis:[-.18,.14,1],parts:['Chromatin','Nucleolus'],pad:1.23},
  ],
  ribosome: [
    {axis:[.12,-.07,1],parts:['Messenger_RNA'],pad:1.12},
    {axis:[.92,.11,1],parts:['Large_Subunit','Small_Subunit'],pad:1.18},
    {axis:[.04,0,1],anchor:'trna',pad:1.66},
    {axis:[.31,.14,1],parts:['Polypeptide'],pad:1.52},
  ],
  'cell-culture': [
    {axis:[.19,.47,1],parts:['Culture_Flask','Filter_Cap']},
    {axis:[.06,.06,1],parts:['Culture_Medium'],pad:1.29},
    {axis:[0,1,.0001],anchor:'attached-cells',pad:1.19},
    {axis:[-.45,.46,1],parts:['Culture_Medium'],pad:1.14},
  ],
};

export function observationViews(route:string):Aim[] | undefined {
  return Object.hasOwn(aims,route) ? aims[route] : undefined;
}
