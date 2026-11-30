export const vehicles=[
{id:'tiger',name:'Tiger I',nation:'Alemanha',tier:7,role:'Pesado',hp:1500,speed:8.5,damage:230,reload:3,aim:1.7,turn:.65,scale:[1,1,1],color:0x77745a,cost:0},
{id:'sherman',name:'Sherman experimental',nation:'EUA',tier:5,role:'Médio',hp:1050,speed:12,damage:155,reload:2.4,aim:2.1,turn:.9,scale:[.86,.91,.88],color:0x526653,cost:200},
{id:'t34',name:'T-34 experimental',nation:'URSS',tier:5,role:'Médio',hp:950,speed:14,damage:170,reload:2.7,aim:2.3,turn:1,scale:[.82,.76,.94],color:0x677347,cost:200},
{id:'scout',name:'WMK Scout',nation:'WMK',tier:4,role:'Leve',hp:700,speed:17,damage:95,reload:1.8,aim:2.5,turn:1.2,scale:[.7,.7,.75],color:0x87916b,cost:100},
{id:'heavy',name:'WMK Titan',nation:'WMK',tier:8,role:'Pesado',hp:2000,speed:6,damage:320,reload:5,aim:1.3,turn:.45,scale:[1.15,1.1,1.12],color:0x666761,cost:400}];
export const modes={training:{name:'Treinamento',allies:0,enemies:5},team:{name:'Batalha 7 × 7',allies:6,enemies:7},capture:{name:'Dominação',allies:3,enemies:4},survival:{name:'Sobrevivência',allies:0,enemies:7},campaign:{name:'Campanha',allies:2,enemies:5}};
export function validMap(m){return Array.isArray(m)&&m.length<=80&&m.every(o=>o&&Number.isFinite(o.x)&&Number.isFinite(o.z)&&Number.isFinite(o.r)&&Math.abs(o.x)<=180&&Math.abs(o.z)<=180&&o.r>=1&&o.r<=8&&Math.hypot(o.x,o.z)>12)}
export function validVehicle(v){return v&&typeof v.name==='string'&&v.name.trim().length>0&&v.name.length<=50&&['hp','speed','damage','reload','aim','turn'].every(k=>Number.isFinite(v[k])&&v[k]>0)&&v.hp<=5000&&v.speed<=25&&v.damage<=1000&&v.reload>=.5&&v.reload<=30&&v.aim<=8&&v.turn<=3&&Array.isArray(v.scale)&&v.scale.length===3&&v.scale.every(x=>Number.isFinite(x)&&x>=.5&&x<=1.5)}
export function trainingTargetsPassive(mode){return mode==='training'}
export function trainingPosition(i,obstacles=[]){const x=(i-2)*11;for(const z of [30,24,18,12,6,36,42,48,54]){if(!obstacles.some(o=>Math.hypot(x-o.x,z-o.z)<o.r+4))return {x,z};}return {x,z:30};}
