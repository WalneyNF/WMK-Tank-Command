// Adaptador original WMK para o formato tank-map v1 do editor fornecido.
export const colors={grass:0x617a4d,sand:0xb69b63,rock:0x777b7c,mud:0x665649,snow:0xd9e2e5,water:0x376d8c,road:0x5c5a54};
export const mapKey='wmk.playmap.v1';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export function compileMap(m){
 if(m?.format!=='tank-map'||m.version!==1)throw Error('Formato tank-map v1 obrigatório');
 const {cols,rows,cellSize}=m.meta||{};
 if(!Number.isInteger(cols)||!Number.isInteger(rows)||cols<4||rows<4||cols>200||rows>200||!Number.isFinite(cellSize)||cellSize<5||cellSize>1000)throw Error('Dimensões inválidas');
 for(const [arr,check] of [[m.terrain,v=>Object.hasOwn(colors,v)],[m.heightMap,v=>Number.isInteger(v)&&v>=-10&&v<=30]])if(!Array.isArray(arr)||arr.length!==rows||arr.some(r=>!Array.isArray(r)||r.length!==cols||!r.every(check)))throw Error('Matriz inválida');
 // Normaliza mapas grandes para o campo local existente, mantendo proporções.
 const factor=Math.min(1,360/Math.max(cols*cellSize,rows*cellSize)),w=cols*cellSize*factor,d=rows*cellSize*factor;
 const toWorld=(x,y)=>({x:x*factor-w/2,z:y*factor-d/2});
 const cell=(x,z)=>({i:clamp(Math.floor((x+w/2)/w*cols),0,cols-1),j:clamp(Math.floor((z+d/2)/d*rows),0,rows-1)});
 const type=(x,z)=>{const {i,j}=cell(x,z);return m.terrain[j][i]};
 const height=(x,z)=>{let u=clamp((x+w/2)/w*cols-.5,0,cols-1),v=clamp((z+d/2)/d*rows-.5,0,rows-1),i=Math.floor(u),j=Math.floor(v),a=u-i,b=v-j,I=Math.min(i+1,cols-1),J=Math.min(j+1,rows-1),h=m.heightMap;return 2*((h[j][i]*(1-a)+h[j][I]*a)*(1-b)+(h[J][i]*(1-a)+h[J][I]*a)*b)};
 const objects=(Array.isArray(m.objects)?m.objects:[]).filter(o=>o&&Number.isFinite(o.x)&&Number.isFinite(o.y)&&o.x>=0&&o.x<=cols*cellSize&&o.y>=0&&o.y<=rows*cellSize&&['prop','spawn','objective'].includes(o.kind)).slice(0,400).map(o=>({...o,...toWorld(o.x,o.y),scale:clamp(Number(o.scale)||1,.1,5),rotation:Number.isFinite(o.rotation)?o.rotation:0}));
 return {name:String(m.meta.name||'Mapa').slice(0,100),cols,rows,w,d,factor,toWorld,height,type,objects,spawns:objects.filter(o=>o.kind==='spawn'),objectives:objects.filter(o=>o.kind==='objective')};
}
export function readMap(storage){const raw=storage.getItem(mapKey);return raw?compileMap(JSON.parse(raw)):null}
