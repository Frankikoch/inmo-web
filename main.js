var y=document.getElementById("y");y&&(y.textContent=new Date().getFullYear());
var N8N_WEBHOOK_URL="https://n8n.excelbite.info/webhook/inmobiliaria-lead";
document.querySelectorAll("form[data-endpoint]").forEach(function(f){
f.addEventListener("submit",function(e){e.preventDefault();
if(f.querySelector(".hp").value)return;
var m=f.querySelector("#msg"),b=f.querySelector("button[type=submit]");b.disabled=true;m.textContent=t("sending");
var go=function(){location.href=f.dataset.next+(f.dataset.next.indexOf("?")>-1?"&":"?")+"lang="+getLang()};
var formData=new FormData(f);
var presMin=formData.get("presupuesto_min"),presMax=formData.get("presupuesto_max");
if(presMin||presMax){formData.set("presupuesto",(presMin||"")+" - "+(presMax||""));}
var d=new URLSearchParams(formData);d.set("formulario",f.id);
if(f.dataset.endpoint.indexOf("script.google.com")<0){go();return}
fetch(f.dataset.endpoint,{method:"POST",mode:"no-cors",body:d})
.then(go).catch(function(){b.disabled=false;m.textContent=t("err")});
var p=Object.fromEntries(formData.entries());
var tipos={"Comprar":"comprar","Alquilar":"alquilar","Vender mi inmueble":"vender","Poner mi inmueble en alquiler":"poner_alquiler"};
var pres=p.presupuesto||"";
var partes=pres.split("-").map(function(x){return x.trim();});
var pmin=(p.presupuesto_min||partes[0]||"").toString().trim(), pmax=(p.presupuesto_max||partes[1]||"").toString().trim();
var pay={nombre:p.nombre||"",email:p.email||"",telefono:p.telefono||"",tipo_busqueda:tipos[p.interes]||"",zona:p.zona||"",presupuesto_min:pmin,presupuesto_max:pmax,mensaje:p.mensaje||"",consentimiento:p.consentimiento||"",idioma:p.idioma||getLang()};
if(N8N_WEBHOOK_URL){fetch(N8N_WEBHOOK_URL,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(pay)}).catch(function(){})}})});
