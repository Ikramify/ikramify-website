(function(){'use strict';
var burger=document.getElementById('burger'),nav=document.getElementById('main-nav');
if(burger&&nav){burger.addEventListener('click',function(){var o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o?'true':'false');});
document.addEventListener('click',function(e){if(nav.classList.contains('open')&&!nav.contains(e.target)&&e.target!==burger){nav.classList.remove('open');burger.setAttribute('aria-expanded','false');}});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){nav.classList.remove('open');burger.setAttribute('aria-expanded','false');}});}
var routes=[[/whats|order|shop|store|dukaan/i,'services.html#whatsapp'],[/ai|chat|agent|automat|bot/i,'services.html#ai'],[/devops|docker|deploy|cloud|server/i,'services.html#devops'],[/python|api|backend|script/i,'services.html#python'],[/price|cost|quote|budget/i,'pricing.html'],[/work|project|portfolio|crewly|bolkar|shopai/i,'work.html'],[/contact|hire|talk|call/i,'contact.html']];
document.querySelectorAll('[data-search]').forEach(function(form){form.addEventListener('submit',function(e){e.preventDefault();var i=form.querySelector('input'),q=i?i.value.trim():'',t='services.html';for(var k=0;k<routes.length;k++){if(routes[k][0].test(q)){t=routes[k][1];break;}}window.location.href=t;});});
document.querySelectorAll('.faq button').forEach(function(btn){btn.addEventListener('click',function(){var p=btn.nextElementSibling,o=btn.getAttribute('aria-expanded')==='true';btn.setAttribute('aria-expanded',o?'false':'true');if(p)p.classList.toggle('open',!o);});});
var form=document.getElementById('contact-form');
if(form){var status=document.getElementById('form-status'),submitBtn=document.getElementById('form-submit'),whatsappBtn=document.getElementById('form-whatsapp');
function field(id){var el=document.getElementById(id);return el?el.value.trim():'';}
function collect(){return{name:field('f-name'),email:field('f-email'),service:field('f-service'),budget:field('f-budget'),subject:field('f-subject'),message:field('f-message')};}
function showStatus(type,text){if(status){status.className='form-status show '+type;status.textContent=text;}}
function valid(d){if(!d.name||!d.email||!d.message){showStatus('error','Please fill in your name, email and message.');return false;}if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)){showStatus('error','Please enter a valid email address.');return false;}return true;}
if(whatsappBtn)whatsappBtn.addEventListener('click',function(){var d=collect();if(!valid(d))return;var lines=['Hello IkramiFy, I would like to start a project.','','Name: '+d.name,'Email: '+d.email,'Service: '+d.service,'Budget: '+d.budget,'Subject: '+d.subject,'',d.message];window.open('https://wa.me/923010226151?text='+encodeURIComponent(lines.join('\n')),'_blank','noopener');});
form.addEventListener('submit',function(e){e.preventDefault();var d=collect();if(!valid(d))return;if(status)status.className='form-status';var orig=submitBtn.innerHTML;submitBtn.disabled=true;submitBtn.textContent='Sending…';form.setAttribute('aria-busy','true');
var controller=('AbortController'in window)?new AbortController():null,timer=controller?setTimeout(function(){controller.abort();},8000):null;
fetch('https://flowform.to/ikramifystudio@gmail.com',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(d),signal:controller?controller.signal:undefined})
.then(function(res){return res.json().catch(function(){return{};}).then(function(body){return{ok:res.ok,body:body};});})
.then(function(r){if(timer)clearTimeout(timer);if(r.ok&&(r.body.success===true||r.body.success==='true')){showStatus('success','Message sent successfully. We will reply within 1–2 business days.');form.reset();}else throw new Error('delivery-failed');})
.catch(function(){if(timer)clearTimeout(timer);showStatus('error','Direct sending failed right now. Your message is still here — please use the WhatsApp button below, or email ikramifystudio@gmail.com.');})
.finally(function(){submitBtn.disabled=false;submitBtn.innerHTML=orig;form.removeAttribute('aria-busy');});});}
var y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();
})();
