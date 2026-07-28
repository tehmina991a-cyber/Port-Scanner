function startDemo(){

const log=document.getElementById("log");

log.textContent="Starting Demo...\n";

setTimeout(()=>{
log.textContent+="Loading sample data...\n";
},1000);

setTimeout(()=>{
document.getElementById("openPorts").innerHTML=3;
document.getElementById("closedPorts").innerHTML=52;
document.getElementById("risk").innerHTML="Low";

log.textContent+="✔ Sample Results Loaded\n";
log.textContent+="✔ Demo Complete\n";
log.textContent+="No real network scan performed.\n";
},2500);

}

function updateClock(){

const now=new Date();

document.getElementById("clock").innerHTML=
now.toLocaleString();

}

setInterval(updateClock,1000);

updateClock();
