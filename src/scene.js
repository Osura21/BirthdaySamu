import * as THREE from 'three';

export function initScene(container, reducedMotion) {
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ alpha:true, antialias:true, powerPreference:'low-power' }); }
  catch { container.classList.add('scene-fallback'); return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.25));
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
  const heart=new THREE.Mesh(geometry,new THREE.MeshPhysicalMaterial({color:0xd6a091,metalness:.3,roughness:.3,clearcoat:1,clearcoatRoughness:.16}));
  heart.rotation.set(.16,-.4,-.28);heart.scale.setScalar(.75);scene.add(heart);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(1.47,.007,8,100),new THREE.MeshBasicMaterial({color:0xdab9f2,transparent:true,opacity:.35}));ring.rotation.set(1.1,.4,-.4);scene.add(ring);
  const orbitFlower = makeFlower({ petalColor: 0xe8d3bd, centerColor: 0xf1c989 });
  orbitFlower.position.set(1.25, -1.05, -.2);
  orbitFlower.scale.setScalar(.48);
  scene.add(orbitFlower);
  let frame,visible=false,pointerX=0,pointerY=0,lastPaint=0;
  function render(t=0){
    frame=0;
    if(!visible||document.hidden||document.body.classList.contains('modal-open'))return;
    if(t-lastPaint>=32 || !lastPaint){
      lastPaint=t;
      heart.rotation.y=-.4+Math.sin(t*.00055)*.3+pointerX*.15;heart.rotation.x=.16+pointerY*.12;heart.position.y=Math.sin(t*.0009)*.09;orbitFlower.rotation.z=Math.sin(t*.0007)*.12;orbitFlower.rotation.y=t*.00045;renderer.render(scene,camera);
    }
    if(!reducedMotion.matches)frame=requestAnimationFrame(render);
  }
  function restart(){cancelAnimationFrame(frame);lastPaint=0;frame=requestAnimationFrame(render);}
  const visibility=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;restart();});visibility.observe(container);
  new MutationObserver(restart).observe(document.body,{attributes:true,attributeFilter:['class']});
  const resize=new ResizeObserver(()=>{if(!container.clientWidth||!container.clientHeight)return;renderer.setSize(container.clientWidth,container.clientHeight,false);camera.aspect=container.clientWidth/container.clientHeight;camera.updateProjectionMatrix();restart();});resize.observe(container);
  document.querySelector('.hero').addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||reducedMotion.matches)return;pointerX=(e.clientX/innerWidth-.5)*2;pointerY=(e.clientY/innerHeight-.5)*2;},{passive:true});
  document.addEventListener('visibilitychange',restart);reducedMotion.addEventListener('change',restart);
  renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();cancelAnimationFrame(frame);container.classList.add('scene-fallback');renderer.domElement.style.display='none';});
  restart();
}

function makeFlower({ petalColor = 0xd5aeea, centerColor = 0xf0c78e } = {}) {
  const flower = new THREE.Group();
  flower.userData.petals = [];
  const petalGeometry = new THREE.SphereGeometry(0.28, 18, 12);
  for (let i = 0; i < 6; i++) {
    const petal = new THREE.Mesh(
      petalGeometry,
      new THREE.MeshPhysicalMaterial({ color: petalColor, roughness: .3, metalness: .05, clearcoat: .55, clearcoatRoughness: .2, transparent: true, opacity: .92 }),
    );
    const angle = (i / 6) * Math.PI * 2;
    petal.position.set(Math.cos(angle) * .3, Math.sin(angle) * .3, Math.sin(angle) * .08);
    petal.scale.set(.72, 1.35, .34);
    petal.rotation.z = angle;
    flower.add(petal);
    flower.userData.petals.push(petal);
  }
  const center = new THREE.Mesh(
    new THREE.SphereGeometry(.2, 18, 12),
    new THREE.MeshPhysicalMaterial({ color: centerColor, roughness: .24, metalness: .2, clearcoat: .8 }),
  );
  center.position.z = .14;
  flower.add(center);
  return flower;
}

