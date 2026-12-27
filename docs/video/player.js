/* Browser video controls only. No USB, device API or configuration access. */
(() => {
  'use strict';
  const data=JSON.parse(document.getElementById('tutorial-data').textContent);
  const video=document.getElementById('video'),list=document.getElementById('chapters');
  const now=document.getElementById('now'),hint=document.getElementById('stepHint');
  const back=document.getElementById('back'),next=document.getElementById('next');
  const chooser=document.getElementById('jumpTo');
  let active=-1,scene=-1;
  const clock=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,'0')}`;
  const selected=()=>{let i=0;for(let n=0;n<data.chapters.length;n++)if(video.currentTime>=data.chapters[n].start-.05)i=n;return i;};
  function update(){
    const i=selected();
    if(active!==i){
      active=i;if(chooser)chooser.value=String(i);
      [...list.children].forEach((button,j)=>button.setAttribute('aria-current',String(i===j)));
      now.textContent=`${data.chapterLabel} ${i+1} · ${data.chapters[i].title}`;
    }
    let s=0;for(let n=0;n<data.scenes.length;n++)if(video.currentTime>=data.scenes[n].start-.05)s=n;
    if(scene!==s){scene=s;hint.textContent=data.scenes[s].caption;
      document.querySelectorAll('[data-language]').forEach(a=>{const u=new URL(a.getAttribute('href'),location.href);u.searchParams.set('chapter',data.scenes[s].id);a.href=u.href;});}
    back.disabled=video.currentTime<.1;next.disabled=i===data.chapters.length-1;
  }
  async function jump(t){
    if(!video.readyState){
      if(video.error) throw video.error;
      await new Promise((resolve,reject)=>{
        const clear=()=>{video.removeEventListener('loadedmetadata',ready);video.removeEventListener('error',failure);};
        const ready=()=>{clear();resolve();};
        const failure=()=>{clear();reject(video.error);};
        video.addEventListener('loadedmetadata',ready);
        video.addEventListener('error',failure);
        if(video.networkState===video.NETWORK_EMPTY||video.networkState===video.NETWORK_IDLE)video.load();
      });
    }
    video.currentTime=Math.max(0,Math.min(t,video.duration||t));update();
  }
  function selectChapter(i,reveal){
    const c=data.chapters[i];if(!c)return;
    // Land on the new still just after the dissolve, before the first spoken word.
    void jump(c.start+(i===0?0:0.36)).then(()=>{
      if(reveal){
        video.focus({preventScroll:true});
        video.scrollIntoView({block:'center'});
      }
    }).catch(()=>{document.getElementById('error').hidden=false;});
  }
  if(chooser)chooser.addEventListener('change',()=>selectChapter(Number(chooser.value),false));
  data.chapters.forEach((c,i)=>{
    const button=document.createElement('button');button.type='button';button.className='button';
    const time=document.createElement('time');time.textContent=clock(c.start);const title=document.createElement('span');title.textContent=c.title;
    button.append(time,title);button.setAttribute('aria-label',`${c.title} · ${time.textContent}`);button.addEventListener('click',()=>selectChapter(i,true));list.append(button);
  });
  back.addEventListener('click',()=>void jump(video.currentTime-15).catch(()=>{}));
  next.addEventListener('click',()=>selectChapter(Math.min(selected()+1,data.chapters.length-1),false));
  document.getElementById('speed').addEventListener('change',e=>{video.playbackRate=Number(e.target.value);});
  ['timeupdate','seeked','loadedmetadata','durationchange'].forEach(event=>video.addEventListener(event,update));
  video.addEventListener('error',()=>{document.getElementById('error').hidden=false;});
  update();
  const requested=new URLSearchParams(location.search).get('chapter');
  if(requested)selectChapter(data.scenes.findIndex(s=>s.id===requested),false);
})();
