// ===================== ZİHİN CANAVARI: doktor seansında kaygı boss dövüşü =====================
window.ALI_BOSS=function(env){with(env){(function(){
const GY=150,OFF=120,GRAV=820,JV=-300,BOXT=2.4;
// dev canavar: canavar 4 kat; 1. faz arena -40..600 (kamera 1/2), 2. faz -520..1080 (kamera 1/4)
const BK=4,AW1=[-60,640],AW2=[-520,1080],BX1=480,BX2=720;
const GOO=['#0b0510','#1c0d28','#341848','#5e3480','#9a6cc8'];
const MB={},A={},B={};const GP=[],ONO=[],BBL=[],PJ=[],RB=[],APJ=[],WV=[],PDL=[],SPK=[],CHK=[],WSP=[],THT=[];
window.ALI_BOSS_API={get MB(){return MB},get A(){return A},get B(){return B},get dbg(){return{drawAliAt,AN2,animFrame}}};
const rnd=(a,b)=>a+Math.random()*(b-a),lerp=(a,b,k)=>a+(b-a)*k,ease=k=>k<0?0:k>1?1:k*k*(3-2*k);
const BSND={blop(){snd(200+Math.random()*120,.09,'sine',.09,80)},goo(){snd(130,.2,'triangle',.07,55)},
 roar(){snd(72,1.5,'sawtooth',.07,36);snd(54,1.5,'square',.03,28,.05);snd(120,1,'sawtooth',.03,50,.1)},
 laugh(){for(let i=0;i<6;i++)snd(190-i*10,.13,'sawtooth',.06,130,i*.17)},
 hit(){snd(170,.07,'square',.06,70);snd(1100,.03,'square',.02)},heavy(){snd(95,.2,'sawtooth',.09,40)},
 land(){snd(52,.6,'sine',.3,26);snd(80,.35,'sawtooth',.06,40)},ding(){snd(1318,.25,'sine',.06);snd(1046,.4,'sine',.05,0,.18)},
 gong(){snd(110,1.6,'sine',.16,104);snd(220,1.2,'triangle',.04)},calm(){snd(392,.9,'sine',.06,784);snd(523,1,'sine',.05,1046,.15);snd(659,1.1,'sine',.04,1318,.3)},
 hurt(){snd(210,.22,'sawtooth',.07,70)},tink(){snd(2400,.05,'square',.03,1800)},whoosh(){snd(500,.3,'sawtooth',.02,120)},
 beat(){snd(60,.12,'sine',.22);snd(50,.12,'sine',.18,0,.13)}};
function shake(n){if(SET.shake)MB.sh=Math.max(MB.sh,n)}

// ---------- parçacıklar ----------
function gAdd(x,y,vx,vy,s,col,l,g){GP.push({x,y,vx,vy,s:s||2,c:col||GOO[2],l:l||1.2,g:g??1});if(GP.length>600)GP.splice(0,GP.length-600)}
function gBurst(x,y,n,sp,s){for(let i=0;i<n;i++){const a=rnd(-Math.PI*.95,-Math.PI*.05),v=rnd(.3,1)*sp;gAdd(x,y,Math.cos(a)*v,Math.sin(a)*v,s||Math.round(rnd(1,3)),GOO[1+((Math.random()*3)|0)],rnd(.7,1.5))}}
function gStep(dt){for(const p of GP){if(p.st){p.l-=dt;continue}if(p.tx!=null){const dx=p.tx-p.x;p.vx+=(dx*3-p.vx)*dt*2}p.vy+=420*dt*p.g;p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt;
  if(p.y>=GY&&p.vy>0){p.y=GY;if(p.tx!=null){p.l=0;continue}p.st=1;p.w=p.s*2+rnd(1,3);p.l=Math.min(p.l,1.3)}}
 for(let i=GP.length-1;i>=0;i--)if(GP[i].l<=0)GP.splice(i,1)}
function gDraw(){for(const p of GP){c.globalAlpha=Math.min(1,p.l/.4);if(p.st)R(p.x-p.w/2,GY-1,p.w,2,p.c);else{R(p.x-p.s/2,p.y-p.s/2,p.s,p.s,p.c);if(p.s>2)R(p.x-p.s/2,p.y-p.s/2,1,1,GOO[4])}}c.globalAlpha=1}
function ono(s,x,y,col,size,l){ONO.push({s,x,y,col:col||'#c9a0ff',size:size||12,t:0,l:l||1.1,r:rnd(-.15,.15)})}
function bub(who,s,l){const o=BBL.find(b=>b.who===who);if((!o||o.s!==s)&&window.voxSay)window.voxSay({dede:'Dede',doc:'Dr. Aylin',ali:'Ali',boss:'Kaygı Canavarı'}[who]||who,s);if(o){o.s=s;o.t=0;o.l=l||2.4}else BBL.push({who,s,t:0,l:l||2.4})}
function spark(x,y,s,col){SPK.push({x,y,s:s||8,l:.28,k:Math.random()*6,col})}

// ---------- balçık çizimi ----------
// ---------- tasarım A yardımcıları: piksel disk, kaslı IK kol, sırıtan ağız ----------
function pxd(cx,cy,r,col){if(r<=0)return;c.fillStyle=col;const r2=r*r,y0=Math.floor(cy-r),y1=Math.ceil(cy+r);for(let y=y0;y<=y1;y++){const dy=y+.5-cy;if(dy*dy>r2)continue;const hw=Math.sqrt(r2-dy*dy),xa=Math.round(cx-hw),xb=Math.round(cx+hw);if(xb>xa)c.fillRect(xa,y,xb-xa,1)}}
function armA(A2,gy,w,t){const sh=A2.b,hand=A2.t,s=A2.side||Math.sign(hand[0]-sh[0])||1,S=A2.sc||1,rs=w*.085*S,re=w*.062*S,rw=w*.042*S,pm=w*.06*S,L1=w*.4*S,L2=w*.38*S,C1=A2.dk?GOO[0]:GOO[1],C2=A2.dk?GOO[1]:GOO[2],C3=A2.dk?GOO[2]:GOO[3];
 // iki kemikli IK: el hedefte, dirsek dışa-yukarı bükülür
 let dx=hand[0]-sh[0],dy=hand[1]-sh[1],d=Math.hypot(dx,dy)||1;const dd=Math.min(d,L1+L2-.5),a=Math.atan2(dy,dx),cb=clamp((L1*L1+dd*dd-L2*L2)/(2*L1*dd),-1,1),ang=a-s*Math.acos(cb);
 const el=[sh[0]+Math.cos(ang)*L1,sh[1]+Math.sin(ang)*L1];let fx=hand[0]-el[0],fy=hand[1]-el[1];const fl=Math.hypot(fx,fy)||1;fx/=fl;fy/=fl;
 const wr=[hand[0]-fx*pm*.7,hand[1]-fy*pm*.7],P=[],cap=(p0,p1,r0,r1)=>{const L=Math.hypot(p1[0]-p0[0],p1[1]-p0[1]),n=Math.max(2,Math.ceil(L/1.5));for(let i=0;i<=n;i++){const k=i/n;P.push([p0[0]+(p1[0]-p0[0])*k,p0[1]+(p1[1]-p0[1])*k,r0+(r1-r0)*k])}};
 cap(sh,el,rs,re);P.push([el[0],el[1],re+1]);cap(el,wr,re-.5,rw);P.push([el[0]+(wr[0]-el[0])*.3,el[1]+(wr[1]-el[1])*.3,re+.6]);
 const grounded=hand[1]>gy-pm*1.6,pc=[hand[0]-s*pm*.15,hand[1]-(grounded?pm*.42:0)];P.push([pc[0],pc[1],pm]);
 const claws=[],fr=Math.max(1,pm*.3);
 for(let k=0;k<4;k++){const sp=(k-1.5)/1.5;let b,m,tp;
  if(grounded){b=[pc[0]+s*pm*.55,pc[1]+sp*pm*.3];tp=[b[0]+s*pm*1.35*(1-.22*Math.abs(sp)),gy-1.2+sp*.4];m=[(b[0]+tp[0])/2+s,Math.min(b[1],tp[1])-pm*.28]}
  else{const ca=Math.atan2(fy,fx)+sp*.45,cu=s*.6;b=[pc[0]+Math.cos(ca)*pm*.7,pc[1]+Math.sin(ca)*pm*.7];m=[b[0]+Math.cos(ca)*pm*.6,b[1]+Math.sin(ca)*pm*.6];tp=[m[0]+Math.cos(ca+cu)*pm*.6,m[1]+Math.sin(ca+cu)*pm*.6]}
  cap(b,m,fr,fr*.82);cap(m,tp,fr*.82,fr*.6);claws.push([tp,[tp[0]-m[0],tp[1]-m[1]]])}
 {const tb=[pc[0]-s*pm*.35,pc[1]+pm*.25],tt=grounded?[tb[0]-s*pm*.45,gy-1.2]:[tb[0]+fx*pm*.5,tb[1]+pm*.5];cap(tb,tt,fr,fr*.7);claws.push([tt,[tt[0]-tb[0],tt[1]-tb[1]]])}
 // gölgelendirme: dış hat, gölge, ana renk, ışık
 for(const q of P)pxd(q[0],q[1],q[2]+1,'#05020a');for(const q of P)pxd(q[0],q[1],q[2],C1);
 for(const q of P)pxd(q[0]-q[2]*.16,q[1]-q[2]*.2,q[2]*.84,C2);for(const q of P)if(q[2]>1.6)pxd(q[0]-q[2]*.34,q[1]-q[2]*.4,q[2]*.42,C3);
 // pençeler
 for(const [tp,v] of claws){const L=Math.hypot(v[0],v[1])||1,ux=v[0]/L,uy=v[1]/L,cl=Math.max(2,pm*.55),e=[tp[0]+ux*cl,tp[1]+uy*cl];
  poly([[tp[0]-uy*1.6,tp[1]+ux*1.6],[e[0],e[1]],[tp[0]+uy*1.6,tp[1]-ux*1.6]],'#05020a');poly([[tp[0]-uy*1,tp[1]+ux*1],[e[0]-ux*.6,e[1]-uy*.6],[tp[0]+uy*1,tp[1]-ux*1]],'#e8dcf0')}}
function mouthA(mx,my,w,h,mo,t){const ok=.55+.75*mo,mw=w*.34*(1+.15*mo),mh=h*.27*ok,xa=Math.floor(mx-mw),xb=Math.ceil(mx+mw),ya=Math.floor(my-mh*1.2),yb=Math.ceil(my+mh);
 const In=(px,py)=>{const a=(px+.5-mx)/mw,b=(py+.5-my)/mh;if(a*a+b*b>1)return false;const ca=(px+.5-mx)/(mw*1.05),cbb=(py+.5-(my-mh*.9))/(mh*.75);return ca*ca+cbb*cbb>1};
 const cols=[];for(let px=xa;px<=xb;px++){let tp=null,bt=null;for(let py=ya;py<=yb;py++)if(In(px,py)){if(tp==null)tp=py;bt=py}cols.push(tp==null?null:[px,tp,bt])}
 const C=cols.filter(Boolean);if(!C.length)return;
 // dış hat + iç + derinlik
 for(const [px,tp,bt] of C){R(px,tp-2,1,bt-tp+5,'#05020a')}{const f=C[0],l=C[C.length-1];R(f[0]-1,f[1]-1,1,f[2]-f[1]+3,'#05020a');R(l[0]+1,l[1]-1,1,l[2]-l[1]+3,'#05020a')}
 for(const [px,tp,bt] of C){R(px,tp,1,bt-tp+1,'#12030b');for(let y=tp+1;y<bt;y++)if((px+y)%2===0&&Math.abs(px-mx)<mw*.7&&y>my-mh*.2)R(px,y,1,1,'#2a0818');R(px,tp,1,1,'#8a2045');R(px,bt,1,1,'#8a2045');R(px,tp-3,1,1,GOO[3])}
 // dil
 if(ok>.8){const tx=mx+mw*.1,ty=my+mh*.5,rx=mw*.36,ry=mh*.24;for(let py=Math.floor(ty-ry);py<=ty+ry;py++)for(let px=Math.floor(tx-rx);px<=tx+rx;px++){const a=(px+.5-tx)/rx,b=(py+.5-ty)/ry;if(a*a+b*b<=1&&In(px,py))R(px,py,1,1,b<-.5?'#ff8ab0':b>.55?'#a8305a':'#e8507e')}}
 // dişler: üstte ve altta testere gibi sık, ince üçgenler (dişetinde 3 piksel, uçta 1)
 const tooth=(px,y0,L,dir,bw)=>{L=Math.round(L);for(let i=0;i<L;i++){const ww=Math.max(1,Math.round(bw*(1-i/Math.max(1,L)))),x0=px-((ww-1)>>1),yy=y0+dir*i;for(let k=0;k<ww;k++){const xx=x0+k;if(!In(xx,yy))continue;R(xx,yy,1,1,(k===ww-1&&ww>1)||i===L-1?'#c4b2cc':'#f6eef6')}}};
 const byX=new Map(C.map(q=>[q[0],q]));
 for(let px=xa+2;px<xb-1;px+=3){const q=byX.get(px);if(!q)continue;const span=q[2]-q[1],cen=1-Math.abs(px-mx)/mw,L=clamp(3+cen*h*.09*ok+((px*7)%3)-1,2,span*.36);tooth(px,q[1]+1,L,1,3);
  const q2=byX.get(px+1);if(q2){const Lb=clamp(2+cen*h*.07*ok+((px*5)%2),2,(q2[2]-q2[1])*.28);tooth(px+1,q2[2]-1,Lb,-1,3)}}
 for(const f of[-.62,.62,-.3,.3]){const q=byX.get(Math.round(mx+f*mw));if(q)tooth(q[0],q[1]+1,Math.min((q[2]-q[1])*.6,h*.09*ok+6),1,5)}
 // salya
 if(mo>.3)for(let k=0;k<2;k++){const dx=Math.round(mx+(k?mw*.44:-mw*.36)),q=byX.get(dx);if(!q)continue;const dl=3+((t*3+k)%1)*mh*.6;R(dx,q[2]+1,1,dl,'#8a5aa8');R(dx-1,q[2]+1+dl,2,2,'#8a5aa8')}}
function drawSlime(x,w,h,t,o){o=o||{};if(h<1||w<2)return;const gy=GY+(o.y||0),x0=Math.floor(x-w/2-3),x1=Math.ceil(x+w/2+3),tops=[];
 const fl=o.flash>0,wob=o.wob??1,lean=o.lean||0;
 for(let px=x0;px<=x1;px++){const u=(px+.5-x)/(w/2),au=Math.abs(u);if(au>1.12){tops.push(null);continue}
  let hh=au<=1?h*Math.pow(1-u*u,.55+(o.drop||0)*1.1)*(1+(o.drop||0)*.15):0;if(au<1)hh+=(Math.sin(u*5+t*2.6)*2.2+Math.sin(u*11-t*4.1)*1.1)*(1-u*u)*wob*(h/50)+lean*u*h*.25*(1-u*u);
  if(o.det&&au<1)for(const dn of o.det.dents){const k=1-dn.age/.35;if(k>0)hh-=dn.amp*k*Math.exp(-Math.pow((u-dn.u)/.16,2))*(.6+.4*Math.cos(dn.age*30))}
  if(au>.9)hh=Math.max(hh,3*(1.12-au)/.22);tops.push(gy-Math.max(0,hh))}
 // arka dokunaçlar
 if(o.tents){const n=o.tents,L=h*(n>3?.62:.7),th=n>3?6:4;for(let i=0;i<n;i++){const u=-.55+1.1*i/(n-1),bx=x+u*w*.42,by=gy-h*Math.pow(1-u*u,.55)*.8,sw=Math.sin(t*1.6+i*1.3),sw2=Math.cos(t*1.1+i*.7);
  limb(bx,by,bx+u*L*.6+sw*L*.25,by-L*.55,bx+u*L*.9+sw2*L*.45,by-L*(.85+.15*Math.sin(t*2+i)),th,1.2,{suck:1})}}
 // kollar gövdenin arkasında: gövde kökleri örter, ağız ve gözler önde kalır
 if(o.arms)for(const A2 of o.arms)armA(A2,gy,w,t);
 // gövde sütunları
 for(let i=0;i<tops.length;i++){const y0=tops[i];if(y0==null)continue;const px=x0+i,u=(px+.5-x)/(w/2),d=gy-y0,dk=u>.35?1:0;
  R(px,y0-1,1,1,'#05020a');
  if(fl){R(px,y0,1,d,'#f4e8ff');continue}
  R(px,y0,1,1,u<.2?GOO[4]:GOO[3]);R(px,y0+1,1,Math.min(3,d-1),GOO[3-dk]);if(d>4)R(px,y0+4,1,Math.min(d*.45,d-4),GOO[2-dk]);if(d>8)R(px,y0+4+d*.45,1,d-4-d*.45,GOO[1-(dk&&1)]);
  if(o.det){if(d>6&&(px&1)===0)R(px,y0+4,1,1,GOO[3-dk]);if(d>14){const yb=Math.round(y0+4+d*.45);for(let k=0;k<3;k++)if(((px+k)&1)===0)R(px,yb+k,1,1,GOO[2-dk])}if(d>20&&(px&1)===1)R(px,gy-3,1,1,GOO[0]);
   if(u>.5)R(px,y0,1,1,'#d0508a');else if(u<-.55&&d>3)R(px,y0+1,1,1,'#e8d8ff')}}
 if(fl)return;
 // içeride kabarcıklar + kelimeler (kırpılmış)
 c.save();c.beginPath();c.moveTo(x0,gy);for(let i=0;i<tops.length;i++)if(tops[i]!=null)c.lineTo(x0+i,tops[i]+1);c.lineTo(x1,gy);c.closePath();c.clip();
 if(o.words)o.words.forEach((s,i)=>{const yy=gy-h*(.2+((i*37)%60)/100),xx=x+Math.sin(t*.4+i*2.1)*w*.28;c.globalAlpha=.22+.1*Math.sin(t+i);txt(s,xx,yy,'#c9a0ff',Math.max(5,Math.min(8,w/16)),'center',700)});c.globalAlpha=1;
 const nb=Math.max(3,Math.round(w/10));for(let i=0;i<nb;i++){const ph=(t*(.25+(i%3)*.08)+i*.37)%1,bx=x+(((i*53)%100)/100-.5)*w*.75,by=gy-ph*h*.95,r=1+(i%3);c.globalAlpha=.5*(1-ph);c.strokeStyle=GOO[4];c.lineWidth=1;c.beginPath();c.arc(bx,by,r,0,7);c.stroke()}
 c.globalAlpha=1;slimeDetail(x,w,h,gy,t,o);c.restore();
 // parlama
 c.globalAlpha=.55;R(x-w*.28,gy-h*.78,Math.max(2,w*.06),2,'#c9a8f0');R(x-w*.32,gy-h*.68,2,Math.max(2,h*.08),'#b08ad8');c.globalAlpha=1;
 // dikenler
 if(o.spikes){for(let i=0;i<7;i++){const u=-.6+i*.2,px=x+u*w/2,top=gy-h*Math.pow(1-u*u,.55)-Math.sin(u*5+t*2.6)*2,sh=6+((i*5)%7)+Math.sin(t*3+i)*2;poly([[px-3,top+2],[px+Math.sin(t+i)*1.5,top-sh],[px+3,top+2]],'#05020a');poly([[px-2,top+2],[px+Math.sin(t+i)*1.5,top-sh+2],[px+1,top+2]],GOO[2])}}
 // gözler
 const look=o.look??x;(o.eyes||[]).forEach(([u,v,r],i)=>{const ex=x+u*w/2,ey=gy-h*v,blink=o.sleep||((t*.9+i*.37)%4)<.1||(o.closed);
  c.globalAlpha=.35;circ(ex,ey,r+2.5,'#ff3a6a');c.globalAlpha=1;circ(ex,ey,r+1,'#05020a');
  if(blink){R(ex-r,ey,r*2,1,'#ffd23a')}else{const sp=o.spiral;circ(ex,ey,r,sp?'#fff':'#ffd23a');
   if(sp){c.strokeStyle='#5a2a8a';c.beginPath();for(let k=0;k<14;k++){const a=k*.9+t*8,rr=k/14*r;k?c.lineTo(ex+Math.cos(a)*rr,ey+Math.sin(a)*rr):c.moveTo(ex,ey)}c.stroke()}
   else{const dx=clamp((look-ex)/60,-1,1)*r*.45;if(o.det&&r>=3){c.strokeStyle='#d0304a';c.lineWidth=1;for(let k=0;k<4;k++){const a=k*1.6+i;c.beginPath();c.moveTo(ex+Math.cos(a)*r*.95,ey+Math.sin(a)*r*.95);c.lineTo(ex+Math.cos(a+.3)*r*.6,ey+Math.sin(a+.3)*r*.6);c.stroke()}circ(ex+dx,ey+r*.1,Math.max(1.4,r*.62),'#ff8a2a')}
    c.fillStyle='#1a0810';c.beginPath();c.ellipse(ex+dx,ey+r*.05,Math.max(.8,r*.2),r*.74,0,0,7);c.fill();R(ex+dx-r*.15-.5,ey-r*.25,1,1,'#fff');if(o.det&&r>=3){R(ex+dx-r*.3,ey-r*.35,2,2,'#fff');c.fillStyle='#05020a';c.beginPath();c.ellipse(ex,ey-r*.92,r*1.02,r*.28,0,0,Math.PI);c.fill()}}}});
 // ağız (tasarım A): yüzü kaplayan hilal sırıtış, sık ve ince üçgen dişler; kükreyince kocaman açılır
 const mo=o.mouth??0;if(mo>0)mouthA(x+(o.lean||0)*w*.04,gy-h*.35,w,h,mo,t);
 // kalın kollar (önde)

}
function slimeDetail(x,w,h,gy,t,o){const D=o.det;if(!D)return;const hpk=D.hp??1,bpm=70+80*(1-hpk),ph=(t*bpm/60)%1,beat=Math.max(0,1-ph*6)+Math.max(0,.6-Math.abs(ph-.25)*6),low=1.3-hpk*.5;
 const cx=x+Math.sin(t*.7)*w*.04,cy=gy-h*.42,cr=w*(.12+.025*beat);c.save();c.globalCompositeOperation='lighter';
 const g=c.createRadialGradient(cx,cy,1,cx,cy,cr*2.2);g.addColorStop(0,`rgba(255,60,140,${Math.min(.9,(.2+.28*beat)*low)})`);g.addColorStop(1,'rgba(255,60,140,0)');c.fillStyle=g;c.fillRect(cx-cr*2.2,cy-cr*2.2,cr*4.4,cr*4.4);
 c.strokeStyle=`rgba(255,80,160,${Math.min(.8,(.14+.3*beat)*low)})`;c.lineWidth=1;
 for(let i=0;i<9;i++){let a=-Math.PI*.95+i*(Math.PI*.9/8)+Math.sin(i*7.3)*.2,px=cx,py=cy;c.beginPath();c.moveTo(Math.round(px),Math.round(py));const L=w*(.3+((i*37)%10)/40);
  for(let st=0;st<8;st++){a+=Math.sin(i*3.1+st*1.7)*.35;px+=Math.cos(a)*L/8;py+=Math.sin(a)*L/8*.8;c.lineTo(Math.round(px),Math.round(py))}c.stroke()}
 c.restore();
 for(let i=0;i<54;i++){const u=((i*73)%100)/100*1.7-.85,v=((i*37+11)%100)/100*.78+.06,px=Math.round(x+u*w/2+Math.sin(t*.5+i)*.6),py=Math.round(gy-v*h);R(px,py,1,1,i%3?GOO[0]:GOO[3]);if(i%7===0)R(px+1,py,1,1,GOO[0])}
 for(const wd of D.wounds){const a=1-clamp((wd.age-9)/6,0,1);if(a<=0)continue;const wx=x+wd.u*w/2,wy=gy-wd.v*h,r=wd.r,gr=Math.min(1,wd.age*8);
  c.globalAlpha=a;c.fillStyle='#05020a';c.beginPath();c.ellipse(wx,wy,r*(.6+.4*gr),r*.72*(.6+.4*gr),wd.rot,0,7);c.fill();
  c.fillStyle='#5a0a30';c.beginPath();c.ellipse(wx,wy+r*.08,r*.66,r*.44,wd.rot,0,7);c.fill();
  const pu=.6+.4*Math.sin(t*6+wd.seed*9);c.save();c.globalCompositeOperation='lighter';c.fillStyle=`rgba(255,60,150,${.6*pu*a})`;c.beginPath();c.ellipse(wx,wy+r*.1,r*.4,r*.24,wd.rot,0,7);c.fill();c.restore();
  c.strokeStyle='#ff6ab0';c.lineWidth=1;const n=3+Math.min(4,wd.sev|0)+((wd.seed*7)|0)%2;
  for(let k=0;k<n;k++){let ang=wd.seed*9+k*(6.283/n),L=r*(1.1+((k*13+((wd.seed*31)|0))%10)/10*.9)*Math.min(1,wd.age*6+.3);let px=wx+Math.cos(ang)*r*.8,py=wy+Math.sin(ang)*r*.58;c.beginPath();c.moveTo(Math.round(px),Math.round(py));
   for(let st=0;st<3;st++){ang+=(((k+st)*17)%7-3)*.13;px+=Math.cos(ang)*L/3;py+=Math.sin(ang)*L/3*.8;c.lineTo(Math.round(px),Math.round(py))}c.globalAlpha=a*.85;c.stroke()}
  c.globalAlpha=a*.8;c.strokeStyle='#c9a0ff';c.beginPath();c.ellipse(wx,wy,r,r*.72,wd.rot,Math.PI*1.05,Math.PI*1.6);c.stroke();
  if(wd.age<.12){c.globalAlpha=1-wd.age/.12;circ(wx,wy,r*1.5,'#fff')}c.globalAlpha=1}}
function limb(x0,y0,cx,cy,x1,y1,r0,r1,o){o=o||{};const L=Math.hypot(cx-x0,cy-y0)+Math.hypot(x1-cx,y1-cy),n=Math.max(6,Math.ceil(L/1.6)),P=[];
 for(let i=0;i<=n;i++){const k=i/n,a=(1-k)*(1-k),b=2*(1-k)*k,e=k*k;P.push([a*x0+b*cx+e*x1,a*y0+b*cy+e*y1,r0+(r1-r0)*k])}
 if(o.pass!=='fill')for(const p of P)circ(p[0],p[1],p[2]+1,'#05020a');if(o.pass==='out'){if(o.hand){const q=P[P.length-1];circ(q[0],q[1],r1+3.5,'#05020a')}return}for(const p of P)circ(p[0],p[1],p[2],o.col||GOO[2]);
 for(let i=0;i<P.length;i+=2){const p=P[i];circ(p[0]-p[2]*.3,p[1]-p[2]*.35,Math.max(.6,p[2]*.35),GOO[3])}
 if(o.suck)for(let i=3;i<P.length;i+=4){const p=P[i];circ(p[0]+p[2]*.35,p[1]+p[2]*.35,Math.max(.6,p[2]*.3),'#8a5aa8')}
 if(o.hand){const p=P[P.length-1],r=r1+2.5;if(o.pass!=='fill')circ(p[0],p[1],r+1,'#05020a');circ(p[0],p[1],r,GOO[2]);circ(p[0]-r*.3,p[1]-r*.35,r*.35,GOO[3]);
  const d=o.hd||0;for(let k=-1;k<=1;k++){const a=d+k*.55,fx=p[0]+Math.cos(a)*r,fy=p[1]+Math.sin(a)*r;poly([[fx-Math.sin(a)*1.6,fy+Math.cos(a)*1.6],[fx+Math.sin(a)*1.6,fy-Math.cos(a)*1.6],[fx+Math.cos(a)*r*.9,fy+Math.sin(a)*r*.9]],'#e8dcf0')}}}
function drawBall(x,y,r,ang,t){c.fillStyle='#05020a';c.beginPath();c.arc(x,y,r+1,0,7);c.fill();c.fillStyle=GOO[1];c.beginPath();c.arc(x,y,r,0,7);c.fill();
 c.save();c.beginPath();c.arc(x,y,r,0,7);c.clip();for(let k=0;k<5;k++){const a=ang+k*1.256;c.strokeStyle=k%2?GOO[2]:GOO[3];c.lineWidth=3;c.beginPath();c.arc(x+Math.cos(a)*r*.9,y+Math.sin(a)*r*.9,r*.7,0,7);c.stroke()}c.lineWidth=1;
 c.fillStyle='rgba(0,0,0,.35)';c.fillRect(x-r,y+r*.2,r*2,r);c.restore();
 R(x-r*.5,y-r*.65,3,2,'#c9a8f0');
 for(let k=0;k<3;k++){const a=ang*1+k*2.09,ex=x+Math.cos(a)*r*.55,ey=y+Math.sin(a)*r*.55;circ(ex,ey,3,'#05020a');circ(ex,ey,2.2,'#ffd23a');circ(ex,ey,1,'#3a0010')}}

// ---------- arka plan: ataların zihin dojosu (genişletilmiş) ----------
function dojoBack(t,cx,z,corr){// ekran uzayı gök + nöronlar
 const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,corr>0?mixC('#140a2e','#05020a',corr*.7):'#140a2e');g.addColorStop(.6,corr>0?mixC('#3a1450','#1c0d28',corr*.6):'#3a1450');g.addColorStop(1,'#5a1a5a');c.fillStyle=g;c.fillRect(0,0,W,H);
 const N=16;const pts=[];for(let i=0;i<N;i++)pts.push([(i*71+Math.sin(t*.3+i)*18+400-cx*.15)%(W+40)-20,14+((i*37)%70)+Math.cos(t*.4+i*1.3)*8]);
 c.strokeStyle=corr>.3?'rgba(180,90,255,.16)':'rgba(255,150,220,.16)';c.lineWidth=.6;for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){const dx=pts[i][0]-pts[j][0],dy=pts[i][1]-pts[j][1];if(dx*dx+dy*dy<2600){c.beginPath();c.moveTo(pts[i][0],pts[i][1]);c.lineTo(pts[j][0],pts[j][1]);c.stroke()}}c.lineWidth=1;
 for(const[i,p]of pts.entries()){const pu=.5+.5*Math.sin(t*3+i);c.globalAlpha=.35+pu*.45;circ(p[0],p[1],1+pu,corr>.3?'#c9a0ff':'#ffb0e0');c.globalAlpha=1}
 // dev ay penceresi
 const mx=160-(cx-280)*.25;c.globalAlpha=.5;circ(mx,58,40,corr>.3?'#2a1440':'#4a1e5e');circ(mx,58,34,corr>.3?'#3a1a5a':'#6a2a72');c.globalAlpha=.25;circ(mx-8,50,10,'#ffd0f0');c.globalAlpha=1;
 for(let k=-1;k<=1;k++)R(mx+k*12-.5,20,1,76,'rgba(20,6,30,.5)');R(mx-40,57,80,1,'rgba(20,6,30,.5)')}
function dojoWorld(t,MBz){// dünya uzayı: arka duvar paralaks, sütunlar, fenerler, gong, zemin
 const P=.55,par=x=>x+(MB.cx-280)*(1-P);
 // arka duvar şeritleri
 R(-1600,GY-74,3600,2,'rgba(255,120,200,.25)');
 for(let i=-16;i<26;i++){const x=par(-40+i*80);R(x,GY-70,64,58,'rgba(40,14,50,.55)');R(x+2,GY-68,60,54,'rgba(255,220,240,.05)');for(let k=1;k<4;k++)R(x+k*16,GY-68,1,54,'rgba(20,6,30,.45)');R(x+2,GY-42,60,1,'rgba(20,6,30,.45)')}
 // tomarlar
 [['HUZUR',par(-460)],['UMUT',par(-200)],['NEFES',par(60)],['SABIR',par(300)],['CESARET',par(520)],['GÜVEN',par(780)],['SEVGİ',par(1040)]].forEach(([s,x],i)=>{const sw=Math.sin(t*.8+i)*1.2;R(x-9+sw,GY-118,18,2,'#6a3e1c');R(x-8+sw,GY-116,16,44,'#efe4c8');R(x-8+sw,GY-116,16,2,'#c8a040');R(x-8+sw,GY-74,16,2,'#c8a040');
  for(let k=0;k<s.length;k++)txt(s[k],x+sw,GY-110+k*(40/s.length)+2,'#7a2a2a',5,'center',700)});
 // gong
 const gx=par(OFF+20);R(gx-18,GY-96,2,60,'#5a2a12');R(gx+16,GY-96,2,60,'#5a2a12');R(gx-20,GY-98,40,3,'#7a3a18');const gs=Math.sin(t*1.3)*.6;circ(gx,GY-70+gs,14,'#8a5a1a');circ(gx,GY-70+gs,12,'#c8902a');circ(gx,GY-70+gs,5,'#e8b84a');c.globalAlpha=.4;circ(gx-4,GY-74+gs,3,'#fff2b0');c.globalAlpha=1;
 // fenerler
 for(let i=-8;i<15;i++){const x=par(20+i*90),sw=Math.sin(t*1.1+i)*2;R(x+sw*.3,GY-130,1,14,'#2a1a1a');c.fillStyle='rgba(255,90,80,.18)';c.beginPath();c.arc(x+sw,GY-108,12,0,7);c.fill();R(x-5+sw,GY-116,10,14,'#c0302a');R(x-5+sw,GY-116,10,2,'#e8b84a');R(x-5+sw,GY-104,10,2,'#e8b84a');R(x-3+sw,GY-112,1,8,'#e0503a');R(x+sw,GY-102,1,4,'#e8b84a')}}
function dojoFloor(t,x0,x1){R(x0,GY,x1-x0,H*2,'#2a1630');for(let x=Math.floor(x0/24)*24;x<x1;x+=24){R(x,GY,1,60,'rgba(0,0,0,.35)');R(x+1,GY,1,60,'rgba(255,200,240,.06)')}
 R(x0,GY,x1-x0,1,'rgba(255,170,230,.35)');for(let k=1;k<5;k++)R(x0,GY+k*6+k*k,x1-x0,1,'rgba(0,0,0,.25)')}
function pillar(x,t){R(x-7,GY-140,14,140,'#7a1a1a');R(x-7,GY-140,3,140,'#a02a2a');R(x+4,GY-140,3,140,'#5a1010');for(const y of[GY-120,GY-40]){R(x-8,y,16,4,'#e8b84a');R(x-8,y+1,16,1,'#a87a2a')}
 // Kazak koçboynuzu motifi
 c.strokeStyle='#e8b84a';c.beginPath();c.moveTo(x-4,GY-80);c.quadraticCurveTo(x-6,GY-88,x,GY-86);c.quadraticCurveTo(x+6,GY-88,x+4,GY-80);c.stroke();R(x-8,GY-3,16,3,'#3a0a0a')}

// ---------- Ali: kare kare piksel dövüşçü ----------
// Sprite uzayı: ayak tabanı (0,0), sağa bakar, 1 birim = dünyada 2 piksel. Pozlar iskelet eklemleriyle tanımlı, her kare elle yazıldı.
const SKIN_=SKIN,SK2_=SK2,HAIR_=HAIR;
const PZ=(b,n,h,fe,fh,be,bh,fk,ff,bk,bf,o)=>Object.assign({b,n,h,fe,fh,be,bh,fk,ff,bk,bf},o||{});
const I0=PZ([0,-11],[1,-18],[2,-21],[4,-15],[6,-19],[1,-14],[3,-18],[3,-6],[4,0],[-2,-6],[-4,0]);
const I1=PZ([0,-10],[1,-17],[2,-20],[4,-14],[6,-18],[1,-13],[3,-17],[3,-5],[4,0],[-2,-5],[-4,0]);
const WL=[[-11,[3,-6],[5,0],[-2,-6],[-4,0]],[-10,[2,-5],[2,0],[-1,-6],[-1,-2]],[-11,[1,-6],[0,0],[1,-8],[2,-3]],[-11,[0,-6],[-2,0],[3,-6],[5,0]],[-10,[0,-6],[-1,-2],[2,-5],[2,0]],[-11,[2,-8],[3,-3],[0,-6],[0,0]]]
 .map(([y,fk,ff,bk,bf])=>{const d=y+11;return PZ([0,y],[1,-18+d],[2,-21+d],[4,-15+d],[6,-19+d],[1,-14+d],[3,-18+d],fk,ff,bk,bf)});
const PJ_=PZ([0,-12],[1,-19],[2,-22],[4,-17],[6,-20],[0,-16],[2,-20],[4,-9],[3,-5],[-1,-8],[-3,-4]);
const PF=PZ([0,-12],[1,-19],[2,-22],[5,-17],[7,-15],[-2,-16],[-4,-14],[3,-7],[4,-1],[-2,-7],[-3,-1]);
const PT=PZ([0,-11],[1,-16],[3,-18],[4,-12],[5,-9],[2,-12],[3,-9],[4,-10],[3,-6],[2,-9],[1,-6]);
const PL=PZ([0,-8],[2,-15],[3,-18],[5,-12],[7,-15],[2,-11],[4,-14],[4,-4],[5,0],[-3,-4],[-4,0]);
const PD=PZ([-1,-5],[2,-8],[4,-10],[5,-6],[7,-9],[2,-6],[5,-8],[4,-3],[6,0],[-3,-2],[-5,0]);
const PS=PZ([0,-4],[-3,-8],[-4,-10],[-1,-6],[1,-7],[-5,-5],[-7,-1],[5,-2],[9,-1],[-1,-1],[-4,0]);
const J0=PZ([-1,-11],[0,-18],[1,-21],[3,-15],[5,-18],[0,-14],[2,-18],[3,-6],[4,0],[-2,-6],[-4,0]);
const J1=PZ([1,-11],[3,-18],[4,-21],[8,-17],[13,-18],[1,-14],[4,-18],[3,-6],[4,0],[-2,-6],[-4,0],{face:'shout'});
const J3=PZ([-1,-11],[0,-18],[1,-21],[3,-15],[5,-19],[0,-14],[2,-18],[3,-6],[4,0],[-2,-6],[-4,0]);
const C0=PZ([-1,-11],[0,-18],[1,-21],[4,-15],[6,-19],[-1,-14],[0,-18],[3,-6],[4,0],[-2,-6],[-4,0]);
const C1=PZ([1,-11],[4,-18],[5,-21],[4,-14],[5,-18],[7,-17],[14,-18],[4,-6],[5,0],[-1,-6],[-3,-1],{face:'shout'});
const C3=PZ([-1,-11],[1,-18],[2,-21],[4,-15],[6,-19],[1,-14],[3,-18],[3,-6],[4,0],[-2,-6],[-4,0]);
const K0=PZ([-1,-11],[-1,-18],[0,-21],[3,-16],[4,-19],[-2,-15],[0,-18],[5,-13],[3,-8],[-2,-6],[-3,0]);
const K1=PZ([-1,-11],[-2,-18],[-1,-21],[2,-16],[3,-19],[-4,-15],[-6,-13],[7,-13],[14,-14],[-2,-6],[-3,0],{face:'shout'});
const K3=PZ([-1,-11],[-1,-18],[0,-21],[3,-16],[4,-19],[-2,-15],[0,-18],[5,-11],[4,-6],[-2,-6],[-3,0]);
const RH1=PZ([0,-12],[-3,-18],[-3,-21],[1,-16],[3,-18],[-5,-15],[-8,-14],[6,-16],[14,-19],[-1,-6],[-1,0],{face:'shout'});
const SP1=PZ([0,-12],[-1,-19],[-1,-22],[4,-16],[7,-16],[-3,-16],[-6,-15],[6,-12],[13,-12],[-1,-6],[-1,0],{face:'shout'});
const U0=PZ([0,-10],[1,-17],[2,-20],[4,-13],[6,-11],[1,-14],[3,-18],[4,-6],[5,-1],[-2,-6],[-4,0]);
const U1=PZ([0,-12],[2,-19],[3,-23],[4,-22],[5,-28],[0,-16],[2,-19],[4,-10],[3,-6],[-1,-7],[-2,-2],{face:'shout'});
const H0=PZ([0,-10],[-1,-17],[0,-20],[-1,-13],[-3,-12],[-2,-13],[-4,-11],[4,-5],[6,0],[-4,-5],[-6,0]);
const H1=PZ([1,-10],[3,-17],[4,-20],[6,-15],[11,-15],[5,-14],[10,-13],[4,-5],[6,0],[-4,-5],[-6,0],{face:'shout'});
const AP1=PZ([0,-12],[3,-19],[4,-22],[8,-18],[13,-19],[1,-16],[3,-19],[4,-9],[3,-5],[-1,-8],[-3,-4],{face:'shout'});
const DV=PZ([0,-12],[-2,-18],[-2,-21],[1,-16],[3,-19],[-4,-16],[-7,-18],[4,-7],[9,-2],[0,-12],[-3,-9],{face:'shout'});
const HU=PZ([-1,-11],[-3,-17],[-4,-20],[-1,-14],[1,-12],[-4,-14],[-6,-12],[2,-6],[3,0],[-3,-6],[-5,0],{face:'hurt'});
const WN=PZ([0,-11],[1,-18],[2,-21],[5,-21],[7,-26],[-1,-14],[1,-11],[3,-6],[4,0],[-2,-6],[-4,0],{face:'shout'});
const BR=PZ([0,-10],[0,-17],[0,-20],[3,-13],[3,-16],[2,-13],[3,-16],[4,-5],[5,0],[-4,-5],[-5,0]);
const sm=(p,pts,col)=>Object.assign({},p,{sm:pts,smc:col});
// --- ara pozlar: geçişler için
const PJN=['b','n','h','fe','fh','be','bh','fk','ff','bk','bf'];
const LPZ=(a,b,k)=>{const o={};for(const j of PJN)o[j]=[Math.round(a[j][0]+(b[j][0]-a[j][0])*k),Math.round(a[j][1]+(b[j][1]-a[j][1])*k)];o.face=k<.5?a.face:b.face;return o};
const SHH=(p,dy)=>Object.assign({},p,{fe:[p.fe[0],p.fe[1]+dy],fh:[p.fh[0],p.fh[1]+dy],be:[p.be[0],p.be[1]+dy],bh:[p.bh[0],p.bh[1]+dy]});
const IB=SHH(I1,-1),ID=SHH(I0,1);
const PJ0=PZ([0,-12],[1,-19],[2,-22],[4,-17],[6,-21],[0,-15],[2,-20],[2,-6],[2,0],[-1,-6],[-2,0]);
const PAP=PZ([0,-12],[1,-19],[2,-22],[4,-16],[6,-19],[0,-15],[2,-18],[4,-10],[3,-6],[0,-9],[-2,-5]);
const SPM=PZ([0,-12],[0,-19],[0,-22],[3,-16],[4,-14],[-3,-16],[-4,-14],[4,-11],[7,-11],[-1,-6],[-1,0],{face:'shout'});
const PSUP=PZ([0,-11],[0,-18],[1,-21],[2,-23],[2,-28],[-1,-14],[-1,-10],[1,-5],[1,0],[-1,-5],[-1,1],{face:'shout'});
const PSUP2=PZ([0,-11],[0,-18],[1,-21],[2,-23],[2,-28],[-1,-14],[-1,-10],[1,-5],[1,0],[-2,-5],[-3,-1],{face:'shout'});
const PPW=PZ([0,-10],[0,-17],[1,-20],[3,-13],[4,-10],[-3,-13],[-4,-10],[3,-5],[5,0],[-3,-5],[-5,0],{face:'shout'});
const PPW2=PZ([0,-10],[0,-17],[1,-20],[3,-14],[4,-11],[-3,-14],[-4,-11],[3,-5],[5,0],[-3,-5],[-5,0],{face:'shout'});
const PDASH=PZ([0,-11],[3,-17],[5,-20],[1,-14],[-2,-12],[-1,-14],[-5,-12],[3,-6],[3,-1],[-3,-7],[-7,-4],{face:'shout'});
const HU2=PZ([-2,-11],[-5,-17],[-6,-20],[-2,-14],[0,-11],[-6,-14],[-8,-11],[2,-6],[3,0],[-3,-6],[-5,0],{face:'hurt'});
const AN2={idle:{loop:1,f:[[I0,.16],[IB,.16],[I1,.16],[ID,.16]]},walk:{loop:1,f:WL.map(p=>[p,.085])},jump:{f:[[PJ0,.07],[PJ_,1]]},fall:{f:[[PAP,.08],[PF,1]]},
 flip:{f:[[PT,.055,{rot:1}],[PT,.055,{rot:2}],[PT,.055,{rot:3}],[PT,.055,{rot:0}],[PF,1]]},land:{f:[[PL,.09]]},duck:{f:[[PD,1]]},slide:{loop:1,f:[[PS,1]]},
 jab:{f:[[J0,.04],[sm(J1,[[5,-18],[12,-18]]),.04,{a:1}],[J1,.06,{a:1}],[J3,.07]]},
 cross:{f:[[C0,.05],[sm(C1,[[4,-18],[13,-18]]),.04,{a:1}],[C1,.08,{a:1}],[C3,.08]]},
 kick:{f:[[K0,.06],[sm(K1,[[4,-7],[9,-12],[14,-14]]),.05,{a:1}],[K1,.09,{a:1}],[K3,.07],[J3,.05]]},
 rh:{f:[[K0,.07],[sm(RH1,[[-1,-6],[7,-15],[14,-19]],'#ffd86b'),.05,{a:1}],[RH1,.1,{a:1}],[K3,.08],[J3,.05]]},
 spin:{f:[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>[i%2?SPM:sm(SP1,[[13,-12],[6,-16],[-2,-17],[-9,-14]],'#9fd8ff'),.035,{a:1,flip:(i>>1)%2}])},
 upper:{f:[[U0,.05],[sm(U1,[[6,-12],[6,-20],[5,-27]],'#ffd86b'),.06,{a:1}],[U1,.22,{a:1}],[PF,.1]]},
 hado:{f:[[H0,.14],[H1,.06,{proj:1}],[H1,.24],[J3,.06]]},
 airp:{f:[[PJ_,.04],[sm(AP1,[[6,-19],[12,-19]]),.05,{a:1}],[AP1,.1,{a:1}],[PF,.08]]},
 dive:{loop:1,f:[[DV,1,{a:1}]]},dash:{f:[[PDASH,1]]},hurt:{f:[[HU2,.09],[HU,1]]},win:{f:[[WN,1]]},breath:{f:[[BR,1]]},fly:{loop:1,f:[[PSUP,.1,{rot:3}],[PSUP2,.1,{rot:3}]]},power:{loop:1,f:[[PPW,.07],[PPW2,.07]]}};
const ATK={jab:{dmg:3,r:[3,13],hy:-18},cross:{dmg:4,r:[3,14],hy:-18},kick:{dmg:6,r:[3,15],hy:-14},rh:{dmg:8,r:[3,15],hy:-17},spin:{dmg:2.5,r:[-13,13],hy:-12,multi:.1,move:70},
 upper:{dmg:7,r:[0,9],hy:-22,tall:1},airp:{dmg:4,r:[3,13],hy:-19},dive:{dmg:7,r:[0,11],hy:-5},slide:{dmg:4,r:[0,11],hy:-2},hado:{}};
function animFrame(name,t){const a=AN2[name]||AN2.idle,F=a.f;let tot=0;for(const f of F)tot+=f[1];let tt=a.loop?t%tot:Math.min(t,tot-1e-4),i=0;for(;i<F.length-1;i++){if(tt<F[i][1])break;tt-=F[i][1]}return{fr:F[i],i,done:!a.loop&&t>=tot,tot}}
// --- piksel çizgi (Bresenham, kalın kare uç)
function seg(x0,y0,x1,y1,th,col){x0=Math.round(x0);y0=Math.round(y0);x1=Math.round(x1);y1=Math.round(y1);const dx=Math.abs(x1-x0),dy=Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1,o=Math.floor(th/2);let e=dx-dy,x=x0,y=y0;c.fillStyle=col;
 for(let g=0;g<80;g++){c.fillRect(x-o,y-o,th,th);if(x===x1&&y===y1)break;const e2=2*e;if(e2>-dy){e-=dy;x+=sx}if(e2<dx){e+=dx;y+=sy}}}
function drawPx(p,t,o){o=o||{};const T=o.tint,ti=st.top,bi=st.bot;
 const col=(COLS[st.col]||COLS[0])[1],top=T||col,dk=T||shade(col,.75),lt=T||mixC(col,'#ffffff',.2);
 const bc0=['#3b3f4a','#3d5d8c','#2a2a33','#5a7a4a'][bi]||'#3b3f4a',bc=T||bc0,bdk=T||shade(bc0,.72);
 const SH=T||SHOE,SKIN=T||SKIN_,SK2=T||SK2_,sup=o.super,HAIR=T||(sup?'#ffd86b':HAIR_),short=ti===1,shorts=bi===3;
 const add=(a,d)=>[a[0]+d[0],a[1]+d[1]],sf=add(p.n,[1,1]),sb=add(p.n,[-1,1]),hf=add(p.b,[1,0]),hb=add(p.b,[-1,0]);
 // smear (arka planda, açık renk iz)
 if(p.sm){c.globalAlpha=.55;for(let i=0;i<p.sm.length-1;i++)seg(p.sm[i][0],p.sm[i][1],p.sm[i+1][0],p.sm[i+1][1],3,p.smc||'#fff6d8');c.globalAlpha=.9;for(let i=0;i<p.sm.length-1;i++)seg(p.sm[i][0],p.sm[i][1],p.sm[i+1][0],p.sm[i+1][1],1,'#ffffff');c.globalAlpha=1}
 const limb=(s0,e,h,c1,c2,th1,th2)=>{seg(s0[0],s0[1],e[0],e[1],th1,c1);seg(e[0],e[1],h[0],h[1],th2,c2)};
 const fist=(h,cl)=>{c.fillStyle=cl;c.fillRect(h[0]-1,h[1]-1,2,2)};
 const shoe=(f,k)=>{const hor=Math.abs(f[0]-k[0])>Math.abs(f[1]-k[1])*1.2;c.fillStyle=SH;if(hor)c.fillRect(f[0]-1,f[1]-1,2,3);else c.fillRect(f[0]-1,f[1],3,1)};
 // arka kol + arka bacak (gölgede)
 limb(sb,p.be,p.bh,dk,short?SK2:dk,2,2);fist(p.bh,SK2);
 limb(hb,p.bk,p.bf,bdk,shorts?SK2:bdk,2,2);shoe(p.bf,p.bk);
 // gövde: ilk bölümlerdeki Ali gibi düz renk, 8 birim geniş
 seg(p.n[0],p.n[1]+1,p.b[0],p.b[1]-1,8,top);
 if(!T){if(ti===0){c.fillStyle='#fff';c.fillRect(p.n[0]-2,p.n[1]+1,1,2);c.fillRect(p.n[0]+1,p.n[1]+1,1,2);c.fillStyle=lt;for(let y=p.n[1]+3;y<p.b[1]-1;y+=2)c.fillRect(Math.round(p.n[0]+(p.b[0]-p.n[0])*(y-p.n[1])/(p.b[1]-p.n[1])),y,1,1);c.fillStyle='#3a2a1a';c.fillRect(p.b[0]-4,p.b[1]-1,8,1)}
  else if(ti===2){c.fillStyle=dk;c.fillRect(p.n[0]-3,p.n[1]+1,6,1);c.fillRect(p.b[0]-2,p.b[1]-4,4,2);c.fillRect(p.b[0]-4,p.b[1]-1,8,1)}
  else{c.fillStyle=dk;c.fillRect(p.b[0]-4,p.b[1]-1,8,1)}}
 // ön bacak
 limb(hf,p.fk,p.ff,bc,shorts?SKIN:bc,2,2);if(bi===2&&!T){seg(hf[0],hf[1],p.fk[0],p.fk[1],1,'#e6e6e6')}shoe(p.ff,p.fk);
 // boyun + kafa (yürüme sahnelerindeki Ali'nin kafası birebir)
 c.fillStyle=SKIN;c.fillRect(p.n[0],p.n[1]-1,2,2);
 const ox=p.h[0]-6,oy=p.h[1]-5,face=p.face||'',H=(x,y,w,h,cl)=>{c.fillStyle=cl;c.fillRect(ox+x,oy+y,w,h)};
 if(sup&&!T){c.globalAlpha=.35+.25*Math.sin(t*20);H(1,-5,10,15,'#ffe680');c.globalAlpha=1}
 H(3,2,6,7,SKIN);H(3,5,1,2,SK2);H(9,5,1,2,SKIN);
 if(!T){if(face==='hurt'||o.blink)H(7,5,2,1,'#2a1a12');else{H(7,4,1,2,'#fff');H(8,4,1,2,'#1a1010')}
  H(7,6,2,1,'#c48a6a');if(face==='shout')H(7,7,2,2,'#7a2a24');else H(7,8,2,1,face==='hurt'?'#7a2a24':'#9a5a44')}
 H(2,0,8,2,HAIR);H(2,2,2,4,HAIR);H(4,-1,1,1,HAIR);H(7,-1,2,1,HAIR);H(5,2,4,1,HAIR);H(9,1,1,2,HAIR);
 if(sup&&!T){const fl=Math.round(Math.sin(t*24));H(3,-3+fl,1,3,HAIR);H(5,-5,1,5,HAIR);H(6,-3,1,3,HAIR);H(8,-4-fl,1,4,HAIR);H(10,-1,1,2,HAIR);H(1,0,1,4,HAIR);H(0,2+fl,1,2,HAIR);
  H(5,-3,1,1,'#fff6c8');H(8,-2,1,1,'#fff6c8');H(3,0,2,1,'#fff6c8')}
 
 // dövüş bandanası (arkada uçuşan iki uç)
 {const bnd=T||(o.gold||sup?'#ffd86b':'#d02040'),wv=Math.round(Math.sin(t*14)),wv2=Math.round(Math.sin(t*14+1.2));H(2,3,8,1,bnd);H(0,3+wv,2,1,bnd);H(-2,4+wv2,2,1,bnd)}
 // ön kol
 limb(sf,p.fe,p.fh,top,short?SKIN:top,2,2);fist(p.fh,SKIN);
 if(p.sm){c.globalAlpha=.7;for(let i=0;i<p.sm.length-1;i++){const[a0,b0]=p.sm[i],[a1,b1]=p.sm[i+1],L=Math.hypot(a1-a0,b1-b0)||1,nx=-(b1-b0)/L,ny=(a1-a0)/L;for(const off of[-3,3])seg(a0+nx*off-(a1-a0)*.15,b0+ny*off-(b1-b0)*.15,a1+nx*off-(a1-a0)*.35,b1+ny*off-(b1-b0)*.35,1,p.smc||'#fff6d8')}c.globalAlpha=1;const e=p.sm[p.sm.length-1];c.fillStyle='#fff';c.fillRect(e[0]+1,e[1]-1,1,1);c.fillRect(e[0]+2,e[1]+1,1,1)}}

function aliReset(x){const m=A.meter||0;for(const k in A)delete A[k];Object.assign(A,{x,y:0,vx:0,vy:0,dir:1,anim:'idle',af:0,hp:100,hpD:100,inv:0,duck:0,atk:null,qa:null,qaT:0,meter:m,charge:0,kx:0,slow:0,hist:[],jumps:0,jT:9,jb:0,landT:0,slideT:0,dive:0,ghost:[],gT:0,combo:0,comboT:0,lastAtk:'',lastAtkT:-9,tap:null,hurtT:0,downT:0,upUsed:0})}
function aliH(){return A.slideT>0||A.dive&&A.y>-6?20:A.duck?26:44}
function hsym(k){return k==='L'?(A.dir<0?'F':'B'):k==='R'?(A.dir>0?'F':'B'):k==='E'?'K':k}
function seq(arr,win){const h=A.hist;let j=h.length-1,last=null;for(let i=arr.length-1;i>=0;i--){while(j>=0&&hsym(h[j][0])!==arr[i])j--;if(j<0)return false;if(last!=null&&last-h[j][1]>win)return false;if(i===arr.length-1&&MB.t-h[j][1]>win)return false;last=h[j][1];j--}return true}
function setAnim(n){if(A.anim!==n){A.anim=n;A.af=0}}
function popDone(n,s,col){MB.done={n,s,c:col||'#ffd86b',t:0}}
function startAtk(a){const onG=A.y>=0;let k;
 if(a==='J'){if(!onG){if(A.vy<0&&A.jT<.32&&!A.upUsed){k='upper';A.upUsed=1;A.vy=Math.min(A.vy,-230);popDone('AŞK YÜKSELİŞİ',['U','J'],'#ffd86b')}else k='airp'}
  else if(seq(['D','F','J'],.5)){k='hado';A.hist=[];popDone('AŞK DALGASI',['D','F','J'],'#ff6fa8')}
  else if(A.lastAtk==='jab'&&MB.t-A.lastAtkT<.5)k='cross';else k='jab'}
 else{if(!onG){k='dive';A.dive=1;A.vx=A.dir*235;A.vy=255;popDone('UÇAN TEKME',['U','K'],'#c9a0ff');tutEv('dive')}
  else if(seq(['D','K'],.38)&&!keys.D){k='spin';A.hist=[];popDone('KASIRGA',['D','K'],'#9fd8ff')}
  else if(A.lastAtk==='cross'&&MB.t-A.lastAtkT<.55){k='rh';popDone('ZİNCİR',['J','J','K'],'#ffd86b');tutEv('chain')}else k='kick'}
 A.atk={k,t:0,hit:0,nt:0};A.lastAtk=k;A.lastAtkT=MB.t;setAnim(k);A.duck=0;
 if(k==='hado'){snd(523,.3,'square',.04,1046);tutEv('hado')}else if(k==='spin')snd(300,.4,'sawtooth',.03,900);else if(k==='dive')snd(700,.25,'sawtooth',.03,200);else snd(k==='kick'||k==='rh'?150:240,.06,'square',.04,90)}
function clampX(){if(A.x<MB.wl+10){A.x=MB.wl+10;if(A.vx<0)A.vx=0}if(A.x>MB.wr-10){A.x=MB.wr-10;if(A.vx>0)A.vx=0}}
function bodyBlock(dt){return;const bb=bossBox();if(!bb||B.st==='stun'&&false)return;const hh=bb.y1-bb.y0;if(A.y<-hh*.72)return;const L=bb.x0-6,Rr=bb.x1+6;if(A.x<=L||A.x>=Rr)return;
 // hangi taraftan geldiyse o tarafa yumuşakça it; duvar arkadaysa canavarı it
 let side=A.side||(A.x<B.x?-1:1);const tx=side<0?L:Rr;if(side<0&&tx<MB.wl+10||side>0&&tx>MB.wr-10){side=-side}
 const target=side<0?L:Rr,d=target-A.x,step=Math.sign(d)*Math.min(Math.abs(d),Math.abs(d)>14?420*dt:Math.abs(d));A.x+=step;if(Math.abs(d)>14&&!A.pushedT){A.pushedT=.4}}
function aliUpd(dt){A.inv=Math.max(0,A.inv-dt);A.slow=Math.max(0,A.slow-dt);A.af+=dt;A.jT+=dt;A.landT=Math.max(0,A.landT-dt);A.comboT-=dt;if(A.comboT<=0)A.combo=0;A.pushedT=Math.max(0,(A.pushedT||0)-dt);
 for(const k of['L','R','D','U','J','E'])if(prs[k])A.hist.push([k,MB.t]);if(A.hist.length>10)A.hist.splice(0,A.hist.length-10);
 if(!A.pushedT)A.side=A.x<B.x?-1:1;
 // hayalet iz
 A.gT-=dt;if(A.gT<=0&&(A.dive||A.slideT>0||A.dashT>0||A.anim==='spin'||A.anim==='flip'||A.anim==='upper'||A.sup&&A.sup.ph!=='pow')){A.gT=.035;A.ghost.push({x:A.x,y:A.y,anim:A.anim,af:A.af,dir:A.dir,l:.18})}for(const g of A.ghost)g.l-=dt;A.ghost=A.ghost.filter(g=>g.l>0);
 if(A.kx){A.x+=A.kx*dt;A.kx*=Math.pow(.003,dt);if(Math.abs(A.kx)<6)A.kx=0}
 if(A.sup){superUpd(dt);clampX();return}
 if(A.hurtT>0){A.hurtT-=dt;setAnim('hurt');A.dive=0;A.slideT=0;phys(dt);clampX();return}
 let onG=A.y>=0;
 // ANKSİYETE BÜKÜCÜ (L): bar doluyken
 if(MB.taught&&prs.X&&!A.atk&&!A.slideT&&!A.dive&&A.meter>=100){superStart();return}
 // çift dokunuş: kayma / geri sıçrama
 if(onG&&!A.atk&&!A.slideT){for(const k of['L','R'])if(prs[k]){const d=k==='R'?1:-1;if(A.tap&&A.tap.k===k&&MB.t-A.tap.t<.26){A.tap=null;A.dir=d;const esc=MB.bossOn&&B.st==='jump';A.escSlide=esc?1:0;A.slideT=esc?.62:.42;A.vx=d*(esc?(MB.phase===2?720:520):250);A.sHit=0;A.inv=Math.max(A.inv,esc?.62:.3);if(esc){ono('KAÇ!',A.x,GY-60,'#9affc0',11,.6);shake(2)}setAnim('slide');snd(180,.3,'sawtooth',.03,60);gBurst(A.x,GY,6,60);popDone(d>0?'SAĞA KAYMA':'SOLA KAYMA',['F','F'],'#9affc0');tutEv('slide')}else A.tap={k,t:MB.t}}}
 // ATILMA (SHIFT / C): yerde ve havada bir kez, kısa dokunulmazlık, canavarın içinden geçer
 A.dashCD=Math.max(0,(A.dashCD||0)-dt);
 if(MB.dashReq!=null&&MB.t-MB.dashReq<.2&&!A.dashT&&!A.dashCD&&!A.slideT&&!A.dive&&!(A.y<0&&A.airDash)&&MB.ph!=='talk'){
  MB.dashReq=null;const dd=((keys.R?1:0)-(keys.L?1:0))||A.dir;A.atk=null;A.qa=null;A.dashT=.19;A.dashD=dd;A.dir=dd;A.inv=Math.max(A.inv,.26);A.dashCD=.38;A.vx=0;A.vy=0;if(A.y<0)A.airDash=1;setAnim('dash');
  snd(760,.16,'sawtooth',.03,160);for(let i=0;i<12;i++)gAdd(A.x-dd*rnd(0,10),GY+A.y-rnd(4,40),-dd*rnd(60,200),rnd(-25,25),1,i%2?'#f0e6ff':'#a48ad0',.35,0);tutEv('slide')}
 if(A.dashT>0){A.dashT-=dt;A.x+=A.dashD*(MB.bossOn&&B.st==='jump'?(MB.phase===2?860:680):440)*dt;A.vy=0;setAnim('dash');if(Math.random()<.7)gAdd(A.x-A.dashD*10,GY+A.y-rnd(6,38),-A.dashD*rnd(40,120),0,1,'#d8c8ff',.25,0);
  if(A.dashT<=0){const bb=bossBox();if(bb&&A.x>bb.x0-8&&A.x<bb.x1+8&&A.y>-(bb.y1-bb.y0)*.72&&A.x>MB.wl+12&&A.x<MB.wr-12){A.dashT=.03;A.inv=Math.max(A.inv,.15);A.side=A.dashD}else{A.dashT=0;A.vx=A.dashD*120;A.side=A.x<B.x?-1:1;setAnim(A.y<0?'fall':'idle')}}clampX();return}
 // kayma / dalış
 if(A.slideT>0){A.slideT-=dt;A.vx*=Math.pow(A.escSlide?.4:.08,dt);setAnim('slide');if(Math.random()<.6)gAdd(A.x-A.dir*8,GY-1,-A.dir*rnd(20,60),-rnd(10,40),Math.round(rnd(1,2)),'#8a6a9a',.4);
  if(!A.sHit&&tryHit(ATK.slide,'slide'))A.sHit=1;if(A.slideT<=0){A.slideT=0;A.vx=0;A.escSlide=0;setAnim('idle')}}
 if(A.dive){setAnim('dive');if(!A.atk||!A.atk.hit){if(tryHit(ATK.dive,'dive')){A.atk&&(A.atk.hit=1)}}}
 // eğilme
 A.duck=onG&&keys.D&&!A.atk&&!A.slideT?1:0;
 // yürüme / hava kontrolü
 let ix=(keys.R?1:0)-(keys.L?1:0);const busyG=onG&&(A.atk||A.slideT>0);if(A.duck||busyG||A.dive)ix=0;
 const tv=ix*(MB.phase===2?175:150)*(A.slow>0?.6:1);if(A.dive){}else if(onG&&!A.slideT&&!A.back){A.vx=busyG?A.vx*Math.pow(.02,dt):tv}else if(!onG){if(ix||!A.back)A.vx+=(tv-A.vx)*Math.min(1,dt*(A.back?2:12))}
 if(ix&&!A.atk&&!A.dive&&!A.slideT){A.dir=ix;if(MB.ph==='tut')tutEv('walk',Math.abs(tv*dt))}else if(!A.atk&&onG&&!A.slideT&&MB.bossOn&&!ix)A.dir=B.x>=A.x?1:-1;
 // zıplama + çift zıplama (tamponlu)
 if(hit('U'))A.jb=.14;if(A.jb>0){A.jb-=dt;const canAct=!A.atk||(A.atk&&animFrame(A.atk.k,A.af).i>=AN2[A.atk.k].f.length-1&&A.atk.k!=='dive');
  if(canAct&&!A.dive&&!A.slideT){if(onG){A.vy=JV;A.y=-.01;A.jumps=1;A.jT=0;A.upUsed=0;A.atk=null;setAnim('jump');SFX.jump();gBurst(A.x,GY,4,40,1);tutEv('jump');A.jb=0}
   else if(A.jumps<2){A.jumps=2;A.vy=-265;A.jT=0;A.upUsed=0;A.atk=null;A.back=0;setAnim('flip');snd(520,.15,'square',.035,1040);for(let i=0;i<8;i++){const a=i/8*Math.PI*2;gAdd(A.x+Math.cos(a)*6,GY+A.y+Math.sin(a)*3,Math.cos(a)*50,Math.sin(a)*20,1,'#e8dcf0',.35,0)}tutEv('djump');popDone('ÇİFT ZIPLAMA',['U','U'],'#fff');A.jb=0}}}
 // saldırı girişleri (tamponlu)
 let a='';if(hit('J'))a='J';else if(hit('E'))a='E';
 if(a){if(!A.atk&&!A.slideT&&!A.dive)startAtk(a);else{A.qa=a;A.qaT=.28}}else if(A.qa&&!A.atk&&!A.slideT&&!A.dive){const q=A.qa;A.qa=null;startAtk(q)}
 if(A.qa){A.qaT-=dt;if(A.qaT<=0)A.qa=null}
 // hareket
 A.x+=A.vx*dt;phys(dt);onG=A.y>=0;
 // saldırı kareleri
 if(A.atk&&A.atk.k!=='dive'){const K=ATK[A.atk.k],at=A.atk;at.t+=dt;const fr=animFrame(at.k,A.af);if(K.move)A.x+=A.dir*K.move*dt;
  if(fr.fr[2]&&fr.fr[2].proj&&!at.fired){at.fired=1;APJ.push({x:A.x+A.dir*22,y:GY+A.y-28,v:A.dir*215,t:0})}
  if(fr.fr[2]&&fr.fr[2].a){if(K.multi){at.nt-=dt;if(at.nt<=0){at.nt=K.multi;tryHit(K,at.k)}}else if(!at.hit&&tryHit(K,at.k))at.hit=1}
  const airAtk=at.k==='airp'||at.k==='upper';if(fr.done||(airAtk&&onG&&at.t>.08)){A.atk=null}}
 // animasyon seçimi
 if(!A.atk&&!A.slideT&&!A.dive&&!A.hurtT){if(!onG){if(A.anim!=='flip'||animFrame('flip',A.af).i>=4)setAnim(A.vy<0?'jump':'fall')}else if(A.landT>0)setAnim('land');else if(A.duck)setAnim('duck');else if(ix)setAnim('walk');else setAnim('idle')}
 bodyBlock(dt);clampX()}
function phys(dt){if(A.y<0||A.vy<0){if(!A.dive)A.vy=Math.min(420,A.vy+GRAV*dt);A.y+=A.vy*dt;
  if(A.y>=0){A.y=0;const wasDive=A.dive;A.vy=0;A.jumps=0;A.back=0;A.airDash=0;if(A.atk&&(A.atk.k==='airp'||A.atk.k==='upper'))A.atk=null;gBurst(A.x,GY,3,30,1);
   if(wasDive){A.dive=0;A.atk=null;const esc=MB.bossOn&&B.st==='jump';A.escSlide=esc?1:0;A.slideT=esc?.55:.36;A.sHit=0;A.vx=A.dir*(esc?(MB.phase===2?620:440):200);if(esc)A.inv=Math.max(A.inv,.55);setAnim('slide');shake(2);gBurst(A.x,GY,8,80);snd(120,.25,'sawtooth',.04,50)}else{A.landT=.09;A.vx=A.vx*.3}}}}
function bossBox(){if(!MB.bossOn||B.form==='ball'||B.y<-60||B.gone)return null;const hh=B.h*.88*(B.sq||1);return{x0:B.x-B.w*.43*(B.sx||1),x1:B.x+B.w*.43*(B.sx||1),y0:GY+B.y-hh,y1:GY+B.y}}
function tryHit(K,k){const xa=A.x+A.dir*K.r[0]*2,xb=A.x+A.dir*K.r[1]*2,x0=Math.min(xa,xb),x1=Math.max(xa,xb),hy=GY+A.y+K.hy*2;
 if(B.form==='ball'&&MB.bossOn){const by=GY-B.r+B.y;if(B.x+B.r>x0&&B.x-B.r<x1&&Math.abs(by-hy)<B.r+12){spark(A.x+A.dir*K.r[1]*2,hy,6,'#fff');BSND.tink();ono('TINK!',A.x+A.dir*20,hy-14,'#fff',8,.6);return true}return false}
 const bb=bossBox();if(!bb)return false;const yTop=K.tall?hy-16:hy;if(x1<bb.x0||x0>bb.x1||hy<bb.y0-6&&yTop<bb.y0-6||yTop>bb.y1+2)return false;
 const hx=A.dir>0?Math.max(bb.x0,Math.min(x1,bb.x1)):Math.min(bb.x1,Math.max(x0,bb.x0));
 dmgBoss(K.dmg,hx,Math.max(hy,bb.y0+4),k);return true}
function addWound(d,x,y){if(!B.w||!B.h)return;const K=B.k||1,lw=B.w/K,u=clamp((x-B.x)/(B.w/2),-.88,.88),hh=B.h*(B._sq||1),v=clamp((GY+B.y-y)/hh,.08,.86);B.wounds=B.wounds||[];B.dents=B.dents||[];
 const sc=lw/76,r=(2.4+d*.85)*sc,ex=B.wounds.find(w=>Math.abs(w.u-u)<.11&&Math.abs(w.v-v)<.11);
 if(ex){ex.sev=(ex.sev||1)+1;ex.r=Math.min(ex.r*1.12,r*2.4);ex.age=Math.min(ex.age,.4)}else{B.wounds.push({u,v,r,age:0,sev:1,seed:Math.random(),rot:(Math.random()-.5)*.6});if(B.wounds.length>28)B.wounds.shift()}
 B.dents.push({u,amp:(1+d*.45)*sc,age:0});if(B.dents.length>8)B.dents.shift();
 for(let i=0;i<(d>5?9:4);i++){const a=-Math.PI*.5+(Math.random()-.5)*2.4,v2=rnd(60,180)*(1+d/10);gAdd(x,y,Math.cos(a)*v2,Math.sin(a)*v2,Math.round(rnd(2,4)*(K>2?1.5:1)),i%3?'#ff3a8a':'#7a1040',rnd(.8,1.6))}}
function woundStep(dt){if(B.dents){for(const dn of B.dents)dn.age+=dt;B.dents=B.dents.filter(dn=>dn.age<.35)}if(!B.wounds)return;const K=B.k||1;
 for(const wd of B.wounds){wd.age+=dt;if(wd.age<7&&MB.bossOn&&B.form!=='ball'&&Math.random()<dt*(1.2+wd.sev*.5)){const wx=B.x+wd.u*B.w/2,wy=GY+B.y-wd.v*B.h*(B._sq||1)+wd.r*K*.5;gAdd(wx+rnd(-wd.r,wd.r)*K*.4,wy,rnd(-8,8),rnd(5,25),Math.round(rnd(2,3)*(K>2?1.5:1)),Math.random()<.6?'#ff3a8a':'#7a1040',2.2,1)}}
 B.wounds=B.wounds.filter(wd=>wd.age<15)}
function cineHit(x,y,big){const Zr=MB.z*(1+(MB.zp||0)),sx=(x-MB.cx)*Zr+160,sy=(y-GY)*Zr+GY+2;MB.rad={x:sx,y:sy,t:0,big};if(big){if(SET.shake&&MB.t-(MB.impT||-9)>.7){MB.imp=.06;MB.impT=MB.t}cine(.05,.12,.25)}}
function dmgBoss(d,x,y,k){spark(x,y,d>5?10:7);gBurst(x,y,d>5?7:4,90);BSND.hit();MB.stop=d>5?.075:.045;if(d>5)cine(.015);addWound(d,x,y);if(d>=6||k==='rh'||k==='upper'||k==='dive')cineHit(x,y,d>=7||k==='rh'||k==='upper');
 if(MB.ph==='tut'){B.flash=0;B.wob=2.2;B.hitT=MB.t;B.hitK=.6;tutEv(['kick','rh','spin','dive','slide'].includes(k)?'hitK':['jab','cross','airp','upper'].includes(k)?'hitJ':'hit');if(Math.random()<.4)ono(['BLURP','ŞLAP!','PLOK!'][(Math.random()*3)|0],x,y-12,'#c9a0ff',8,.7);return}
 if(MB.ph!=='f1'&&MB.ph!=='f2')return;
 const m=B.stun>0?1.5:1;B.hp=Math.max(0,B.hp-d*m);B.flash=d>=7?.04:0;B.wob=2;B.hitT=MB.t;B.hitK=d>5?1:.6;A.meter=Math.min(100,A.meter+7);A.combo++;A.comboT=1.4;A.comboPop=1;if(A.combo%5===0){cine(.08,.35,.3);cineHit(x,y,1);ono(A.combo+' KOMBO!',x,y-40,'#ffd86b',14,1)}
 if(Math.random()<.3)ono(['ŞLAP!','PLOK!','SPLOŞ!','BLOP!'][(Math.random()*4)|0],x,y-14,'#c9a0ff',9,.7);
 if(B.hp<=0)bossDead()}
function hurtA(d,fromX){if(A.inv>0||A.downT||MB.ph==='tut'||MB.god)return;d=Math.round(d*.7);A.hp=Math.max(0,A.hp-d);A.inv=1.3;A.dashT=0;MB.stop=.08;MB.hurtFx=1;cine(.04,.22,.3);A.hurtT=.32;A.atk=null;A.qa=null;A.slideT=0;A.dive=0;A.combo=0;
 if(A.charge>0){A.charge=0;bub('doc','Nefesini bölme! Baştan.',1.8)}A.kx=(A.x<fromX?-1:1)*150;A.vx=0;if(A.y>=0){A.vy=-110;A.y=-.01}
 shake(6);MB.flash=.25;MB.flashC='#ff2a4a';BSND.hurt();spark(A.x,GY+A.y-24,9,'#ff9ac0');gBurst(A.x,GY+A.y-24,5,70);
 if(Math.random()<.4)bub('dede',['Kalk evlat!','Gençlik bitmiş, gençlik!','Gardını al!'][(Math.random()*3)|0],1.6);
 if(A.hp<=0)aliDown()}
function breathRelease(){A.charge=0;A.meter=0;A.hp=Math.min(100,A.hp+18);MB.flash=.7;MB.flashC='#bfe8ff';BSND.calm();shake(4);
 WV.push({k:'calm',x:A.x,dir:1,v:240,l:2.4,hit:0,t:0},{k:'calm',x:A.x,dir:-1,v:240,l:2.4,hit:0,t:0});
 for(const p of PJ)gBurst(p.x,p.y,4,40);PJ.length=0;RB.length=0;for(let i=WV.length-1;i>=0;i--)if(WV[i].k!=='calm')WV.splice(i,1);
 ono('NEFES!',A.x,GY-74,'#bfe8ff',14,1.2);tutEv('breath');popDone('KUTU NEFESİ',['L'],'#9fd8ff');if(MB.ph!=='tut')bub('doc',['Harika! Aynen böyle.','Kutu tamam!','İşte bu Ali!'][(Math.random()*3)|0],1.8)}
function superStart(){A.sup={ph:'pow',t:0,hitT:0,dir:A.dir};A.meter=0;A.atk=null;A.qa=null;A.slideT=0;A.dive=0;A.duck=0;A.inv=99;A.vx=0;A.vy=0;A.charge=0;A.kx=0;setAnim('power');
 MB.flash=.6;MB.flashC='#ffd86b';shake(7);snd(180,.9,'sawtooth',.05,720);snd(360,.9,'square',.02,1440,.1);
 for(const q of PJ)gBurst(q.x,q.y,4,40);PJ.length=0;RB.length=0;for(let i=WV.length-1;i>=0;i--)if(WV[i].k!=='calm')WV.splice(i,1);
 ono('SAÇLAR ALTIN!',A.x,GY+A.y-74,'#ffd86b',13,1.2);if(MB.ph!=='tut')bub('doc',['Kaygını sen yönet Ali!','İşte bu Ali!','Şimdi sıra sende!'][(Math.random()*3)|0],1.8)}
function superUpd(dt){const S=A.sup;S.t+=dt;A.inv=99;A.vx=0;
 if(Math.random()<dt*30)gAdd(A.x+rnd(-8,8),GY+A.y-rnd(4,40),rnd(-20,20),-rnd(30,80),1,Math.random()<.5?'#ffd86b':'#fff6c8',.5,-.3);
 if(S.ph==='pow'){setAnim('power');A.vy=0;A.y=Math.max(-18,A.y-dt*26);if(S.t>.7){S.ph='fly';S.t=0;setAnim('fly');snd(500,.3,'sawtooth',.03,1200);ono('UÇ!',A.x,GY+A.y-60,'#fff',10,.8)}return}
 if(S.ph==='fly'){setAnim('fly');const ix=(keys.R?1:0)-(keys.L?1:0),iy=(keys.D?1:0)-(keys.U?1:0);if(ix)S.dir=ix;A.dir=S.dir;
  A.x+=S.dir*215*dt;if(A.x<MB.wl+14){A.x=MB.wl+14;S.dir=1}if(A.x>MB.wr-14){A.x=MB.wr-14;S.dir=-1}
  A.y=clamp(A.y+iy*130*dt+(iy?0:Math.sin(S.t*6)*12*dt),-100,-14);
  S.hitT-=dt;if(S.hitT<=0&&MB.bossOn){const bb=bossBox(),hy=GY+A.y-22;let hit=false;if(B.form==='ball')hit=Math.abs(A.x-B.x)<B.r+10&&Math.abs(hy-(GY-B.r+B.y))<B.r+12;else if(bb)hit=A.x>bb.x0-6&&A.x<bb.x1+6&&hy>bb.y0-6;
   if(hit){S.hitT=.2;dmgBoss(4,A.x+A.dir*10,hy,'sup');shake(3)}}
  if(S.t>4){S.ph='fin';S.t=0;S.x0=A.x;S.y0=A.y;S.tx=MB.bossOn?clamp(B.x,MB.wl+14,MB.wr-14):A.x;snd(800,.5,'sawtooth',.04,200);MB.ann={s:'ANKSİYETE BÜKÜCÜ!',t:0,col:'#ffd86b',l:1.6}}return}
 if(S.ph==='fin'){if(S.t<.35){setAnim('fly');A.y=lerp(S.y0,-110,ease(S.t/.35));return}
  setAnim('dive');const k=Math.min(1,(S.t-.35)/.22);A.dir=S.tx>=S.x0?1:-1;A.x=lerp(S.x0,S.tx,ease(k));A.y=lerp(-110,0,k*k);
  if(k>=1){A.y=0;A.vy=0;A.sup=null;A.inv=.6;A.hp=Math.min(100,A.hp+18);A.landT=.2;setAnim('land');MB.flash=.8;MB.flashC='#ffd86b';shake(13);BSND.land();gBurst(A.x,GY,16,160);
   WV.push({k:'calm',x:A.x,dir:1,v:240,l:1.2,hit:0,t:0},{k:'calm',x:A.x,dir:-1,v:240,l:1.2,hit:0,t:0});
   if(MB.bossOn&&Math.abs(A.x-B.x)<(B.form==='ball'?B.r:B.w*.5)+10)dmgBoss(12,A.x,GY-30,'sup');
   tutEv('breath');popDone('ANKSİYETE BÜKÜCÜ',['L'],'#ffd86b');ono('BÜKÜLDÜ!',A.x,GY-80,'#ffd86b',14,1.2)}}}
const BLN={idle:1,walk:1,fall:1,land:1,duck:1,breath:1,win:1};
function drawAliAt(x,y,dir,anim,af,t,o){o=o||{};const F=animFrame(anim,af),fr=F.fr,ex=fr[2]||{};let p=fr[0];
 if(o.main){const tn=MB.t||0,raw=!(ex.rot||ex.flip||ex.sx||o.rot);
  if(anim!==A._ba){A._bf=raw&&BLN[anim]&&A._bp&&!A._bpx?A._bp:null;A._bt=tn;A._ba=anim}
  if(A._bf&&raw){const k=(tn-A._bt)/.07;if(k<1)p=LPZ(A._bf,p,ease(k));else A._bf=null}
  A._bp=p;A._bpx=!raw}
 c.save();c.translate(Math.round(x),Math.round(y));c.scale(dir*2,2);
 if(ex.flip)c.scale(-1,1);if(ex.sx)c.scale(ex.sx,1);if(ex.rot){c.translate(0,-11);c.rotate(-ex.rot*Math.PI/2);c.translate(0,11)}if(o.rot){c.rotate(o.rot)}
 drawPx(p,t,o);c.restore()}
function drawAliF(t){
 for(const g of A.ghost){c.globalAlpha=g.l*2.6;drawAliAt(g.x,GY+g.y,g.dir,g.anim,g.af,t,{tint:A.sup?'#ffd86b':A.dashT>0?'#e8dcff':A.dive?'#c9a0ff':A.slideT>0?'#9affc0':'#ff9ac0'})}c.globalAlpha=1;
 let yo=0,rot=0;if(A.downT){rot=-Math.min(1.45,A.downT*3)*A.dir*0+(-Math.min(1.45,A.downT*3));yo=Math.min(8,A.downT*20)}
 if(A.inv>0&&!A.downT&&Math.floor(MB.t*20)%2)c.globalAlpha=.45;
 if(A.sup){const gx=A.x,gy2=GY+A.y-(A.anim==='fly'?22:24),pr=.5+.5*Math.sin(t*16);c.globalAlpha=.18+.12*pr;circ(gx,gy2,26+pr*3,'#ffd86b');c.globalAlpha=.25;circ(gx,gy2,16,'#fff6c8');c.globalAlpha=1;
  for(let i=0;i<6;i++){const a=t*7+i*1.05,rr=18+4*Math.sin(t*11+i);R(Math.round(gx+Math.cos(a)*rr),Math.round(gy2+Math.sin(a)*rr*1.2),2,2,i%2?'#ffd86b':'#fff6c8')}}
 drawAliAt(A.x,GY+A.y+yo,A.dir,A.downT?'hurt':A.anim,A.af,t,{main:1,super:!!A.sup,rot,gold:A.charge>0||(A.meter>=100&&MB.taught&&Math.floor(t*3)%2)});c.globalAlpha=1;
 if(MB.eyesClosed){const hx=A.x+A.dir*4,hy=GY-42;R(hx-(A.dir<0?4:0),hy,4,3,SKIN);R(hx-(A.dir<0?4:0),hy+2,4,1,'#2a1a12')}
 if(A.dive){c.globalAlpha=.5;for(let i=0;i<4;i++)R(A.x-A.dir*(10+i*7),GY+A.y-30+i*6,6,1,'#fff');c.globalAlpha=1}
 // kutu nefesi kutusu
 if(A.charge>0){const k=A.charge/BOXT,bx0=A.x-20,bx1=A.x+20,by0=GY-62,by1=GY+4,L=[[bx0,by1,bx0,by0],[bx0,by0,bx1,by0],[bx1,by0,bx1,by1],[bx1,by1,bx0,by1]];
  c.globalAlpha=.25;R(bx0,by0,40,66,'#9fd8ff');c.globalAlpha=1;c.strokeStyle='#bfe8ff';c.lineWidth=2;
  for(let i=0;i<4;i++){const f=clamp(k*4-i,0,1);if(f<=0)break;const[a1,b1,a2,b2]=L[i];c.beginPath();c.moveTo(a1,b1);c.lineTo(a1+(a2-a1)*f,b1+(b2-b1)*f);c.stroke()}c.lineWidth=1;
  const lab=['NEFES AL','TUT','VER','TUT'][Math.min(3,Math.floor(k*4))];fgOutline(lab+' · '+(4-Math.floor((k*4%1)*4)),A.x,GY-70,'#bfe8ff',7)}}

// ---------- düşünce bulutları ----------
const THOUGHTS=[['Ya annemle babamı hayal kırıklığına uğratırsam?','HAYAL KIRIKLIĞI'],['Ya okulda başarısız olursam?','BAŞARISIZLIK'],['Ya ileride hiçbir yere varamazsam?','GELECEK'],['Bu ülkede benim için bir gelecek var mı?','ÜLKE'],['Ya kimse beni sevmezse? Onaylamazsa?','SEVİLMEMEK']];
const THPOS=[[OFF+56,46],[OFF+262,40],[OFF+44,96],[OFF+270,92],[OFF+160,26]];
function wrapT(s,mw,size){if(window.TR)s=window.TR(s);c.font=`600 ${size}px "Pixelify Sans",monospace`;const w=window.TRsplit?window.TRsplit(s):s.split(' '),SP=window.TRsep?window.TRsep():' ',L=[];let l='';for(const x of w){const tt=l?l+SP+x:x;if(c.measureText(tt).width>mw&&l){L.push(l);l=x}else l=tt}if(l)L.push(l);return L}
function drawCloud(T,t){const a=Math.min(1,T.t/.6)*(1-(T.melt||0));if(a<=0)return;c.globalAlpha=a;const big=T.i===4?1.25:1,L=T.L,w=Math.max(...L.map(l=>{c.font='600 6px "Pixelify Sans",monospace';return c.measureText(l).width}))+14,h=L.length*8+10;
 const x=T.x,y=T.y+Math.sin(t*1.2+T.i)*2+(T.melt||0)*30;
 c.globalAlpha=a*.35;for(let k=0;k<9;k++){const ox=(k/8-.5)*w*.95,oy=Math.sin(k*1.7)*h*.25,r=h*.5*big*(.7+.3*Math.sin(t*2+k));circ(x+ox,y+oy,r+4,T.i===4?'#ff3a8a':'#7a3ac8')}c.globalAlpha=a;
 for(let k=0;k<9;k++){const ox=(k/8-.5)*w*.95,oy=Math.sin(k*1.7)*h*.25,r=h*.5*big*(.7+.3*Math.sin(t*2+k));circ(x+ox,y+oy,r+1,'#4a2468');}
 for(let k=0;k<9;k++){const ox=(k/8-.5)*w*.95,oy=Math.sin(k*1.7)*h*.25,r=h*.5*big*(.7+.3*Math.sin(t*2+k));circ(x+ox,y+oy,r,'#0e0614')}
 L.forEach((l,i)=>txt(l,x,y-(L.length-1)*4+i*8,T.i===4?'#ffb0d0':'#cdb8e8',6,'center',600));c.globalAlpha=1}

// ---------- sahne ----------
const DOK=['Yürüyüşün yine dedene çekmiş!','Zıplayan çekirge uzağa gider!','Kuş gibi! İki kanatlı!','Eğilen baş kesilmez!','Damlaya damlaya göl olur!','Tekme dediğin böyle olur!','Bir elin nesi var, iki elin sesi var!','Aşk dalgası mı? Gençler ne isimler buluyor...','Kartal gibi daldın evlat!','Kaydı kaydı... buz pateni mi bu?',''];
const TUTB=[{n:'Yürü',k:['A','D'],need:60,ev:'walk',tip:'Ayaklarını hisset. Sağa sola yürü.'},{n:'Zıpla',k:['W'],need:1,ev:'jump',tip:'Balçık yerden gelir. Zıplamayı bil.'},
 {n:'Çift Zıplama',k:['W','W'],need:1,ev:'djump',tip:'Havadayken bir daha W. Takla atarsın.'},{n:'Eğil',k:['S'],need:1,ev:'duck',tip:'S basılı tut, havadaki dalganın altından geç.'},
 {n:'Yumruk',k:['J'],need:3,ev:'hitJ',tip:'Balçığa vur! Uyuyor, fırsat bu fırsat.'},{n:'Tekme',k:['K'],need:2,ev:'hitK',tip:'Kalçadan döndür. Balçığa değsin.'},
 {n:'Zincir Kombo',k:['J','J','K'],need:1,ev:'chain',tip:'Yumruk, yumruk, tekme. Ritim önemli.'},{n:'Aşk Dalgası',k:['S','D','J'],need:1,ev:'hado',tip:'Aşağı, ileri, yumruk. Kalbini fırlat.'},
 {n:'Uçan Tekme',k:['W','K'],need:1,ev:'dive',tip:'Zıpla, havada K: çaprazına dalarsın, yere inince kayarsın.'},{n:'Kayma',k:['D','D'],need:1,ev:'slide',tip:'SHIFT: o yöne atılırsın (havada da). Sağ-sağ / sol-sol: kayma. İkisinde de vurulmazsın.'},
 {n:'ANKSİYETE BÜKÜCÜ',k:['L'],need:1,ev:'breath',tip:'Bar dolunca L: saçın altın olur. ←/→ arenada uç, ↑/↓ yüksel-alçal.'}];
function tutEv(e,n){if(MB.ph!=='tut'||busy())return;const S=TUTB[MB.tutI];if(!S||MB.okT>0)return;if(S.ev===e){MB.tc+=n||1;if(MB.tc>=S.need){MB.okT=1.1;SFX.good?SFX.good():snd(880,.2,'square',.03,1320);const l=DOK[MB.tutI];if(l)bub('dede',l,1.8)}}}
function tutTick(dt){if(MB.okT>0){MB.okT-=dt;if(MB.okT<=0){MB.tutI++;MB.tc=0;if(MB.tutI===3)spawnTutWave();if(MB.tutI===10){A.meter=100;startDoc()}if(MB.tutI>=TUTB.length)tutDone()}}
 if(MB.tutI===3&&!WV.some(w=>w.k==='high')&&MB.okT<=0)spawnTutWave()}
function spawnTutWave(){WV.push({k:'high',x:B.x-B.w*.4,dir:-1,v:70,l:9,t:0,tut:1})}
function tutDone(){MB.taught=1;A.meter=0;MB.ph='talk';say([['Dr. Aylin','Harika! Vuruş yaptıkça SAKİNLİK barın dolar; dolunca L ile yine ANKSİYETE BÜKÜCÜ olursun.'],['Dede','Saçların altın oldu evlat! Biz bozkırda buna... yok, bunu ilk defa görüyorum.'],['Dr. Aylin','Kaygı bir enerji. Bastırmak yerine yön vermeyi öğreniyorsun.'],['Dede','Ben de hep derim: rüzgârı durduramazsın, yelkeni ayarlarsın!'],
  ['Kaygı Canavarı','GÖÖÖÖÖÖ... VUUUGRRRRR!!'],['Ali','Uyandı! Uyandı! Hazır değilim!'],['Dr. Aylin','Kimse hazır olmaz Ali. Yine de yaparız.']],startF1);B.sleep=0;B.roar=1;BSND.roar();shake(8);ono('VUUUGRRRR!',B.x,GY-80,'#ff6a9a',14,1.6)}
function tutSkipB(){WV.length=0;MB.okT=0;MB.tutI=TUTB.length;if(!MB.docCame){MB.docCame=1;MB.doc={x:OFF+64,door:0,on:1}}tutDone()}
window.addEventListener('keydown',e=>{if((e.key==='q'||e.key==='Q')&&cur==='mindboss'&&MB.ph==='tut'&&!busy())tutSkipB()});
window.addEventListener('keydown',e=>{if(cur==='mindboss'&&!e.repeat&&(e.key==='Shift'||e.key==='c'||e.key==='C'))MB.dashReq=MB.t});
const DEDE_RE=[['','GONG! Tanıdık bir ışık hüzmesi. Beyazlar içinde biri süzülerek iniyor.'],['Dede','Evlat! Yine mi sen? Daha geçen gün kafanda prova yaptırmıştım!'],['Ali','Dede! Bu sefer karşımda karton manken yok. Şu... şeye bak!'],['Kaygı Canavarı','BLOOOP... göööö... (horlar)'],
 ['Dede','Hmm. Balçık. Biz Kazak bozkırında buna “kara kaygı” deriz.'],['Ali','Gerçekten mi?'],['Dede','Hayır, şimdi uydurdum. Ama yakıştı.'],['Dede','Uyuyor. Uyanmadan seni hazırlayalım. Önce ayaklarını göreyim, yürü!']];
const WAKE1=[['Ali','(Gözlerimi açıyorum...) Bir saniye. Burası neresi ya?!'],['Ali','Kırmızı sütunlar... fenerler... kocaman bir gong... tavanda da nöronlar mı yanıp sönüyor?'],
 ['Ali','Benim bilinçaltımda neden böyle şeyler var?! Ben kung-fu filmi bile izlemem!'],['Ali','...Tamam, bir tane izledim. Yarısında uyudum. Demek o yarım film buraya taşınmış.'],['Ali','Peki şu... şey ne?']];
const WAKE2=[['Ali','(O kollar... kalın, kocaman kollar. Bir sürü dokunaç. Ve o ağız... beni tek lokmada yutar.)'],['Ali','(Korkuyorum. Dizlerim titriyor. Kalbim kulaklarımda atıyor.)'],
 ['Ali','(Ama burası benim kafam. Bu düşünceler benim. Onları ben büyüttüm, ben de küçültebilirim.)'],['Ali','Bana bak! Korkuyorum, evet. Ama kaçmayacağım!'],
 ['Kaygı Canavarı','göö...? (esner, yere çöker... ve horlamaya başlar)'],['Ali','...Uyudu mu? Kaygım bile beni ciddiye almıyor.']];
const ALI_BRAVE=['G-gerçekten çok büyük...','Korkuyorum ama buradayım!','Bağır bakalım, ben nefes alırım!','Bacaklarım titriyor... devam!','Seni ben yarattım, ben küçültürüm!','Ağzın büyük ama ben de inatçıyım!'];
const DOC_IN=[['','DİNG! Dojonun ortasında bembeyaz bir kapı beliriyor. Üstünde: 3 NOLU ODA.'],['Dr. Aylin','Ali? Seansın ortasında gözlerini kapattın ve... burası neresi?'],['Dede','DUR! Kimsin sen? Burası atalarımın zihin dojosu! Ayakkabıyla girilmez!'],
 ['Dr. Aylin','Merhaba. Ben Dr. Aylin, Ali’nin doktoruyum. Siz de...?'],['Dede','Dedesiyim! Kazak kung-fu ustası!'],['Dr. Aylin','Hımm. Ali’nin zihninde kung-fu ustası bir dede. Not alıyorum.'],
 ['Dede','Sen ne biliyorsun bakalım, doktor hanım? Kung-fu biliyor musun?'],['Dr. Aylin','Bilişsel davranışçı terapi biliyorum.'],['Dede','...O hangi stil? Kaplan mı, turna mı?'],
 ['Dr. Aylin','Bilişsel stil. Ali, kaygı sende kocaman bir enerji yaratıyor. Onu sana karşı değil, senin için çalıştıracağız.'],['Dr. Aylin','Adı: ANKSİYETE BÜKÜCÜ. Kaygını bük, güce çevir.'],
 ['Dede','Bükücü mü? Bizim zamanımızda sadece demir bükerdik!'],['Dr. Aylin','Sonra da bel ağrısıyla gelirdiniz. Tam da benim konum.'],['Dede','...'],['Dede','Bu kadın bana laf soktu, evlat.'],
 ['Dr. Aylin','Barın dolu. L tuşuna bas: saçın altın olacak. Ok tuşlarıyla arenada uç, sonunda kaygını bük!']];
const P2TALK=[['Ali','Arena büyüyor mu?! Bilinçaltım neden bu kadar dramatik?!'],['Ali','Kolları kalınlaştı, dokunaçları çoğaldı... ağzına ben rahat sığarım.'],['Ali','(Korkuyorum. Ama onu bir kere yendim. Yine yenerim.)'],['Dede','Evlat... bu sefer büyüdü.'],['Dr. Aylin','Bastırdığın kaygılar bunlar, Ali. Bastırınca kaybolmazlar; bir köşede birikirler.'],['Ali','Harika. Çok güzel. Teşekkürler.'],
 ['Dr. Aylin','Zıplarsa düşeceği yer kırmızı yanar: oradan uzaklaş. Dalga yollarsa alçaktan gelene zıpla, yüksekten gelene eğil. Top olursa üstünden atla.'],['Dede','Korkak bezirgân ne kâr eder ne zarar! SALDIR!'],['Dr. Aylin','...Bu sefer tam yerinde oldu.']];
const WIN=[['','Canavar kükrüyor... ama sesi gitgide inceliyor.'],['Kaygı Canavarı','vuuugrr... göö... blop.'],['','Balçık eriyor. Geriye küçük, titrek bir damla kalıyor.'],['Ali','Bu kadar mı? Hepsi bu muydu?'],
 ['Dr. Aylin','Kaygı tamamen yok olmaz Ali. Ama artık küçük ve sen onu tanıyorsun. Yönetebiliyorsun.'],['Dede','Gel buraya evlat! (sarılır) Seninle gurur duyuyorum.'],['Dede','Azimli sıçan... duvarı...'],['Dr. Aylin','...deldi. Evet. Bu sefer anladık.'],
 ['Dede','Bu doktoru sevdim evlat. Her hafta gelsin.'],['Dr. Aylin','Haftaya salı, saat dörtte. İkiniz de.']];
const SUPP=['YKS','Komşular ne der?','Sınav','Görüldü ✓✓','Sivilce','Baban ne der?','Grup sohbeti','Geç kaldım','Para','Ya sonra?','Karne','Herkes bakıyor','Yetersizim','Mezuniyet'];
const TAUNT=['AİLENİ ÜZECEKSİN...','SINIFTA KALACAKSIN...','KİMSE SENİ SEVMEYECEK...','GELECEĞİN YOK...','HERKES SANA GÜLÜYOR...','YETERSİZSİN...'];
const REFR=['Bunun kanıtı ne?','Düşünce, gerçek değildir.','En kötüsü olsa bile baş edersin.','Ya hiç öyle olmazsa?','Bir düşünce sadece bir düşünce.','Sana kim söyledi bunu?'];
const CHEER_D=['Vur evlat!','Azimli sıçan duvarı deler!','Sol tarafı açık!','Kara kaygıya tekme!','Bozkır ruhu, evlat!'];
const CHEER_A=['Nefesini unutma!','Kaçma, yüzleş!','Harika gidiyorsun!','Bar dolunca L!','Yavaş, sakin...'];

function bossReset(p2){B.wounds=[];B.dents=[];Object.assign(B,{k:BK,x:p2?BX2:BX1,y:0,vy:0,w:(p2?150:76)*BK,h:(p2?118:58)*BK,hp:p2?260:110,max:p2?260:110,hpW:p2?260:110,form:'slime',st:'idle',sT:0,flash:0,wob:1,stun:0,roar:0,sq:1,sx:1,r:p2?44:28,ang:0,v:0,pulse:0,grow:1,gone:0,sleep:0,melt:0,lean:0,tx:0,atkI:0,air:0,jt:0,prep:0,rollPh:0,edge:0,target:0,arm:null,smashed:0,roarT:undefined,braveT:0,
 eyes:p2?[[-.42,.62,5],[-.14,.78,7],[.18,.76,6],[.44,.6,4.5],[-.64,.5,3.5],[.66,.48,3.5],[-.32,.92,3.5],[.02,.96,4],[.34,.9,3],[-.56,.74,2.5],[.58,.72,3],[-.02,.62,3],[.82,.34,2.5],[-.82,.36,2.5]]:[[-.3,.55,4],[.08,.62,5],[.36,.45,3.5]],words:THOUGHTS.map(x=>x[1]).concat(p2?['YKS','SINAV','KOMŞULAR','GÖRÜLDÜ']:[])})}
function startF1(){MB.ph='pre';MB.bossOn=1;B.sleep=0;MB.card={t0:MB.t,l:2.8,top:'Ali’nin zihninde büyüyen',name:'KAYGI CANAVARI'};cine(.05);MB.preT=0;MB.phase=1}
function startF2(){MB.ph='pre';MB.preT=0;MB.phase=2;MB.card={t0:MB.t,l:2.8,top:'Bastırılan her şeyden doğan',name:'KAYGI CANAVARI',sub:'— SON FORM —'};cine(.05)}
function startDoc(){MB.ph='docin';MB.docCame=1;MB.doc={x:OFF+66,door:0,on:0,t:0};BSND.ding()}
function bossDead(){cine(.12,1.2,.25);if(A.sup){A.sup=null;A.y=0;A.vy=0;A.inv=.5;setAnim('idle')}if(MB.phase===1){MB.ph='burst';MB.bt=0;MB.bossOn=0;PJ.length=0;RB.length=0;WV.length=0;APJ.length=0;RB.length=0;BSND.heavy();MB.flash=1;MB.flashC='#fff';shake(10);
  for(let i=0;i<14;i++){const a=-Math.PI*(i/13),v=rnd(70,150);CHK.push({x:B.x+Math.cos(a)*10,y:GY-B.h*.5,vx:Math.cos(a)*v,vy:Math.sin(a)*v-20,r:rnd(4,9)*2.2,eye:Math.random()<.6})}ono('PLOOOOP...',B.x,GY-70,'#c9a0ff',14,1.6)}
 else{MB.ph='win';MB.wt=0;MB.bossOn=0;PJ.length=0;RB.length=0;WV.length=0;APJ.length=0;RB.length=0;BSND.roar();shake(12);MB.flash=1;MB.flashC='#fff'}}
function aliDown(){cine(.06,1,.3);A.downT=.001;MB.ph='down';MB.dt=0;st.bossLost=1;PJ.length=0;RB.length=0;BSND.heavy()}

SC.mindboss={enter(o){o=o||{};for(const k in MB)delete MB[k];for(const k in B)delete B[k];GP.length=ONO.length=BBL.length=PJ.length=APJ.length=WV.length=PDL.length=SPK.length=CHK.length=WSP.length=THT.length=0;
  Object.assign(MB,{t:0,ph:'think',sh:0,flash:0,flashC:'#fff',stop:0,cx:280,z:1,wl:AW1[0],wr:AW1[1],dojoA:0,void:1,thI:-1,thT:0,pool:0,bossOn:0,taught:0,tutI:0,tc:0,okT:0,docCame:0,doc:null,dede:null,ann:null,cheerT:5,tauntT:7,hb:0,bpm:78,phase:0,eyesClosed:1,corr:0,god:!!o.god});
  A.meter=0;aliReset(OFF+100);bossReset(0);B.h=0;B.grow=0;B.sleep=1;setHud('');st.anx=Math.max(st.anx||0,60);
  if(o.p2){MB.void=0;MB.dojoA=1;MB.eyesClosed=0;MB.taught=1;MB.docCame=1;MB.doc={x:OFF+66,door:0,on:1};MB.dede={x:OFF+40,k:1};B.h=58*BK;B.grow=1;B.sleep=0;MB.phase=1;MB.ph='burst';MB.bt=0;
   for(let i=0;i<14;i++){const a=-Math.PI*(i/13),v=rnd(40,95);CHK.push({x:B.x+Math.cos(a)*10,y:GY-29,vx:Math.cos(a)*v,vy:Math.sin(a)*v-20,r:rnd(4,9)*2.2,eye:Math.random()<.6})}return}
  if(o.f1){MB.void=0;MB.dojoA=1;MB.eyesClosed=0;MB.taught=1;MB.docCame=1;MB.doc={x:OFF+66,door:0,on:1};MB.dede={x:OFF+40,k:1};B.h=58*BK;B.grow=1;B.sleep=0;startF1();return}
  say([['','Dr. Aylin’in sesi uzaklaşıyor. Oda kararıyor.'],['Dr. Aylin','Gözlerini kapat, Ali. Seni en çok neyin rahatsız ettiğini düşün. Acele etme.'],['Ali','(Beni en çok ne rahatsız ediyor...)']],()=>{MB.thT=1.2})},
 update(dt){if(MB.slowT>0){MB.slowT-=dt;dt*=MB.slowK||.35}MB.t+=dt;MB.sh*=Math.pow(.02,dt);MB.flash=Math.max(0,MB.flash-dt*2.2);
  for(const o of ONO){o.t+=dt;o.y-=8*dt}for(let i=ONO.length-1;i>=0;i--)if(ONO[i].t>ONO[i].l)ONO.splice(i,1);
  for(const b of BBL)b.t+=dt;for(let i=BBL.length-1;i>=0;i--)if(BBL[i].t>BBL[i].l)BBL.splice(i,1);
  for(const s of SPK)s.l-=dt;for(let i=SPK.length-1;i>=0;i--)if(SPK[i].l<=0)SPK.splice(i,1);
  if(MB.ann){MB.ann.t+=dt;if(MB.ann.t>1.4)MB.ann=null}
  if(!(MB.ph==='tut'||MB.ph==='f1'||MB.ph==='f2'))A.af+=dt;if(MB.done){MB.done.t+=dt;if(MB.done.t>.9)MB.done=null}if(A.comboPop>0)A.comboPop=Math.max(0,A.comboPop-dt*4);
  gStep(dt);woundStep(dt);if(B.roar>.97&&MB.bossOn&&MB.t-(MB.rrT||-9)>1){MB.rrT=MB.t;MB.rring={t:0}}if(MB.rring){MB.rring.t+=dt;if(MB.rring.t>.9)MB.rring=null}if(MB.imp>0)MB.imp-=dt;if(MB.rad){MB.rad.t+=dt;if(MB.rad.t>.22)MB.rad=null}B.flash=Math.max(0,B.flash-dt);B.wob+=(1-B.wob)*Math.min(1,dt*4);B.roar=Math.max(0,B.roar-dt*.7);B.hpW+=(B.hp-B.hpW)*Math.min(1,dt*1.5);A.hpD+=(A.hp-A.hpD)*Math.min(1,dt*4);
  // kalp atışı (düşünce sahnesi)
  if(MB.void>0){MB.hb-=dt;if(MB.hb<=0){MB.hb=60/MB.bpm;BSND.beat()}}
  // kamera
  const tz=MB.void>.5?1:MB.phase===2||MB.ph==='burst'&&MB.bt>3.4?.25:.5;MB.z+=(tz-MB.z)*Math.min(1,dt*1.5);if(Math.abs(tz-MB.z)<.002)MB.z=tz;
  let tcx=280;{const hw=160/MB.z;if(MB.void<.5&&MB.wr-MB.wl+28>hw*2)tcx=clamp(A.x*.62+(MB.bossOn?B.x:A.x)*.38,MB.wl-14+hw,MB.wr+14-hw)}MB.cx+=(tcx-MB.cx)*Math.min(1,dt*3);
  MB.zp=(MB.zp||0)*Math.pow(.015,dt);MB.hurtFx=Math.max(0,(MB.hurtFx||0)-dt*1.6);
  {const lbT=(MB.ph==='pre'||MB.ph==='burst'||MB.ph==='win'||MB.ph==='down'||(A.sup&&A.sup.ph!=='fly')||(MB.bossOn&&B.roar>.55))?1:0;MB.lb=(MB.lb||0)+(lbT-(MB.lb||0))*Math.min(1,dt*5)}
  if(MB.doc&&MB.doc.close&&MB.ph!=='docin')MB.doc.door=Math.max(0,MB.doc.door-dt*2);
  if(MB.stop>0){MB.stop-=dt;return}
  const ph=MB.ph;
  if(ph==='think'){if(busy())return;MB.thT-=dt;MB.bpm=Math.min(150,MB.bpm+dt*4);
   if(prs.E){prs.E=0;MB.thT=Math.min(MB.thT,0)}
   for(const T of THT){T.t+=dt;if(Math.random()<dt*3)gAdd(T.x+rnd(-20,20),T.y+10,rnd(-6,6),20,Math.round(rnd(1,3)),GOO[1+((Math.random()*2)|0)],2.5,.5)}
   if(MB.thT<=0&&THT.length<5){const i=THT.length;THT.push({i,x:THPOS[i][0],y:THPOS[i][1],t:0,L:wrapT(THOUGHTS[i][0],i===4?130:96,6),melt:0});MB.thT=2.6;snd(150-i*12,1.2,'sine',.05,90);shake(1.5+i)}
   if(THT.length>=5&&MB.thT<=-1.2){MB.ph='merge';MB.mt=0}
   setHud('<span class="chip">Odaklan · E</span>');return}
  if(ph==='merge'){MB.mt+=dt;setHud('');
   for(const T of THT){T.melt=Math.min(1,MB.mt/2.2);T.t+=dt;if(T.melt<1&&Math.random()<dt*28){const p={x:T.x+rnd(-24,24),y:T.y+rnd(-6,10),vx:rnd(-10,10),vy:rnd(-10,20),s:Math.round(rnd(2,4)),c:GOO[1+((Math.random()*3)|0)],l:3,g:.8};p.tx=B.x+rnd(-14,14)*BK;GP.push(p)}}
   const k=clamp((MB.mt-1)/3,0,1);B.grow=k;B.h=58*BK*ease(k);B.w=lerp(30,76,ease(k))*BK;MB.void=Math.max(0,1-MB.mt/5);
   if(Math.random()<dt*(2+k*5)){ono(['blop','BLOP','blop!','BLOP!'][(Math.random()*4)|0],B.x+rnd(-26,26)*BK,GY-B.h-rnd(4,14),'#a070c8',7+k*5,.8);BSND.blop()}
   if(MB.mt>2.8&&!MB.m1){MB.m1=1;ono('GÖÖÖÖÖÖ...',B.x,GY-B.h-24,'#c9a0ff',13,1.8);snd(90,1.8,'sawtooth',.05,60)}
   if(MB.mt>4.4&&!MB.m2){MB.m2=1;B.roar=1;B.sleep=0;BSND.roar();shake(10);ono('VUUUGRRRRR!!',B.x-10,GY-100,'#ff6a9a',16,1.8);MB.eyesClosed=0}
   if(MB.mt>5.6&&!MB.m3){MB.m3=1;B.sleep=0;MB.ph='wake';MB.wk=0}
   return}
  if(ph==='wake'){MB.dojoA=Math.min(1,MB.dojoA+dt*.9);MB.void=Math.max(0,MB.void-dt);MB.wk+=dt;
   if(MB.wk>1.3&&!MB.w1s){MB.w1s=1;say(WAKE1,()=>{B.roar=1;BSND.roar();shake(12);MB.flash=.3;MB.flashC='#ff3a6a';ono('GRAAAAWWR!',B.x,GY-100,'#ff6a9a',16,1.6);MB.w2go=1;MB.wk2=0})}
   if(MB.w2go&&!MB.w2s){MB.wk2+=dt;if(MB.wk2>1.8){MB.w2s=1;say(WAKE2,()=>{B.sleep=1;MB.ph='dede';MB.dede={x:OFF+40,k:0};BSND.gong()})}}return}
  if(ph==='dede'){MB.dojoA=Math.min(1,MB.dojoA+dt*.8);MB.void=0;const D=MB.dede;if(D.k<1){D.k=Math.min(1,D.k+dt/1.4);if(D.k>=1){shake(4);say(DEDE_RE,()=>{MB.ph='tut';MB.tutI=0;MB.tc=0;MB.okT=0;MB.bossOn=1})}}return}
  if(ph==='tut'){if(busy())return;aliUpd(dt);tutTick(dt);projUpd(dt);if(Math.random()<dt*.8)ono('z',B.x+B.w*.2,GY-B.h-6,'#a070c8',9,1.2);return}
  if(ph==='docin'){const d=MB.doc;d.t+=dt;if(!d.on&&d.t>.2){d.door=Math.min(1,d.door+dt*2)}if(d.t>1&&!d.on){d.on=1}if(d.t>1.6&&!d.said){d.said=1;say(DOC_IN,()=>{MB.ph='tut';MB.okT=0;MB.tc=0;d.close=1;MB.taught=1;A.meter=100})}return}
  if(ph==='talk'){if(MB.doc&&MB.doc.close)MB.doc.door=Math.max(0,MB.doc.door-dt*2);return}
  if(ph==='pre'){if(MB.doc&&MB.doc.close)MB.doc.door=Math.max(0,MB.doc.door-dt*2);if(busy())return;MB.preT+=dt;MB.zp=Math.max(MB.zp||0,.06*Math.min(1,MB.preT/2.4));if(MB.preT>2.9&&!MB.fgo){MB.fgo=1;MB.ann={s:'DÖVÜŞ!',t:0,col:'#ff4a2a'};shake(6)}if(MB.preT>3.4){MB.fgo=0;MB.ph=MB.phase===2?'f2':'f1';MB.bossOn=1;B.st='idle';B.sT=0}return}
  if(ph==='f1'||ph==='f2'){if(busy())return;aliUpd(dt);bossUpd(dt);projUpd(dt);cheer(dt);
   setHud('');return}
  if(ph==='burst'){burstUpd(dt);return}
  if(ph==='down'){MB.dt+=dt;A.downT+=dt;bossIdleAnim(dt);if(MB.dt>2.2&&!MB.ds){MB.ds=1;say([['Dr. Aylin','Kaygı seni yere serdi. Olsun. Yere düşmek, kaybetmek değildir.'],['Dede','Yedi kere düş, sekiz kere kalk! ...Bu Japon atasözü ama olsun, bizimkiler de söylerdi.'],['Ali','(Kalk Ali. Bir daha.)']],()=>{MB.ds=0;const p2=MB.phase===2;aliReset(p2?OFF+70:OFF+100);A.meter=50;bossReset(p2);PDL.length=0;WV.length=0;if(p2){MB.wl=AW2[0];MB.wr=AW2[1]}else{MB.wl=AW1[0];MB.wr=AW1[1]}MB.bossOn=1;p2?startF2():startF1()})}return}
  if(ph==='win'){winUpd(dt);return}},
 draw(){const t=MB.t;c.save();const sx=(Math.random()-.5)*MB.sh,sy=(Math.random()-.5)*MB.sh;c.translate(sx,sy);
  // arka plan
  if(MB.dojoA>0){c.globalAlpha=MB.dojoA;dojoBack(t,MB.cx,MB.z,MB.phase===2||MB.ph==='burst'&&MB.bt>3?Math.min(1,(MB.bt||9)/6):0);c.globalAlpha=1}
  if(MB.void>0){c.globalAlpha=MB.void;R(0,0,W,H,'#07040c');for(let i=0;i<40;i++){const x=(i*83+t*4*(1+i%3))%W,y=(i*47+Math.sin(t*.5+i)*10)%H;c.globalAlpha=MB.void*(.15+.1*Math.sin(t*2+i));R(x,y,1,1,'#6a4a8a')}c.globalAlpha=1}
  // dünya dönüşümü
  const Z=MB.z*(1+(MB.zp||0)),CXR=Math.round(MB.cx*4*Z)/(4*Z);c.save();c.translate(160,GY+2);c.scale(Z,Z);c.translate(-CXR,-GY);
  if(MB.dojoA>0){c.globalAlpha=MB.dojoA;dojoWorld(t);dojoFloor(t,MB.cx-200/Z,MB.cx+200/Z);pillar(MB.wl-6,t);pillar(MB.wr+6,t);c.globalAlpha=1}else{R(MB.cx-260/Z,GY,520/Z,60/Z,'#0e0814');R(MB.cx-260/Z,GY,520/Z,1,'rgba(160,110,220,.3)')}
  if(MB.phase===2||MB.ph==='burst')drawCorruption(t);
  for(const p of PDL){c.globalAlpha=Math.min(1,p.l);c.fillStyle=GOO[1];c.beginPath();c.ellipse(p.x,GY+1,p.w/2,2.2,0,0,7);c.fill();R(p.x-p.w*.3,GY,2,1,GOO[3])}c.globalAlpha=1;
  // gölgeler
  c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(A.x,GY+1,9*(1+A.y/120),2,0,0,7);c.fill();
  if(MB.bossOn&&B.y<-4){const k=clamp(1+B.y/200,.3,1);c.beginPath();c.ellipse(B.x,GY+1,B.w*.5*(1.3-k*.3),4,0,0,7);c.fill()}
  drawWarn(t);
  // dede + doktor
  drawSidekicks(t);
  // boss
  drawBoss(t);
  for(const ch of CHK){circ(ch.x,ch.y,ch.r+1,'#05020a');circ(ch.x,ch.y,ch.r,GOO[2]);R(ch.x-ch.r*.4,ch.y-ch.r*.5,2,1,GOO[4]);if(ch.eye&&(MB.bt>1.8)){circ(ch.x,ch.y,2.2,'#ffd23a');circ(ch.x+1,ch.y,1,'#3a0010')}}
  for(const w of WSP){const a=Math.min(1,w.t/.3);c.globalAlpha=a;for(let k=0;k<5;k++){const tx=w.x-w.vx*.02*k,ty=w.y-w.vy*.02*k;circ(tx,ty,4-k*.6,k?GOO[1]:'#0e0614')}txt(w.s,w.x,w.y-9,'#e8c8ff',6,'center',700);c.globalAlpha=1}
  for(const T of THT)drawCloud(T,t);
  // mermiler
  for(const p of PJ){circ(p.x,p.y,p.r+1,'#05020a');circ(p.x,p.y,p.r,GOO[2]);R(p.x-p.r*.4,p.y-p.r*.5,2,1,GOO[4])}
  for(const b of RB){const sp=Math.hypot(b.vx,b.vy)||1,ux=b.vx/sp,uy=b.vy/sp,ap=Math.min(1,b.t/.08);
   c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.26*ap;c.fillStyle='#ff3a8a';c.beginPath();c.arc(b.x,b.y,b.r*2.2,0,7);c.fill();
   c.globalAlpha=.32*ap;c.strokeStyle='#ff6a9a';c.lineWidth=b.r*1.1;c.lineCap='round';c.beginPath();c.moveTo(b.x,b.y);c.lineTo(b.x-ux*b.r*5,b.y-uy*b.r*5);c.stroke();c.restore();
   for(let k=0;k<4;k++){const an=b.a+k*1.5708;poly([[b.x+Math.cos(an-.55)*b.r*.8,b.y+Math.sin(an-.55)*b.r*.8],[b.x+Math.cos(an)*b.r*1.9,b.y+Math.sin(an)*b.r*1.9],[b.x+Math.cos(an+.55)*b.r*.8,b.y+Math.sin(an+.55)*b.r*.8]],'#ffd23a')}
   circ(b.x,b.y,b.r+1.5,'#05020a');circ(b.x,b.y,b.r,'#b02a50');circ(b.x,b.y,b.r*.72,'#ffd23a');
   const lx=clamp(A.x-b.x,-1,1)*b.r*.2;c.fillStyle='#1a0810';c.fillRect(b.x+lx-b.r*.14,b.y-b.r*.55,b.r*.28,b.r*1.1);circ(b.x-b.r*.3,b.y-b.r*.35,b.r*.16,'#fff')}
  for(const w of WV)drawWave(w,t);
  if(MB.ph!=='think'||true)drawAliF(t);
  for(const p of APJ){const r=8+Math.sin(p.t*30)*1.5;c.fillStyle='rgba(255,111,168,.35)';c.beginPath();c.ellipse(p.x-Math.sign(p.v)*7,p.y,r*1.5,r,0,0,7);c.fill();c.fillStyle='#ff6fa8';c.beginPath();c.arc(p.x,p.y,r*.75,0,7);c.fill();heart(p.x,p.y,2,'#fff')}
  for(const s of SPK)hitSpark(s.x,s.y,s.s*(1+(1-s.l/.28)*.6)/Math.sqrt(MB.z),s.k,s.col);
  gDraw();
  for(const o of ONO){const k=o.t/o.l,sc=(o.t<.12?1.8-o.t/.12*.8:1)/Math.pow(MB.z,.8);c.save();c.translate(o.x+Math.sin(o.t*20)*(o.t<.3?1.5:0),o.y);c.rotate(o.r);c.scale(sc,sc);c.globalAlpha=k>.75?(1-k)/.25:1;fgOutline(o.s,0,0,o.col,o.size);c.restore()}c.globalAlpha=1;
  c.restore();
  // ekran uzayı: konuşma balonları
  const toS=(x,y)=>[(x-MB.cx)*Z+160,(y-GY)*Z+GY+2];
  for(const b of BBL){let wx,wy,col='#fff';if(b.who==='dede'&&MB.dede){wx=MB.dede.x;wy=GY-(MB.phase>=1&&MB.ph!=='tut'?52:68);col='#fffbe8'}else if(b.who==='doc'&&MB.doc&&MB.doc.on){wx=MB.doc.x;wy=GY-(MB.phase>=1&&MB.ph!=='tut'?42:54)-(BBL.some(o=>o.who==='dede')?16:0);col='#e8fff6'}else if(b.who==='ali'){wx=A.x;wy=GY+A.y-(MB.z<1?62:58);col='#eef4ff'}else if(b.who==='boss'){wx=B.x;wy=GY+B.y-B.h*(B.sq||1)-14;col='#2a1438'}else continue;
   const[x,y]=toS(wx,wy);if(b.who==='boss'){c.font='700 7px "Pixelify Sans",monospace';const w=c.measureText(b.s).width+12,bx=clamp(x-w/2,3,W-w-3);R(bx-1,y-9,w+2,14,'#c9a0ff');R(bx,y-8,w,12,'#1c0d28');txt(b.s,bx+w/2,y-2,'#e8c8ff',7)}else bubbleM(x,y,b.s,col,1)}
  cineFx(t);
  if(MB.rring&&MB.bossOn){const Zr=MB.z*(1+(MB.zp||0)),rx=(B.x-MB.cx)*Zr+160,ry=(GY+B.y-B.h*(B._sq||1)*.3-GY)*Zr+GY+2,k=MB.rring.t/.9;c.save();for(let i=0;i<3;i++){const kk=k-i*.12;if(kk<=0||kk>1)continue;const rr=20+kk*260;c.globalAlpha=(1-kk)*.7;c.strokeStyle=i%2?'#ff6ab0':'#e8d8ff';c.lineWidth=3-i;c.beginPath();c.ellipse(rx,ry,rr,rr*.62,0,0,7);c.stroke()}c.globalAlpha=(1-k)*.35;const vg=c.createRadialGradient(160,90,60,160,90,200);vg.addColorStop(0,'rgba(20,0,30,0)');vg.addColorStop(1,'rgba(20,0,30,1)');c.fillStyle=vg;c.fillRect(0,0,W,H);c.restore();c.globalAlpha=1;c.lineWidth=1}
  if(MB.rad){const r=MB.rad,k=r.t/.22,n=r.big?28:16;c.save();c.strokeStyle='#fff';for(let i=0;i<n;i++){const a=i/n*6.283+(i*1.7)%0.4,r0=(r.big?30:22)+k*40,r1=r0+(r.big?160:70)*(1-k*.5);c.globalAlpha=(1-k)*(i%2?.5:.85);c.lineWidth=i%3?1:2;c.beginPath();c.moveTo(r.x+Math.cos(a)*r0,r.y+Math.sin(a)*r0);c.lineTo(r.x+Math.cos(a)*r1,r.y+Math.sin(a)*r1);c.stroke()}c.restore();c.globalAlpha=1;c.lineWidth=1}
  if(MB.imp>0){c.save();c.globalCompositeOperation='difference';c.fillStyle='#fff';c.fillRect(0,0,W,H);c.restore();if(MB.imp<.035){c.fillStyle='rgba(0,0,0,.25)';c.fillRect(0,0,W,H)}}
  if(MB.flash>0){c.fillStyle=MB.flashC;c.globalAlpha=Math.min(1,MB.flash)*.6;c.fillRect(0,0,W,H);c.globalAlpha=1}
  hudB(t);
  c.restore()}};

function drawSidekicks(t){const inFight=MB.phase>=1&&MB.ph!=='tut'&&MB.ph!=='docin';
 const D=MB.dede;if(D){const k=D.k,e=1-Math.pow(1-k,3),y=GY-(1-e)*150+(k>=1?Math.sin(t*1.6)*1.2:0);
  if(k<1){const g=c.createLinearGradient(D.x-16,0,D.x+16,0);g.addColorStop(0,'rgba(255,240,200,0)');g.addColorStop(.5,'rgba(255,246,210,.55)');g.addColorStop(1,'rgba(255,240,200,0)');c.fillStyle=g;c.fillRect(D.x-16,-200,32,GY+200)}
  const s=inFight?1.4:2;c.save();c.translate(D.x,inFight?GY-4:y);c.scale(s,s);drawUsta(0,0,{dir:1,t,stroke:Math.sin(t*.9)>.5});c.restore()}
 const d=MB.doc;if(d){if(d.door>0){const dx=d.x+14,dw=22*d.door;R(dx-dw/2-2,GY-46,dw+4,46,'#c8d8d8');R(dx-dw/2,GY-44,dw,44,'#f4fbfb');R(dx-dw/2+2,GY-40,Math.max(0,dw-4),14,'#e0eeee');if(dw>14){R(dx-6,GY-54,12,7,'#2a6a5a');txt('3',dx,GY-50.5,'#fff',5)}c.globalAlpha=.3;R(dx-dw/2-6,GY-48,dw+12,48,'#fff');c.globalAlpha=1}
  if(d.on){const s=inFight?1.4:2,ws=ALI_EXT_API&&ALI_EXT_API.drawDoc;c.save();c.translate(d.x,inFight?GY-4:GY);c.scale(s,s);if(ws)ws(0,0,1,t,0,{});c.restore()}}}
function drawCorruption(t){const k=MB.phase===2?1:clamp(((MB.bt||0)-3)/3,0,1);if(k<=0)return;c.globalAlpha=k;
 for(let i=0;i<22;i++){const x=MB.wl-40+i*((MB.wr-MB.wl+80)/21),len=10+((i*37)%30)+Math.sin(t+i)*4;R(x-2,GY-190,4,len+40,'#0b0510');circ(x,GY-150+len,3,'#0b0510');const dp=(t*.5+i*.13)%1;circ(x,GY-150+len+dp*150,1.5,GOO[1])}
 c.globalAlpha=1}
function drawWave(w,t){const a=Math.min(1,w.l),d=w.dir,x=w.x,S=1/Math.sqrt(MB.z||1),tlen=L=>Math.min(L*S,Math.abs(w.x-(w.x0??w.x)));c.globalAlpha=a;
 if(w.k==='shock'){const tl=tlen(80);c.save();c.globalCompositeOperation='lighter';let g=c.createLinearGradient(x-d*tl,0,x,0);g.addColorStop(0,'rgba(255,90,160,0)');g.addColorStop(1,'rgba(255,110,180,.55)');c.fillStyle=g;c.fillRect(Math.min(x,x-d*tl),GY-2,tl,3);
   g=c.createRadialGradient(x,GY-6,1,x,GY-6,20*S);g.addColorStop(0,'rgba(255,120,190,.5)');g.addColorStop(1,'rgba(255,80,160,0)');c.fillStyle=g;c.fillRect(x-20*S,GY-26*S,40*S,30*S);c.restore();
  for(let k=0;k<4;k++){const xx=x-d*k*6,hh=(21-k*4)*(.85+.15*Math.sin(t*40+k));c.fillStyle='#05020a';c.beginPath();c.moveTo(xx-5,GY);c.lineTo(xx+d,GY-hh-1);c.lineTo(xx+5,GY);c.fill();c.fillStyle=k?GOO[2]:GOO[3];c.beginPath();c.moveTo(xx-4,GY);c.lineTo(xx+d,GY-hh);c.lineTo(xx+4,GY);c.fill()}
  R(Math.round(x+d)-1,GY-22,2,2,'#ffd0ea')}
 else if(w.k==='low'){const Hh=28,tl=tlen(150);c.save();c.globalCompositeOperation='lighter';
  let g=c.createLinearGradient(x-d*tl,0,x,0);g.addColorStop(0,'rgba(140,70,255,0)');g.addColorStop(1,'rgba(180,120,255,.6)');c.fillStyle=g;c.fillRect(Math.min(x,x-d*tl),GY-4,tl,5);
  g=c.createRadialGradient(x-d*4,GY-12,2,x-d*4,GY-12,34*S);g.addColorStop(0,'rgba(170,110,255,.55)');g.addColorStop(1,'rgba(120,60,220,0)');c.fillStyle=g;c.fillRect(x-38*S,GY-48*S,76*S,52*S);
  {const ch=90*S,cg=c.createLinearGradient(0,GY-ch,0,GY);cg.addColorStop(0,'rgba(190,140,255,0)');cg.addColorStop(1,'rgba(200,150,255,.35)');c.fillStyle=cg;c.fillRect(x-d*6-4*S,GY-ch,8*S,ch);c.fillStyle='rgba(255,240,255,.35)';c.fillRect(Math.round(x-d*4),GY-ch*.8,1,ch*.8)}
  g=c.createLinearGradient(0,GY-Hh,0,GY);g.addColorStop(0,'rgba(240,215,255,.95)');g.addColorStop(1,'rgba(120,60,220,.25)');c.fillStyle=g;c.beginPath();c.moveTo(x-d*18,GY);c.quadraticCurveTo(x-d*9,GY-Hh*.98,x+d*3,GY-Hh*.15);c.lineTo(x+d*6,GY);c.closePath();c.fill();
  c.strokeStyle='#ffffff';c.lineWidth=1.3;c.beginPath();c.moveTo(x-d*15,GY-Hh*.45);c.quadraticCurveTo(x-d*7,GY-Hh*1.04,x+d*4,GY-Hh*.12);c.stroke();c.lineWidth=1;
  for(let i=0;i<6;i++){const yy=GY-((t*70+i*11)%Hh),xx=x-d*(5+((i*7+t*40)%14));c.fillStyle='#efe0ff';c.fillRect(Math.round(xx),Math.round(yy),1,3)}c.restore()}
 else if(w.k==='high'){const y=GY-45,tl=tlen(120);c.save();c.globalCompositeOperation='lighter';
  let g=c.createLinearGradient(x-d*tl,0,x,0);g.addColorStop(0,'rgba(255,120,200,0)');g.addColorStop(1,'rgba(255,150,225,.55)');c.fillStyle=g;
  for(let k=-1;k<=1;k++){const o=Math.sin(t*22+k*2)*2;c.beginPath();c.moveTo(x-d*tl,y+k*7+o);c.quadraticCurveTo(x-d*tl*.45,y+k*10,x,y+k*3);c.lineTo(x,y+k*3+2);c.quadraticCurveTo(x-d*tl*.45,y+k*10+2,x-d*tl,y+k*7+o+2);c.fill()}
  g=c.createRadialGradient(x,y,2,x,y,30*S);g.addColorStop(0,'rgba(220,150,255,.6)');g.addColorStop(1,'rgba(160,80,255,0)');c.fillStyle=g;c.fillRect(x-30*S,y-32*S,60*S,64*S);
  g=c.createRadialGradient(x+d*3,y,1,x,y,15);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(1,'rgba(180,100,255,0)');c.fillStyle=g;c.beginPath();c.ellipse(x,y,10,17,0,0,7);c.fill();
  c.strokeStyle='#ffffff';c.lineWidth=1.5;c.beginPath();c.ellipse(x,y,9,17,0,d>0?-1.3:1.84,d>0?1.3:4.44);c.stroke();c.lineWidth=1;c.restore();
  txt('KAYGI',x-d*24,y-1,'rgba(255,232,250,.9)',5,'center',700)}
 else if(w.k==='calm'){const al=Math.min(1,w.l/1.2);c.globalAlpha=al*.8;const g=c.createLinearGradient(w.x-w.dir*30,0,w.x,0);g.addColorStop(0,'rgba(159,216,255,0)');g.addColorStop(1,'rgba(200,240,255,.9)');c.fillStyle=g;c.fillRect(Math.min(w.x,w.x-w.dir*30),GY-80,30,80);R(w.x-1,GY-80,2,80,'#fff')}
 c.globalAlpha=1}
function projUpd(dt){
 for(const b of RB){b.t+=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.a+=dt*9;
  if(Math.random()<.3)gAdd(b.x,b.y,-b.vx*.1,-b.vy*.1,2,Math.random()<.5?'#ff5a9a':'#ffd23a',.35,0);
  const top=GY+A.y-aliH(),bot=GY+A.y;
  if(Math.abs(b.x-A.x)<b.r+6&&b.y>top-b.r&&b.y<bot+b.r){b.dead=1;hurtA(9,b.x);gBurst(b.x,b.y,6,70)}
  else if(!b.nm&&Math.abs(b.x-A.x)<b.r+24&&b.y>top-24&&b.y<bot+6&&!A.hurtT){b.nm=1;if(MB.t-(MB.nmT??-9)>2.2){MB.nmT=MB.t;cine(.03,.2,.3)}}
  if(b.y>=GY){b.dead=1;gBurst(b.x,GY-2,5,60)}
  if(b.t>7||b.x<MB.wl-300||b.x>MB.wr+300||b.y<GY-1600)b.dead=1}
 for(let i=RB.length-1;i>=0;i--)if(RB[i].dead)RB.splice(i,1);
 for(const p of APJ){p.x+=p.v*dt;p.t+=dt;if(Math.random()<.5)gAdd(p.x-Math.sign(p.v)*6,p.y+rnd(-4,4),-p.v*.2,rnd(-10,10),2,Math.random()<.5?'#ff9ac0':'#fff',.3,0);
  for(const q of PJ)if(Math.hypot(q.x-p.x,q.y-p.y)<q.r+8){q.dead=1;gBurst(q.x,q.y,5,60);BSND.blop()}for(const q of RB)if(Math.hypot(q.x-p.x,q.y-p.y)<q.r+8){q.dead=1;gBurst(q.x,q.y,4,60)}
  if(MB.bossOn&&!p.hit){const bb=bossBox();if(bb&&p.x>bb.x0&&p.x<bb.x1&&p.y>bb.y0-4){p.hit=1;dmgBoss(10,p.x,p.y,'hado');hearts(FXS,(p.x-MB.cx)*MB.z+160,(p.y-GY)*MB.z+GY,5)}
   else if(B.form==='ball'&&Math.abs(p.x-B.x)<B.r+6){p.hit=1;BSND.tink();spark(p.x,p.y,6,'#fff')}}
  if(p.x<MB.wl-20||p.x>MB.wr+20)p.hit=1}
 for(let i=APJ.length-1;i>=0;i--)if(APJ[i].hit)APJ.splice(i,1);
 for(const p of PJ){p.vy+=420*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
  const top=GY+A.y-aliH();if(Math.abs(p.x-A.x)<p.r+7&&p.y>top-p.r&&p.y<GY+A.y+2){p.dead=1;hurtA(10,p.x);gBurst(p.x,p.y,6,60)}
  if(p.y>=GY){p.dead=1;gBurst(p.x,GY,6,50);BSND.blop();PDL.push({x:p.x,w:16+p.r*2,l:4})}}
 for(let i=PJ.length-1;i>=0;i--)if(PJ[i].dead)PJ.splice(i,1);
 for(const p of PDL)p.l-=dt;for(let i=PDL.length-1;i>=0;i--)if(PDL[i].l<=0)PDL.splice(i,1);
 if(A.y>=0)for(const p of PDL)if(Math.abs(A.x-p.x)<p.w/2)A.slow=.12;
 for(const w of WV){const wpx=w.x;w.x+=w.dir*w.v*dt;if(!w.tut&&!w.nm&&(w.k==='low'||w.k==='high')&&Math.sign(w.x-A.x)!==Math.sign(wpx-A.x)&&!A.hurtT&&!A.downT){w.nm=1;if(MB.t-(MB.nmT??-9)>2.5){MB.nmT=MB.t;cine(.03,.22,.3)}}w.l-=dt;w.t=(w.t||0)+dt;if(w.x0==null)w.x0=w.x;
  if(w.k==='shock'||w.k==='low'){const hh=w.k==='shock'?14:18;if(Math.abs(A.x-w.x)<9&&A.y>-hh){hurtA(w.k==='shock'?14:12,w.x-w.dir*10)}if(Math.random()<.7)gAdd(w.x,GY-rnd(0,10),rnd(-20,20)-w.dir*30,-rnd(20,70),Math.round(rnd(1,2)),w.k==='low'?(Math.random()<.5?'#d8b8ff':'#8a5ae0'):GOO[2],.6)}
  else if(w.k==='high'){const top=GY+A.y-aliH(),bot=GY+A.y;if(Math.abs(A.x-w.x)<8&&top<GY-28&&bot>GY-62){if(w.tut){if(!w.warned){w.warned=1;bub('dede','Eğilen baş kesilmez dedik! S!',1.8);w.l=0}}else hurtA(12,w.x-w.dir*10)}
   if(w.tut&&!w.passed&&((w.dir<0&&w.x<A.x-8)||(w.dir>0&&w.x>A.x+8))){w.passed=1;if(A.duck)tutEv('duck')}}
  else if(w.k==='calm'&&!w.hit&&MB.bossOn){const bb=bossBox();const bx=B.form==='ball'?B.x:null;if((bb&&w.x>bb.x0&&w.x<bb.x1)||(bx!=null&&Math.abs(w.x-bx)<B.r)){w.hit=1;calmHit()}}
  if(w.x<MB.wl-30||w.x>MB.wr+30)w.l=0}
 for(let i=WV.length-1;i>=0;i--)if(WV[i].l<=0)WV.splice(i,1)}
function calmHit(){if(MB.ph==='tut'){B.flash=.2;spark(B.x,GY-B.h*.5,12,'#bfe8ff');return}
 const wasBall=B.form==='ball';if(wasBall){B.form='slime';B.st='rec';B.sT=0;B.sq=1;ono('TOP DAĞILDI!',B.x,GY-70,'#bfe8ff',10,1.2)}
 B.stun=1.8;B.st='stun';B.sT=0;B.hp=Math.max(0,B.hp-30);cine(.09,.45,.3);B.flash=.3;A.meter=Math.min(100,A.meter+0);spark(B.x,GY-B.h*.5,14,'#bfe8ff');gBurst(B.x,GY-B.h*.5,14,110);BSND.heavy();shake(6);
 ono('SAKİNLİK!',B.x,GY-B.h-10,'#bfe8ff',12,1.2);bub('boss','göö...?',1.4);if(B.hp<=0)bossDead()}
function cheer(dt){MB.cheerT-=dt;if(MB.cheerT<=0){MB.cheerT=rnd(4,6.5);if(Math.random()<.5)bub('dede',CHEER_D[(Math.random()*CHEER_D.length)|0],2);else bub('doc',CHEER_A[(Math.random()*CHEER_A.length)|0],2)}
 MB.tauntT-=dt;if(MB.tauntT<=0&&B.st==='idle'){MB.tauntT=rnd(7,10);const i=(Math.random()*TAUNT.length)|0;bub('boss',TAUNT[i],2.2);MB.refr=REFR[i%REFR.length];MB.refT=1.3}
 if(MB.refT>0){MB.refT-=dt;if(MB.refT<=0)bub('doc',MB.refr,2.2)}}
function bossIdleAnim(dt){B.sT+=dt}
// ---------- boss yapay zekası ----------
const PAT2=['spiral','jump','smash','waves','spit','roll','spiral','smash','jump','spit','roll','waves'];
function bossUpd(dt){B.sT+=dt;if(B.stun>0)B.stun-=dt;const p2=MB.phase===2,dx=A.x-B.x,adx=Math.abs(dx);
 // temas hasarı
 if(B.st==='stun'){B.sq=1;if(B.stun<=0){B.st='idle';B.sT=0}return}
 if(B.braveT>0){B.braveT-=dt;if(B.braveT<=0)bub('ali',ALI_BRAVE[(MB.bi=(MB.bi||0)+1)%ALI_BRAVE.length],2)}
 if(B.st==='idle'){B.roarT=(B.roarT??rnd(4,6))-dt;if(B.roarT<=0){B.roarT=rnd(8,12);B.roar=1;BSND.roar();shake(7);cine(.06);ono(p2?'GRAAAAAWWR!':'GRAAWR!',B.x,GY-B.h-24,'#ff6a9a',p2?16:13,1.2);B.braveT=1.1}
  B.sq=1+Math.sin(MB.t*3)*.03;B.sx=1;const want=B.w*.66+34;if(adx>want)B.x+=Math.sign(dx)*(p2?60:40)*dt;B.x=clamp(B.x,MB.wl+B.w*.45,MB.wr-B.w*.45);
  const gap=p2?Math.max(.95,1.75-(1-B.hp/B.max)*.8):2.0;
  if(B.sT>gap){B.sT=0;if(!p2){B.st=adx<B.w*.66+70&&Math.random()<.65?'slam':'spit'}else{B.st=PAT2[B.atkI%PAT2.length];B.atkI++}B.prep=0;if(B.st==='roll'){B.edge=A.x<(MB.wl+MB.wr)/2?MB.wr-B.r-6:MB.wl+B.r+6;B.rollPh=0}}
  return}
 if(B.st==='rec'){B.sq=.85+Math.sin(B.sT*10)*.05;if(B.sT>(p2?1.1:.9)){B.st='idle';B.sT=0;B.sq=1}return}
 if(B.st==='spit'){const n=p2?10:3;B.sq=B.sT<.7?1+B.sT*.25:1;if(B.sT>.7&&!B.prep){B.prep=1;ono('HÖÖRK',B.x,GY-B.h-12,'#a070c8',9,.8)}
  for(let i=0;i<n;i++){const ft=.75+i*(p2?.1:.18);if(B.sT>=ft&&B.sT-dt<ft){const T=1.15,sd=i%2?1:-1,tx=p2?(i%3===0?A.x+rnd(-20,20):B.x+sd*(B.w*.5+40+((i*137)%480))):A.x+rnd(-26,26),sx=B.x,sy=GY-B.h*.9;PJ.push({x:sx,y:sy,vx:(tx-sx)/T,vy:-(.5*420*T)+(GY-sy)/T,r:p2?8:6});BSND.goo()}}
  if(B.sT>.75+n*(p2?.1:.18)+.6){B.st='idle';B.sT=0}return}
 if(B.st==='slam'){const sd=B.arm?B.arm.s:(Math.sign(dx)||1);if(!B.arm)B.arm={s:sd,mode:'reach',k:0,tx:0,ty:GY-12};const Aa=B.arm;Aa.tx=B.x+sd*(B.w*.66+40);
  if(B.sT<.45){B.sq=1+B.sT*.3;B.lean=-sd*B.sT;Aa.k=0}
  else if(B.sT<.8){B.sq=.9;B.lean=sd*.8;Aa.k=Math.min(1,(B.sT-.45)/.12);B.x+=sd*110*dt;
   if(!B.prep&&Aa.k>=1){B.prep=1;BSND.heavy();shake(6);ono('ŞLOMP!',Aa.tx,GY-30,'#c9a0ff',11,.8);gBurst(Aa.tx,GY,8,90)}
   if(Aa.k>=1&&(sd>0?A.x<Aa.tx+8&&A.x>B.x:A.x>Aa.tx-8&&A.x<B.x)&&A.y>-30)hurtA(16,B.x)}
  else{B.lean*=.9;B.sq=.95;Aa.k=Math.max(0,1-(B.sT-.8)/.4);if(B.sT>1.6){B.st='idle';B.sT=0;B.lean=0;B.sq=1;B.arm=null}}B.x=clamp(B.x,MB.wl+B.w*.45,MB.wr-B.w*.45);return}
 if(B.st==='smash'){const sd=B.arm?B.arm.s:(Math.sign(dx)||1),reach=B.w*.5+170;if(!B.arm)B.arm={s:sd,mode:'raise',k:0,tx:A.x,ty:GY-4};const Aa=B.arm;
  if(B.sT<.85){Aa.mode='raise';Aa.k=Math.min(1,B.sT/.6);if(B.sT<.7)Aa.tx=clamp(A.x,B.x+(sd>0?B.w*.3:-reach),B.x+(sd>0?reach:-B.w*.3));if(!B.prep){B.prep=1;bub('boss','GÖÖÖRRR...',1)}}
  else if(B.sT<1){Aa.mode='smash';Aa.k=Math.min(1,(B.sT-.85)/.12)}
  else{Aa.mode='smash';Aa.k=1;if(!B.smashed){B.smashed=1;BSND.land();shake(11);cine(.05);ono('KÜT!',Aa.tx,GY-34,'#ff6a9a',15,.9);gBurst(Aa.tx,GY,14,140);if(Math.abs(A.x-Aa.tx)<(p2?46:34)&&A.y>-22)hurtA(18,Aa.tx);
    WV.push({k:'shock',x:Aa.tx-12,dir:-1,v:160,l:1.1},{k:'shock',x:Aa.tx+12,dir:1,v:160,l:1.1})}
   if(B.sT>1.7){B.st='idle';B.sT=0;B.arm=null;B.smashed=0}}return}
 // ---- faz 2
 if(B.st==='jump'){if(B.sT<.7){B.sq=1-B.sT*.4;B.sx=1+B.sT*.2;if(!B.prep){B.prep=1;bub('boss','GÖÖÖ...',1)}}
  else{if(!B.air){B.air=1;B.jt=0;B.jx0=B.x;B.sq=1.1;B.sx=.9;BSND.whoosh();ono('VUUP!',B.x,GY-B.h-10,'#c9a0ff',10,.8)}
   B.jt+=dt/1.15;if(B.jt<.72)B.tx=clamp(A.x,MB.wl+B.w*.45,MB.wr-B.w*.45);B.x=lerp(B.jx0,B.tx,ease(Math.min(1,B.jt*1.25)));B.y=-Math.sin(Math.PI*Math.min(1,B.jt))*520;
   {const vv=Math.cos(Math.PI*Math.min(1,B.jt)),st2=.12+.26*Math.abs(vv);B.sq=1+st2;B.sx=1-st2*.75;B.drop=B.jt>.45?Math.min(1,(B.jt-.45)/.3):0}
   if(B.jt>=1){B.y=0;B.air=0;B.drop=0;B._sq=.62;B._sx=1.32;B.st='rec';B.sT=0;B.sq=.7;B.sx=1.2;BSND.land();shake(14);cine(.08,.18,.4);MB.flash=.2;MB.flashC='#c9a0ff';ono('GÜMMM!',B.x,GY-40,'#ff6a9a',16,1);gBurst(B.x-B.w*.4,GY,10,140);gBurst(B.x+B.w*.4,GY,10,140);
    if(Math.abs(A.x-B.x)<B.w*.45&&A.y>-40)hurtA(22,B.x);WV.push({k:'shock',x:B.x-B.w*.45,dir:-1,v:175,l:.32},{k:'shock',x:B.x+B.w*.45,dir:1,v:175,l:.32})}}return}
 if(B.st==='spiral'){const ex=B.x,ey=GY+B.y-B.h*.45,CH=1.25,V=8,IV=.2,N=18;
  if(B.sT<CH){const k=B.sT/CH;B.sq=1-k*.08;B.sx=1+k*.05;B.roar=Math.max(B.roar||0,k*.6);
   if(!B.prep){B.prep=1;B.spO=Math.random()*6.283;BSND.roar();bub('boss','GÖZLERİM HER YERDE...',1.6);cine(.05,.35,.35);shake(5);ono('◎ 360° ◎',ex,ey-B.h*.62,'#ff6a9a',14,1.2)}
   if(Math.random()<dt*45){const an=Math.random()*6.283,rr=rnd(B.w*.6,B.w*1.1);gAdd(ex+Math.cos(an)*rr,ey+Math.sin(an)*rr,-Math.cos(an)*rr*1.6,-Math.sin(an)*rr*1.6,3,Math.random()<.5?'#ff5a9a':'#ffd23a',.6,0)}
   B.spinA=(B.spinA||0)+dt*(2+k*10)}
  else{const vt=B.sT-CH;B.spinA=(B.spinA||0)+dt*12;
   for(let v=0;v<V;v++){const ft=v*IV;if(vt>=ft&&vt-dt<ft){const half=v>=V/2,rot=B.spO+(half?-1:1)*v*.17+(half?Math.PI/N:0),sp=205;
     for(let i=0;i<N;i++){const an=rot+i*6.283/N;RB.push({x:ex+Math.cos(an)*B.w*.3,y:ey+Math.sin(an)*B.h*.3,vx:Math.cos(an)*sp,vy:Math.sin(an)*sp,r:9,t:0,a:an})}
     B.roar=1;B.sq=1.08;shake(v===0?12:4);snd(180+v*40,.25,'sawtooth',.05,90);gBurst(ex,ey,10,160);
     if(v===0){cine(.1,.3,.3);cineHit(ex,ey,true);ono('PFAAAŞ!',ex,ey-B.h*.55,'#ffd23a',16,.9)}}}
   B.sq+=(1-B.sq)*Math.min(1,dt*6);B.sx=1;
   if(vt>V*IV+.9){B.st='rec';B.sT=0;B.sq=1}}return}
 if(B.st==='waves'){const pts=[.8,1.7,2.6];B.sq=1+Math.max(0,Math.sin(B.sT*7))*.06;
  for(let i=0;i<3;i++)if(B.sT>=pts[i]&&B.sT-dt<pts[i]){const k=(i+(B.atkI%2))%2?'high':'low';WV.push({k,x:B.x-B.w*.45,dir:-1,v:150,l:5},{k,x:B.x+B.w*.45,dir:1,v:150,l:5});B.sq=1.12;shake(4);cine(.02);gBurst(B.x-B.w*.45,GY,8,120);gBurst(B.x+B.w*.45,GY,8,120);snd(k==='high'?260:120,.4,'sine',.07,k==='high'?520:60);ono(k==='high'?'VUUUM ↑':'VUUUM ↓',B.x,GY-B.h-8,'#c9a0ff',9,.7)}
  if(B.sT>3.4){B.st='idle';B.sT=0}return}
 if(B.st==='roll'){const r=B.r;
  if(B.rollPh===0){B.sq=Math.max(.35,1-B.sT*1.3);if(B.sT>.5){B.form='ball';B.rollPh=1;B.sT=0;ono('BLOP!',B.x,GY-30,'#c9a0ff',10,.6);BSND.blop()}return}
  const goTo=(tx,v)=>{const d=tx-B.x;const s=Math.sign(d)*Math.min(Math.abs(d),v*dt);B.x+=s;B.ang+=s/r;B.v=s/dt;if(Math.random()<.5)gAdd(B.x-Math.sign(d)*r,GY-2,-Math.sign(d)*rnd(20,60),-rnd(10,40),2,GOO[2],.5);return Math.abs(d)<1};
  B.y=-Math.abs(Math.sin(B.ang*.5))*3;
  // temas
  const by=GY-r+B.y,top=GY+A.y-aliH();if(Math.abs(A.x-B.x)<r+6&&GY+A.y>by-r+4&&top<by+r)hurtA(20,B.x);
  if(B.rollPh===1){if(goTo(B.edge,300)){B.rollPh=2;B.sT=0;shake(4);ono('...',B.x,GY-50,'#c9a0ff',10,.4)}}
  else if(B.rollPh===2){if(B.sT>.45){B.rollPh=3;B.target=B.edge<(MB.wl+MB.wr)/2?MB.wr-r-4:MB.wl+r+4;ono('VIIIIIUUU!',B.x,GY-50,'#ff6a9a',12,.8);BSND.whoosh()}}
  else if(B.rollPh===3){if(goTo(B.target,560)){B.rollPh=4;B.sT=0;shake(9);BSND.land();gBurst(B.x,GY-r,12,120);ono('ŞLAK!',B.x,GY-50,'#c9a0ff',12,.8)}}
  else if(B.rollPh===4){if(B.sT>.35){B.rollPh=5;B.target=B.edge;BSND.whoosh()}}
  else if(B.rollPh===5){if(goTo(B.target,560)){B.rollPh=6;B.sT=0;shake(9);BSND.land();gBurst(B.x,GY-r,12,120)}}
  else if(B.rollPh===6){B.sq=Math.min(1,.35+B.sT*1.3);if(B.sT>.5){B.form='slime';B.st='rec';B.sT=0;B.sq=1;B.x=clamp(B.x,MB.wl+B.w*.45,MB.wr-B.w*.45);ono('@_@',B.x,GY-B.h-10,'#ffd23a',10,1)}}
  return}}
function burstUpd(dt){MB.bt+=dt;const bt=MB.bt,cx0=B.x;
 const slow=bt<1.8?.35:1;for(const ch of CHK){if(bt<1.8){ch.vx*=Math.pow(.4,dt);ch.vy=ch.vy*Math.pow(.4,dt)+8*dt;ch.x+=ch.vx*dt*slow;ch.y+=ch.vy*dt*slow}
  else if(bt>4.2){const tx=OFF+160,ty=GY-60,k=Math.min(1,dt*2.2);ch.x+=(tx-ch.x)*k;ch.y+=(ty-ch.y)*k;ch.r*=Math.pow(.6,dt)}else{ch.y+=Math.sin(MB.t*3+ch.r)*.2}}
 if(bt>1.8&&!MB.b1){MB.b1=1;for(const ch of CHK)ch.eye=1;snd(600,.08,'square',.03,900)}
 if(bt>2.2&&!MB.b2){MB.b2=1;BSND.laugh();shake(5);ono('HA HA HA HA!',OFF+160,GY-110,'#ff6a9a',18,1.6)}
 if(bt>3.0&&!MB.b3){MB.b3=1;MB.ann={s:'THIS WAS NOT MY FINAL FORM!',t:0,col:'#ff6a9a',sub:'(Bu benim son formum değildi!)',l:2.4};BSND.roar();shake(8)}
 if(bt>3.4){const ek=ease((bt-3.4)/2);MB.wl=lerp(AW1[0],AW2[0],ek);MB.wr=lerp(AW1[1],AW2[1],ek);if(MB.dede)MB.dede.x=lerp(OFF+40,AW2[0]+40,ek);if(MB.doc)MB.doc.x=lerp(OFF+66,AW2[0]+70,ek);if(!MB.b4){MB.b4=1;snd(80,2,'sawtooth',.04,40)}}
 if(bt>3.4&&bt<6&&(MB.wsN||0)<SUPP.length&&Math.random()<dt*8){const i=MB.wsN=(MB.wsN||0)+1,side=i%2?1:-1,sx=side>0?MB.cx+260:MB.cx-260,sy=rnd(20,120);WSP.push({s:SUPP[i-1],x:sx,y:sy,vx:-side*rnd(60,120),vy:rnd(-30,30),t:0})}
 for(const w of WSP){w.t+=dt;const tx=OFF+160,ty=GY-60,dx=tx-w.x,dy=ty-w.y,d=Math.hypot(dx,dy)||1;w.vx+=(dx/d*260-w.vx)*dt*1.6;w.vy+=(dy/d*260-w.vy)*dt*1.6+Math.sin(w.t*6)*20*dt;w.x+=w.vx*dt;w.y+=w.vy*dt;if(d<14&&!w.in){w.in=1;BSND.blop();gBurst(w.x,w.y,4,60)}}
 for(let i=WSP.length-1;i>=0;i--)if(WSP[i].in)WSP.splice(i,1)
 if(bt>6.2&&!MB.b5){MB.b5=1;CHK.length=0;WSP.splice(0);bossReset(1);B.x=clamp(A.x<280?A.x+B.w*.68+60:A.x-B.w*.68-60,MB.wl+B.w*.45,MB.wr-B.w*.45);B.grow=0;MB.bossOn=0;BSND.roar();MB.flash=.8;MB.flashC='#c9a0ff'}
 if(MB.b5){B.grow=Math.min(1,B.grow+dt/1.2);A.x+=(Math.min(A.x,B.x-112)-A.x)*Math.min(1,dt*4);if(A.x<B.x-100)setAnim('idle');if(Math.random()<dt*10)gBurst(B.x+rnd(-60,60),GY-rnd(20,90),3,80)}
 if(bt>7.4&&!MB.b6){MB.b6=1;B.roar=1;BSND.roar();shake(14);ono('VUUUUUGRRRRRR!!!',B.x,GY-140,'#ff6a9a',18,2)}
 if(bt>8.9&&!MB.b7){MB.b7=1;MB.phase=2;MB.bossOn=1;B.grow=1;A.x=Math.min(A.x,B.x-112);A.dir=1;say(P2TALK,startF2)}}
function winUpd(dt){MB.wt+=dt;const k=clamp(MB.wt/3,0,1);B.melt=k;B.roar=MB.wt<1?1:0;if(Math.random()<dt*20*(1-k))gAdd(B.x+rnd(-B.w*.4,B.w*.4),GY-rnd(0,B.h*(1-k)),rnd(-10,10),-rnd(20,60),2,Math.random()<.5?'#bfe8ff':'#fff',1.2,-.2);
 if(MB.wt>3.4&&!MB.w1){MB.w1=1;MB.ann={s:'KAYGI YÖNETİLDİ',t:0,col:'#bfe8ff',l:2};BSND.calm();setAnim('win');A.meter=0}
 if(MB.wt>4.6&&!MB.w2){MB.w2=1;say(WIN,()=>{st.anx=20;st.bossWon=1;st.rodeHosp=true;go('doctor',{after:1})})}
 if(MB.w1)setAnim('win')}
function bossArms(x,w,h,gy,t,p2,g){const res=[],r0=(p2?16:11)*g,r1=(p2?9:6)*g;const adt=Math.min(.05,Math.max(0,MB.t-(B._aT??MB.t)));B._aT=MB.t;
 for(const s of[-1,1]){const bx=x+s*w*.3,by=gy-h*.42;let tip=[x+s*w*.64+Math.sin(t*1.3+s)*2,gy-3],el=[x+s*w*.8,gy-h*.42+Math.sin(t*1.7+s)*3],hd=s>0?.25:Math.PI-.25;
  const Aa=B.arm;if(Aa&&Aa.s===s){const k=ease(Aa.k),KK=B.k||1,ATX=x+(Aa.tx-x)/KK,ATY=gy+(Aa.ty-gy)/KK;
   if(Aa.mode==='reach'){tip=[lerp(tip[0],ATX,k),lerp(tip[1],ATY,k)];el=[lerp(el[0],(bx+ATX)/2,k),lerp(el[1],gy-h*.9,k)];hd=s>0?0:Math.PI}
   else if(Aa.mode==='raise'){tip=[lerp(tip[0],x+s*w*.55,k),lerp(tip[1],gy-h*1.4,k)];el=[lerp(el[0],x+s*w*.85,k),lerp(el[1],gy-h*1.0,k)];hd=-Math.PI/2}
   else if(Aa.mode==='smash'){tip=[lerp(x+s*w*.55,ATX,k),lerp(gy-h*1.4,gy-5,k)];el=[lerp(x+s*w*.85,(bx+ATX)/2,k),lerp(gy-h*1.0,gy-h*.95,k)];hd=Math.PI/2}}
  {const key=s>0?'_ar':'_al',pv=B[key],fast=Aa&&Aa.s===s&&Aa.mode==='smash'&&Aa.k>0,kk=1-Math.exp(-adt*(fast?60:13));
   const re=[el[0]-x,el[1]-gy],rt=[tip[0]-x,tip[1]-gy];if(pv&&adt>0){re[0]=pv.e[0]+(re[0]-pv.e[0])*kk;re[1]=pv.e[1]+(re[1]-pv.e[1])*kk;rt[0]=pv.t[0]+(rt[0]-pv.t[0])*kk;rt[1]=pv.t[1]+(rt[1]-pv.t[1])*kk}else if(pv){re[0]=pv.e[0];re[1]=pv.e[1];rt[0]=pv.t[0];rt[1]=pv.t[1]}
   B[key]={e:re,t:rt};el=[x+re[0],gy+re[1]];tip=[x+rt[0],gy+rt[1]]}
  res.push({b:[bx,by],e:el,t:tip,r0,r1,hd})}
 if(p2&&g>.6){const ex=[],sp=B.st==='spiral'?ease(clamp(B.sT/.5,0,1))*(B.sT>3.9?clamp(1-(B.sT-3.9)/.5,0,1):1):0;
  for(const s of[-1,1]){const sb=[x+s*w*.2,gy-h*.66],idle=[x+s*w*(.8+.04*Math.sin(t*1.1+s)),gy-h*(1.0+.06*Math.sin(t*1.5+s*2))],ph=(B.spinA||0)*.55*s+(s>0?0:Math.PI),wr=[sb[0]+Math.cos(ph)*w*.46,sb[1]+Math.sin(ph)*w*.46];
   ex.push({b:sb,e:sb,t:[lerp(idle[0],wr[0],sp),lerp(idle[1],wr[1],sp)],sc:.74,side:s,dk:1});
   const lb=[x+s*w*.36,gy-h*.24],step=Math.max(0,Math.sin(t*1.7+s*1.6));ex.push({b:lb,e:lb,t:[x+s*w*(.9+.03*Math.sin(t*1.7+s*1.6)),gy-1-step*3],sc:.8,side:s,dk:1})}
  res.unshift(...ex)}
 return res}
function warnZone(x0,x1,k,col,pil){col=col||'#ff2a4a';const pu=.5+.5*Math.sin(MB.t*(9+k*22)),xm=(x0+x1)/2,rx=Math.max(4,Math.abs(x1-x0)/2);
 if(pil){const hh=pil*(.4+.6*k);for(let i=0;i<6;i++){c.globalAlpha=(.05+.09*k)*(1-i/6);c.fillStyle=col;c.fillRect(Math.round(xm-rx),Math.round(GY-hh*(i+1)/6),Math.round(rx*2),Math.round(hh/6))}}
 c.globalAlpha=(.22+.38*k)*(.65+.35*pu);c.fillStyle=col;c.beginPath();c.ellipse(xm,GY+1,rx,5/Math.sqrt(MB.z),0,0,7);c.fill();
 c.globalAlpha=.5+.5*pu;R(Math.round(xm-rx),GY,Math.round(rx*2),1,col);R(Math.round(xm-rx),GY-4,1,5,col);R(Math.round(xm+rx)-1,GY-4,1,5,col);c.globalAlpha=1;
 if(k>.5)txt('!',xm,GY-9/MB.z-Math.round(2*pu),col,8/MB.z,'center',800)}
function drawWarn(t){if(!MB.bossOn||(MB.ph!=='f1'&&MB.ph!=='f2'))return;
 for(const q of PJ){const b=q.vy,cc=q.y-GY,disc=b*b-4*210*cc;if(disc<0)continue;const tt=(-b+Math.sqrt(disc))/420;if(tt<0)continue;const lx=q.x+q.vx*tt;warnZone(lx-q.r-5,lx+q.r+5,clamp(1-tt/.9,0,1))}
 if(B.st==='smash'&&B.arm&&!B.smashed){const tx=B.arm.tx,rr=MB.phase===2?46:34;warnZone(tx-rr,tx+rr,clamp(B.sT/.85,0,1),'#ff2a4a',50)}
 if(B.st==='slam'&&B.sT<.8){const sd=B.arm?B.arm.s:(Math.sign(A.x-B.x)||1),x0=B.x+sd*B.w*.4,x1=B.x+sd*(B.w*.66+48);warnZone(Math.min(x0,x1),Math.max(x0,x1),clamp(B.sT/.45,0,1))}
 if(B.st==='spiral'){const ex=B.x,ey=GY+B.y-B.h*.45,ch=B.sT<1.25,k=ch?B.sT/1.25:clamp(1-(B.sT-1.25-1.6)/.9,0,1),N=18,lw=1/MB.z,sa=B.spinA||0;
  c.save();c.globalCompositeOperation='lighter';
  if(ch){c.strokeStyle='#ff2a4a';c.lineWidth=lw;c.globalAlpha=(.06+.3*k)*(.6+.4*Math.sin(MB.t*30));c.beginPath();for(let i=0;i<N;i++){const an=(B.spO||0)+i*6.283/N;c.moveTo(ex+Math.cos(an)*B.w*.3,ey+Math.sin(an)*B.h*.3);c.lineTo(ex+Math.cos(an)*1500,ey+Math.sin(an)*1500)}c.stroke()}
  const R1=B.w*(.64+.06*Math.sin(MB.t*4));c.globalAlpha=.6*k;c.strokeStyle='#ff6a9a';c.lineWidth=lw*2;c.beginPath();c.arc(ex,ey,R1,0,7);c.stroke();c.lineWidth=lw;c.beginPath();c.arc(ex,ey,R1*.8,0,7);c.stroke();
  c.fillStyle='#ffd23a';for(let i=0;i<12;i++){const an=sa+i*.5236;c.save();c.translate(ex+Math.cos(an)*R1*.9,ey+Math.sin(an)*R1*.9);c.rotate(an);c.fillRect(-lw*4,-lw,lw*8,lw*2);c.restore()}
  c.strokeStyle='#c9a0ff';c.globalAlpha=.45*k;c.beginPath();for(let i=0;i<=7;i++){const an=-sa*.6+i*3*6.283/7,pp=[ex+Math.cos(an)*R1*.8,ey+Math.sin(an)*R1*.8];i?c.lineTo(pp[0],pp[1]):c.moveTo(pp[0],pp[1])}c.stroke();
  c.restore()}
 if(B.st==='jump'&&B.air){const r=B.w*.45,k=clamp(B.jt,0,1);warnZone(B.tx-r-56,B.tx+r+56,k*.45,'#ff8a3a');warnZone(B.tx-r,B.tx+r,k,'#ff2a4a',70)}
 if(B.st==='jump'&&!B.air&&B.sT>.25){const r=B.w*.45;warnZone(A.x-r,A.x+r,.25)}
 if(B.st==='roll'&&B.form==='ball'&&(B.rollPh===2||B.rollPh===4)){const r=B.r,mid=(MB.wl+MB.wr)/2,tg=B.rollPh===2?(B.edge<mid?MB.wr-r-4:MB.wl+r+4):B.edge;warnZone(Math.min(B.x,tg)-r,Math.max(B.x,tg)+r,clamp(B.sT/.4,0,1),'#ff8a3a')}}
function cine(z,sl,k){MB.zp=Math.max(MB.zp||0,z||0);if(sl){MB.slowT=Math.max(MB.slowT||0,sl);MB.slowK=k||.35}}
function cineFx(t){if((MB.dojoA||0)<.3)return;
 c.save();c.globalCompositeOperation='lighter';
 for(let i=0;i<5;i++){const x=((30+i*74+Math.sin(t*.25+i*1.7)*18-(MB.cx*MB.z*.12))%380+380)%380-30,g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(190,140,255,.09)');g.addColorStop(.7,'rgba(190,140,255,.02)');g.addColorStop(1,'rgba(190,140,255,0)');c.fillStyle=g;c.beginPath();c.moveTo(x,0);c.lineTo(x+16,0);c.lineTo(x+58,H);c.lineTo(x+28,H);c.closePath();c.fill()}
 if(!MB.motes){MB.motes=[];for(let i=0;i<52;i++)MB.motes.push({x:Math.random()*340,y:Math.random()*200,s:Math.random(),p:Math.random()*7})}
 for(const m of MB.motes){const y=((m.y-t*(4+m.s*9))%200+200)%200-10,x=((m.x+Math.sin(t*.6+m.p)*6-MB.cx*MB.z*(.05+m.s*.12))%340+340)%340-10;c.globalAlpha=(.2+.4*Math.pow(Math.sin(t*1.7+m.p),2))*(.45+m.s*.55);c.fillStyle=m.s>.7?'#fff0ff':'#b89aff';const q=m.s>.85?2:1;c.fillRect(Math.round(x),Math.round(y),q,q)}
 c.restore();c.globalAlpha=1;
 const hk=Math.max(MB.hurtFx||0,MB.bossOn&&A.hp<30?.35+.25*Math.sin(t*6):0),vg=c.createRadialGradient(160,92,70,160,92,215);vg.addColorStop(0,'rgba(0,0,0,0)');
 vg.addColorStop(1,hk>0?'rgba('+Math.round(40+130*hk)+',0,24,'+(.55+.25*hk).toFixed(2)+')':'rgba(6,2,12,.62)');c.fillStyle=vg;c.fillRect(0,0,W,H);
 const lb=MB.lb||0;if(lb>.01){const bh=Math.round(17*lb);c.fillStyle='#000';c.fillRect(0,0,W,bh);c.fillRect(0,H-bh,W,bh)}}
function drawBoss(t){if(MB.ph==='think')return;
 if(MB.ph==='burst'&&!MB.b5)return;
 const g=B.grow??1;if(g<=0||B.h<=0)return;
 if(B.form==='ball'){drawBall(B.x,GY-B.r+B.y,B.r,B.ang,t);return}
 {const dtB=Math.min(.05,Math.max(0,MB.t-(B._dT??MB.t))),kS=1-Math.exp(-dtB*24);B._dT=MB.t;B._sq=B._sq??(B.sq||1);B._sx=B._sx??(B.sx||1);B._sq+=((B.sq||1)-B._sq)*kS;B._sx+=((B.sx||1)-B._sx)*kS}
 let w=B.w*B._sx*(.35+.65*g),h=B.h*B._sq*g;
 if(B.hitT!=null){const ht=MB.t-B.hitT;if(ht>=0&&ht<.35){const k=(1-ht/.35)*(B.hitK||1)*Math.cos(ht*38);w*=1+.07*k;h*=1-.09*k}}if(B.melt){w*=1+B.melt*.6;h*=1-B.melt*.94}
 const p2=MB.phase===2||MB.ph==='burst';
 const K=B.k||1,gy=GY+B.y,lw=w/K,lh=h/K;
 if(MB.dojoA>.3&&!B.melt){const gr=c.createRadialGradient(B.x,gy-h*.45,h*.1,B.x,gy-h*.45,h*1.05),ra=.2+.2*(B.roar||0)+.05*Math.sin(t*2);gr.addColorStop(0,'rgba(150,70,220,'+ra.toFixed(3)+')');gr.addColorStop(1,'rgba(150,70,220,0)');c.save();c.globalCompositeOperation='lighter';c.fillStyle=gr;c.fillRect(B.x-h*1.1,gy-h*1.55,h*2.2,h*1.6);c.restore()}
 c.save();c.translate(B.x,gy);c.scale(K,K);c.translate(-B.x,-gy);
 const arms=B.melt>.3||g<.5||B.air?null:bossArms(B.x,lw,lh,gy,t,p2,g),mouth=B.melt>.5?0:B.sleep?.1:MB.ph==='burst'?.35:Math.max(.22,B.roar);
 drawSlime(B.x,lw,lh,t,{det:{wounds:B.wounds||[],dents:B.dents||[],hp:B.max?B.hp/B.max:1},drop:B.drop||0,arms,mouth,tents:B.melt>.4?0:p2?5:3,y:B.y,eyes:B.melt>.6?[[0,.5,2]]:B.eyes,look:A.x,roar:B.roar,words:B.words,flash:B.flash,wob:B.wob,spikes:p2&&g>.6&&!B.melt,sleep:B.sleep,spiral:B.st==='stun'||B.st==='rec'&&MB.phase===2&&B.sT<.8,lean:B.lean,grin:!B.roar&&MB.ph==='burst'});
 c.restore();
 if(B.melt>=1){const j=Math.sin(t*14)*.6,dx=B.x+j;circ(dx,GY-4,5,'#05020a');circ(dx,GY-4,4,GOO[2]);R(dx-2,GY-7,1,1,GOO[4]);R(dx-2,GY-5,1,1,'#ffd23a');R(dx+1,GY-5,1,1,'#ffd23a');R(dx-1,GY-2,2,1,'#05020a')}
 if(B.st==='stun')for(let i=0;i<3;i++){const a=t*4+i*2.1;txt('★',B.x+Math.cos(a)*16,GY+B.y-h-6+Math.sin(a)*4,'#ffd23a',7)}}
// ---------- HUD ----------
function hudB(t){const ph=MB.ph;
 if(MB.card){const C=MB.card,k=MB.t-C.t0,a=k<.6?k/.6:k>C.l-.6?Math.max(0,(C.l-k)/.6):1;if(k>C.l)MB.card=null;else{c.save();c.globalAlpha=a;
  txt(C.top,160,112,'#cbbbe0',6,'center',500);fgOutline(C.name,160,129,'#f6efff',20);
  const lw=Math.round(112*ease(Math.min(1,k/1))),lc='#cbbbe0';R(160-lw,143,lw*2,1,lc);R(158,141,4,5,lc);R(159,140,2,7,'#f6efff');R(160-lw-3,142,3,3,lc);R(160+lw,142,3,3,lc);
  if(C.sub)txt(C.sub,160,153,'#ff8ab0',6,'center',600);c.restore();c.globalAlpha=1}
  if(ph==='pre')return}
 if(MB.ann){const k=MB.ann.t,L=MB.ann.l||1.4,sc=k<.15?2.6-k/.15*1.6:1;c.save();c.translate(160,66);c.scale(sc,sc);c.globalAlpha=k>L-.3?Math.max(0,(L-k)/.3):1;const long=MB.ann.s.length>16;fgOutline(MB.ann.s,0,0,MB.ann.col||'#ffd86b',long?13:22);if(MB.ann.sub)fgOutline(MB.ann.sub,0,16,'#fff',7);c.restore();c.globalAlpha=1;if(MB.ann.l&&k<L)MB.ann.t=Math.min(k,L)}
 if(ph==='tut'||ph==='docin'){tutHudB(t);if(ph==='tut'&&!busy()&&MB.tutI>0){c.save();c.translate(0,34);liveHint(t);c.restore()}return}
 if(!(ph==='f1'||ph==='f2'||ph==='pre'||ph==='down'||ph==='talk'&&MB.taught))return;
 // Ali
 R(6,7,112,22,'rgba(14,6,26,.75)');txt('ALİ',10,12,'#fff',6,'left',700);R(8,16,104,6,'#111');R(8,16,104*A.hpD/100,6,'#ff4a5a');R(8,16,104*A.hp/100,6,A.hp<30&&Math.floor(t*6)%2?'#ffd86b':'#7fe07f');R(8,16,104*A.hp/100,1,'rgba(255,255,255,.4)');
 R(8,24,80,3,'#1a2a3a');R(8,24,80*A.meter/100,3,A.meter>=100?(Math.floor(t*6)%2?'#fff':'#9fd8ff'):'#5aa8e0');txt('SAKİNLİK',92,25.5,A.meter>=100?'#bfe8ff':'#6a8aa8',4.5,'left',600);
 if(A.meter>=100&&MB.taught)fgCap(106,22,'L',Math.floor(t*4)%2?'next':'done',t,6);
 // boss
 const bw=150,bx=W-bw-8;R(bx-2,7,bw+4,22,'rgba(14,6,26,.75)');txt(MB.phase===2?'KAYGI CANAVARI · SON FORM':'KAYGI CANAVARI',W-10,12,'#e8c8ff',6,'right',700);
 R(bx,16,bw,7,'#111');R(bx,16,bw*B.hpW/B.max,7,'#ffd86b');R(bx,16,bw*B.hp/B.max,7,'#8a4ad0');R(bx,16,bw*B.hp/B.max,1,'rgba(255,255,255,.35)');
 if(MB.phase===2)for(let i=1;i<4;i++)R(bx+bw*i/4,16,1,7,'rgba(0,0,0,.5)');
 if(ph==='f1'||ph==='f2'){moveList(t);liveHint(t);comboCtr(t);txt('A/D yürü · W zıpla · S eğil · J yumruk · K tekme · SHIFT atılma · sağ-sağ / sol-sol kayma · L Anksiyete Bükücü',160,H-5,'rgba(255,230,250,.5)',4.5,'center',500)}}
const CMB=[{n:'Zincir',s:['J','J','K'],c:'#ffd86b'},{n:'Aşk Dalgası',s:['D','F','J'],c:'#ff6fa8'},{n:'Kasırga',s:['D','K'],c:'#9fd8ff'},{n:'Aşk Yükselişi',s:['U','J'],c:'#ffd86b'},{n:'Uçan Tekme',s:['U','K'],c:'#c9a0ff'},{n:'Kayma',s:['F','F'],c:'#9affc0'},{n:'Çift Zıplama',s:['U','U'],c:'#fff'}];
function capOf(k){return{J:'J',K:'K',D:'S',U:'W',F:A.dir>0?'D':'A',B:A.dir>0?'A':'D',L:'L'}[k]||k}
function histSyms(){const h=A.hist;if(!h.length||MB.t-h[h.length-1][1]>.9)return[];let i=h.length-1;while(i>0&&h[i][1]-h[i-1][1]<.6)i--;return h.slice(i).map(e=>hsym(e[0]))}
function pmatch(h,s){for(let k=Math.min(s.length,h.length);k>0;k--){let ok=1;for(let i=0;i<k;i++)if(h[h.length-k+i]!==s[i]){ok=0;break}if(ok)return k}return 0}
function moveList(t){const X=5,Y=33,RH=7,rows=[...CMB.map(cb=>[cb.s.map(k=>k==='F'?'D':capOf(k)),cb.n,cb.c]),[['L'],A.meter>=100?'BÜKÜCÜ HAZIR!':'Anksiyete Bükücü',A.meter>=100?(Math.floor(t*6)%2?'#9fd8ff':'#fff'):'#8a9ab0']];
 const sx=(A.x-MB.cx)*MB.z+160;c.globalAlpha=sx<110&&A.y>-90?.28:.88;
 c.fillStyle='rgba(10,4,20,.55)';c.fillRect(X-2,Y-2,86,rows.length*RH+10);R(X-2,Y-2,86,1,'#c9a0ff');txt('KOMBOLAR',X+41,Y+2,'#d8b8ff',4.5);
 rows.forEach((r,i)=>{let x=X,y=Y+7+i*RH;r[0].forEach((k,j)=>{if(j){txt('›',x+1.2,y+2.6,'#8a7aa0',4.5);x+=2.5}x+=fgCap(x,y,k,'done',t,5.5)});txt(r[1],X+34,y+2.8,r[2],4.5,'left',600)});c.globalAlpha=1}
function liveHint(t){if(MB.done){const D=MB.done,k=D.t,sc=k<.12?1.5-k*4:1;c.save();c.translate(160,50);c.scale(sc,sc);c.globalAlpha=k>.7?(.9-k)/.2:1;let w=D.s.length*11-3,x=-w/2;D.s.forEach(kk=>{fgCap(x,-14,capOf(kk),'done',t);x+=11});fgOutline(D.n+'!',0,2,D.c,9);c.restore();c.globalAlpha=1;return}
 const h=histSyms();if(!h.length||A.atk&&!['jab','cross'].includes(A.atk.k)&&false)return;const opts=CMB.map(cb=>({cb,k:pmatch(h,cb.s)})).filter(o=>o.k>0&&o.k<o.cb.s.length&&!(o.cb.s[0]==='F'&&o.k===1)&&!(o.cb.s[0]==='U'&&o.k===1&&A.y>=0)).sort((a,b)=>b.k-a.k).slice(0,3);if(!opts.length)return;
 const bh=12+opts.length*11;c.fillStyle='rgba(10,4,20,.72)';c.fillRect(100,34,120,bh);R(100,34,120,1,'#ff6fa8');txt('KOMBOYU BİTİR:',160,39,'#ffd0e0',5);
 opts.forEach((o,i)=>{const y=44+i*11;let x=106;o.cb.s.forEach((kk,j)=>{const stt=j<o.k?'done':j===o.k?'next':'todo';x+=fgCap(x,y,capOf(kk),stt,t)+3});txt(o.cb.n,x+2,y+4.3,o.cb.c,5,'left');txt('→ '+capOf(o.cb.s[o.k]),214,y+4.3,Math.floor(t*6)%2?'#fff':'#ff6fa8',6,'right')})}
function comboCtr(t){if(A.combo<2)return;const p=A.comboPop||0,sc=1+p*.6;c.save();c.translate(W-34,52);c.scale(sc,sc);fgOutline(String(A.combo),0,0,A.combo>=10?'#ff6fa8':'#ffd86b',18);c.restore();fgOutline(A.combo>=10?'MUHTEŞEM!':A.combo>=6?'SÜPER!':'VURUŞ',W-34,66,'#fff',6)}
function tutHudB(t){if(MB.ph==='docin')return;const S=TUTB[MB.tutI];if(!S)return;
 for(let i=0;i<TUTB.length;i++)R(160-TUTB.length*5+i*10,6,7,3,i<MB.tutI?'#9affc0':i===MB.tutI?(Math.floor(t*4)%2?'#ffd86b':'#fff'):'rgba(255,255,255,.25)');
 c.fillStyle='rgba(14,6,26,.8)';c.fillRect(66,13,188,44);R(66,13,188,1,'#c9a0ff');R(66,56,188,1,'#c9a0ff');
 txt('DEDENİN DERSİ · '+(MB.tutI+1)+'/'+TUTB.length,160,19,'#d8b8ff',5,'center',600);const ok=MB.okT>0;fgOutline(ok?'✓ '+S.n:S.n,160,29,ok?'#9affc0':'#ffd86b',9);
 let w=S.k.length*11-3,x=160-w/2;S.k.forEach((k,i)=>{fgCap(x,36,k,ok?'done':'next',t);if(i<S.k.length-1)txt(S.ev==='walk'?'/':'›',x+9.5,40,'#c9b8e0',6);x+=11});
 txt(S.tip,160,51,'#e8dcf0',5,'center',500);if(S.need>1&&S.ev!=='walk')txt(Math.min(MB.tc,S.need)+'/'+S.need,248,40,'#fff',6,'right');
 if(S.ev==='walk'){R(214,38,30,3,'#3a2a4a');R(214,38,30*Math.min(1,MB.tc/S.need),3,'#9affc0')}
 txt('Q · eğitimi atla',W-4,H-5,'rgba(255,220,240,.45)',5,'right',500)}
})()}};
