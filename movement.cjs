// Shared fixed 60 Hz movement for server simulation and client prediction.
function stepMovement(p,a,blocked){const dt=1/60;let f=Number(a.f)||0,r=Number(a.r)||0,l=Math.hypot(f,r)||1,speed=(a.aim?2:a.sprint?5.7:3.6)*dt;const dx=(-Math.sin(a.yaw||0)*f+Math.cos(a.yaw||0)*r)/l*speed,dz=(-Math.cos(a.yaw||0)*f-Math.sin(a.yaw||0)*r)/l*speed;
const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.07));for(let i=0;i<n;i++){if(!blocked(p.x+dx/n,p.z))p.x+=dx/n;if(!blocked(p.x,p.z+dz/n))p.z+=dz/n}p.y=Number.isFinite(p.y)?p.y:1.68;p.vy=Number.isFinite(p.vy)?p.vy:0;
if(Number.isInteger(a.jump)&&a.jump>(p.jumpAck||0)){p.jumpAck=a.jump;if(p.y<=1.68001)p.vy=4.5;}p.vy-=12*dt;p.y=Math.max(1.68,p.y+p.vy*dt);if(p.y===1.68)p.vy=0;}
module.exports={stepMovement};
