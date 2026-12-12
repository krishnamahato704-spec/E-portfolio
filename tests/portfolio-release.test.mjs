import test from 'node:test';
import assert from 'node:assert/strict';
import {defaultContent} from '../src/content.js';
import {view,header,footer,routes} from '../src/views.js';
import {uploadFile} from '../src/cloud.js';
import {resumeUrl} from '../src/view-helpers.js';

test('A generated release has a fresh PDF while an edited Studio draft suppresses the old file',()=>{
 const c=structuredClone(defaultContent);
 c.profile.availability='May 2028';
 assert.equal(resumeUrl(c,'../'),'');
 for(const route of ['home','resume']){
  assert.doesNotMatch(view(route,c,'../'),/download="krishna-mahato-resume.pdf"/);
  assert.match(view(route,c,'../',{release:true}),/href="\.\.\/assets\/krishna-mahato-resume.pdf" download/);
 }
 c.profile.cv='https://example.org/owner.pdf';
 assert.equal(resumeUrl(c,'../',{release:true}),c.profile.cv);
});

test('Reviewed notes, home links and pack selection follow publication status and source context',()=>{
 const c=structuredClone(defaultContent);
 const page=()=>view('resources',c);
 const notes=page();
 assert.equal(notes.match(/data-pack-url=/g).length,2);
 for(const value of ['43.10','44.50','48.00'])assert.ok(notes.includes('max="80" value="'+value+'"'));
 for(const [id,target] of [['classroom-discipline-action-research','discipline'],['diagnostic-assessment-report-and-tests','assessment']]){
  const record=c.resources.find(r=>r.id===id);
  assert.ok(view('home',c).includes('resources/#'+target));
  assert.ok(notes.includes('id="'+target+'"'));
  const original={...record};
  for(const change of [{grade:'Other'},{url:'https://example.org/other.pdf'},{publicationStatus:'Pending review'}]){
   Object.assign(record,original,change);
   assert.ok(!page().includes('id="'+target+'"'));
   assert.ok(!view('home',c).includes('resources/#'+target));
   assert.ok(!view('teaching',c).includes('resources/#'+target));
  }
  assert.ok(!page().includes(record.title));
 }
 assert.doesNotMatch(page(),/data-pack-url=/);
});

test('Only the reviewed school film has chapters and descriptive captions',()=>{
 const c=structuredClone(defaultContent);
 const teaching=()=>view('teaching',c,'../');
 assert.match(teaching(),/kind="captions"[^>]+cambridge-internship-2026.en.vtt/);
 assert.equal(teaching().match(/data-video-time=/g).length,4);
 c.experiences.find(e=>e.id==='amity-global-cambridge').videoUrl='https://example.org/other.mp4';
 assert.doesNotMatch(teaching(),/data-video-time=|cambridge-internship-2026.en.vtt/);
});

test('Private source uploads use authenticated storage and never the public evidence path',async()=>{
 const original=globalThis.fetch;
 try{
  let destination;
  globalThis.fetch=async url=>{destination=url;return new Response('{}');};
  const file={name:'record.pdf',size:256,type:'application/pdf'};
  const path=await uploadFile(file,'local-test',{privateSource:true});
  assert.match(destination,/\/storage\/v1\/object\/portfolio-private-source\/source\//);
  assert.match(path,/\/storage\/v1\/object\/authenticated\/portfolio-private-source\/source\//);
  assert.doesNotMatch(path,/\/public\//);
 }finally{globalThis.fetch=original;}
});

test('The public portfolio requires no sign-in and keeps owner controls off visitor pages',()=>{
 for(const route of Object.keys(routes).filter(r=>r!=='admin')){
  const html=header(route,'../',defaultContent)+view(route,defaultContent,'../')+footer('../',defaultContent);
  assert.doesNotMatch(html,/href="[^"]*\/admin\/|Owner sign in|id="login-form"|id="publish"|type="password"/i);
 }
 const studio=view('admin',defaultContent,'../');
 assert.match(studio,/id="login-form"/);
 assert.doesNotMatch(studio,/id="publish"/);
});
