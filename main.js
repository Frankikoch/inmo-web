var y=document.getElementById("y");y&&(y.textContent=new Date().getFullYear());
document.querySelectorAll("form[data-endpoint]").forEach(function(f){
f.addEventListener("submit",function(e){e.preventDefault();
if(f.querySelector(".hp").value)return;
var m=f.querySelector("#msg"),b=f.querySelector("button[type=submit]");b.disabled=true;m.textContent=t("sending");
var go=function(){location.href=f.dataset.next+(f.dataset.next.indexOf("?")>-1?"&":"?")+"lang="+getLang()};
if(f.dataset.endpoint.indexOf("script.google.com")<0){go();return}
var d=new URLSearchParams(new FormData(f));d.set("formulario",f.id);
fetch(f.dataset.endpoint,{method:"POST",mode:"no-cors",body:d})
.then(go).catch(function(){b.disabled=false;m.textContent=t("err")})})});
