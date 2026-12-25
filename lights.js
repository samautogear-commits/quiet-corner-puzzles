const $=i=>document.getElementById(i),N=5;let on,moves,lv=1;
function flip(i){const x=i%N,y=Math.floor(i/N);for(const [a,b] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]])if(x+a>=0&&x+a<N&&y+b>=0&&y+b<N)on[(y+b)*N+x+a]^=1}
function build(){do{on=Array(25).fill(0);const p=[...Array(25).keys()].sort(()=>Math.random()-.5).slice(0,Math.min(12,2+lv));p.forEach(flip)}while(!on.some(Boolean));moves=0;$('say').textContent='';draw()}
function draw(){$('info').textContent=`Level ${lv}. Moves: ${moves}`;[...$('g').children].forEach((e,i)=>{e.style.background=on[i]?'#ffcf4a':'#4d4638';e.setAttribute('aria-label',on[i]?'lamp on':'lamp off')})}
$('g').style.gridTemplateColumns=`repeat(${N},1fr)`;for(let i=0;i<25;i++){const e=document.createElement('button');e.onclick=()=>{if(!on.some(Boolean))return;flip(i);moves++;draw();if(!on.some(Boolean)){$('say').textContent=`All dark in ${moves} moves. Press Next for a harder one.`;$('next').hidden=false}};$('g').append(e)}
$('new').onclick=build;$('next').onclick=()=>{lv++;$('next').hidden=true;build()};build();
