const {all,ratios}=TERM_DATA;
const sounds=SOUND_DATA;
const art=new Image();art.src="data:image/webp;base64,{{seasons.webp}}"
const $=s=>document.getElementById(s),pad=i=>String(i+1).padStart(2,'0'),mobile=()=>matchMedia('(max-aspect-ratio:1/1)').matches
let index=0,lit=-1,light=0,hover=-1,anim,playing=false,auto=false,timer,tip,token=0
const clip=new Path2D('M916 -5 L1290 -5 C1263 90 1240 111 1266 192 Q1290 273 1252 324 C1170 466 1158 595 1188 705 C1219 804 1105 836 1071 1029 L437 1029 C509 773 543 774 641 656 C708 576 788 373 801 222 C811 147 860 105 916 -5 Z')
function setup(id,w,h){
 let el=$(id),d=Math.min(devicePixelRatio||1,2.5),W=Math.round(el.offsetWidth*d),H=Math.round(el.offsetHeight*d)
 if(W!==el.width||H!==el.height){el.width=W;el.height=H}
 let c=el.getContext('2d')
 c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,H)
 c.setTransform(W/w,0,0,H/h,0,0)
 return c
}
function grid(id){
 let c=setup(id,1440,1024)
 if(mobile())c.transform(1.24,0,-.09,1,-145,0)
 return c
}
function line(c,x,y,X,Y,col,l=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=col;c.lineWidth=l;c.stroke()}
function dot(c,x,y,r,col){
 let t=c.getTransform();c.save();c.setTransform(1,0,0,1,0,0);c.beginPath();c.arc(t.a*x+t.c*y+t.e,t.b*x+t.d*y+t.f,r*Math.sqrt(t.a*t.d),0,Math.PI*2);c.fillStyle=col;c.fill();c.restore()
}
const currents=[0,1,2,3,4,5,6]
function endpoints(s){return [988+43*s,0,673+59*s,1024]}
function at(s,y){const [x,,X]=endpoints(s);return x+(X-x)*y/1024}
function position(r){let y=630+2150*(r-.75);return [at(0,y)-36,y]}
function landscape(){
 let c=grid('base'),d=all[index]
 c.save();c.clip(clip);c.fillStyle=d.ink;c.fillRect(0,0,1440,1024)
 if(art.naturalWidth){
 const tile=document.createElement('canvas');tile.width=tile.height=1100
 const b=tile.getContext('2d')
 b.imageSmoothingQuality='high';b.drawImage(art,index%3*362+3,Math.floor(index/3)*362+3,356,356,0,0,1100,1100)
 b.globalCompositeOperation='destination-in'
 const mask=b.createLinearGradient(0,0,0,1100)
 for(let [u,a] of [[0,0],[.23,1],[.77,1],[1,0]])mask.addColorStop(u,'rgba(0,0,0,'+a+')')
 b.fillStyle=mask;b.fillRect(0,0,1100,1100)
 const x=[852,864,856,941,862,857,954,851,923,856,836,888][index]
 const fade=b.createLinearGradient(0,0,185,0);fade.addColorStop(0,'transparent');fade.addColorStop(1,'#000');b.fillStyle=fade;b.fillRect(0,0,1100,1100)
 const y=[675,631,643,632,616,610,598,627,620,657,620,639][index]
 c.drawImage(tile,x-463,y-321,926,642)
 }
 let seed=42,rand=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296)
 for(let n=0;n<27000;n++){c.fillStyle=n%2?'#ffffff0d':'#01091318';c.fillRect(436+rand()*859,rand()*1024,rand()*1.9,rand()*1.9)}
 for(let k=7;k<=13;k++){
  let [x,y]=position(ratios[k]),sun=!index&&k===10
  c.save();c.shadowColor='#051825bb';c.shadowBlur=4;dot(c,x,y,sun?14:5.6,sun?'#f6c775':'#fff8e9')
  if(d.n&&(k==Math.floor(d.hui)||k==Math.ceil(d.hui))){
    c.font=mobile()?'25px Georgia':'20px Georgia';c.textAlign='right';c.fillStyle='#fff8e9';c.fillText(k,x-14,y+5)
  }c.restore()
 }
 c.restore()
}
function strings(){
 const c=grid('strings'),d=all[index]
 for(let s of currents){
   const p=endpoints(s),on=d.s===s
   c.save()
   const v=s===lit?light:0
   if(v>0||s===hover){c.shadowColor='#ffcb69';c.shadowBlur=4+v*9}
   line(c,...p,'#141e2155',on?5:3)
   line(c,...p,v>.1?'#fff1b5':on?'#ffcf73':s===hover?'#ffdf9c':'#fcf4eacc',(on?3.6:1.9)+(v*1.9)+(mobile()?1.8:0))
   c.restore()
 }
 if(d.n){
  const [x,y]=position(d.r),s=d.s, m=(at(s,1024)-at(s,0))/1024,xx=(at(s,y)-m*x*.26)/(1-.26*m),yy=y+.26*(xx-x)
  c.setLineDash([3,4]);line(c,x,y,xx,yy,'#ffe5ad',1.6);c.setLineDash([])
  dot(c,xx,yy,15,d.ink);dot(c,xx,yy,13.3,'#fbd286');dot(c,xx,yy,10,d.ink);dot(c,xx,yy,4,'#ffda94')
 }
}
function scale(){
 const c=setup('rule',1200,60)
 const black='#2b2b27',gold='#c68923',ivory='#fff7ed'
 line(c,0,43,1200,43,'#8e866b88',1.2)
 for(let i=0;i<12;i++){
  let x=i*100+50,on=i===index
  let col=on?gold:!mobile()&&i>=3&&i<=9?ivory:black
  line(c,x,on?10:28,x,43,col,on?2.7:1.55)
  if(on){c.beginPath();c.ellipse(x,10,6*($('rule').offsetHeight/60)/($('rule').offsetWidth/1200),6,0,0,Math.PI*2);c.fillStyle=gold;c.fill()}
 }
}
function paint(){
 const c=setup('logo',75,63);for(let j=0;j<7;j++)line(c,1+7*j,62,31+7*j,1,'#152429',1.95)
 landscape();strings();scale()
}
const player=new Audio(),open=[12,13,0,2,4,7,9]
function status(t){$('toast').textContent=t;clearTimeout(tip);if(t)tip=setTimeout(()=>status(''),1900)}
function pulse(s){
 lit=s;cancelAnimationFrame(anim);const start=performance.now()
 function frame(t){
  const v=Math.max(0,1-(t-start)/1400)
  light=matchMedia('(prefers-reduced-motion: reduce)').matches?0:v*v
  strings();if(light>0)anim=requestAnimationFrame(frame)
 }
 frame(start)
}
function label(){
 $('listen').classList.toggle('active',playing)
 $('listen').querySelector('.circle').innerHTML=playing?'<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/></svg>'
 $('hear').textContent=auto?'停止连听':playing?'停止播放':'听'+all[index].l
}
function stop(){
 token++;clearTimeout(timer);player.pause();playing=auto=false;lit=-1;cancelAnimationFrame(anim);strings();label()
}
function sound(s,main=true){
 const q=++token
 player.src='data:audio/mpeg;base64,'+sounds[main?index:open[s]]
 playing=main;label();pulse(s)
 if(!main)status('一二三四五六七'[s]+'弦散音  ·  '+['C2','D2','F2','G2','A2','C3','D3'][s])
 player.play().catch(()=>{if(q===token){stop();status('请再次轻点播放')}})
 player.onended=()=>{if(q!==token)return;if(!auto){playing=false;label()}}
}
function play(){if(playing||auto){stop();return}sound(all[index].s)}
function nextAuto(){
 if(!auto)return
 if(index===11){stop();return}
 select(index+1,true,true)
}
function select(i,hear=true,seq=false){
 stop();auto=seq;status('');index=(i+12)%12;const d=all[index]
 $('number').textContent=pad(index)+' / 12'
 $('term').textContent=d.t;$('pitch').textContent=d.l;$('poem').textContent=d.p+d.q
 $('method').textContent=d.str+(d.name?(mobile()?'\n':' · ')+d.name:'')
 $('why').innerHTML='为什么是'+d.l+'？ <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>'
 $('prev').innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg> '+all[(index+11)%12].t
 $('next').innerHTML=all[(index+1)%12].t+' <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>'
 document.querySelectorAll('#scale button').forEach((el,n)=>el.setAttribute('aria-current',n===index))
 paint();label()
 if(hear)sound(d.s)
 if(seq)timer=setTimeout(nextAuto,4100)
}
const info=[
'北半球一年里白昼最短的一天。此后日照渐长，古人用“一阳来复”描写这个转折。',
'大寒是二十四节气中的最后一个。冰面凝住流水，梅枝上却已见花信。',
'冰渐消融，降水渐多。听一滴雨落进池塘，再看水纹如何一圈圈散开。',
'太阳直射赤道，昼夜近乎等长。画中一双燕子掠过田野，回应春分的“分”字。',
'春天的最后一个节气。雨润田畴，牡丹花瓣也因沾了雨水而低垂。',
'麦粒开始饱满，却还没有成熟。小满这两个字，记下了作物将熟未熟的时刻。',
'北半球白昼最长的一天。与冬至相隔半年，两者在十二律的次序中正好相距六步。',
'一年中暑热最盛的时段之一。午后积云高耸，一叶小舟把水面衬得格外开阔。',
'“处”有止息之意。暑气逐渐消退，水边的芦苇和白鹭显出初秋的凉意。',
'秋分和春分都在太阳直射赤道的时候。春分见新绿，秋分看稻谷成熟。',
'秋天的最后一个节气。夜间地面冷却，水汽能在足够冷的叶面凝成白霜。',
'气温渐低，部分地方开始见雪。十二声到这里收住，再过一个中气，就回到冬至。']
const nextNames=['大寒','雨水','春分','谷雨','小满','夏至','大暑','处暑','秋分','霜降','小雪','冬至']
const drawer=$('drawer'),sheet=$('sheet')
function show(html){
 sheet.innerHTML=html
 if(!drawer.open)drawer.showModal()
 drawer.scrollTop=0
 $('close').focus({preventScroll:true})
}
function exit(){drawer.close()}
function jump(i,seq=false){exit();select(i,true,seq)}
function guide(){
 stop()
 show('<h2>十二中气与十二律</h2><p>选一个中气，听它对应的律音。也可以轻拨琴上的金弦，再试一试其他弦的散音。</p><div class="actions"><button id="cycle"><svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/></svg> 连听十二声</button><button id="read"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/></svg> 读懂琴徽</button></div><div class="list">'+all.map((d,i)=>'<button data-id="'+i+'" aria-current="'+(index===i)+'"><small>'+pad(i)+'</small><span>'+d.t+'</span><span>'+d.l+'</span><small>'+d.str+'</small></button>').join('')+'</div><p class="quiet">左右滑动或使用方向键切换，空格键播放或停止。播放采用合成拨弦音。</p>'+sources())
 $('cycle').onclick=()=>jump(0,true)
 $('read').onclick=()=>detail(true)
 sheet.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>jump(+b.dataset.id))
}
function sources(){return '<details><summary>取音说明与出处</summary><p>《律吕成书》列出十二中气所应的十二律。本作从冬至开始，用古琴正调三弦散音 F2 演示黄钟。按十二平均律依次升高半音，A4 取 440 Hz。此处为当代听音示范，古代黄钟没有跨时代统一的绝对频率。</p><p>一至七弦依次定为 C2、D2、F2、G2、A2、C3、D3。音色用数字合成模拟。徽分按弦长估算，实弹时须随琴微调。</p><a target="_blank" rel="noopener" href="https://www.shidianguji.com/book/SK0597/chapter/1l9w2lx49mfcm">《律吕成书》候验中气审定十二律法 <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg></a><a target="_blank" rel="noopener" href="https://www.hko.gov.hk/sc/gts/time/24solarterms.htm">香港天文台 · 二十四节气 <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg></a><a target="_blank" rel="noopener" href="https://ged.tcust.edu.tw/p/412-1023-951.php?Lang=zh-tw">关于古琴 · 弦长与琴徽 <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg></a></details>'}
function detail(more=false){
 stop();let d=all[index],j=(index+1)%12,b=all[j]
 let pair='古人把十二个中气和十二个律名逐一相配，用一年中的位置来记音律。《律吕成书》将'+d.t+'与'+d.l+'相配，'+(index===0?'由黄钟起，依次到应钟。':index===11?'它是从冬至数来的最后一律。':'从冬至黄钟数起，这是第'+['一','二','三','四','五','六','七','八','九','十','十一','十二'][index]+'律。')
 if(index===0)pair='十二律是一组按音高排列的名称，黄钟排在第一。古人以冬至为阳气初生之时，《律吕成书》把这一天与黄钟相配。这里选古琴三弦的散音作为起点，沿着下方刻度，每走一步就升高半音。'
 let action=d.n?'按住第'+d.str[0]+'弦约'+d.name+'的位置再拨弦。金圈是落指点，虚线指向琴徽一侧。此音比这根弦的散音高'+d.n+'个半音。':'找到从琴徽一侧数起的第'+d.str[0]+'根弦。左手不用按，直接拨响这根弦，就是散音。'
 show('<h2>'+d.t+' · '+d.l+'</h2><p>'+info[index]+'</p><h3>为什么是'+d.l+'？</h3><p>'+pair+'</p><h3>'+d.str+(d.name?' · '+d.name:'')+'</h3><p>'+action+'</p><p class="quiet">本作用合成拨弦音示范　'+d.note+' / '+d.hz+' Hz</p><div class="actions"><button id="here"><svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/></svg> 听'+d.l+'</button><button id="compare"><svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/></svg> 对比'+b.t+'的'+b.l+'</button></div><p class="quiet" id="diff">'+(index===11?'回到开篇，听小雪到冬至的回落。':'相邻两声相差一个半音，试试能否听出高低。')+'</p><details id="hui"><summary>如何看弦和徽？</summary><p>琴侧的圆点叫徽，一张古琴有十三徽。画面截取七徽到十三徽，从右上向左下排列。冬至的小太阳也是十徽。</p><p>相邻两徽之间分成十分。例如十徽九分，就是从十徽往十一徽走九成。琴弦上的金圈标示按弦位置，散音无需按弦。</p></details><details><summary>二十四节气，为什么只选十二个？</summary><p>二十四节气中，节与中气相间排列。以冬至为起点，经过小寒这个节，下一个中气是大寒。相邻两个中气，太阳黄经相差 30°，十二步恰好绕完一周。'+d.t+'的太阳黄经为 '+((270+index*30)%360)+'°。</p></details>'+sources()+'<div class="actions"><button id="back"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg> 十二声导览</button><button id="onward">'+b.t+' · '+b.l+' <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></button></div>')
 $('here').onclick=()=>{stop();sound(d.s);$('diff').textContent=d.t+' · '+d.l+'　'+d.note+'　'+d.hz+' Hz'}
 $('compare').onclick=()=>{stop();let ver=++token;player.src='data:audio/mpeg;base64,'+sounds[j];player.play().catch(()=>{if(ver===token)$('diff').textContent='请再次点击试听'});$('diff').textContent=b.t+' · '+b.l+'　'+b.note+'　'+b.hz+' Hz'}
 $('back').onclick=guide;$('onward').onclick=()=>jump(j)
 if(more){$('hui').open=true;drawer.scrollTop=$('hui').offsetTop-100}
}
function detect(e){
 const rect=$('strings').getBoundingClientRect(), y=(e.clientY-rect.top)*1024/rect.height
 let x=(e.clientX-rect.left)*1440/rect.width
 if(y<0||y>1024)return -1; if(mobile())x=(x+145+.09*y)/1.24
 let s=Math.round((x-at(0,y))/(at(1,y)-at(0,y)))
 if(s<0||s>6)return -1
 return s
}
let touch=null
$('scene').onpointerdown=e=>{if(!e.target.closest('button,footer'))touch=[e.clientX,e.clientY,detect(e)]}
$('scene').onpointerup=e=>{
 if(!touch)return
 const [x,y,s]=touch;touch=null;let dx=e.clientX-x,dy=e.clientY-y
 if(Math.abs(dx)>45&&Math.abs(dx)>1.3*Math.abs(dy))return select(index+(dx<0?1:-1))
 if(s>=0&&Math.abs(dx)+Math.abs(dy)<23){stop();sound(s,s===all[index].s)}
}
$('scene').onpointercancel=()=>touch=null
$('scene').onpointermove=e=>{
 if(e.pointerType==='touch')return
 const s=detect(e)
 if(hover===s)return
 hover=s;$('strings').style.cursor=s<0?'':'pointer';strings()
}
$('scene').onpointerleave=()=>{hover=-1;strings();touch=null}
$('listen').onclick=play;$('guide').onclick=guide;$('why').onclick=()=>detail()
$('close').onclick=()=>{stop();exit()}
drawer.onclick=e=>{if(e.clientX<drawer.getBoundingClientRect().left){stop();exit()}}
drawer.oncancel=()=>stop()
$('prev').onclick=()=>select(index-1);$('next').onclick=()=>select(index+1)
all.forEach((d,i)=>{let b=document.createElement('button');b.setAttribute('aria-label',d.t+' · '+d.l);b.onclick=()=>select(i);$('scale').append(b)})
window.onkeydown=e=>{
 if(drawer.open||e.ctrlKey||e.altKey||e.metaKey)return
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();select(index+(e.key==='ArrowRight'?1:-1))}
 if(e.code==='Space'&&!e.target.closest('button')){e.preventDefault();if(!e.repeat)play()}
 if(/^[1-7]$/.test(e.key)){stop();sound(+e.key-1,+e.key-1===all[index].s)}
}
let resize
window.onresize=()=>{cancelAnimationFrame(resize);resize=requestAnimationFrame(()=>{let d=all[index];$('method').textContent=d.str+(d.name?(mobile()?'\n':' · ')+d.name:'');paint()})}
art.onload=paint
select(0,false)
document.fonts.ready.then(paint)
