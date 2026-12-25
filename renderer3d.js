import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";
(()=>{
const root=document.getElementById("game-shell");
let renderer;
try{renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:"high-performance"});}catch(e){console.error("WebGL unavailable",e);return}
renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));renderer.setSize(root.clientWidth,root.clientHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.domElement.id="world3d";renderer.domElement.style.cssText="position:absolute;inset:0;width:100%;height:100%;z-index:1;pointer-events:none";root.insertBefore(renderer.domElement,root.querySelector(".hud"));
const scene=new THREE.Scene();scene.background=new THREE.Color(0x82918a);scene.fog=new THREE.Fog(0x82918a,35,105);
const camera=new THREE.PerspectiveCamera(65,root.clientWidth/root.clientHeight,.1,160);
scene.add(new THREE.HemisphereLight(0xcce5dc,0x354238,2));const sun=new THREE.DirectionalLight(0xffe4bd,2.5);sun.position.set(-15,24,12);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);scene.add(sun);
const mat=(c,r=.8,m=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});
const m={soil:mat(0x465343),grass:mat(0x536b48),concrete:mat(0x68716b),dark:mat(0x202c2b),metal:mat(0x465b5b,.35,.65),rust:mat(0x80543a),stone:mat(0x77796b),leaf:[0x294b36,0x365c3c,0x486b42].map(c=>mat(c)),trunk:mat(0x4a392c),gold:mat(0xffc64b,.28,.4),cyan:mat(0x5be5d0,.2,.4),red:mat(0xd65b3f),suit:mat(0xb77a3c),trim:mat(0xe8c27a),skin:mat(0xc98d65),pants:mat(0x202e35),black:mat(0x172124),white:mat(0xd8dfd2),glow:new THREE.MeshBasicMaterial({color:0x4df6d7})};
function mesh(g,ma,x,y,z,p=scene){const o=new THREE.Mesh(g,ma);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;p.add(o);return o}
function box(w,h,d,ma,x,y,z,p=scene){return mesh(new THREE.BoxGeometry(w,h,d),ma,x,y,z,p)}
function sphere(r,ma,x,y,z,p=scene){return mesh(new THREE.SphereGeometry(r,18,14),ma,x,y,z,p)}
function cylinder(rt,rb,h,ma,x,y,z,p=scene){return mesh(new THREE.CylinderGeometry(rt,rb,h,12),ma,x,y,z,p)}
const ground=mesh(new THREE.PlaneGeometry(180,180),m.soil,0,-.15,-24);ground.rotation.x=-Math.PI/2;
for(let i=0;i<24;i++){const x=(i%6-3)*5.5,z=-i*3.6+7;box(4,.08,3,m.grass,x,-.06,z)}
// Broken perimeter walls and abandoned research compound.
for(const side of [-1,1]){for(let i=0;i<9;i++){const z=-i*7-8;box(1.1,2.5+(i%3)*.7,5,m.stone,side*17,1.1,z);box(1.3,.22,5.2,m.concrete,side*17,2.4+(i%3)*.7,z);cylinder(.28,.38,4.5,m.trunk,side*(10+i%3*3),2.2,z-2,scene);const crown=sphere(1.8,m.leaf[i%3],side*(10+i%3*3),4.7,z-2);crown.scale.set(1.1,1.4,1.1)}}
const bunker=new THREE.Group();scene.add(bunker);\n// Build the bunker from separate wall sections so the entrance is a real opening, not a doorway painted onto a solid block.\nbox(.6,5,9,m.concrete,-5.7,2.5,-37,bunker);box(.6,5,9,m.concrete,5.7,2.5,-37,bunker);box(12,5,.6,m.concrete,0,2.5,-41.2,bunker);box(12,.5,9,m.dark,0,5.1,-37,bunker);box(2.6,5,.6,m.concrete,-4.7,2.5,-32.5,bunker);box(2.6,5,.6,m.concrete,4.7,2.5,-32.5,bunker);box(6.8,1.8,.6,m.concrete,0,4.1,-32.5,bunker);\nbox(8.5,.35,1,m.metal,0,4.9,-32,bunker);for(let x=-3;x<=3;x+=2)box(.12,2.4,.18,m.cyan,x,2,-32,bunker);box(8,.18,8,m.concrete,0,.05,-37,bunker);\nconst blastDoors=new THREE.Group();bunker.add(blastDoors);const leftDoor=box(3.35,3.35,.28,m.metal,-1.68,1.75,-32.18,blastDoors);const rightDoor=box(3.35,3.35,.28,m.metal,1.68,1.75,-32.18,blastDoors);for(const x of [-1.7,1.7]){box(.16,2.9,.08,m.gold,x,1.75,-32,blastDoors)}const doorLight=new THREE.PointLight(0x58e8d3,2.2,12);doorLight.position.set(0,3.4,-31.5);bunker.add(doorLight);box(.25,3.2,8,m.dark,-4,1.7,-37,bunker);box(.25,3.2,8,m.dark,4,1.7,-37,bunker);box(8,3.2,.25,m.dark,0,1.7,-41,bunker);box(5,.5,.35,m.metal,0,1.3,-40.7,bunker);for(let x=-2;x<=2;x+=1)box(.45,.28,.12,m.glow,x,1.75,-40.48,bunker);box(1.2,.12,1.2,m.gold,0,2.8,-40.4,bunker);
for(let side of [-1,1]){box(1.2,3,1.2,m.rust,side*7,1.5,-23);box(1.5,.25,1.5,m.gold,side*7,3.1,-23)}
// Scattered cover, crates, rocks, wreckage.
for(let i=0;i<18;i++){const x=Math.sin(i*7.13)*13,z=-i*3.1-4;if(i%3===0){box(2,1.5,1.8,m.rust,x,.75,z);box(2.1,.12,1.9,m.metal,x,1.55,z)}else{const rock=sphere(.8+(i%4)*.18,m.stone,x,.45,z);rock.scale.set(1.4,.8,1.1)}}
const player=new THREE.Group();scene.add(player);
const torso=box(.9,1.15,.52,m.suit,0,1.55,0,player);box(.94,.16,.56,m.trim,0,1.05,0,player);sphere(.34,m.skin,0,2.38,0,player);const helmet=sphere(.39,m.black,0,2.58,-.03,player);helmet.scale.set(1,.58,1);
box(.35,.5,.3,m.metal,0,1.6,-.38,player);
const arms=[],legs=[];for(const s of [-1,1]){const a=new THREE.Group();a.position.set(s*.55,1.9,0);player.add(a);cylinder(.13,.16,.72,m.suit,0,-.34,0,a);sphere(.13,m.skin,0,-.72,0,a);arms.push(a);const l=new THREE.Group();l.position.set(s*.23,1.05,0);player.add(l);cylinder(.17,.13,.8,m.pants,0,-.38,0,l);box(.34,.18,.56,m.black,0,-.82,.12,l);legs.push(l)}
const rifle=box(.14,.14,1.15,m.metal,.52,1.65,.58,player);rifle.rotation.x=-.08;
const enemies=[];
function makeEnemy(e){const g=new THREE.Group();scene.add(g);box(.8,.9,.55,m.dark,0,1.1,0,g);sphere(.42,m.red,0,1.85,0,g);box(.58,.13,.18,m.glow,0,1.86,.36,g);for(const s of [-1,1]){cylinder(.09,.1,.65,m.metal,s*.48,.85,0,g);sphere(.13,m.red,s*.48,.5,0,g)}return g}
const cells=[];for(let i=0;i<3;i++){const g=new THREE.Group();scene.add(g);box(.7,.85,.55,m.dark,0,.5,0,g);box(.45,.6,.12,m.glow,0,.55,.32,g);const ring=mesh(new THREE.TorusGeometry(.7,.055,8,24),m.cyan,0,.5,0,g);ring.rotation.x=Math.PI/2;cells.push(g)}
const beacon=new THREE.Group();scene.add(beacon);cylinder(1.2,1.4,.5,m.metal,0,.25,0,beacon);cylinder(.25,.25,2.4,m.cyan,0,1.5,0,beacon);sphere(.48,m.glow,0,2.8,0,beacon);beacon.position.set(0,0,-47);
const shotMeshes=new Map();
function resize(){renderer.setSize(root.clientWidth,root.clientHeight,false);camera.aspect=root.clientWidth/root.clientHeight;camera.updateProjectionMatrix()}addEventListener("resize",resize);
window.Bunker3D={render(d){const p=d.player;player.position.set(p.x,0,p.z);player.rotation.y=p.yaw||0;const doorOpen=THREE.MathUtils.smoothstep(1-Math.abs(p.z+30.5)/5,0,1);leftDoor.position.x=-1.68-doorOpen*2.05;rightDoor.position.x=1.68+doorOpen*2.05;doorLight.intensity=1.4+doorOpen*1.8;const moving=d.state==="play";const t=d.elapsed*10;legs[0].rotation.x=moving?Math.sin(t)*.48:0;legs[1].rotation.x=moving?-Math.sin(t)*.48:0;arms[0].rotation.x=moving?-Math.sin(t)*.32:0;arms[1].rotation.x=moving?Math.sin(t)*.32:0;
d.enemies.forEach((e,i)=>{let g=enemies[i];if(!g){g=makeEnemy(e);enemies[i]=g}g.visible=e.alive;g.position.set(e.x,0,e.z);if(e.alive)g.rotation.y=Math.sin(d.elapsed*1.4+i)*.25});
d.pickups.forEach((v,i)=>{const g=i<3?cells[i]:beacon;if(i<3){g.visible=!v.got;g.position.set(v.x,.25+Math.sin(d.elapsed*2+i)*.12,v.z)}else g.position.set(v.x,0,v.z)});
const activeShots=new Set();for(const b of d.bullets){if(!b.__id)b.__id=THREE.MathUtils.generateUUID();activeShots.add(b.__id);let shot=shotMeshes.get(b.__id);if(!shot){shot=sphere(b.team==="enemy"?.13:.09,b.team==="enemy"?m.red:m.gold,b.x,1.6,b.z);shotMeshes.set(b.__id,shot)}shot.position.set(b.x,1.6,b.z)}for(const [id,shot] of shotMeshes){if(!activeShots.has(id)){scene.remove(shot);shot.geometry.dispose();shotMeshes.delete(id)}}
const yaw=p.yaw+(d.aimX||0)*.58;const target=new THREE.Vector3(p.x+Math.sin(yaw)*2,2.65,p.z+7.8-Math.cos(yaw)*2);const desired=new THREE.Vector3(p.x+Math.sin(yaw)*1.8,5.1,p.z+10.5-Math.cos(yaw)*1.8);camera.position.lerp(desired,.12);camera.lookAt(target);renderer.render(scene,camera)}};
})();