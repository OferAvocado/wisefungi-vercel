(function(){try{
var s=JSON.parse(localStorage.getItem('acc_settings'))||{},h=document.documentElement;
if(s.textSize>100)h.style.fontSize=s.textSize+'%';
[['highContrast','acc-high-contrast'],['grayscale','acc-grayscale'],['highlightLinks','acc-highlight-links'],['readableFont','acc-readable-font'],['textSpacing','acc-text-spacing']].forEach(function(o){if(s[o[0]])h.classList.add(o[1])});
}catch(e){}})();
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[hreflang]');
if(a)document.cookie='wf_lang='+a.hreflang+';path=/;max-age=31536000;samesite=lax'});
(function(){try{
if(localStorage.getItem('adminToken')||localStorage.getItem('disableAnalytics')==='true')return;
var id=crypto.randomUUID(),s=0;
function send(){fetch('/api/analytics_track',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:id,path:location.pathname,duration:s}),keepalive:true}).catch(function(){})}
send();setInterval(function(){if(!document.hidden){s+=10;send()}},10000);
}catch(e){}})();
