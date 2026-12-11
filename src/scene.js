import * as THREE from 'three';

export function initScene(container, reducedMotion) {
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ alpha:true, antialias:true, powerPreference:'low-power' }); }
  catch { container.classList.add('scene-fallback'); return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5));
  renderer.setClearColor(0x000000,0);
  container.appendChild(renderer.domElement);
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(35,1,.1,100);
  camera.position.set(0,0,7);
  scene.add(new THREE.HemisphereLight(0xf4dfff,0x48305c,3));
  const key=new THREE.DirectionalLight(0xffe1ff,5);key.position.set(-3,4,5);scene.add(key);
  const rim=new THREE.DirectionalLight(0x9f6fff,4);rim.position.set(4,-1,2);scene.add(rim);
  const shape=new THREE.Shape();
  shape.moveTo(0,-1.05);
  shape.bezierCurveTo(-.22,-.77,-1.23,-.15,-1.23,.5);
  shape.bezierCurveTo(-1.23,1.2,-.35,1.47,0,.78);
  shape.bezierCurveTo(.35,1.47,1.23,1.2,1.23,.5);
  shape.bezierCurveTo(1.23,-.15,.22,-.77,0,-1.05);
  const geometry=new THREE.ExtrudeGeometry(shape,{depth:.38,bevelEnabled:true,bevelSegments:8,steps:1,bevelSize:.2,bevelThickness:.23,curveSegments:32});
  geometry.center();
  const heart=new THREE.Mesh(geometry,new THREE.MeshPhysicalMaterial({color:0xb48bd9,metalness:.5,roughness:.24,clearcoat:1,clearcoatRoughness:.16}));
  heart.rotation.set(.16,-.4,-.28);heart.scale.setScalar(.75);scene.add(heart);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(1.47,.007,8,100),new THREE.MeshBasicMaterial({color:0xdab9f2,transparent:true,opacity:.35}));ring.rotation.set(1.1,.4,-.4);scene.add(ring);
  let frame,visible=true,pointerX=0,pointerY=0;
  function render(t=0){heart.rotation.y=-.4+Math.sin(t*.00055)*.3+pointerX*.15;heart.rotation.x=.16+pointerY*.12;heart.position.y=Math.sin(t*.0009)*.09;renderer.render(scene,camera);if(visible&&!document.hidden&&!reducedMotion.matches)frame=requestAnimationFrame(render);}
  function restart(){cancelAnimationFrame(frame);if(visible&&!document.hidden)render();}
  const resize=new ResizeObserver(()=>{renderer.setSize(container.clientWidth,container.clientHeight,false);camera.aspect=container.clientWidth/container.clientHeight;camera.updateProjectionMatrix();if(reducedMotion.matches)render();});resize.observe(container);
  const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;restart();});observer.observe(container);
  document.querySelector('.hero').addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||reducedMotion.matches)return;pointerX=(e.clientX/innerWidth-.5)*2;pointerY=(e.clientY/innerHeight-.5)*2;},{passive:true});
  document.addEventListener('visibilitychange',restart);reducedMotion.addEventListener('change',restart);
  renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();cancelAnimationFrame(frame);container.classList.add('scene-fallback');renderer.domElement.style.display='none';});
  render();
}
