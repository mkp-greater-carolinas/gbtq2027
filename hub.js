(function(){
  var H=window.HUB||{}, P=window.PROCESS||{};
  function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
  function $(id){return document.getElementById(id);}
  function put(id,html){var n=$(id); if(n) n.innerHTML=html;}
  function cards(id,items){
    put(id,(items||[]).map(function(it){
      return '<div class="card"><h3>'+esc(it.name)+'</h3><p>'+esc(it.desc)+'</p>'+
        (it.url?'<a class="btn" href="'+esc(it.url)+'" target="_blank" rel="noopener">Open</a>':'<span class="btn off">Link coming</span>')+'</div>';
    }).join(""));
  }
  function list(id,items){put(id,(items||[]).map(function(t){return "<li>"+esc(t)+"</li>";}).join(""));}
  function form(id,embed,url,label){
    var n=$(id); if(!n) return;
    if(embed){n.innerHTML='<iframe title="'+esc(label)+'" style="height:900px" src="'+esc(embed)+'">Loading...</iframe>'+(url?'<p><a href="'+esc(url)+'" target="_blank" rel="noopener">Trouble seeing the form? Open it in its own tab.</a></p>':"");}
    else if(url){n.innerHTML='<a class="btn" href="'+esc(url)+'" target="_blank" rel="noopener">Open the form</a>';}
    else{n.innerHTML='<p class="note">The form is coming soon.</p>';}
  }

  // header: logo + nav
  var pages=[["index.html","Home"],["input.html","Share your input"],["process.html","How we're planning"]];
  if(H.boardAddress&&H.inputApiUrl) pages.splice(2,0,["board.html","Conversations"]);
  if(H.showInterest) pages.push(["interest.html","I'm interested"]);
  pages.push(["team.html","Planning Toolbox"]);
  var cur=(location.pathname.split("/").pop()||"index.html");
  put("nav",pages.map(function(p){return '<a href="'+p[0]+'"'+(p[0]===cur?' class="here" aria-current="page"':'')+'>'+p[1]+'</a>';}).join(""));
  var logo=$("logo"); if(logo){logo.onerror=function(){logo.remove();};}

  document.querySelectorAll("[data-event-name]").forEach(function(n){n.textContent=H.eventName;});
  document.querySelectorAll("[data-status]").forEach(function(n){n.textContent=H.status;});
  document.querySelectorAll("[data-when]").forEach(function(n){n.textContent=H.when;});
  document.querySelectorAll("[data-where]").forEach(function(n){n.textContent=H.where;});
  put("contact",H.contactEmail?'<a href="mailto:'+esc(H.contactEmail)+'">'+esc(H.contactEmail)+'</a>':"A contact address is coming soon.");
  put("deadline",H.inputDeadline?"Please share your input by <b>"+esc(H.inputDeadline)+"</b>.":"Input is open now.");

  put("talk",H.contactEmail?'Write to <a href="mailto:'+esc(H.contactEmail)+'">'+esc(H.contactEmail)+'</a> and we will make sure it is heard.':"A contact address is coming soon.");
  if(H.inputApiUrl&&$("topicsbox")) $("topicsbox").hidden=true;
  list("wherewe",H.whereWeAre); list("rules",H.houseRules);
  cards("tools",H.tools); cards("folders",H.folders); cards("refs",H.references);
  put("topics",(H.inputTopics||[]).map(function(t){return '<div class="card"><h3>'+esc(t.name)+'</h3><p>'+esc(t.desc)+'</p></div>';}).join(""));
  if(!H.inputApiUrl){form("inputform",H.inputFormEmbed,H.inputFormUrl,"Input form");}
  form("interest",H.interestFormEmbed,H.interestFormUrl,"Interest form");
  var cal=$("calendar"); if(cal){cal.innerHTML=H.homeCalendarEmbed?'<iframe title="Event calendar" src="'+esc(H.homeCalendarEmbed)+'"></iframe>':'<p class="note">Calendar coming soon.</p>';}

  // process page
  put("gonogonote",esc(P.goNoGoNote||"")); if(!P.goNoGoNote&&$("gonogonote")) $("gonogonote").hidden=true;
  list("steps",P.steps); list("gonogo",P.goNoGo);
  if(P.roles){list("rolearea",P.roles.area); list("roleconst",P.roles.constituency); put("champion",esc(P.roles.champion));}
  var ev=H.eventDate?new Date(H.eventDate+"T12:00:00"):null, now=new Date();
  var mon=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  function ml(d){return mon[d.getMonth()]+" "+d.getFullYear();}
  function dl(d){return mon[d.getMonth()]+" "+d.getDate();}
  put("timeline",(P.timeline||[]).map(function(t){
    var when="", isNow=false;
    if(t.after){when=t.after;}
    else if(ev){
      var a,b;
      if(t.unit==="weeks"){a=new Date(ev.getTime()-t.from*7*864e5);b=new Date(ev.getTime()-t.to*7*864e5);when=dl(a)+" to "+dl(b);isNow=now>=a&&now<=b;}
      else{a=new Date(ev.getFullYear(),ev.getMonth()-t.from,1);b=new Date(ev.getFullYear(),ev.getMonth()-t.to+1,0);when=(ml(a)===ml(b))?ml(a):ml(a)+" to "+ml(b);isNow=now>=a&&now<=b;}
    } else {when=t.from+" to "+t.to+" "+t.unit+" before";}
    return '<tr'+(isNow?' class="now"':'')+'><td>'+esc(t.what)+(t.review?'<span class="tag" style="background:#f3d6d9;color:#7B111D">under review</span>':'')+(isNow?'<span class="tag">window open now</span>':'')+'</td><td>'+esc(when)+'</td><td>'+esc(t.who)+'</td></tr>';
  }).join(""));
  put("decisions",(P.decisions||[]).map(function(g){
    return '<h3 style="margin-top:1.25rem">'+esc(g.group)+'</h3><table><tr><th>Item</th><th>Decided by</th><th>Status</th></tr>'+
      g.items.map(function(i){return '<tr><td>'+esc(i)+'</td><td>To be agreed together</td><td>Open</td></tr>';}).join("")+'</table>';
  }).join(""));
})();

