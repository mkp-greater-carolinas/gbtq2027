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
