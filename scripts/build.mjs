// Rebuild the self-contained page without any network access.
import {readFileSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
process.chdir(fileURLToPath(new URL('..',import.meta.url)));
const read = p => readFileSync(p,'utf8');
const base64 = p => readFileSync('assets/'+p).toString('base64');
const terms=JSON.parse(read('src/terms.json'));
const names=Array.from({length:12},(_,i)=>String(i+1).padStart(2,'0')).concat('C2','D2');
const samples=names.map(name=>base64('audio/'+name+'.mp3'));
const parts={
  styles:read('src/style.css'),script:read('src/app.js').replace('TERM_DATA','{{terms}}').replace('SOUND_DATA','{{sounds}}'),notices:read('THIRD_PARTY_NOTICES.txt'),
  terms:JSON.stringify(terms).replaceAll('<','\\u003c'),sounds:JSON.stringify(samples),
  'song.woff':base64('song.woff'),'paper.webp':base64('paper.webp'),'seasons.webp':base64('seasons.webp')
};
const insert=s=>s.replace(/\{\{([.a-z]+)\}\}/g,(_,key)=>{
  assert.ok(Object.hasOwn(parts,key),'Unknown template slot '+key);
  return parts[key];
});
const html=insert(insert(read('src/template.html')));
assert.ok(!html.includes('{{'),'Unresolved template value');
assert.equal(terms.all.length,12);
assert.equal(terms.ratios.length,14);
const openMidi=[36,38,41,43,45,48,50];
terms.all.forEach((d,i)=>{
  assert.equal(d.str[0],'一二三四五六七'[d.s]);
  assert.equal(openMidi[d.s]+d.n,41+i);
  assert.equal(d.hz,(440*2**((41+i-69)/12)).toFixed(2));
  assert.ok(Math.abs(d.r-2**(-d.n/12))<1e-8);
  if(!d.n){assert.equal(d.hui,null);return}
  const k=Math.floor(d.hui);
  const r=terms.ratios[k]+(d.hui-k)*(terms.ratios[k+1]-terms.ratios[k]);
  assert.ok(Math.abs(r-d.r)<1e-8,'Check position for '+d.t);
});
assert.ok(samples.every(s=>s.length>1000));
assert.ok(readFileSync('cover.jpg').length>0);
if(process.argv.includes('--check')){
  assert.ok(html===read('index.html'),'index.html is stale. Run node scripts/build.mjs');
  console.log('OK: twelve pitches, finger positions and embedded resources match index.html.');
} else {
  writeFileSync('index.html',html);
  console.log('Built index.html');
}
