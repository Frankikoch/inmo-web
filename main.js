var y=document.getElementById("y");y&&(y.textContent=new Date().getFullYear());
var N8N_WEBHOOK_URL="https://n8n.excelbite.info/webhook/inmobiliaria-lead";
document.querySelectorAll("form[data-endpoint]").forEach(function(f){
f.addEventListener("submit",function(e){e.preventDefault();
if(f.querySelector(".hp").value)return;
var m=f.querySelector("#msg"),b=f.querySelector("button[type=submit]");b.disabled=true;m.textContent=t("sending");
var go=function(){location.href=f.dataset.next+(f.dataset.next.indexOf("?")>-1?"&":"?")+"lang="+getLang()};
var formData=new FormData(f);var mn0=formData.get("presupuesto_min")||"",mx0=formData.get("presupuesto_max")||"";formData.set("presupuesto",mn0+" - "+mx0+" €");formData.set("idioma",getLang());
var d=new URLSearchParams(formData);d.set("formulario",f.id);
if(f.dataset.endpoint.indexOf("script.google.com")<0){go();return}
fetch(f.dataset.endpoint,{method:"POST",mode:"no-cors",body:d})
.then(go).catch(function(){b.disabled=false;m.textContent=t("err")});
var p=Object.fromEntries(formData.entries());var tipos={"Comprar":"comprar","Alquilar":"alquilar","Vender mi inmueble":"vender","Poner mi inmueble en alquiler":"poner_alquiler"};var pay={nombre:p.nombre||"",email:p.email||"",telefono:p.telefono||"",tipo_busqueda:tipos[p.interes]||"",zona:p.zona||"",presupuesto_min:p.presupuesto_min||"",presupuesto_max:p.presupuesto_max||"",mensaje:p.mensaje||"",consentimiento:p.consentimiento||"",idioma:p.idioma||getLang()};if(N8N_WEBHOOK_URL){fetch(N8N_WEBHOOK_URL,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(pay)}).catch(function(){})}})});
