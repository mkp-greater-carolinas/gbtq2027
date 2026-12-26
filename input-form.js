(function(){
  var H=window.HUB||{}, root=document.getElementById("inputform");
  if(!root||!H.inputApiUrl) return;
  function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
  var contact=H.contactEmail?'<a href="mailto:'+esc(H.contactEmail)+'">'+esc(H.contactEmail)+'</a>':"the planning team";
  root.innerHTML="<p>Loading the form...</p>";

  fetch(H.inputApiUrl+"?fn=status").then(function(r){return r.json();}).then(function(j){
    if(!j.ok) throw new Error(j.error); show(j.data);
  }).catch(function(){
    root.innerHTML='<p class="note">The form could not load. Please refresh the page, or write to '+contact+'.</p>';
  });

  function radios(name,list){return list.map(function(o,i){var id=name+i;
    return '<label class="choice" for="'+id+'"><input type="radio" name="'+name+'" id="'+id+'" value="'+esc(o)+'"> '+esc(o)+'</label>';}).join("");}
  function checks(name,list){return list.map(function(o,i){var id=name+i;
    return '<label class="choice" for="'+id+'"><input type="checkbox" name="'+name+'" id="'+id+'" value="'+esc(o)+'"> '+esc(o)+'</label>';}).join("");}

  function show(s){
    var d=document.getElementById("deadline");
    if(d) d.innerHTML=s.closes?"Please share your input by <b>"+esc(s.closes)+"</b>.":"Input is open now.";
    if(!s.open){root.innerHTML='<p class="note">Input has closed. Thank you to everyone who shared. What we heard will be posted here.</p>';return;}
    var topics=H.inputTopics||[], keys=["welcoming","difficult","differences","capacity","mou","staff","initiation","who"];
    var html='<form id="gform" novalidate>'+
      '<p class="note"><b>Anonymous by default.</b> We only save your name or email if you type them in below. Everything is optional: share as much or as little as you like.</p>'+
      '<fieldset><legend>How are you connected?</legend>'+radios("connection",s.choices.connection)+'</fieldset>'+
      '<fieldset><legend>How do you feel about GCA hosting a GBTQ NWTA in August?</legend>'+radios("support",s.choices.support)+'</fieldset>'+
      topics.slice(0,keys.length).map(function(t,i){return '<div class="field"><label for="'+keys[i]+'"><b>'+esc(t.name)+'.</b> '+esc(t.desc)+'</label><textarea id="'+keys[i]+'" maxlength="2000" rows="4"></textarea></div>';}).join("")+
      '<fieldset><legend>Which roles would you like to hear more about?</legend>'+checks("roles",s.choices.roles)+'<p class="hint" id="rolehint" hidden>To hear about a role, add your email below.</p></fieldset>'+
      '<div class="field"><label for="questions"><b>Questions for the Council.</b> Anything you want answered.</label><textarea id="questions" maxlength="2000" rows="3"></textarea></div>'+
      '<fieldset><legend>If you would like a reply, or to hear about a role</legend><p class="hint">Leave these blank to stay anonymous.</p>'+
      '<div class="field"><label for="name">Your name</label><input id="name" type="text" maxlength="60" autocomplete="name"></div>'+
      '<div class="field"><label for="email">Your email</label><input id="email" type="email" maxlength="120" autocomplete="email"></div></fieldset>'+
      '<div class="trap" aria-hidden="true"><label>Leave this empty <input id="website" tabindex="-1" autocomplete="off"></label></div>'+
      '<button class="btn" id="send" type="submit">Send my input</button> <span id="msg" role="status" aria-live="polite"></span></form>';
    root.innerHTML=html;
    var form=document.getElementById("gform"), msg=document.getElementById("msg"), btn=document.getElementById("send");
    function v(id){var e=document.getElementById(id);return e?e.value:"";}
    function pick(name){var e=form.querySelector('input[name="'+name+'"]:checked');return e?e.value:"";}
    function roles(){return Array.prototype.map.call(form.querySelectorAll('input[name="roles"]:checked'),function(e){return e.value;});}
    function hint(){var wants=roles().filter(function(r){return r!=="Not at this time";}).length>0;
      document.getElementById("rolehint").hidden=!(wants&&!v("email").trim());}
    form.addEventListener("change",hint); form.addEventListener("input",hint);

    form.addEventListener("submit",function(ev){
      ev.preventDefault();
      var body={connection:pick("connection"),support:pick("support"),roles:roles(),questions:v("questions"),
        name:v("name"),email:v("email"),website:v("website")};
      keys.forEach(function(k){body[k]=v(k);});
      btn.disabled=true; msg.textContent="Sending...";
      var ctl=("AbortController" in window)?new AbortController():null, late=false;
      var timer=setTimeout(function(){late=true; if(ctl) ctl.abort();},30000);
      fetch(H.inputApiUrl,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(body),signal:ctl?ctl.signal:undefined})
        .then(function(r){return r.json();})
        .then(function(j){clearTimeout(timer); if(!j.ok){var e=new Error(j.error);e.server=true;throw e;} thanks(j.data,s);})
        .catch(function(e){
          clearTimeout(timer);
          var alt=H.contactEmail?" Or email it to "+H.contactEmail+".":"";
          msg.textContent=e.server?e.message:(late?"That is taking longer than it should, so we stopped it. Your words are still here. Please try again."+alt
            :"We could not send that. Your words are still here. Please try again."+alt);
          btn.disabled=false;
        });
    });
  }

  function thanks(r,s){
    root.innerHTML='<div class="thanks" role="status"><h3>Thank you.</h3><p>Your input was received.'+
      (r&&r.emailed?' We sent a short confirmation to your email.':'')+'</p>'+
      '<p>We will share what we heard here'+(s.closes?' after '+esc(s.closes):'')+'.</p>'+
      '<button class="btn" id="again" type="button">Share something else</button></div>';
    document.getElementById("again").onclick=function(){show(s);};
    root.scrollIntoView({behavior:"smooth",block:"start"});
  }
})();
