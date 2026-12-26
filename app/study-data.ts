import type {Atlas,Part,SystemId} from './anatomy';

export const BDC = 'Unverified against BD Chaurasia, 10th edition — page not supplied.';
const book = 'https://openstax.org/books/anatomy-and-physiology-2e/pages/';
const skull=book+'7-2-the-skull',cns=book+'13-2-the-central-nervous-system';
const upper=book+'8-2-bones-of-the-upper-limb',lower=book+'8-4-bones-of-the-lower-limb',
  pectoral=book+'8-1-the-pectoral-girdle',upperM=book+'11-5-muscles-of-the-pectoral-girdle-and-upper-limbs',lowerM=book+'11-6-appendicular-muscles-of-the-pelvic-girdle-and-lower-limbs';
export type Note={name:string;region:string;system:SystemId;landmarks?:string[];origin?:string;insertion?:string;action?:string;related?:string[];fields?:Record<string,string>;source:string};
export const NOTES:Note[]=[
 {name:'frontal bone',system:'skeletal',region:'Head and neck',landmarks:['Supraorbital margin','Supraorbital foramen or notch','Glabella','Orbital plate'],fields:{'Features':'Forms the forehead and the superior portions of the eye sockets.'},source:skull},
 {name:'parietal bone',system:'skeletal',region:'Head and neck',landmarks:['Sagittal border','Coronal border','Lambdoid border'],fields:{'Features':'Paired bones contributing to the roof and sides of the skull.'},source:skull},
 {name:'occipital bone',system:'skeletal',region:'Head and neck',landmarks:['Foramen magnum','Occipital condyles','External occipital protuberance'],fields:{'Features':'Forms the back of the skull and part of the cranial base.'},source:skull},
 {name:'mandible',system:'skeletal',region:'Head and neck',landmarks:['Body','Ramus','Angle','Condylar process','Coronoid process','Mental foramen','Mandibular foramen'],fields:{'Features':'Lower jaw; its paired condylar processes articulate at the temporomandibular joints.'},source:skull},
 {name:'stomach',system:'digestive',region:'Abdomen and pelvis',fields:{'Position':'Upper abdomen, between the esophagus and duodenum.','Function':'Stores food and mechanically mixes it with gastric secretions.'},source:book+'23-4-the-stomach'},
 {name:'pancreas',system:'digestive',region:'Abdomen and pelvis',fields:{'Function':'Digestive enzymes and bicarbonate enter the duodenum through pancreatic ducts; endocrine cells release hormones into blood.'},source:book+'23-6-accessory-organs-in-digestion-the-liver-pancreas-and-gallbladder'},
 {name:'kidney',system:'urinary',region:'Abdomen and pelvis',fields:{'Position':'Retroperitoneal, on either side of the vertebral column.','Relations':'Right kidney usually lies slightly lower than the left because of the liver.','Blood supply':'Renal artery and renal vein enter or leave at the hilum.'},source:book+'25-3-gross-anatomy-of-the-kidney'},
 {name:'cerebellum',system:'nervous',region:'Brain and neuroanatomy',fields:{'Position':'Posterior to the brainstem.','Function':'Coordinates movements by comparing motor signals and sensory feedback.'},source:cns},
 {name:'midbrain',system:'nervous',region:'Brain and neuroanatomy',fields:{'Position':'Upper part of the brainstem, between the diencephalon and pons.'},source:cns},
 {name:'pons',system:'nervous',region:'Brain and neuroanatomy',fields:{'Position':'Brainstem segment between the midbrain and medulla; anterior to the cerebellum.'},source:cns},
 {name:'medulla oblongata',system:'nervous',region:'Brain and neuroanatomy',fields:{'Position':'Inferior portion of the brainstem, continuous with the spinal cord.'},source:cns},
 {name:'thalamus',system:'nervous',region:'Brain and neuroanatomy',fields:{'Position':'Paired portion of the diencephalon.','Function':'Relays many signals to the cerebral cortex.'},source:cns},

 {name:'clavicle',system:'skeletal',region:'Upper limb',landmarks:['Sternal end','Acromial end','Conoid tubercle','Trapezoid line'],fields:{'Side determination':'Medial end is bulky; lateral end is flattened. The conoid tubercle lies inferiorly near the lateral end.'},source:pectoral},
 {name:'scapula',system:'skeletal',region:'Upper limb',landmarks:['Spine','Acromion','Coracoid process','Glenoid cavity','Supraspinous fossa','Infraspinous fossa','Subscapular fossa','Medial border','Lateral border','Inferior angle'],fields:{'Side determination':'The glenoid cavity faces laterally; the spine is posterior and the inferior angle points down.'},source:pectoral},
 {name:'humerus',system:'skeletal',region:'Upper limb',landmarks:['Head','Anatomical neck','Surgical neck','Greater tubercle','Lesser tubercle','Intertubercular groove','Deltoid tuberosity','Capitulum','Trochlea','Medial epicondyle','Lateral epicondyle','Olecranon fossa','Coronoid fossa','Radial fossa'],fields:{'Side determination':'The head faces medially; the olecranon fossa is posterior.'},source:upper},
 {name:'radius',system:'skeletal',region:'Upper limb',landmarks:['Head','Neck','Radial tuberosity','Styloid process','Ulnar notch'],source:upper},
 {name:'ulna',system:'skeletal',region:'Upper limb',landmarks:['Olecranon','Coronoid process','Trochlear notch','Radial notch','Ulnar tuberosity','Head','Styloid process'],source:upper},
 {name:'femur',system:'skeletal',region:'Lower limb',landmarks:['Head','Neck','Greater trochanter','Lesser trochanter','Intertrochanteric line','Intertrochanteric crest','Linea aspera','Medial condyle','Lateral condyle','Intercondylar fossa','Patellar surface'],fields:{'Side determination':'The head faces medially, the linea aspera is posterior, and the patellar surface is anterior.'},source:lower},
 {name:'tibia',system:'skeletal',region:'Lower limb',landmarks:['Medial condyle','Lateral condyle','Intercondylar eminence','Tibial tuberosity','Anterior border','Medial malleolus','Fibular notch'],source:lower},
 {name:'fibula',system:'skeletal',region:'Lower limb',landmarks:['Head','Neck','Lateral malleolus'],source:lower},
 {name:'patella',system:'skeletal',region:'Lower limb',landmarks:['Base','Apex','Articular surface'],source:lower},
 {name:'biceps brachii',system:'muscular',region:'Upper limb',origin:'Long head: supraglenoid tubercle. Short head: coracoid process of scapula.',insertion:'Radial tuberosity (and bicipital aponeurosis).',action:'Elbow flexion and forearm supination.',related:['scapula','radius'],source:upperM},
 {name:'triceps brachii',system:'muscular',region:'Upper limb',origin:'Long head: infraglenoid tubercle of scapula; other heads: posterior humerus.',insertion:'Olecranon of ulna.',action:'Elbow extension.',related:['scapula','humerus','ulna'],source:upperM},
 {name:'deltoid',system:'muscular',region:'Upper limb',origin:'Lateral clavicle, acromion and scapular spine.',insertion:'Deltoid tuberosity of humerus.',action:'Abducts the arm; anterior and posterior fibers assist flexion and extension respectively.',related:['clavicle','scapula','humerus'],source:upperM},
 {name:'brachialis',system:'muscular',region:'Upper limb',origin:'Anterior distal humerus.',insertion:'Proximal ulna.',action:'Elbow flexion.',related:['humerus','ulna'],source:upperM},
 {name:'coracobrachialis',system:'muscular',region:'Upper limb',origin:'Coracoid process of scapula.',insertion:'Medial humeral shaft.',action:'Flexes and adducts the arm.',related:['scapula','humerus'],source:upperM},
 {name:'pectoralis major',system:'muscular',region:'Thorax',origin:'Clavicle, sternum and costal cartilages.',insertion:'Proximal humerus, near intertubercular groove.',action:'Adducts and medially rotates the arm.',related:['clavicle','humerus','body of sternum'],source:upperM},
 {name:'gastrocnemius',system:'muscular',region:'Lower limb',origin:'Medial and lateral femoral condylar regions.',insertion:'Calcaneus via calcaneal tendon.',action:'Plantar flexion; also flexes the knee.',related:['femur','calcaneus'],source:lowerM},
 {name:'soleus',system:'muscular',region:'Lower limb',origin:'Posterior tibia and fibula.',insertion:'Calcaneus via calcaneal tendon.',action:'Plantar flexion.',related:['tibia','fibula','calcaneus'],source:lowerM},
 {name:'gluteus maximus',system:'muscular',region:'Lower limb',origin:'Posterior ilium, sacrum and coccyx.',insertion:'Iliotibial tract and gluteal tuberosity of femur.',action:'Hip extension and lateral rotation.',related:['femur','sacrum','hip bone'],source:lowerM},
];
export function noteFor(p:Part|undefined){return p&&NOTES.find(n=>n.system===p.system&&((n.system==='muscular'&&new RegExp('(?:^| )'+n.name+'(?:$| )','i').test(p.name))||(n.system!=='muscular'&&p.name.toLowerCase().replace(/^(left|right) /,'')===n.name)));}
export function relatedParts(atlas:Atlas,p:Part,n:Note){
 const side=p.name.match(/\b(left|right)\b/i)?.[1]?.toLowerCase();
 return (n.related??[]).flatMap(name=>atlas.parts.filter(x=>x.system==='skeletal'&&x.name.toLowerCase().replace(/^(left|right) /,'')===name&&(!side||! /\b(left|right)\b/i.test(x.name)||x.name.toLowerCase().includes(side))).map(x=>x.id));
}
export const PLATES=[
 {name:'Scapula — anterior',file:'Gray202.png',region:'Upper limb'},
 {name:'Scapula — posterior',file:'Gray203.png',region:'Upper limb'},
 {name:'Humerus — posterior',file:'Gray208.png',region:'Upper limb'},
 {name:'Humeral head — section',file:'Gray209.png',region:'Upper limb'},
 {name:'Femur — posterior',file:'Femur_back.png',region:'Lower limb'},
 {name:'Heart — internal structure',file:'Gray_internal_structure_of_heart.png',region:'Thorax'},
 {name:'Heart and lungs',file:'Heart-and-lungs.jpg',region:'Thorax'},
 {name:'Brain — ventricular relations',file:'Gray734.png',region:'Brain and neuroanatomy'},
 {name:'Parietal bone',file:'Gray132.png',region:'Head and neck'},
];
export const platePage=(file:string)=>'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(file);
export type Question={target:Part;choices:Part[]};
export function newQuestion(atlas:Atlas,system:SystemId,exclude?:string):Question|undefined{
 const unique=[...new Map(atlas.parts.filter(p=>p.system===system).map(p=>[p.name.toLowerCase(),p])).values()];if(unique.length<4)return;
 const shuffled=[...unique].sort(()=>Math.random()-.5);const target=shuffled.find(p=>p.id!==exclude)??shuffled[0];
 const choices=[target,...shuffled.filter(p=>p.id!==target.id).slice(0,3)].sort(()=>Math.random()-.5);return {target,choices};
}
export function fieldsFor(system:SystemId):string[]{
 if(system==='skeletal')return ['Side determination','Features','Attachments','Ossification','Clinical anatomy'];
 if(system==='muscular')return ['Origin','Insertion','Nerve supply','Actions','Clinical anatomy'];
 if(system==='arterial')return ['Beginning','Course','Termination','Branches','Clinical anatomy'];
 if(system==='venous')return ['Beginning','Course','Termination','Tributaries','Clinical anatomy'];
 if(system==='nervous')return ['Root value','Course','Branches','Distribution','Clinical anatomy'];
 if(system==='connective')return ['Type','Attachments / relations','Movements','Muscles producing movements','Clinical anatomy'];
 return ['Position','Relations','Blood supply','Nerve supply','Lymph drainage','Clinical anatomy'];
}

export const PLATE_IMAGES:Record<string,string>={"Gray202.png": "https://upload.wikimedia.org/wikipedia/commons/4/41/Gray202.png", "Gray203.png": "https://upload.wikimedia.org/wikipedia/commons/f/f0/Gray203.png", "Gray208.png": "https://upload.wikimedia.org/wikipedia/commons/9/9d/Gray208.png", "Gray209.png": "https://upload.wikimedia.org/wikipedia/commons/3/3d/Gray209.png", "Femur_back.png": "https://upload.wikimedia.org/wikipedia/commons/b/ba/Femur_back.png", "Gray_internal_structure_of_heart.png": "https://upload.wikimedia.org/wikipedia/commons/0/0c/Gray_internal_structure_of_heart.png", "Heart-and-lungs.jpg": "https://upload.wikimedia.org/wikipedia/commons/e/e6/Heart-and-lungs.jpg", "Gray734.png": "https://upload.wikimedia.org/wikipedia/commons/7/7d/Gray734.png", "Gray132.png": "https://upload.wikimedia.org/wikipedia/commons/2/21/Gray132.png"};
