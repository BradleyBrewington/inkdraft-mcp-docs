import {makeToken,nextToken,grade,promptFor,exportRun} from './core.mjs';
const $ = id => document.getElementById(id);
const name = method => method === 'connector' ? 'InkDraft connector' : 'Manual image upload';
let run, trial, round, token, previous, started, roundStarted, methodIndex = 0, blockedFrom = null;
if(new URLSearchParams(location.search).get('qa')==='1') document.querySelector('header span').textContent='SYNTHETIC UI QA · V1';
function show(id, focusId){ for(const section of document.querySelectorAll('main > section')) section.hidden=section.id!==id; const target=focusId ? $(focusId) : $(id).querySelector('h1'); if(target){if(!focusId)target.tabIndex=-1; target.focus({preventScroll:true});} if(focusId && target)target.scrollIntoView({block:'center',behavior:'instant'});else window.scrollTo(0,0); }
$('provider').onchange = () => $('provider-note').textContent = $('provider').value === 'gemini' ? 'Gemini custom apps are documented, but InkDraft authentication and image reading have not been verified. Treat the connector method as a separate pilot; do not grant access during this dry run.' : 'Use a fresh chat outside any recommendation study. Keep the same model and account for both methods.';
$('start').onclick = () => {
  const params=new URLSearchParams(location.search), assigned=params.get('order');
  const connectorFirst=assigned==='connector-first'||(assigned!=='upload-first'&&crypto.getRandomValues(new Uint8Array(1))[0]%2===1);
  const order=connectorFirst?['connector','upload']:['upload','connector'];
  run={session:crypto.randomUUID(),provider:$('provider').value,order,assignment:['connector-first','upload-first'].includes(assigned)?'facilitator':'random',startedAt:new Date().toISOString(),qa:params.get('qa')==='1',trials:[]};
  methodIndex=0; setup();
};
function setup(){
  trial={method:run.order[methodIndex],status:'in_progress',rounds:[],setupReady:false};run.trials.push(trial);started=performance.now();
  $('method-count').textContent=`METHOD ${methodIndex+1} OF 2`;$('method-title').textContent=name(trial.method);
  $('setup-instructions').textContent=trial.method==='connector'?'Ask the assistant to retrieve your open InkDraft document after it syncs.':'Capture the page and attach a fresh image to each read request.';
  $('connector-warning').hidden=trial.method!=='connector';show('setup');
}
$('ready').onclick=()=>{trial.setupReady=true;trial.setupElapsedMs=Math.round(performance.now()-started);round=1;previous='';token=makeToken();draw();};
function draw(){
  $('round-label').textContent=`READ ${round} OF 2`;$('method-badge').textContent=name(trial.method);
  $('round-title').textContent=round===1?'Give it something to read.':'Change the ink. Ask again.';
  $('draw-instructions').textContent=round===1?'On your blank test page, draw a box labeled READ CHECK. Handwrite the code below inside it.':'Erase the old code on the same page and handwrite the new code below. Keep the READ CHECK label and box.';
  $('token').textContent=token;$('share-instructions').textContent=trial.method==='connector'?(round===1?'Keep this document open in InkDraft. Tap Document (page icon) → Sync and wait for Synced. Send the prompt below in your connected chat for the full read. Do not attach an image.':'Keep the edited document open in InkDraft. Tap Document (page icon) → Sync and wait for Synced again. Send the prompt below in the same connected chat as the complete first read. Do not attach an image.'):'Capture a new image of your handwritten test page. Attach it to the prompt below in your assistant chat.';
  $('prompt').value=promptFor(trial.method,round);$('answer').value='';$('evidence').checked=false;$('feedback').textContent='';$('copy-status').textContent='';$('next').hidden=true;$('check').disabled=false;
  roundStarted=performance.now();show('task');
}
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('prompt').value);$('copy-status').textContent='Prompt copied. It does not contain the code.';}catch{$('prompt').select();$('copy-status').textContent='Select and copy the prompt above.';}};
$('check').onclick=()=>{
  if(!$('evidence').checked || !$('answer').value.trim()){$('feedback').textContent='Enter the assistant’s answer and confirm you obtained it after sharing the page.';return;}
  const result=grade($('answer').value,token,previous);
  trial.rounds.push({round,result,attempt:trial.rounds.filter(r=>r.round===round).length+1,elapsedMs:Math.round(performance.now()-roundStarted)});
  $('answer').value='';$('evidence').checked=false;
  $('feedback').textContent=result==='match'?'Code matches. This is a local check of the answer you entered.':result==='stale'?'That is the previous code. The response appears stale; check Document → Sync for Synced in InkDraft, or attach the latest image for the upload method.':'Code does not match. Check the handwriting, the selected document and the new image read. You can retry or record a blocker.';
  if(result==='match'){$('check').disabled=true;$('next').hidden=false;$('next').textContent=round===1?'Generate the changed code':'Finish this method';}
};
$('next').onclick=()=>{if(round===1){previous=token;token=nextToken(previous);round=2;draw();}else{trial.status='completed';finishMethod();}};
function finishMethod(){trial.elapsedMs=Math.round(performance.now()-started);if(methodIndex===0){methodIndex++;setup();}else results();}
$('setup-block').onclick=$('task-block').onclick=(event)=>{blockedFrom=event.currentTarget.id==='setup-block'?'setup':'task';$('block-reason').value='';$('record-block').disabled=true;show('blocked');};
const cancelBlock=$('cancel-block'); if(cancelBlock){cancelBlock.hidden=false;cancelBlock.onclick=()=>{if(!blockedFrom)return;const destination=blockedFrom;blockedFrom=null;show(destination,destination==='setup'?'setup-block':'task-block');};}
$('block-reason').onchange=()=>{$('record-block').disabled=!$('block-reason').value;};
$('record-block').onclick=()=>{if(!$('block-reason').value)return;trial.status='blocked';trial.blockReason=$('block-reason').value;if(!trial.setupReady)trial.setupElapsedMs=Math.round(performance.now()-started);finishMethod();};
function results(){
  const output=$('results');output.replaceChildren();
  for(const t of run.trials){const el=document.createElement('article');el.className='result-card';const title=document.createElement('h2');title.textContent=name(t.method);const p=document.createElement('p');
    const matches=new Set(t.rounds.filter(r=>r.result==='match').map(r=>r.round)).size;
    p.textContent=`${t.status==='completed'?'Completed':'Blocked: '+t.blockReason}. ${matches}/2 reads matched; ${t.rounds.filter(r=>r.result==='stale').length} old-code responses. ${Math.round(t.elapsedMs/1000)} seconds in the challenge, including its setup screen and retries. Time spent installing or pairing before Start is not included.`;
    el.append(title,p);output.append(el);}
  if(run.qa){const p=document.createElement('p');p.className='notice';p.textContent='SYNTHETIC UI QA — exclude this session from participant results.';output.prepend(p);}show('result');
}
$('download').onclick=()=>{const blob=new Blob([JSON.stringify(exportRun(run),null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=`inkdraft-two-read-${run.qa?'QA-':''}${run.session}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
