const PATIENT_VISITS = "";  // clinic apna asli number yahan likhe, jaise "5,000+"
const $=id=>document.getElementById(id);
const team=[
["Dr. Harish Bhardwaj","Head of clinic, dental surgeon",1],
["Dr. Anukriti Shrivastava","Endodontist, root canal specialist",1],
["Dr. Jitendra Jindal","Oral and maxillofacial surgeon",1],
["Dr. Siddharth Mehta","Orthodontist, braces and aligners",1],
["Dr. Deepanshi Verma","Dental hygienist",1],
["Umesh Changal","Lab technician",0]];
$('docs').innerHTML=team.map(t=>`<article class="tc"><b>${t[0].replace('Dr. ','').split(' ').map(w=>w[0]).join('')}</b><h3>${t[0]}</h3><p>${t[1]}</p></article>`).join('');
const treats=[["General check-up",0],["Root canal",1],["Oral surgery / tooth removal",2],["Braces / aligners",3],["Cleaning and polishing",4]];
$('treat').innerHTML=treats.map(t=>`<option value="${t[1]}">${t[0]}</option>`).join('');
$('doc').innerHTML=team.filter(t=>t[2]).map(t=>`<option>${t[0]}</option>`).join('');
$('treat').onchange=e=>$('doc').selectedIndex=e.target.value;

const ist=()=>new Date(Date.now()+19800000).toISOString();
$('date').min=ist().slice(0,10);
let slot="";
function slots(){
 slot="";$('done').innerHTML="";$('msg').textContent="";
 const d=$('date').value, now=ist(), today=now.slice(0,10), t=now.slice(11,16);
 const sunday=d&&new Date(d+"T00:00Z").getUTCDay()===0;
 if(sunday)$('msg').textContent="Sunday is closed. Please choose Monday to Saturday.";
 $('slots').innerHTML=["16:30","17:00","17:30","18:00","18:30"].map(s=>{
  const label=(s.slice(0,2)-12)+s.slice(2)+" pm";
  const off=sunday||(d&&(d<today||(d===today&&s<=t)));
  return `<button type="button" class="slot" data-s="${label}" aria-pressed="false" ${off?'disabled':''}><i><b>${label}</b><u>Selected</u></i></button>`}).join('');
 document.querySelectorAll('.slot').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('.slot').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});
  slot=b.dataset.s;$('msg').textContent="";$('done').innerHTML=""});
}
$('date').onchange=slots;slots();
$('f').oninput=e=>{if(e.target.id!=='date')$('done').innerHTML=""};
$('f').onsubmit=e=>{
 e.preventDefault();
 if(!slot){$('msg').textContent="Please select a time slot.";return}
 const text=encodeURIComponent(`New appointment request
Name: ${$('name').value}
Mobile: ${$('phone').value}
Treatment: ${$('treat').selectedOptions[0].text}
Doctor: ${$('doc').value}
Date: ${$('date').value}
Time: ${slot}
Query: ${$('query').value}`);
 $('done').innerHTML=`<p><strong>One more step:</strong> send the message below. Your slot is booked only after the clinic confirms.</p><a class="btn" target="_blank" rel="noopener" href="https://wa.me/919829473838?text=${text}">Send on WhatsApp</a><a class="btn" target="_blank" rel="noopener" href="sms:+919829473838?body=${text}">Send as SMS</a><label style="margin-top:16px">SMS button na khule to ye message copy karke +91 98294 73838 par bhejein<textarea rows="9" readonly onclick="this.select()">${decodeURIComponent(text).replace(/&/g,'&amp;').replace(/</g,'&lt;')}</textarea></label>`;
};

const quotes=["A healthy smile begins with a small, regular check-up.","Sample review: “The doctor explained every step before starting.”","Sample review: “Booking was simple and the clinic felt calm.”","Treat a toothache early, while the fix is still small."];
let q=0;const show=()=>$('quote').textContent=quotes[q++%quotes.length];$('next').onclick=show;show();
$('patients').textContent=PATIENT_VISITS||"—";
let v=1;try{v=+localStorage.getItem('v')+1;localStorage.setItem('v',v)}catch(e){}
$('views').textContent=v;

if(!matchMedia('(prefers-reduced-motion:reduce)').matches)document.querySelectorAll('.tc').forEach(c=>{
 c.onpointermove=e=>{const b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;c.style.transform=`perspective(800px) rotateX(${-y*14}deg) rotateY(${x*14}deg)`};
 c.onpointerleave=c.onpointercancel=()=>c.style.transform='';
});
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){const st=document.getElementById('stage'),sc=document.getElementById('scene'),h=document.getElementById('home');
h.onpointermove=e=>{const b=st.getBoundingClientRect(),c=v=>Math.max(-1,Math.min(1,v));sc.style.transform=`rotateY(${c((e.clientX-b.left-b.width/2)/b.width)*18}deg) rotateX(${c((e.clientY-b.top-b.height/2)/b.height)*-12}deg)`};
h.onpointerleave=h.onpointercancel=()=>sc.style.transform='';}
