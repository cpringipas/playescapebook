const $=id=>document.getElementById(id);
let DATA=[];
const done=()=>JSON.parse(localStorage.getItem('etb_done')||'[]');
function norm(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ς/g,'σ').replace(/[^a-zα-ω0-9]/g,'')}
async function sha(s){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
async function load(){DATA=await (await fetch('data.json')).json();return DATA}
