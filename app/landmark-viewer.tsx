// This Z-Anatomy-specific viewer and adapted assets are licensed CC BY-SA 4.0.
// Original code: Forma Anatomy. Model attribution: Z-Anatomy and BodyParts3D.
import {useEffect,useRef,useState} from 'react';
import * as T from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
type Marker={name:string;point:number[];normal:number[];surfaceErrorMm:number};
type Bone={name:string;file:string;source:string;points:Marker[]};
const ATTACHMENT_REFERENCE:Record<string,string>={
 'Supraglenoid tubercle':'Biceps brachii (long head) — origin.',
 'Coracoid process':'Biceps brachii (short head) and coracobrachialis — origins.',
 'Radial tuberosity':'Biceps brachii — insertion.',
 'Infraglenoid tubercle':'Triceps brachii (long head) — origin.',
 'Olecranon':'Triceps brachii — insertion.',
 'Acromion':'Deltoid (acromial fibers) — origin.',
 'Spine of scapula':'Deltoid (posterior fibers) — origin.',
 'Ulnar tuberosity':'Brachialis — insertion region.',
 'Coronoid process of ulna':'Brachialis — insertion region.',
};
export default function LandmarkViewer(){
 const [bones,setBones]=useState<Bone[]>([]),[boneIndex,setBoneIndex]=useState(0),[markerIndex,setMarkerIndex]=useState(0),[message,setMessage]=useState('Loading landmark catalogue…');
 const host=useRef<HTMLDivElement>(null),markerRef=useRef(0),setView=useRef<()=>void>(()=>{});
 const bone=bones[boneIndex],marker=bone?.points[markerIndex];
 markerRef.current=markerIndex;
 useEffect(()=>{let alive=true;fetch('/landmarks/index.json').then(r=>{if(!r.ok)throw Error('Catalogue unavailable');return r.json()}).then(d=>{if(alive){setBones(d);setMessage('Loading source bone…')}}).catch(()=>{if(alive)setMessage('Landmark catalogue unavailable.')});return()=>{alive=false}},[]);
 useEffect(()=>{if(!bone||!host.current)return;const el=host.current;let disposed=false,raf=0,dirty=true;
  let renderer:T.WebGLRenderer;try{renderer=new T.WebGLRenderer({antialias:true,alpha:false});}catch{setMessage('WebGL unavailable in this browser. Landmark labels and source details remain available.');return}
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.setClearColor('#edf3f2');renderer.outputColorSpace=T.SRGBColorSpace;el.appendChild(renderer.domElement);
  renderer.domElement.setAttribute('aria-label','Z-Anatomy source bone with selected anatomical landmark');
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(38,1,.001,10),controls=new OrbitControls(cam,renderer.domElement);
  controls.addEventListener("change",()=>{dirty=true});
  const material=new T.MeshStandardMaterial({color:'#e1d0a9',roughness:.62,metalness:0,side:T.DoubleSide});
  scene.add(new T.HemisphereLight(0xffffff,0xb4bcc0,2));const light=new T.DirectionalLight(0xfff6e7,2.3);light.position.set(1,1,2);scene.add(light);
  const pointMarker=new T.Mesh(new T.SphereGeometry(.0025,16,12),new T.MeshBasicMaterial({color:0x036e70,depthTest:false}));pointMarker.renderOrder=10;pointMarker.visible=false;scene.add(pointMarker);
  let model:T.Object3D|undefined,center=new T.Vector3(),size=.2;
  const label=document.createElement('div');label.className='landmark-model-label';el.appendChild(label);label.hidden=true;
  const orient=()=>{if(!model||disposed)return;const p=bone.points[markerRef.current]??bone.points[0];pointMarker.position.fromArray(p.point);pointMarker.scale.setScalar(size/.2);pointMarker.visible=true;label.textContent=p.name;const n=new T.Vector3().fromArray(p.normal).normalize();if(n.lengthSq()<.01)n.set(0,0,1);controls.target.copy(center);cam.position.copy(center).addScaledVector(n,size*2.1);controls.update();dirty=true;};
  setView.current=orient;const resize=()=>{const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;dirty=true;renderer.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix()};const observer=new ResizeObserver(resize);observer.observe(el);resize();
  setMessage('Loading source bone…');new GLTFLoader().load(bone.file,g=>{if(disposed){g.scene.traverse(o=>{if(o instanceof T.Mesh)o.geometry.dispose()});return;}model=g.scene;model.traverse(o=>{if(o instanceof T.Mesh){o.geometry.computeVertexNormals();o.material=material}});scene.add(model);const box=new T.Box3().setFromObject(model);box.getCenter(center);size=box.getSize(new T.Vector3()).length();cam.near=Math.max(.0001,size/500);cam.far=size*100;cam.updateProjectionMatrix();controls.minDistance=size*.1;controls.maxDistance=size*6;orient();setMessage('')},undefined,()=>{if(!disposed)setMessage('Source bone could not be loaded.')});
  const v=new T.Vector3();function draw(){if(disposed)return;raf=requestAnimationFrame(draw);controls.update();if(model&&dirty){dirty=false;renderer.render(scene,cam);v.copy(pointMarker.position).project(cam);label.hidden=Math.abs(v.x)>1||Math.abs(v.y)>1||Math.abs(v.z)>1;label.style.left=(v.x+1)*50+'%';label.style.top=(1-v.y)*50+'%'}}draw();
  return()=>{disposed=true;cancelAnimationFrame(raf);observer.disconnect();controls.dispose();model?.traverse(o=>{if(o instanceof T.Mesh)o.geometry.dispose()});material.dispose();pointMarker.geometry.dispose();(pointMarker.material as T.Material).dispose();renderer.dispose();renderer.domElement.remove();label.remove();setView.current=()=>{}};
 },[bone]);
 useEffect(()=>{setView.current()},[markerIndex]);
 return <section className="landmark-explorer">
  <h3>Source landmark atlas</h3><p className="study-muted">45 source pointers across four right upper-limb bones, independently checked against their Z-Anatomy bone surfaces. BDC text verification is still pending.</p>
  <label>Bone<select value={boneIndex} onChange={e=>{setBoneIndex(Number(e.target.value));setMarkerIndex(0)}}>{bones.map((b,i)=><option value={i} key={b.file}>{b.name} ({b.points.length})</option>)}</select></label>
  <div ref={host} className="landmark-model">{message&&<div role="status" className="landmark-message">{message}</div>}</div>
  {marker&&<div className="landmark-info"><strong>{marker.name}</strong><p>Source-pointer surface deviation: {marker.surfaceErrorMm.toFixed(2)} mm · BDC: Unverified</p>{ATTACHMENT_REFERENCE[marker.name]&&<div className="landmark-attachment-note"><strong>Attachment relationship</strong><p>{ATTACHMENT_REFERENCE[marker.name]}</p><p>Named landmark relationship, not the complete muscle attachment footprint.</p><a href="https://openstax.org/books/anatomy-and-physiology-2e/pages/11-5-muscles-of-the-pectoral-girdle-and-upper-limbs" target="_blank" rel="noreferrer">Supplemental OpenStax reference ↗</a></div>}</div>}
  <div className="landmark-selector">{bone?.points.map((p,i)=><button aria-pressed={markerIndex===i} key={p.name} onClick={()=>setMarkerIndex(i)}>{p.name}</button>)}</div>
  <p className="study-muted">These meshes are a separate source reference; pointers must not be transferred to the BodyParts3D coordinate system. Dot size is for annotation only.</p>
  <a href="https://www.z-anatomy.com/" target="_blank" rel="noreferrer">Z-Anatomy · Kousaku Okubo, Gauthier Kervyn ↗</a><br/><a href="/landmarks/Z-ANATOMY-LICENSE.txt" target="_blank" rel="noreferrer">Source license CC BY-SA 4.0 (2026 export) ↗</a><br/><a href="https://github.com/palashrx/human-atlas" target="_blank" rel="noreferrer">Adapted model and viewer source code ↗</a>
 </section>
}