export function initWelcomeScene(container, reducedMotion) {
  if (!container) return;
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' }); }
  catch { container.classList.add('scene-fallback'); return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1));
  renderer.setClearColor(0, 0);
  container.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, .1, 100);
  camera.position.set(0, 0, 8);
  scene.add(new THREE.HemisphereLight(0xf6e5ff, 0x2c173e, 2.4));
  const key = new THREE.DirectionalLight(0xffe8fb, 3.6);
  key.position.set(-4, 4, 5);
  scene.add(key);
  const flowers = [
    { object: makeFlower({ petalColor: 0xd0a4e7 }), x: -3.2, y: 1.1, s: .85, phase: 0 },
    { object: makeFlower({ petalColor: 0xf0dce9 }), x: 3.15, y: .9, s: .76, phase: 2 },
    { object: makeFlower({ petalColor: 0xb98ed6 }), x: -3.8, y: -1.9, s: .58, phase: 1 },
    { object: makeFlower({ petalColor: 0xe5b7d0 }), x: 3.75, y: -2.05, s: .62, phase: 3 },
  ];
  flowers.forEach(({ object, x, y, s }) => { object.position.set(x, y, -1); object.scale.setScalar(s); scene.add(object); });
  const crystal = new THREE.Mesh(
    new THREE.IcosahedronGeometry(.48, 1),
    new THREE.MeshPhysicalMaterial({ color: 0xc89be6, roughness: .16, metalness: .25, clearcoat: 1, transparent: true, opacity: .58 }),
  );
  crystal.position.set(0, 1.55, -1.85);
  scene.add(crystal);
  const crystalHalo = new THREE.Mesh(
    new THREE.TorusGeometry(.7, .008, 8, 80),
    new THREE.MeshBasicMaterial({ color: 0xe2baf1, transparent: true, opacity: .55 }),
  );
  crystalHalo.position.copy(crystal.position);
  crystalHalo.rotation.set(.8, .2, -.4);
  scene.add(crystalHalo);
  const stars = new THREE.Group();
  for (let i = 0; i < 17; i++) {
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(.018 + Math.random() * .025, 8, 8), new THREE.MeshBasicMaterial({ color: i % 3 === 0 ? 0xf0c8e6 : 0xd8b9f5, transparent: true, opacity: .75 }));
    mesh.position.set((Math.random() - .5) * 7.8, (Math.random() - .5) * 5.5, -1.2 + Math.random() * .3);
    stars.add(mesh);
  }
  scene.add(stars);
  const dialog = container.closest('dialog');
  let frame, visible = dialog?.open ?? true, lastPaint = 0;
  const resize = new ResizeObserver(() => { renderer.setSize(container.clientWidth, container.clientHeight, false); camera.aspect = container.clientWidth / Math.max(1, container.clientHeight); camera.updateProjectionMatrix(); });
  resize.observe(container);
  dialog?.addEventListener('close', () => { visible = false; cancelAnimationFrame(frame); });
  dialog?.addEventListener('birthday:open', () => { visible = true; restart(); });
  function render(t = 0) {
    if (!visible || document.hidden) return;
    if(t-lastPaint<32 && lastPaint){frame=requestAnimationFrame(render);return;}
    lastPaint=t;
    flowers.forEach(({ object, y, phase }) => {
      object.rotation.z = Math.sin(t * .00045 + phase) * .08;
      object.rotation.y = Math.sin(t * .0006 + phase) * .18;
      object.position.y = y + Math.sin(t * .0007 + phase) * .06;
      object.userData.petals?.forEach((petal, i) => { petal.scale.y = 1.28 + Math.sin(t * .0012 + phase + i) * .1; });
    });
    crystal.rotation.x = t * .00035;
    crystal.rotation.y = t * .00055;
    crystal.position.y = 1.55 + Math.sin(t * .0008) * .08;
    crystalHalo.position.y = crystal.position.y;
    crystalHalo.rotation.z = -.4 + t * .00018;
    stars.rotation.z = t * .000025;
    renderer.render(scene, camera);
    if (!reducedMotion.matches) frame = requestAnimationFrame(render);
  }
  function restart() { cancelAnimationFrame(frame); render(); }
  document.addEventListener('visibilitychange', restart);
  reducedMotion.addEventListener('change', restart);
  renderer.domElement.addEventListener('webglcontextlost', event => { event.preventDefault(); cancelAnimationFrame(frame); renderer.domElement.style.display = 'none'; });
  render();
}
