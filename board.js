/* Conversation board: shows the planning listserv's emails as threads you can read and follow. */
(function(){
  var H=window.HUB||{}, root=document.getElementById("boardroot"); if(!root) return;
  var API=H.inputApiUrl||"", ADDR=H.boardAddress||"";
  function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
  function link(t){return esc(t).replace(/(https?:\/\/[^\s<]+[^\s<.,;:!?)])/g,'<a href="$1" target="_blank" rel="noopener">$1</a>').replace(/\n/g,"<br>");}
  function day(iso){var d=new Date(iso); if(isNaN(d)) return ""; var o={month:"short",day:"numeric"};
    if(d.getFullYear()!==new Date().getFullYear()) o.year="numeric"; return d.toLocaleDateString("en-US",o);}
  function when(iso){var d=new Date(iso); if(isNaN(d)) return ""; return day(iso)+", "+d.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"});}
  function mail(subject){return "mailto:"+ADDR+(subject?"?subject="+encodeURIComponent(subject):"");}
  function gmail(subject){return "https://mail.google.com/mail/?view=cm&fs=1&to="+encodeURIComponent(ADDR)+(subject?"&su="+encodeURIComponent(subject):"");}
  function actions(label,subject){
    return '<p><a class="btn" href="'+esc(mail(subject))+'">'+label+'</a></p>'+
      '<p class="mailhelp">Button did nothing? Write it in <a href="'+esc(gmail(subject))+'" target="_blank" rel="noopener">Gmail</a>, or '+
      '<button type="button" class="copyaddr" data-addr="'+esc(ADDR)+'">copy the list address</button> and paste it into any email. '+
      'The address is <b>'+esc(ADDR)+'</b>.<span class="copied" role="status" aria-live="polite"></span></p>';
  }
  root.addEventListener("click",function(e){
    var b=e.target.closest?e.target.closest(".copyaddr"):null; if(!b) return;
    var a=b.getAttribute("data-addr"), note=b.parentNode.querySelector(".copied");
    function ok(){if(note) note.textContent=" Copied.";}
    function no(){if(note) note.textContent=" Please copy it from the line above.";}
    try{ if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(a).then(ok,no); else no(); }catch(x){no();}
  });
  function url(q){return API+(API.indexOf("?")<0?"?":"&")+q;}
  function get(q){return fetch(url(q)).then(function(r){return r.json();});}
  function problem(){root.innerHTML='<p class="note">The conversations are taking a break. Please try again in a minute.</p>';}

  if(!API||!ADDR){root.innerHTML='<p class="note">Conversations are coming soon.</p>';return;}

  function list(){
    root.innerHTML='<p class="note">Loading the conversations...</p>';
    get("fn=board").then(function(r){
      if(!r||!r.ok) return problem();
      var t=r.data.threads||[];
      var h='<p>Everything sent to the planning email list shows up here, so you can follow along without digging through your inbox. New posts can take a few minutes to appear.</p>'+
        actions("Start a new conversation","");
      if(!t.length) h+='<p class="note">Nothing here yet. Be the first to write.</p>';
      h+=t.map(function(x){
        var n=x.replies, rl=n===1?"1 reply":n+" replies";
        return '<a class="thread" href="#t='+esc(x.id)+'"><span class="t-sub">'+esc(x.subject)+'</span>'+
          '<span class="t-first">'+esc(x.first)+'</span>'+
          '<span class="t-meta">'+esc(x.by)+' &middot; '+rl+' &middot; last activity '+esc(day(x.last))+'</span></a>';
      }).join("");
      root.innerHTML=h;
    }).catch(problem);
  }

  function thread(id){
    root.innerHTML='<p class="note">Loading...</p>';
    get("fn=thread&id="+encodeURIComponent(id)).then(function(r){
      if(!r||!r.ok){root.innerHTML='<p><a href="#">&larr; All conversations</a></p><p class="note">We could not find that conversation. It may have been removed.</p>';return;}
      var d=r.data, subj=d.subject||"";
      var h='<p><a href="#">&larr; All conversations</a></p><h2 style="margin-top:.5rem">'+esc(subj)+'</h2>'+
        '<p class="t-meta">'+(d.messages.length-1===1?"1 reply":(d.messages.length-1)+" replies")+'</p>';
      h+=d.messages.map(function(m){
        return '<div class="msg"><div class="m-head"><b>'+esc(m.name)+'</b> <span>'+esc(when(m.date))+'</span></div>'+
          '<div class="m-body">'+link(m.body)+'</div>'+(m.files?'<div class="t-meta">'+m.files+(m.files===1?" attachment is":" attachments are")+' not shown here.</div>':'')+'</div>';
      }).join("");
      var re=/^re:/i.test(subj)?subj:"Re: "+subj;
      h+=actions("Add your reply",re)+'<p class="t-meta">This sends an email to the whole list. Your reply shows up here in a few minutes.</p>';
      root.innerHTML=h; window.scrollTo(0,0);
    }).catch(problem);
  }

  function route(){var m=/^#t=([0-9a-fA-F]+)$/.exec(location.hash||""); if(m) thread(m[1]); else list();}
  window.addEventListener("hashchange",route); route();
})();
