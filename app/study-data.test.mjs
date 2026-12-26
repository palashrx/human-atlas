import assert from 'node:assert/strict';
import {NOTES,noteFor,newQuestion,relatedParts,PLATES,fieldsFor} from './study-data.ts';
const bone=(id,name)=>({id,name,system:'skeletal'});
const parts=[bone('FJ3262','Left humerus'),bone('FJ3279','Left scapula'),bone('FJ3277','Left radius'),bone('FJ3286','Left ulna'),bone('FJ3368','Right humerus'),{id:'FJ1478M',name:'Long head of left biceps brachii',system:'muscular'}];
const atlas={parts};
assert.equal(noteFor(parts[0]).name,'humerus');
assert.equal(noteFor(parts[5]).name,'biceps brachii');
assert.deepEqual(relatedParts(atlas,parts[5],noteFor(parts[5])).sort(),['FJ3277','FJ3279']);
for(let i=0;i<100;i++){const q=newQuestion(atlas,'skeletal');assert.equal(new Set(q.choices.map(p=>p.id)).size,4);assert(q.choices.includes(q.target));}
assert.equal(newQuestion(atlas,'muscular'),undefined);
assert(NOTES.every(n=>n.source.startsWith('https://openstax.org/')));
assert.equal(new Set(PLATES.map(p=>p.file)).size,PLATES.length);
assert(fieldsFor('muscular').includes('Nerve supply'));
console.log('study-data checks passed');
