// Volumes locais aproximados do modelo procedural; coordenadas x/y/z.
export const hullBounds=[[-2.08,.35,-3.28],[2.08,2.18,3.28]];
export const turretBounds=[[-1.65,-.12,-1.65],[1.65,1.42,1.65]];
// Interseção contínua segmento/AABB: retorna fração do percurso ou Infinity.
export function segmentBox(a,b,bounds){let lo=0,hi=1;for(let i=0;i<3;i++){const d=b[i]-a[i],min=bounds[0][i],max=bounds[1][i];if(Math.abs(d)<1e-9){if(a[i]<min||a[i]>max)return Infinity;continue;}let x=(min-a[i])/d,y=(max-a[i])/d;if(x>y)[x,y]=[y,x];lo=Math.max(lo,x);hi=Math.min(hi,y);if(lo>hi)return Infinity;}return lo;}
export function applyDamage(hp,amount){const next=Math.max(0,hp-Math.max(0,amount));return {hp:next,damage:hp-next,dead:next===0};}
