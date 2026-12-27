document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[hreflang]');
if(a)document.cookie='wf_lang='+a.hreflang+';path=/;max-age=31536000;samesite=lax'});
(function(){try{
if(localStorage.getItem('adminToken')||localStorage.getItem('disableAnalytics')==='true')return;
var id=crypto.randomUUID(),s=0;
function send(){fetch('/api/analytics_track',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:id,path:location.pathname,duration:s}),keepalive:true}).catch(function(){})}
send();setInterval(function(){if(!document.hidden){s+=10;send()}},10000);
}catch(e){}})();
