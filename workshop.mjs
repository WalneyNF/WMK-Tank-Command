export const parts={casco:{name:'Carroceria',cost:30},motor:{name:'Motor virtual',cost:45},esteiras:{name:'Conjunto de esteiras',cost:25},torre:{name:'Conjunto da torre',cost:35}};
export function condition(unit){return {casco:Math.round(100*unit.hp/unit.maxHp),...unit.modules};}
export function quote(key,value){return Math.ceil(parts[key].cost*(100-value)/100);}
export function repair(state,key,credits){if(!Object.hasOwn(parts,key)||!Number.isFinite(state[key])||state[key]<0||state[key]>=100)throw Error('Serviço indisponível');const cost=quote(key,state[key]);if(credits<cost)throw Error('Créditos insuficientes');return {state:{...state,[key]:100},credits:credits-cost,cost};}
