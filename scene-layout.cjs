// Stair tower specs in metres. Shared with geometry tests; no renderer dependency.
function createStairLayout(levels,cx=37){const boxes=[],routes=[],ramps=[];const add=(name,x,y,z,w,h,d,kind='steel')=>boxes.push({name,x,y,z,w,h,d,kind});
for(let i=0;i<levels.length-1;i++){const base=levels[i],top=levels[i+1],half=(top-base)/2,n=Math.ceil(half/.16),dz=6/n,route=[];route.push([cx-1.1,base,18.5]);
const ramp=(x,z0,z1,y0,y1)=>{const a=x-.85,b=x+.85;ramps.push([a,y0,z0,b,y0,z0,b,y1,z1],[a,y0,z0,b,y1,z1,a,y1,z1]);};
ramp(cx-1.1,18,12.75,base,base+half);ramp(cx+1.1,12.75,17.2,base+half,top);
for(let j=0;j<n;j++){const y=base+(j+1)*half/n,z=18-(j+.5)*dz;add('stair-left',cx-1.1,y-.08,z,1.7,.16,dz+.015,'tread');route.push([cx-1.1,y,z]);}
add('mid-landing',cx,base+half-.08,11.5,4.3,.16,2.5,'tread');route.push([cx-1.1,base+half,11.5],[cx+1.1,base+half,11.5]);
for(let j=0;j<n;j++){const y=base+half+(j+1)*half/n,z=12+(j+.5)*dz;add('stair-right',cx+1.1,y-.08,z,1.7,.16,dz+.015,'tread');route.push([cx+1.1,y,z]);}
add('floor-landing',cx,top-.08,19,4.3,.16,3.6,'tread');add('bridge-cross',cx+2.5,top-.08,18.7,3.5,.16,1.4,'tread');add('bridge-in',cx+3.6,top-.08,13.3,1.5,.16,11.2,'tread');add('entry-platform',cx+4,top-.08,7.8,4,.16,4,'tread');route.push([cx+1.1,top,19],[cx+3.6,top,19],[cx+3.6,top,8.5],[cx+4,top,7.8]);routes.push(route);
// Posts sit outside the walkable tread widths, leaving each turn open.
for(let j=0;j<=n;j+=2){const z1=18-j*dz,z2=12+j*dz,y1=base+j*half/n,y2=base+half+j*half/n;for(let x of[cx-2.03,cx-.17])add('stair-rail-post',x,y1+.52,z1,.045,1.04,.045,'rail');for(let x of[cx+.17,cx+2.03])add('stair-rail-post',x,y2+.52,z2,.045,1.04,.045,'rail');}
for(let z of[10.3,20.6])for(let x of[cx-2.05,cx+2.05])add('landing-post',x,top+.5,z,.05,1,.05,'rail');
}
const ymax=levels.at(-1);for(let x of[cx-2.35,cx+2.35])for(let z of[10.6,19.9])add('tower-support',x,ymax/2,z,.12,ymax+.3,.12,'steel');
add('entry-platform',cx,levels[0]-.08,19,4.3,.16,2,'tread');return{boxes,routes,ramps,guards:levels.slice(0,-1).flatMap((base,i)=>{const top=levels[i+1],half=(top-base)/2,out=[];for(let j=0;j<24;j++){const t0=j/24,t1=(j+1)/24;for(const [x,z0,z1,y0,y1] of [[cx-.17,17.2-4.45*t0,17.2-4.45*t1,base+half*(.8+4.45*t0)/5.25,base+half*(.8+4.45*t1)/5.25],[cx+.17,12.75+4.45*t0,12.75+4.45*t1,base+half+half*t0,base+half+half*t1]]){out.push({a:[x,z0],b:[x,z1],minY:Math.min(y0,y1)-.04,maxY:Math.max(y0,y1)+1.05});}}return out;})};}
module.exports={createStairLayout};
