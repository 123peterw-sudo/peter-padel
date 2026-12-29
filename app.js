
const panels=[...document.querySelectorAll('section')];document.querySelectorAll('[data-panel]').forEach(b=>b.addEventListener('click',()=>{const id=b.dataset.panel;panels.forEach(p=>p.hidden=p.id!==id)}));
document.getElementById('photoInput').addEventListener('change',e=>{const f=e.target.files[0];if(!f||!f.type.startsWith('image/'))return;const reader=new FileReader();reader.onload=()=>{const img=document.createElement('img');img.alt='Gekozen padelfoto';img.src=reader.result;document.getElementById('photo').replaceChildren(img)};reader.readAsDataURL(f)});

function updateClock(){document.getElementById('clock').textContent=new Date().toLocaleTimeString('nl-BE',{hour:'2-digit',minute:'2-digit',second:'2-digit'});}updateClock();setInterval(updateClock,1000);document.getElementById('refresh').addEventListener('click',()=>location.reload());
