// Identical spatial queries and fixed-step movement run in the browser and server.
const MOVE_EYE=1.68,MOVE_STEP=.34;
function makeSceneWorld(layout){const bounds=layout.bounds||[-19.35,19.35,-11.9,18.2],segments=layout.segments||[],floors=layout.floors||[];const cells=new Map(),floorCells=new Map();
function insert(map,minX,maxX,minZ,maxZ,index){for(let x=Math.floor(minX/2);x<=Math.floor(maxX/2);x++)for(let z=Math.floor(minZ/2);z<=Math.floor(maxZ/2);z++){const k=x+','+z;if(!map.has(k))map.set(k,[]);map.get(k).push(index)}}
segments.forEach((s,i)=>insert(cells,Math.min(s.a[0],s.b[0])-.4,Math.max(s.a[0],s.b[0])+.4,Math.min(s.a[1],s.b[1])-.4,Math.max(s.a[1],s.b[1])+.4,i));
floors.forEach((t,i)=>insert(floorCells,Math.min(t[0],t[3],t[6]),Math.max(t[0],t[3],t[6]),Math.min(t[2],t[5],t[8]),Math.max(t[2],t[5],t[8]),i));
function height(t,x,z){const ax=t[0],az=t[2],bx=t[3],bz=t[5],cx=t[6],cz=t[8],den=(bz-cz)*(ax-cx)+(cx-bx)*(az-cz);if(Math.abs(den)<1e-10)return null;const a=((bz-cz)*(x-cx)+(cx-bx)*(z-cz))/den,b=((cz-az)*(x-cx)+(ax-cx)*(z-cz))/den,c=1-a-b;if(a<-.0001||b<-.0001||c<-.0001)return null;return a*t[1]+b*t[4]+c*t[7]}
function surfaces(x,z){return(floorCells.get(Math.floor(x/2)+','+Math.floor(z/2))||[]).map(i=>height(floors[i],x,z)).filter(h=>h!==null)}
function floor(x,z,limit=Infinity){let best=null;for(const y of surfaces(x,z))if(y<=limit+.0001&&(best===null||y>best))best=y;if(!floors.length&&x>=bounds[0]&&x<=bounds[1]&&z>=bounds[2]&&z<=bounds[3])return 0;return best}
function ceiling(x,z,above){let best=null;for(const y of surfaces(x,z))if(y>above+.03&&(best===null||y<best))best=y-.16;return best}
function blocked(x,z,foot=0,r=.33){if(x<bounds[0]+r||x>bounds[1]-r||z<bounds[2]+r||z>bounds[3]-r)return true;for(const i of cells.get(Math.floor(x/2)+','+Math.floor(z/2))||[]){const s=segments[i];if(s.maxY<=foot+MOVE_STEP+.015||s.minY>=foot+MOVE_EYE-.04)continue;const dx=s.b[0]-s.a[0],dz=s.b[1]-s.a[1],len=dx*dx+dz*dz,t=len?Math.max(0,Math.min(1,((x-s.a[0])*dx+(z-s.a[1])*dz)/len)):0;if(Math.hypot(x-s.a[0]-dx*t,z-s.a[1]-dz*t)<r)return true}return false}
function ray(origin,dir,max=100){let best=max;for(const s of segments){const ax=s.a[0]-origin[0],az=s.a[1]-origin[2],vx=s.b[0]-s.a[0],vz=s.b[1]-s.a[1],den=dir[0]*vz-dir[2]*vx;if(Math.abs(den)<1e-10)continue;const t=(ax*vz-az*vx)/den,u=(ax*dir[2]-az*dir[0])/den,y=origin[1]+dir[1]*t;if(t>.02&&u>=0&&u<=1&&y>=s.minY-.01&&y<=s.maxY+.01)best=Math.min(best,t)}
// Floor triangles also block shots between storeys.
if(Math.abs(dir[1])>1e-9)for(const t of floors){const flat=Math.max(t[1],t[4],t[7])-Math.min(t[1],t[4],t[7])<.02;if(!flat)continue;const d=(t[1]-origin[1])/dir[1];if(d>.02&&d<best&&height(t,origin[0]+dir[0]*d,origin[2]+dir[2]*d)!==null)best=d;}return best}
return{bounds,segments,floors,floor,ceiling,blocked,ray};}
function stepMovement(p,a,world){const dt=1/60,w=typeof world==='function'?{blocked:(x,z)=>world(x,z),floor:()=>0,ceiling:()=>null}:world;p.y=Number.isFinite(p.y)?p.y:MOVE_EYE;p.vy=Number.isFinite(p.vy)?p.vy:0;let foot=p.y-MOVE_EYE,support=w.floor(p.x,p.z,foot+.07),grounded=support!==null&&Math.abs(foot-support)<.085&&p.vy<=0;
if(Number.isInteger(a.jump)&&a.jump>(p.jumpAck||0)){p.jumpAck=a.jump;if(grounded){p.vy=4.5;grounded=false}}
const f=Number(a.f)||0,r=Number(a.r)||0,len=Math.max(1,Math.hypot(f,r)),speed=(a.aim?2:a.sprint?5.7:3.6)*dt,dx=(-Math.sin(a.yaw||0)*f+Math.cos(a.yaw||0)*r)/len*speed,dz=(-Math.cos(a.yaw||0)*f-Math.sin(a.yaw||0)*r)/len*speed,steps=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.06));
for(let i=0;i<steps;i++){for(const[tx,tz]of[[p.x+dx/steps,p.z],[null,null]]){const x=tx===null?p.x:tx,z=tz===null?p.z+dz/steps:tz;if(w.blocked(x,z,foot))continue;const floor=w.floor(x,z,foot+MOVE_STEP);if(grounded&&floor!==null&&floor>=foot-.35){foot=floor;p.y=foot+MOVE_EYE;}p.x=x;p.z=z;}}
const oldFoot=foot;p.vy-=12*dt;let next=foot+p.vy*dt;support=w.floor(p.x,p.z,Math.max(oldFoot+.025,next));if(p.vy<=0&&support!==null&&next<=support+.0001){next=support;p.vy=0}const cap=w.ceiling(p.x,p.z,oldFoot+MOVE_EYE+.08);if(cap!==null&&next+MOVE_EYE+.1>cap&&p.vy>0){next=Math.max(oldFoot,cap-MOVE_EYE-.1);p.vy=0;}p.y=next+MOVE_EYE;
}
module.exports={makeSceneWorld,stepMovement,MOVE_EYE};