/* "Put this on your phone or computer" bar, shown at the top of every page */
(function(){
  try{ if(window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone) return; }catch(e){}
  var here=location.pathname.split("/").pop(); if(here&&here!=="index.html") return;   // home page only
  var main=document.querySelector("main"); if(!main) return;

  var STEPS={
    iphone:{label:"iPhone or iPad",
      note:"This only works in Safari, the blue compass icon. If you got this link in a text or another app, press and hold the link, then tap Open in Safari. Or copy the link and paste it into Safari.",
      steps:["Open this page in <b>Safari</b> (the blue compass).",
        "Tap the <b>Share</b> button. It looks like a square with an arrow pointing up. On an iPhone it is at the bottom of the screen. On an iPad it is at the top.",
        "Slide the menu up with your finger and tap <b>Add to Home Screen</b>. It has a plus sign next to it. If you do not see it, keep sliding up, or tap <b>View More</b>.",
        "Tap <b>Add</b> in the top right corner.",
        "Done. Look on your home screen for the round badge icon. Tap it any time to open this."]},
    android:{label:"Android phone or tablet",
      note:"These steps use Chrome, the round red, yellow, green and blue icon. On a Samsung phone using Samsung Internet, tap the three lines at the bottom, then Add page to, then Home screen.",
      steps:["Open this page in <b>Chrome</b>.",
        "Tap the <b>three dots</b> at the top right of the screen.",
        "Tap <b>Add to Home screen</b>. Some phones say <b>Install app</b> instead. Either one is right.",
        "Tap <b>Install</b> (or <b>Add</b>) when it asks you.",
        "Done. Look on your home screen for the round badge icon. Tap it any time to open this."]},
    mac:{label:"Mac",
      note:"Firefox cannot do this. If you use Firefox, open this page in Safari or Chrome instead. Or just make a bookmark: hold the Command key and press D, then click Done.",
      steps:["<b>If you use Safari:</b> click <b>File</b> at the very top of the screen, then click <b>Add to Dock</b>, then click <b>Add</b>. That is it.",
        "<b>If you use Chrome:</b> look at the right end of the long address bar at the top. Click the little icon that looks like a screen with a down arrow, then click <b>Install</b>. If you do not see it, click the <b>three dots</b> at the top right, then <b>Cast, save, and share</b>, then <b>Install page as app</b>.",
        "<b>If you use Edge:</b> click the <b>three dots</b> at the top right, then <b>Apps</b>, then <b>Install this site as an app</b>, then <b>Install</b>.",
        "Done. The badge icon is now in your Dock or Applications folder. Click it any time to open this."]},
    windows:{label:"Windows computer (PC)",
      note:"Firefox cannot do this. If you use Firefox, open this page in Edge or Chrome instead. Or just make a bookmark: hold the Ctrl key and press D, then click Done.",
      steps:["Open this page in <b>Edge</b> or <b>Chrome</b>.",
        "Look at the right end of the long address bar at the top. Click the little icon that looks like a screen with a down arrow, then click <b>Install</b>.",
        "Can't see that icon? Click the <b>three dots</b> at the top right. In Edge click <b>Apps</b>, then <b>Install this site as an app</b>. In Chrome click <b>Cast, save, and share</b>, then <b>Install page as app</b>.",
        "Click <b>Install</b> if it asks you.",
        "Done. The badge icon is now in your Start menu and on your desktop. Click it any time to open this."]}
  };

  var ua=navigator.userAgent||"", pick="";
  if(/iPhone|iPad|iPod/.test(ua)||(/Mac/.test(ua)&&navigator.maxTouchPoints>1)) pick="iphone";
  else if(/Android/.test(ua)) pick="android";
  else if(/Windows/.test(ua)) pick="windows";
  else if(/Mac/.test(ua)) pick="mac";

  var opts='<option value=""'+(pick?'':' selected')+'>Pick one...</option>'+
    Object.keys(STEPS).map(function(k){return '<option value="'+k+'"'+(k===pick?' selected':'')+'>'+STEPS[k].label+'</option>';}).join("");

  var box=document.createElement("details"); box.className="installbar";
  box.innerHTML='<summary><span class="ib-title">Access this from anywhere. Put it on your phone or computer like an app.</span><span class="ib-go">Show me how</span></summary>'+
    '<div class="ib-body"><p>It takes about one minute, it is free, and you do not need to download anything from an app store. After that you tap one picture on your screen and you are here.</p>'+
    '<button type="button" class="btn" id="ibnow" hidden>Install now</button>'+
    '<label for="ibpick"><b>What are you using right now?</b></label>'+
    '<select id="ibpick">'+opts+'</select><div id="ibsteps" aria-live="polite"></div></div>';
  main.parentNode.insertBefore(box,main);

  var sel=box.querySelector("#ibpick"), out=box.querySelector("#ibsteps");
  function show(){
    var s=STEPS[sel.value];
    out.innerHTML=s?'<h3>'+s.label+'</h3><ol class="ibsteps">'+s.steps.map(function(t){return '<li>'+t+'</li>';}).join("")+'</ol><p class="note">'+s.note+'</p>':'';
  }
  sel.addEventListener("change",show); show();
  if(pick) box.addEventListener("toggle",show);

  var later=null, btn=box.querySelector("#ibnow");
  window.addEventListener("beforeinstallprompt",function(e){
    e.preventDefault(); later=e; btn.hidden=false;
  });
  btn.addEventListener("click",function(){
    if(!later) return; later.prompt();
    later.userChoice.then(function(){later=null; btn.hidden=true;});
  });
  window.addEventListener("appinstalled",function(){box.remove();});
})();
