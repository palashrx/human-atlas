import {useMemo,useState,lazy,Suspense} from 'react';
const LandmarkViewer=lazy(()=>import('./landmark-viewer'));
import type {Dispatch,SetStateAction} from 'react';
import {SYSTEMS,type Atlas,type Part,type SceneState,type SystemId} from './anatomy';
import {BDC,NOTES,PLATES,PLATE_IMAGES,platePage,fieldsFor,noteFor,relatedParts,type Question} from './study-data';

export type QuizMode='spotter'|'mcq';
export type Quiz={mode:QuizMode;question:Question;answer?:string;correct:number;total:number;system:SystemId};
type Props={atlas:Atlas;state:SceneState;setState:Dispatch<SetStateAction<SceneState>>;selected?:Part;onClose:()=>void;onFocus:(ids:string[])=>void;markName:string;setMarkName:(s:string)=>void;quiz:Quiz|null;startQuiz:(mode:QuizMode,system:SystemId)=>void;answerQuiz:(id:string)=>void;endQuiz:()=>void;onPickNote:(p:Part)=>void};
const regions=['Upper limb','Thorax','Lower limb','Abdomen and pelvis','Head and neck','Brain and neuroanatomy'];
export function StudySheet({part,atlas,onFocus,onMark}: {part:Part;atlas:Atlas;onFocus:(ids:string[])=>void;onMark:(name:string)=>void}){
 const n=noteFor(part);
 const f:Record<string,string>={...n?.fields};
 if(n?.landmarks)f.Features=n.landmarks.join(' · ');
 if(n?.origin)f.Origin=n.origin;if(n?.insertion)f.Insertion=n.insertion;if(n?.action)f.Actions=n.action;
 const related=n?relatedParts(atlas,part,n):[];
 return <div className="study-sheet">
  <p className="verification-label">{BDC}</p>
  <dl>{[...new Set([...(n?.region==='Brain and neuroanatomy'?['Position','Relations','Blood supply','Function','Clinical anatomy']:fieldsFor(part.system)),...Object.keys(f)])].map(field=><div key={field}><dt>{field}</dt><dd>{f[field]??'Unverified — no source page reviewed.'}</dd></div>)}</dl>
  {n?.landmarks&&<div className="landmark-list"><h4>Landmark names · place your own pin</h4>{n.landmarks.map(name=><button key={name} onClick={()=>onMark(name)}>{name} <span>＋</span></button>)}<p className="study-muted">Source geometry does not supply separate landmark coordinates. Pin locations you identify; they remain unverified.</p></div>}
  {!!related.length&&<><button className="study-primary" onClick={()=>onFocus([part.id,...related])}>Show muscle + attachment bones</button><p className="study-muted">Bone-level mapping, not exact attachment footprints. Source-matched bones: {related.map(id=>atlas.parts.find(p=>p.id===id)?.name).join(', ')}.</p></>}
  {n&&<a href={n.source} target="_blank" rel="noreferrer">Supplemental reference · OpenStax A&P 2e ↗</a>}
  <p className="study-muted">Model available: yes · source ID {part.id} · BDC text verified: no · page: —</p>
 </div>;
}
function readSaved():{name:string;state:SceneState}[]{try{return JSON.parse(localStorage.getItem('forma-study-layouts')??'[]')}catch{return []}}
export default function StudyTools({atlas,state,setState,selected,onClose,onFocus,markName,setMarkName,quiz,startQuiz,answerQuiz,endQuiz,onPickNote}:Props){
 const [tab,setTab]=useState(quiz?'Quiz':'Study'),[region,setRegion]=useState(regions[0]),[quizSystem,setQuizSystem]=useState<SystemId>('skeletal'),[layoutName,setLayoutName]=useState(''),[saved,setSaved]=useState(readSaved);
 const [plate,setPlate]=useState('Gray202.png'),[failed,setFailed]=useState('');
 const [checkFilter,setCheckFilter]=useState('');
 const set=(patch:Partial<SceneState>)=>setState(s=>({...s,...patch}));
 const section=state.section;
 const rows=useMemo(()=>NOTES.filter(n=>n.region===region).map(n=>({n,parts:atlas.parts.filter(p=>noteFor(p)===n)})),[atlas,region]);
 const checklist=useMemo(()=>{const q=checkFilter.trim().toLowerCase();return q?atlas.parts.filter(p=>p.name.toLowerCase().includes(q)||p.id.toLowerCase().includes(q)).slice(0,80):atlas.parts.slice(0,30)},[atlas,checkFilter]);
 const store=(list:typeof saved)=>{setSaved(list);try{localStorage.setItem('forma-study-layouts',JSON.stringify(list))}catch{}};
 const mark=(name:string)=>{if(!selected)return;setMarkName(name);set({markMode:true,selected:[selected.id],isolate:true,explode:0,section:undefined});onClose();};
 const chosenPlate=PLATES.find(p=>p.file===plate)!;
 return <aside className="study-panel glass" aria-label="Study tools">
  <header><div><div className="study-kicker">FORMA · STUDY LAB</div><h2>Study tools</h2></div><button className="study-close" aria-label="Close study tools" onClick={onClose}>×</button></header>
  <nav className="study-tabs" aria-label="Study modes">{['Study','Landmarks','Sections','Dissect','Quiz','Plates','Audit'].map(t=><button key={t} aria-pressed={tab===t} onClick={()=>setTab(t)}>{t}</button>)}</nav>
  <div className="study-content">
  {tab==='Study'&&<>
   <h3>Regional study sheets</h3><label>Region <select value={region} onChange={e=>setRegion(e.target.value)}>{regions.map(r=><option key={r}>{r}</option>)}</select></label>
   <div className="study-cards">{rows.map(({n,parts})=><div key={n.name}><strong>{n.name}</strong><span>{parts.length?parts.length+' modeled pieces':'Model missing / unmatched'}</span><div className="study-inline">{parts.slice(0,8).map(p=><button key={p.id} onClick={()=>onPickNote(p)}>{p.name}</button>)}</div></div>)}</div>
   {!rows.length&&<p className="study-muted">Use the search or audit catalogue for this region. No BDC-verified regional sheet is available yet.</p>}
   {selected&&<><h3>{selected.name}</h3><StudySheet part={selected} atlas={atlas} onFocus={onFocus} onMark={mark}/></>}
   {!selected&&<p className="study-muted">Choose a structure to see its individual study sheet and available mapping.</p>}
   <h3>Surface annotations</h3><p className="study-muted">Tap a visible anatomical surface to record an actual mesh position. Pins are your notes, not verified anatomical landmarks.</p>
   <label>Pin name<input maxLength={70} value={markName} onChange={e=>setMarkName(e.target.value)} placeholder="e.g. Greater tubercle"/></label>
   <button className="study-primary" disabled={!markName.trim()||state.isolate&&!state.selected.length} onClick={()=>{set({markMode:true,explode:0,section:undefined});onClose();}}>Place pin on model</button>
   {(state.pins??[]).map(p=><div className="study-pin-row" key={p.id}><button onClick={()=>{onFocus([p.partId]);onClose()}}>{p.name}</button><button onClick={()=>set({pins:(state.pins??[]).filter(x=>x.id!==p.id)})} aria-label={'Delete '+p.name}>Delete</button></div>)}
   <p className="study-muted">Annotations are stored on this device only.</p>
  </>}
  {tab==='Landmarks'&&<Suspense fallback={<p>Loading source landmark atlas…</p>}><LandmarkViewer/></Suspense>}
  {tab==='Sections'&&<>
   <h3>Cross-sectional planes</h3><p className="study-muted">Clip the actual source mesh surfaces. The atlas has no CT or MRI voxels; these are open surface cuts, not histology.</p>
   <div className="study-inline">{([{axis:'y',name:'Transverse'},{axis:'x',name:'Sagittal'},{axis:'z',name:'Coronal'}] as const).map(p=><button aria-pressed={section?.axis===p.axis} key={p.axis} onClick={()=>set({section:{axis:p.axis,fraction:.5,flip:false},explode:0,rotate:false})}>{p.name}</button>)}</div>
   {section&&<><label>Plane position <output>{Math.round(section.fraction*100)}%</output><input aria-label="Section position" type="range" min={0} max={100} value={section.fraction*100} onChange={e=>set({section:{...section,fraction:Number(e.target.value)/100}})}/></label><button onClick={()=>set({section:{...section,flip:!section.flip}})}>Reverse retained side</button><button className="study-primary" onClick={()=>set({section:undefined})}>Clear section</button></>}
   <p className="study-muted">Rotate and inspect the remaining surfaces normally. Selection respects the clipping plane.</p>
  </>}
  {tab==='Dissect'&&<>
   <h3>Layer visibility & transparency</h3><p className="study-muted">Manual exploration, not a verified BDC dissection sequence. Select a tissue system to isolate it or fade it.</p>
   {SYSTEMS.filter(sys=>atlas.parts.some(p=>p.system===sys.id)).map(sys=><div className="study-layer" key={sys.id}><div><span style={{background:sys.color}} className="study-color"/><strong>{sys.name}</strong><button onClick={()=>set({selected:[],isolate:false,visible:state.visible.includes(sys.id)?state.visible.filter(id=>id!==sys.id):[...state.visible,sys.id]})}>{state.visible.includes(sys.id)?'Hide':'Show'}</button><button onClick={()=>set({selected:[],isolate:false,visible:[sys.id]})}>Only</button></div><label>{Math.round((state.opacity?.[sys.id]??(sys.id==='integumentary'?.1:1))*100)}%<input aria-label={sys.name+' opacity'} type="range" min={0} max={100} step={5} value={(state.opacity?.[sys.id]??(sys.id==='integumentary'?.1:1))*100} onChange={e=>set({opacity:{...state.opacity,[sys.id]:Number(e.target.value)/100}})}/></label></div>)}
   {selected&&<button onClick={()=>set({hidden:[...new Set([...(state.hidden??[]),selected.id])],selected:[],isolate:false})}>Hide selected structure</button>}
   <button onClick={()=>set({hidden:[],opacity:{}})}>Restore individually hidden / faded structures</button>
   <h3>Saved layouts</h3><label>Layout name<input value={layoutName} onChange={e=>setLayoutName(e.target.value)} placeholder="My dissection view"/></label>
   <button className="study-primary" disabled={!layoutName.trim()} onClick={()=>{store([...saved.slice(-19),{name:layoutName.trim(),state:{...state,pins:undefined,markMode:false}}]);setLayoutName('')}}>Save layout</button>
   {saved.map((item,i)=><div className="study-pin-row" key={i}><button onClick={()=>setState(s=>({...item.state,pins:s.pins,markMode:false,reset:s.reset+1}))}>{item.name}</button><button onClick={()=>store(saved.filter((_,index)=>index!==i))}>Delete</button></div>)}
   <p className="study-muted">Saves layer, section, selection and preset view locally; not arbitrary camera position.</p>
  </>}
  {tab==='Quiz'&&<>
   <h3>Practice with real meshes</h3><label>System<select value={quizSystem} onChange={e=>setQuizSystem(e.target.value as SystemId)}>{SYSTEMS.filter(s=>new Set(atlas.parts.filter(p=>p.system===s.id).map(p=>p.name)).size>=4).map(s=><option key={s.id} value={s.id}>{s.name}</option>)}</select></label>
   <div className="study-inline"><button onClick={()=>startQuiz('mcq',quizSystem)}>Identify (MCQ)</button><button onClick={()=>startQuiz('spotter',quizSystem)}>Find (spotter)</button></div>
   {quiz&&<><p className="study-quiz-score">Score: {quiz.correct} / {quiz.total}</p><h3>{quiz.mode==='mcq'?'Which structure is highlighted?':'Find '+quiz.question.target.name}</h3>{quiz.mode==='mcq'?<div className="study-answers"><button onClick={onClose}>View highlighted model</button>{quiz.question.choices.map(p=><button key={p.id} disabled={!!quiz.answer} className={quiz.answer?(p.id===quiz.question.target.id?'right':p.id===quiz.answer?'wrong':''):''} onClick={()=>answerQuiz(p.id)}>{p.name}</button>)}</div>:<><p>Close this panel and tap the correct structure in the model. The four candidate pieces are isolated.</p><button className="study-primary" onClick={onClose}>Go to model</button></>}
   {quiz.answer&&<p className="study-feedback">{quiz.answer===quiz.question.target.id?'Correct!':'Not quite.'} Answer: {quiz.question.target.name}</p>}
   <div className="study-inline"><button disabled={!quiz.answer} onClick={()=>startQuiz(quiz.mode,quiz.system)}>Next question</button><button onClick={endQuiz}>End practice</button></div></>}
   <p className="study-muted">Questions use source-model names, not textbook questions. BDC verification is pending.</p>
  </>}
  {tab==='Plates'&&<>
   <h3>Gray’s Anatomy · 1918 edition</h3><label>Illustration<select value={plate} onChange={e=>{setPlate(e.target.value);setFailed('')}}>{PLATES.map(p=><option key={p.file} value={p.file}>{p.name}</option>)}</select></label>
   <figure className="study-plate">{failed!==plate?<img loading="lazy" key={plate} src={PLATE_IMAGES[plate]} alt={chosenPlate.name+' — historical anatomical illustration'} onError={()=>setFailed(plate)}/>:<p>Image unavailable here. Open the source plate below.</p>}<figcaption>{chosenPlate.name} · Henry Gray, Anatomy of the Human Body, 1918 (historical public-domain plate).</figcaption></figure><a href={platePage(plate)} target="_blank" rel="noreferrer">Open original plate & credit ↗</a><p className="study-muted">Historical nomenclature can differ from current terminology. Not a BDC page.</p>
  </>}
  {tab==='Audit'&&<>
   <h3>Structure checklist</h3><p className="study-muted">{atlas.parts.length.toLocaleString()} source mesh records. BDC page references have not been supplied or verified. Search every model record by label or ID.</p>
   <input aria-label="Checklist search" placeholder="Find a model or ID" value={checkFilter} onChange={e=>setCheckFilter(e.target.value)}/>
   <div className="study-audit"><table><thead><tr><th>Structure / ID</th><th>Model available</th><th>Text verified</th><th>Page</th></tr></thead><tbody>{checklist.map(p=><tr key={p.id}><td><button onClick={()=>onPickNote(p)}>{p.name}</button><small>{p.id}</small></td><td>Yes</td><td>Unverified</td><td>—</td></tr>)}</tbody></table></div>
   <p className="study-muted">{checkFilter?'Up to 80 matching records.':'First 30 records; search for another.'} This inventory is not an exhaustive BDC checklist; missing textbook-only entries require the relevant pages.</p>
  </>}
  </div>
 </aside>
}
