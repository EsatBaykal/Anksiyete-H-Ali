window.ALI_EXT=function(env){with(env){
// ===== OKUL v2 (bölüm 3) + OKUL ÇIKIŞI (bölüm 4) =====
CHS.push({n:'Okul Çıkışı',d:'Zil çaldı. Kapıda Zeynep bekliyor. Bir karar vermen gerekecek ve bu sefer zaman sınırlı.'});
MN.push([206,88]);
{const _md=SC.map.draw;SC.map.draw=function(){_md();const[x,y]=MN[3];txt('Çıkış',x,y+12,'#2a1d1a',8);heart(x+12,y-12,1,'#ff4f7a')}}
const bubble=function(x,y,s,col){c.font='600 7px "Pixelify Sans",monospace';const w=Math.ceil(c.measureText(s).width)+10,h=12,bx=x-w/2,by=y-8,bg=col||'#fff';R(bx-1,by-1,w+2,h+2,'#1a0f22');R(bx,by,w,h,bg);c.fillStyle='#1a0f22';c.beginPath();c.moveTo(x-3.5,by+h);c.lineTo(x+3.5,by+h);c.lineTo(x,by+h+4.5);c.fill();c.fillStyle=bg;c.beginPath();c.moveTo(x-2.2,by+h-.5);c.lineTo(x+2.2,by+h-.5);c.lineTo(x,by+h+2.8);c.fill();txt(s,x,by+h/2+.6,'#2a1d1a',7,'center',600)};
function walkTo(o,tx,sp,dt){const d=tx-o.x;if(Math.abs(d)<1){o.x=tx;o.mv=0;return true}o.dir=d>0?1:-1;o.x+=Math.sign(d)*Math.min(Math.abs(d),sp*dt);o.mv=1;return false}
function anxHud(s){setHud(`<span class=chip>Anksiyete ${bar(st.anx,st.anx>70?'#ff5a5a':'#e0a526')}</span><span class=chip>${s}</span>`)}
function drawSunset(){const g=c.createLinearGradient(0,0,0,150);g.addColorStop(0,'#5a5a9a');g.addColorStop(.55,'#ee9470');g.addColorStop(1,'#fbd6a4');c.fillStyle=g;c.fillRect(0,0,W,150);
 const gl=c.createRadialGradient(70,118,2,70,118,80);gl.addColorStop(0,'rgba(255,200,120,.6)');gl.addColorStop(1,'rgba(255,170,110,0)');c.fillStyle=gl;c.fillRect(0,0,W,150);circ(70,118,13,'#ffb070');circ(70,118,10,'#ffd9a0')}
function drawSchoolBg(){R(230,12,480,138,'#e8dcc0');R(226,6,488,8,'#b3462e');R(226,6,488,2,'#d0644a');
 for(let f=0;f<3;f++){const y=16+f*42;R(230,y+38,480,2,'#d6c8aa');for(let x=242;x<704;x+=30){if(f===2&&x>420&&x<510)continue;R(x-1,y+7,20,27,'#cfc3a6');R(x,y+8,18,24,'#9aa8b0');R(x,y+8,18,2,'#f4f0e6');R(x+8,y+8,2,24,'#e8e4da');R(x+1,y+10,5,8,'rgba(255,255,255,.25)')}}
 R(410,0,120,11,'#1f2747');txt('CUMHURİYET ANADOLU LİSESİ',470,6,'#fff',6);
 R(440,112,60,5,'#c8b898');R(444,117,52,33,'#6a4028');R(447,120,22,30,'#8fb3cc');R(471,120,22,30,'#8fb3cc');R(448,121,6,28,'rgba(255,255,255,.3)');R(468,132,2,4,'#e0c060');R(472,132,2,4,'#e0c060');R(436,146,68,4,'#bdb4a0');
 R(196,98,12,52,'#a89880');R(216,98,12,52,'#a89880');R(194,94,16,5,'#8a7a6a');R(214,94,16,5,'#8a7a6a');for(let x=-40;x<196;x+=7)R(x,122,2,28,'#5a5a62');R(-40,122,236,2,'#5a5a62');R(-40,136,236,1,'#5a5a62');
 R(-40,150,800,30,'#9a9488');R(-40,150,800,2,'#c8c0b0');for(let x=230;x<700;x+=40)R(x,162,24,1,'#e8e0d0')}
function kidAt(k,x,dir,t){if(k.k&&typeof drawNamed==='function')drawNamed(k.k,x,150,dir,t);else drawKid(k,x,dir,t,KIDS.indexOf(k))}
const MUD={suit:'#3a3a48',hair:'#3a3a3a'};
function drawMudur(o,t,mic){drawDad(o.x,150,o.dir,t,{suit:MUD.suit,hair:'#2a2a2a',hs:'slick',temple:'#8a8a8a',mus:'thick',musc:'#1a1a1a',glasses:false,tie:'#c03030',belly:1,mic});R(o.x-1,128,3,1,'#c03030')}
// --- üst kontrolü ve sıra kontrolü ---
const CHK=[{x:590,b:'Kızım saçını topla! Örgü yapılacak!'},{x:568,b:'Bu saçlar ne? Kulakları kapatmış! Berbere!'},{x:546,b:'Aferin Osman, tertemiz.'},{x:520,ali:1},{x:494,ah:1},
 {x:450,b:'Bu ne sakal? Yarın kesilmiş göreceğim!'},{x:428,b:'Kızım o makyajı sil! Burası okul!'},{x:384,b:'Bahadır! Gömleği içeri! Disipline veririm!'},{x:340,b:'Fiko! Jöleyi yıka, saç değil kirpi!'}];
const AHSEN_ARG=[['Müdür','Ahsen! Bu saç ne kızım? Sapsarı!'],['Ahsen','Hocam doğal bu. Güneşten açıldı.'],['Müdür','Aralık ayında güneş mi? Benimle dalga mı geçiyorsun?'],
 ['Ahsen','Ama hocaaam! Herkes boyatıyor. Bu benim tarzım, kendimi ifade ediyorum!'],['Müdür','Kendini derste ifade et! Yarın siyah görmezsem disipline veririm!'],
 ['Ahsen','Offf... Hiç anlamıyorsunuz ki. Ergenlik zor hocam.'],['Müdür','Müdürlük de zor kızım. Geç sıraya!'],['Fiko','(fısıltıyla) Hahaha, Ahsen yandı!'],['Ahsen','Sus Fiko! Senin jölen de yönetmeliğe aykırı!']];
function uniLines(){const v=[];
 if(st.top===1)v.push(['Müdür','T-shirt mü bu? Burası plaj mı evladım?']);else if(st.top===2)v.push(['Müdür','Sweatshirt mü? Kapüşonla okula mı gelinir?']);
 if(st.bot===3)v.push(['Müdür','ŞORT MU?! Aralık ayında! Velini çağırıyorum!']);else if(st.bot===2)v.push(['Müdür','Eşofman! Beden dersin mi var bugün?']);else if(st.bot===1)v.push(['Müdür','Kot pantolon okul kıyafeti değil!']);
 if(st.col!==0)v.push(['Müdür',COLS[st.col][0]+' mi bu? Lacivert olacak, lacivert! Yönetmelik!']);
 st.uniV=v.length;
 if(!v.length){st.anx=Math.max(0,st.anx-5);return[['Müdür','Dur bakalım... Gömlek, kumaş pantolon, lacivert.'],['Müdür','Aferin evladım. Böyle olacak.'],['Ali','(Bir kere de doğru bir şey yaptım.)']]}
 st.anx=Math.min(99,st.anx+9*v.length);
 return[['Müdür','Dur bakalım delikanlı! Üst kontrolü!']].concat(v,[['Müdür','Bir dahakine disipline veririm, haberin olsun!'],['Ali','(Herkes bakıyor. Yer yarılsın da içine gireyim.)']])}
const SX={};
SC.school={enter(){Object.assign(SX,{ph:'gate',x:110,dir:1,an:0,cam:0,t:0,flag:0,mt:0,thT:3,th:'',thL:0,need:'L',mud:{x:236,dir:-1,mv:0},bub:'',bubT:0,ci:0,cs:'walk',wait:0,checked:false,marsEnd:false,back:false,
  z:{x:660,dir:-1,mv:0},zMet:false,zGo:false,zGone:false,ended:false});
  st.les=[];st.uniV=0;st.zBond=st.zBond||0;st.marsPanic=st.marsPanic||0;
  say([['Şoför','Hadi bakalım, inin! İyi dersler!'],['Ali','(Kapıda... Müdür. Üst kontrolü yapıyor. Eyvah.)'],['','← → yürü. Önce kapıdan geç.']])},
 update(dt){SX.t+=dt;if(SX.bubT>0)SX.bubT-=dt;if(SX.thL>0)SX.thL-=dt;
  if(busy())return;if(PN.on){panicUpdate(dt);if(SX.ph==='line'&&!PN.on)st.marsPanic++;return}
  const ph=SX.ph;
  if(ph==='gate'||ph==='yard'||ph==='cor'){const ix=(keys.R?1:0)-(keys.L?1:0),lim=ph==='gate'?214:ph==='yard'?700:640;
   if(ix){SX.dir=ix;SX.an+=dt}else SX.an=0;SX.x=clamp(SX.x+ix*70*dt,10,lim)}
  {const yard=SX.ph!=='cor',foc=yard&&SX.ph!=='yard'?(SX.x+SX.mud.x)/2:SX.x,mx=Math.max(0,(yard?720:660)-W),tg=clamp(foc-W/2,0,mx);SX.cam+=(tg-SX.cam)*Math.min(1,dt*4);if(SX.ph==='cor'&&Math.abs(tg-SX.cam)>200)SX.cam=tg}
  if(ph==='gate'){if(SX.x>=213&&!SX.checked){SX.checked=true;SX.an=0;say(uniLines(),()=>{SX.ph='yard'})}anxHud('Okul kapısı: Müdür üst kontrolü yapıyor');return}
  if(ph==='yard'){walkTo(SX.mud,622,40,dt);
   if(Math.abs(SX.x-520)<5){SX.x=520;SX.dir=1;SX.an=0;SX.ph='check';SX.ci=0;SX.cs='walk';showPrompt('');say([['Müdür','Sıra kontrolü! Herkes hizaya!']])}
   else showPrompt(SX.x<520?'Sıradaki yerin ▼':'◀ Yerin burada',520-SX.cam,96);anxHud('Sınıfının sırasındaki boşluğa gir');return}
  if(ph==='check'){st.anx=Math.min(99,st.anx+.5*dt);
   if(SX.ci>=CHK.length){if(walkTo(SX.mud,622,44,dt)){SX.mud.dir=-1;SX.ph='line';SX.mt=0;say([['Müdür','Hazır ol! İstiklal Marşımızı hep birlikte okuyoruz.']])}}
   else if(SX.cs==='walk'){if(walkTo(SX.mud,CHK[SX.ci].x+12,34,dt)){SX.mud.dir=-1;const e=CHK[SX.ci];
     if(e.b){SX.bub=e.b;SX.bubT=2.2;SX.cs='wait';SX.wait=2.2}
     else if(e.ali){SX.cs='talk';say(st.uniV>0?[['Müdür','Seninle kapıda konuştuk zaten. Göz hapsindesin.'],['Ali','(Göz hapsi. Harika.)']]:[['Müdür','Hmm... Tamam. Düzgünsün.'],['Ali','(Nefes ver Ali. Geçti.)']],()=>{SX.ci++;SX.cs='walk'})}
     else{SX.cs='talk';say(AHSEN_ARG,()=>{SX.ci++;SX.cs='walk'})}}}
   else if(SX.cs==='wait'){SX.wait-=dt;if(SX.wait<=0){SX.ci++;SX.cs='walk'}}
   anxHud('Müdür sırayı kontrol ediyor... kıpırdama');return}
  if(ph==='line'){SX.mt+=dt;SX.flag=Math.min(1,SX.mt/24);const li=Math.floor(SX.mt/6);
   if(li<4){capEl.hidden=false;if(capEl.textContent!==MARS[li])capEl.textContent=MARS[li]}else capEl.hidden=true;
   st.anx=Math.min(100,st.anx+(1.1+(100-st.hw)*.036)*dt);
   if(st.breath){const other=SX.need==='L'?'R':'L';if(hit(SX.need)){st.anx=Math.max(0,st.anx-2.4);SX.need=other}else if(hit(other))st.anx+=1}
   SX.thT-=dt;if(SX.thT<=0){const T=st.hw<100?['Ödev...','Necati Hoca ilk bana soracak.','Köpek yedi desem?','Ellerim terliyor.']:['Ödev çantada. Huzur.','Zeynep iki sıra önde...'];SX.th=T[Math.floor(Math.random()*T.length)];SX.thL=2.2;SX.thT=3.6}
   if(st.anx>=100&&!PN.on){st.anx=100;panicStart();return}
   if(SX.mt>=26&&!SX.marsEnd){SX.marsEnd=true;capEl.hidden=true;say([['Müdür','Rahat! Sınıflarınıza!']],()=>{SX.ph='cor';SX.x=30;SX.cam=0;SX.z.x=660;fade.a=1;fade.dir=-1})}
   anxHud(st.breath?'Kıpırdama. Sessizce nefes: '+(SX.need==='L'?'A':'D'):'Kıpırdama... Kalbin küt küt.');return}
  if(ph==='cor'){st.anx=Math.min(99,st.anx+.2*dt);
   if(!SX.zMet){if(walkTo(SX.z,SX.x+22,36,dt)||Math.abs(SX.z.x-SX.x)<24){SX.zMet=true;SX.z.mv=0;SX.z.dir=-1;zeyCor()}}
   else if(SX.zGo&&!SX.zGone){if(walkTo(SX.z,580,40,dt))SX.zGone=true}
   if(SX.x>=566){showPrompt('E · 11-C',580-SX.cam,74);if(act()&&!SX.ended){SX.ended=true;showPrompt('');go('lesson',{i:0})}}else showPrompt('');
   anxHud(SX.zMet?'Sınıfın: 11-C':'Koridor...')}},
 draw(){if(SX.ph==='cor')return drawCor2();const cam=q4(SX.cam);drawSky(1);c.fillStyle='rgba(240,214,184,.3)';c.fillRect(0,0,W,150);c.save();c.translate(-cam,0);
  drawSchoolBg();R(6,104,120,40,'#f2f2ee');R(6,104,120,3,'#dcdcd4');R(112,109,12,18,'#9fd0ef');R(113,110,4,16,'rgba(255,255,255,.4)');for(let i=12;i<104;i+=16){R(i,110,13,15,'#8fb3cc');R(i+1,111,4,13,'rgba(255,255,255,.35)')}R(6,131,120,4,'#d03030');R(6,140,120,4,'#cfcfc8');R(16,94,58,10,'#ffd400');R(16,94,58,1,'#fff090');txt('OKUL TAŞITI',45,99.5,'#1a1a1a',6);R(122,134,4,4,'#fff6a0');R(4,134,3,4,'#e03030');circ(28,145,7,'#111');circ(28,145,3,'#9a9a9a');circ(102,145,7,'#111');circ(102,145,3,'#9a9a9a');
  R(640,40,2,110,'#c8c8c8');circ(641,39,2,'#e0c060');const fy=Math.round(134-SX.flag*90),wv=Math.round(Math.sin(SX.t*4));R(642,fy,24,15+wv,'#e30a17');circ(651,fy+7.5,4.5,'#fff');circ(652.5,fy+7.5,3.6,'#e30a17');R(657,fy+6,2,3,'#fff');R(656,fy+7,4,1,'#fff');
  for(const k of KIDS)kidAt(k,k.x,1,SX.t);npcRun(NPC_YARD,SX.t,SX.x);
  drawMudur(SX.mud,SX.t,SX.ph==='line');if(SX.ph==='gate'&&!SX.checked&&SX.x>170)txt('?',SX.mud.x,118,'#ffd86b',8);
  if(SX.ph==='yard'&&SX.x<512)R(518,158,4,2,'#e0a526');
  drawAli(SX.x,150,{bag:true,dir:SX.dir,f:SX.an?(Math.floor(SX.an*9)%2)+1:0,red:SX.ph==='line'?clamp((st.anx-60)/40,0,1)*.6:0});
  if(SX.bubT>0)bubble(SX.mud.x,112,SX.bub);
  if(SX.ph==='line'&&SX.thL>0)bubble(SX.x,108,SX.th);
  if(st.anx>70&&Math.random()<.3)R(SX.x+4,128+Math.random()*4,1,2,'#9fd3ff');
  c.restore();if(PN.on)panicDraw()}};
function zeyCor(){const h=Math.round(st.hw);
 const a=st.anx>=80?[['Zeynep','Ali! Günaydın!'],['Ali','G-g-günaydın...'],['Zeynep','Marşta bembeyazdın. İyi misin?'],['Ali','(Söyleyemiyorum.) ...İyiyim.']]:[['Zeynep','Ali! Günaydın!'],['Ali','Günaydın Zeynep!'],['Zeynep','Marşta biraz solgundun, iyi misin?'],['Ali','İyiyim, sağ ol. Sadece biraz uykusuzum.']];
 const b=h>=100?[['Zeynep','Necati Hoca bugün ödevlere bakacakmış. Yaptın mı?'],['Ali','Yaptım! Serviste. Mucize.'],['Zeynep','Hahaha, servis mucizesi.']]:[['Zeynep','Necati Hoca bugün ödevlere bakacakmış. Yaptın mı?'],['Ali','...Kısmen.'],['Zeynep','Kısmen, hı? Allah kolaylık versin.']];
 say(a.concat(b,[['Zeynep','Hadi, ders başlıyor! Ben öne oturuyorum.']]),()=>{SX.zGo=true})}
function drawCor2(){const cam=q4(SX.cam);R(0,0,W,H,'#efe6cf');c.save();c.translate(-cam,0);
 R(0,96,700,54,'#3f6e5e');R(0,96,700,3,'#2e5446');R(0,20,700,2,'#d8ccb0');
 for(const[x,cls]of[[340,'11-A'],[460,'11-B'],[580,'11-C']]){R(x-16,70,32,80,'#6a4028');R(x-14,72,28,78,'#8a5a32');R(x-8,78,16,14,'#cfe8f2');R(x+8,112,3,2,'#e0c060');R(x-12,60,24,9,'#fff');txt(cls,x,64.5,'#1f2747',7)}
 for(const x of[60,180,260,400,520]){R(x,40,44,32,'#c8a070');R(x+2,42,40,28,'#d8b080');R(x+5,45,12,14,'#fff');R(x+20,47,16,10,'#f0e070');R(x+8,61,22,6,'#a8d0f0')}
 R(120,30,50,8,'#fff');txt('SESSİZ OLALIM',145,34.5,'#b3262e',6);
 for(const x of[90,230,420]){R(x,118,30,20,'#e8e8e4');for(let i=x+2;i<x+30;i+=4)R(i,120,2,16,'#cfcfca')}
 R(0,150,700,30,'#9a9488');for(let x=0;x<700;x+=6)for(let y=152;y<180;y+=6)R(x+((y/6)%2)*3,y,2,2,(x*y)%7?'#8a8478':'#b8b0a0');
 drawKid(CK1[0],130,-1,SX.t,31);drawKid(CK1[1],210,1,SX.t,32);drawKid(CK1[2],440,-1,SX.t,33);
 npcRun(NPC_COR,SX.t,SX.x);if(!SX.zGone)drawZey(SX.z.x,150,SX.z.dir,SX.t*(SX.z.mv?3:1));
 drawAli(SX.x,150,{bag:true,dir:SX.dir,f:SX.an?(Math.floor(SX.an*9)%2)+1:0});
 c.restore();if(PN.on)panicDraw()}
// --- dersler (FPS) ---
const LES=[{n:'Matematik',tn:'Necati Hoca',tk:'old',b:['f(x) = x² − 5x + 6','f(x) = 0 için x = ?','Δ = b² − 4ac'],q:'Ali! Kökler kaç, söyle bakalım?',a:'2 ve 3 hocam!',intro:'Günaydın çocuklar. Ödevleri masaya koyun, tek tek bakacağım.'},
 {n:'Fizik',tn:'Selin Hoca',tk:'young',b:['F = m · a','m = 2 kg    a = 3 m/s²','F = ? N'],q:'Ali, kuvvet kaç Newton?',a:'6 Newton hocam!',intro:'Bugün Newton’un ikinci yasası: kuvvet, kütle çarpı ivme.'},
 {n:'Türkçe',tn:'Kemal Hoca',tk:'mid',b:['Paragrafta ana fikir','“Okumak, ruhun gıdasıdır.”','Yazarın asıl amacı?'],q:'Ali, bu paragrafın ana fikri ne?',a:'Okumanın insanı beslediği hocam!',intro:'Kitapları açın, sayfa 47. Paragraf çözüyoruz.'}];
const CKEYS=['U','D','J','E','X'],CKL={U:'↑',D:'↓',J:'Boşluk',E:'E',X:'X'};
const LX={};
const CK1=[{g:0,hair:'#5a3a1a'},{g:1,hair:'#6a3a1a'},{g:0,hair:'#1a1010'},{g:0,hair:'#1a1010'},{g:1,hair:'#6a3a1a'}];
function drawTeacher(tk,dir,t){if(tk==='old')drawDad(0,0,dir,t,{suit:'#6a5644',hair:'#e6e4de',hs:'bald',mus:'thick',musc:'#d4d2cc',glasses:'round',vest:'#5a4a3a',tie:'#7a2a2a',old:1,book:'#7a2a2a'});else if(tk==='young')drawSelin(0,0,dir,t,{chalk:Math.sin(t*.7)>.3});else drawDad(0,0,dir,t,{suit:'#2e3a5a',hair:'#2a2018',hs:'curly',mus:'beard',musc:'#2a2018',glasses:false,tie:false,shirt:'#e8eef4'})}
SC.lesson={enter(o){const L=LES[o.i];Object.assign(LX,{i:o.i,L,t:0,dur:26,sleep:15+o.i*12,gz:0,learn:0,win:0,zey:0,cb:null,ci:0,slept:false,zS:0,ev:4,evT:0,evK:'',done:false,asked:false,winSeen:false,zSeen:false,sh:0,fl:[],started:false});
  st.les=st.les||[];st.zBond=st.zBond||0;
  let l=[];if(o.i===0)l.push(['','Ders programı: 1. Matematik · 2. Fizik · 3. Türkçe · 4. Kimya · 5. Edebiyat · 6. Tarih...']);
  l.push([L.tn,L.intro]);
  if(o.i===0){const h=st.hw;st.hwGrade=h>=100?'iyi':h>=50?'orta':'kotu';
   l=l.concat(st.hwGrade==='iyi'?[['Necati Hoca','Ali... Hmm. Hepsi doğru. Aferin evladım, aferin.'],['Ali','(Necati Hoca beni övdü! 40 yıllık öğretmen!)']]:st.hwGrade==='orta'?[['Necati Hoca','Yarısı var, yarısı yok. Serviste mi yaptın bunu evladım? Yazı titremiş.'],['Ali','(Nereden bildi?!)']]:[['Necati Hoca','Ödev nerede Ali? Bu ne, kalem izi mi? Sıfır! Babanı arayacağım.'],['Ali','(Babam. Arayacak. Babamı.)']]);
   if(st.hwGrade==='kotu')st.anx=Math.min(99,st.anx+10);
   l.push(['','Sıradasın. ← → ile bakışını kaydır: tahta, cam ya da Zeynep. Tahtaya bakarsan öğrenirsin. Uyku gelince ekranda çıkan tuş dizisine sırayla bas!'])}
  say(l,()=>{LX.started=true})},
 update(dt){for(const f of LX.fl){f.y-=12*dt;f.l-=dt}LX.fl=LX.fl.filter(f=>f.l>0);LX.sh=Math.max(0,LX.sh-dt);if(LX.zS>0)LX.zS-=dt;
  if(busy()||LX.done||!LX.started)return;if(PN.on){panicUpdate(dt);return}
  const L=LX.L;LX.t+=dt;
  if(keys.L)LX.gz-=1.5*dt;if(keys.R)LX.gz+=1.5*dt;
  LX.ev-=dt;if(LX.ev<=0){LX.evK=Math.random()<.5?'cam':'zey';LX.evT=1.8;LX.ev=5+Math.random()*3;const m=LX.evK==='cam'?['Cama bir martı kondu!','Bahçede kediler kovalaşıyor...','Dışarıda simitçi bağırıyor']:['Zeynep saçını topladı...','Zeynep kalemini düşürdü','Zeynep yan tarafa döndü...'];banner(m[Math.floor(Math.random()*3)],1.2)}
  if(LX.evT>0){LX.evT-=dt;LX.gz+=(LX.evK==='cam'?-1:1)*.9*dt}
  LX.gz=clamp(LX.gz,-1,1);const zone=LX.gz<-.55?'cam':LX.gz>.55?'zey':'tahta';LX.zone=zone;
  LX.sleep+=(2.6+(100-(st.energy||50))*.02+LX.i*.6+(zone==='tahta'?1:-.6))*dt;
  if(!LX.cb&&LX.sleep>42){const n=LX.i===0?3:4;LX.cb=[];for(let j=0;j<n;j++)LX.cb.push(CKEYS[Math.floor(Math.random()*5)]);LX.ci=0}
  for(const k of CKEYS){if(hit(k)&&LX.cb){if(k===LX.cb[LX.ci]){LX.ci++;SFX.blip();if(LX.ci>=LX.cb.length){LX.sleep=Math.max(0,LX.sleep-42);LX.cb=null;SFX.good();LX.fl.push({t:'Uyandın!',x:160,y:110,l:1})}}else{LX.ci=0;LX.sh=.3;SFX.bad()}}}
  const open=LX.sleep<70;
  if(zone==='tahta'&&open)LX.learn+=dt;else if(zone==='cam')LX.win+=dt;else if(zone==='zey')LX.zey+=dt;
  if(!LX.zSeen&&LX.zey>3){LX.zSeen=true;LX.zS=2.8;st.zBond++;st.anx=Math.max(0,st.anx-4);banner('Zeynep dönüp sana gülümsedi!',1.4);SFX.good()}
  if(!LX.winSeen&&LX.win>3){LX.winSeen=true;banner(['Bulutlar yavaş yavaş akıyor...','Bir martı çöp kutusunu devirdi.','Bahçede iki kedi kavga ediyor.'][LX.i],1.4)}
  if(!LX.asked&&LX.t>=15){LX.asked=true;const ok=LX.learn>=8&&open;say([[L.tn,L.q]].concat(ok?[['Ali',L.a],[L.tn,'Aferin! Bak, dinleyince oluyor.']]:[['Ali','Şey... ı... bilmiyorum hocam.'],[L.tn,'Bilmezsin tabii, aklın başka yerde!']]));if(ok)LX.learn+=4;else st.anx=Math.min(99,st.anx+6);return}
  if(LX.sleep>=100){LX.slept=true;return endLesson()}
  if(LX.t>=LX.dur)return endLesson();
  st.anx=Math.min(100,st.anx+.15*dt);if(st.anx>=100&&!PN.on){panicStart();return}
  setHud(`<span class=chip>${L.n} · ${Math.max(0,Math.ceil(LX.dur-LX.t))} sn</span><span class=chip>Uyku ${bar(LX.sleep,LX.sleep>70?'#ff5a5a':'#9a8ae0')}</span><span class=chip>Ders ${bar(LX.learn/16*100,'#6ac0f0')}</span><span class=chip>← → bak</span>`)},
 draw(){const L=LX.L,pan=Math.round(-LX.gz*72+(LX.sh>0?(Math.random()-.5)*4:0));c.save();c.translate(pan,0);
  R(-110,0,540,H,'#e8dcbf');R(-110,96,540,84,'#3f6e5e');R(-110,96,540,2,'#2e5446');R(50,2,40,3,'#fff');R(230,2,40,3,'#fff');
  c.save();c.beginPath();c.rect(-96,16,92,80);c.clip();const g=c.createLinearGradient(0,16,0,96);g.addColorStop(0,'#8ab8e0');g.addColorStop(1,'#dfeef4');c.fillStyle=g;c.fillRect(-96,16,92,80);
   circ(-60,70,18,'#5a9a4a');circ(-40,62,14,'#4a8a3a');R(-52,74,4,22,'#6a4028');R(-96,84,92,12,'#9a9488');circ(-20+Math.sin(LX.t*.3)*10,30,8,'#fff');circ(-10+Math.sin(LX.t*.3)*10,30,6,'#fff');
   if(LX.evK==='cam'&&LX.evT>0||LX.zone==='cam'){R(-30,88,8,4,'#f4f4f4');R(-24,86,3,3,'#f4f4f4');R(-21,87,2,1,'#e0a526')}c.restore();
  R(-100,14,100,4,'#d8ccb0');R(-100,94,100,4,'#d8ccb0');R(-52,16,3,80,'#d8ccb0');R(-100,54,100,3,'#d8ccb0');
  R(80,12,160,68,'#6a4a2a');R(84,16,152,60,'#2f4a3a');L.b.forEach((s,i)=>txt(s,160,28+i*15,'#f2f2e8',8,'center',500));R(84,76,152,3,'#8a6a4a');R(110,74,8,2,'#fff');
  circ(275,20,7,'#fff');circ(275,20,6,'#f8f4ea');R(275,15,1,5,'#222');R(275,20,3,1,'#222');
  R(120,92,80,10,'#8a5a32');
  const tx=160+Math.sin(LX.t*.5)*45;c.save();c.translate(Math.round(tx),100);c.scale(2,2);drawTeacher(L.tk,Math.cos(LX.t*.5)>0?1:-1,LX.t);c.restore();
  const head=(x,y,r,hair)=>{R(x-r,y+r-2,r*2,12,'#2a3560');circ(x,y,r,hair)};
  for(const[x,hr]of[[30,'#2b1a12'],[95,'#1a1010'],[175,'#5a3a1a'],[240,'#2b1a12']])head(x,118,7,hr);
  R(-110,126,540,6,'#a8784a');
  const zx=300,zy=122;if(LX.zS>0){circ(zx,zy,9,'#1e1210');R(zx-6,zy-4,12,10,SKIN);R(zx-4,zy-2,2,2,'#1a1010');R(zx+2,zy-2,2,2,'#1a1010');R(zx-2,zy+3,4,1,'#e08a8a');R(zx-6,zy+1,2,1,'#f0a0a0');R(zx+4,zy+1,2,1,'#f0a0a0');R(zx-9,zy-2,3,16,'#1e1210');heart(zx+14,zy-14,1,'#ff4f7a')}
  else{circ(zx,zy,9,'#1e1210');R(zx-9,zy,18,16,'#1e1210');R(zx-4,zy-9,3,2,'#d03040')}R(zx-11,zy+12,22,12,'#f2f0ea');
  for(const[x,hr]of[[-40,'#2b1a12'],[70,'#7a5030'],[200,'#1a1010']])head(x,146,12,hr);
  c.restore();
  R(0,158,W,22,'#a8784a');R(0,158,W,2,'#c89868');R(116,160,88,20,'#fbf7ea');for(let y=164;y<180;y+=4)R(118,y,84,1,'#c8d8ec');R(126,160,1,20,'#e08080');
  const lr=Math.min(1,LX.learn/16);for(let i=0;i<Math.floor(lr*4);i++)R(130,165+i*4,60,1,'#2a2a4a');
  G=c;{const sl=(COLS[st.col]||COLS[0])[1],wr=Math.sin(LX.t*5)*(LX.zone==='tahta'?1.2:0);
  vEll(88,184,26,14,sl,{amb:.25});vEll(234+wr,184,26,14,sl,{amb:.25});
  vEll(110,173,8,4,st.top===0?'#f2f0ea':sl,{amb:.4});vEll(212+wr,173,8,4,st.top===0?'#f2f0ea':sl,{amb:.4});
  vEll(110,168,9,6.5,SKIN);vEll(212+wr,168,9,6.5,SKIN);for(let k=0;k<3;k++){R(104+k*4,164,1,3,'#c98d66');R(206+wr+k*4,164,1,3,'#c98d66')}
  c.save();c.translate(Math.round(214+wr),166);c.rotate(-.5);R(-1,-12,2,13,'#e0a526');R(-1,-12,2,2,'#f0a0a0');R(0,0,1,2,'#3a3020');c.restore()}G=null;
  const e=clamp((LX.sleep-55)/45,0,1);if(e>0){R(0,0,W,Math.round(e*92),'#0a0810');R(0,H-Math.round(e*92),W,Math.round(e*92),'#0a0810');txt('z z z',250,40+Math.sin(LX.t*2)*3,'#9a8ae0',9)}
  if(LX.cb){const n=LX.cb.length;R(60,30,200,28,'rgba(20,14,30,.9)');txt('UYANIK KAL! Sırayla bas:',160,37,'#ffd86b',7);LX.cb.forEach((k,j)=>{const x=160+(j-(n-1)/2)*34;R(x-14,43,28,12,j<LX.ci?'#2a8a4a':'#fbf3e4');txt(CKL[k],x,49,j<LX.ci?'#fff':'#1f2747',7)})}
  if(LX.started&&!LX.done)txt(LX.zone==='cam'?'◀ CAM':LX.zone==='zey'?'ZEYNEP ▶':'TAHTA',160,152,LX.zone==='tahta'?'#fff':'#ffd86b',7);
  for(const f of LX.fl)txt(f.t,f.x,f.y,'#ffd86b',9);
  if(PN.on)panicDraw()}};
function endLesson(){LX.done=true;const L=LX.L;let out;
 if(LX.slept)out='uyku';else{const m={ders:LX.learn,cam:LX.win,zeynep:LX.zey};out=Object.keys(m).reduce((a,b)=>m[a]>=m[b]?a:b)}
 st.les.push(L.n+': '+{ders:'dinledi',cam:'camdan baktı',zeynep:'Zeynep’e baktı',uyku:'uyudu'}[out]);
 let l;
 if(out==='ders'){l=[[L.tn,L.tk==='old'?'Aferin evladım. Bizim zamanımızda tebeşir tozu yutarak öğrenirdik, siz şanslısınız.':'Bugün derse güzel katıldın Ali. Böyle devam.'],['Ali','(Öğretmen beni övdü. Sınıfın önünde. Ve ölmedim.)']];st.anx=Math.max(0,st.anx-6)}
 else if(out==='cam'){l=[[L.tn,'Ali! Camda ne var evladım? Ders bahçede mi işleniyor?'],['Fiko','Hahaha! Kuşları sayıyor!'],['Ali','(Bütün sınıf gülüyor...)']];st.anx=Math.min(99,st.anx+7)}
 else if(out==='zeynep'){l=[['','Zeynep bir kez daha dönüp gülümsedi. Kalbin yerinden çıkacak.'],[L.tn,'Ali, tahta bu tarafta evladım. Formüller Zeynep’in yüzünde yazmıyor.'],['Ahsen','Ayyy, Ali kızardııı!']];st.anx=Math.min(99,st.anx+3);st.zBond++}
 else{l=[[L.tn,'GÜNAYDIN ALİ BEY! Rüyanda ne çözdün?'],['Fiko','Hahaha! Horluyordu hocam!'],['Ali','(Ağzımın kenarı ıslak. Lütfen kimse görmemiş olsun.)']];st.anx=Math.min(99,st.anx+12)}
 const last=LX.i>=LES.length-1;
 l.push(['',last?'ZIIIRRR! ...Kimya, Edebiyat, Tarih derken saat 15:40. Son zil çaldı.':'ZIIIRRR! Zil çaldı.']);
 say(l,()=>{if(last)go('map',{ch:4});else go('lesson',{i:LX.i+1})})}
// --- bölüm 4: okul çıkışı ---
const XT={};
SC.exit={enter(){Object.assign(XT,{t:0,ph:'zwalk',z:{x:340,dir:-1,mv:1},timer:60,timeout:false,thT:2,th:'',thL:0});st.les=st.les||[];
  say([['','Saat 15:40. Okul kapısı. Herkes evine dağılıyor.']])},
 update(dt){XT.t+=dt;if(XT.thL>0)XT.thL-=dt;
  if(XT.ph==='choose'){if(CH){XT.timer-=dt;st.anx=Math.min(99,st.anx+.5*dt);XT.thT-=dt;
    if(XT.thT<=0){const T=['Ya sıkılırsa?','Ne konuşacağız?!','O sordu, salak!','Kalbim...','Evet de Ali!','Ya saçmalarsam?'];XT.th=T[Math.floor(Math.random()*T.length)];XT.thL=2;XT.thT=3}
    if(XT.timer<=0){XT.timeout=true;CH.i=1;pickCh();return}}
   setHud(`<span class=chip>KARAR: ${Math.max(0,Math.ceil(XT.timer))} sn ${bar(XT.timer/60*100,XT.timer<15?'#ff5a5a':'#ffd86b')}</span>`);return}
  if(busy())return;
  if(XT.ph==='zwalk'&&walkTo(XT.z,176,40,dt)){XT.z.dir=-1;XT.ph='ask';
   say([['Zeynep','Ali! Bekle!'],['Zeynep','Çıkışta... yürür müyüz? Eve aynı yoldan gidiyoruz ya.'],['','Karar senin. 60 saniyen var. Kritik bir karar.']],()=>{XT.ph='choose';choose(['Zeynep’le yürü','Eve tek başına yürü'],exitPick)})}
  anxHud('Okul çıkışı')},
 draw(){drawSunset();c.save();c.translate(-160,0);drawSchoolBg();c.restore();
  c.fillStyle='rgba(255,150,90,.12)';c.fillRect(0,0,W,H);
  drawKid(CK1[3],250,1,XT.t,34);drawKid(CK1[4],280,1,XT.t,35);
  npcRun(NPC_EXIT,XT.t,150);drawAli(150,150,{bag:true,dir:1});drawZey(XT.z.x,150,XT.z.dir,XT.t*(XT.z.mv?3:1));
  if(XT.thL>0)bubble(150,112,XT.th);
  if(XT.ph==='choose'&&XT.timer<15&&Math.floor(XT.t*4)%2){c.fillStyle='rgba(255,60,60,.12)';c.fillRect(0,0,W,H)}}};
function exitPick(i){XT.ph='done';setHud('');
 if(i===0){st.path='zeynep';st.zBond++;say([['Ali','Olur! Yani... çok isterim.'],['Zeynep','Süper! Hadi o zaman.']],()=>go('walkZ'))}
 else{st.path='yalniz';say(XT.timeout?[['','Ali donup kaldı. Ağzından tek kelime çıkmadı.'],['Zeynep','...Peki. Başka zaman o zaman.'],['Ali','(Ne yaptım ben...)']]:[['Ali','Şey... bugün tek yürüsem. İşim var.'],['Zeynep','Hı, tamam. Yarın görüşürüz o zaman.'],['Ali','(Neden hayır dedim?!)']],()=>go('alone'))}}
// --- Zeynep'le yürüyüş (balonlu konuşma, yürüme animasyonu, kedi sevme) ---
function drawZeyW(x,y,dir,t,f,hcol){
 x=q4(x);y=q4(y);const P=sp(x-6,y-23,dir),l=anL(f),b=f?1:0,sw=Math.round(Math.sin(t*2)*1+(f?-l*.8:0));
 c.fillStyle='rgba(0,0,0,.25)';c.fillRect(x-5,y-1,10,2);
 P(3+l,18,2,4,'#2a2a3a');P(7-l,18,2,4,'#2a2a3a');P(2+l,22,3,1,'#3a1a1a');P(7-l,22,3,1,'#3a1a1a');
 P(2,14-b*0,8,5,'#2c3a66');P(2,10,8,4,'#f2f0ea');P(4,10,4,3,'#7a7f8a');
 P(1,10+(f===1?1:0),1,6,'#f2f0ea');P(10,10+(f===2?1:0),1,6,'#f2f0ea');P(1,16+(f===1?1:0),1,1,SKIN);P(10,16+(f===2?1:0),1,1,SKIN);
 P(11,9,1,6,'#c0803a');P(9,9,2,1,'#c0803a');
 P(5,9,2,1,SKIN);P(3,2,6,7,SKIN);P(7,4,1,2,'#1a1010');P(8,4,1,1,'#fff');P(8,3,1,1,'#1a1010');P(7,7,2,1,'#e08a8a');P(8,6,1,1,'#f0a0a0');
 const hc=hcol||'#1e1210';P(2,0,8,2,hc);P(2,2,2,5,hc);P(1+sw,3,2,11,hc);P(0+sw,7,2,6,hc);P(4,2,4,1,hc);P(9,1,1,3,hc);P(3,0,2,1,'#d03040')}
function wrapLines(s,maxw){if(window.TR)s=window.TR(s);c.font='600 6px Pixelify Sans,monospace';const out=[];let line='';const SP=window.TRsep?window.TRsep():' ';for(const w of (window.TRsplit?window.TRsplit(s):s.split(' '))){const tt2=line?line+SP+w:w;if(c.measureText(tt2).width>maxw&&line){out.push(line);line=w}else line=tt2}if(line)out.push(line);return out}
function speech(x,y,s,full,thought){const L=wrapLines(full,128),shown=wrapLines(s,128);c.font='600 6px Pixelify Sans,monospace';const w=Math.max(...L.map(l=>c.measureText(l).width))+10,h=L.length*8+5;
 let bx=Math.round(clamp(x-w/2,3,W-w-3)),by=Math.round(y-h-6);
 const bg=thought?'#eef0fa':'#fffdf6';R(bx-1,by-1,w+2,h+2,'#1f2747');R(bx,by,w,h,bg);
 if(thought){circ(x,by+h+3,2.2,'#1f2747');circ(x,by+h+3,1.4,bg);circ(x+2,by+h+7,1.4,'#1f2747')}else{R(x-2,by+h,5,1,bg);R(x-1,by+h+1,3,1,bg);R(x,by+h+2,1,1,bg);R(x-3,by+h,1,1,'#1f2747');R(x+3,by+h,1,1,'#1f2747');R(x-2,by+h+1,1,1,'#1f2747');R(x+2,by+h+1,1,1,'#1f2747');R(x-1,by+h+2,1,1,'#1f2747');R(x+1,by+h+2,1,1,'#1f2747');R(x,by+h+3,1,1,'#1f2747')}
 shown.forEach((l,i)=>txt(l,bx+5,by+6+i*8,thought?'#4a4a6a':'#2a1d1a',6,'left',600));
 if(s.length>=full.length&&Math.floor(performance.now()/350)%2)R(bx+w-6,by+h-4,3,2,'#b3262e')}
const WZ={};
const GROUND=[{x:548,y:126,l:'Duvardaki üç renkli kedi'},{x:600,y:96,l:'Sararmış bir çınar'},{x:650,y:124,l:'Simitçi tezgahı'},{x:575,y:44,l:'Gökyüzünde bir martı'},{x:520,y:30,l:'Pembe bir bulut'}];
function wtalk(lines,cb){WZ.tq={lines:window.trLines?window.trLines(lines):lines,i:0,n:0,cb}}
function wzOverlay(){if(WZ.tq){const q=WZ.tq,[who,line]=q.lines[q.i],s=line.slice(0,Math.floor(q.n)),ax=WZ.x-WZ.cam;
  if(who==='Ali')speech(ax,124,s,line,line[0]==='(');else if(who==='Zeynep')speech(ax+16,123,s,line,false);
  else{const Ls=wrapLines(line,240);R(30,18,260,Ls.length*8+8,'rgba(20,14,30,.85)');wrapLines(s,240).forEach((l,i)=>txt(l,160,25+i*8,'#fbe7c0',6,'center',600))}}
 if(WZ.cat&&(WZ.cat.ph==='play'||WZ.cat.ph==='out'))catDraw()}
SC.walkZ={enter(){Object.assign(WZ,{x:40,an:0,cam:0,s:0,open:false,ground:false,gi:0,t:0,endT:0,hearts:[],tq:null,cat:null,catGone:false,catHappy:false,catK:{cv:CATV[5]}});GROUND[0].l='Duvardaki üç renkli kedi';for(const g of GROUND)g.on=0;setHud('')},
 update(dt){WZ.t+=dt;for(const h of WZ.hearts){h.y-=14*dt;h.l-=dt}WZ.hearts=WZ.hearts.filter(h=>h.l>0);
  if(WZ.cat&&WZ.cat.ph==='out'){WZ.cat.outT-=dt;if(WZ.cat.outT<=0){WZ.cat.ph='end';catEnd()}return}
  if(WZ.endT>0){WZ.endT-=dt;if(WZ.endT<=0)go('evening');return}
  if(busy())return;
  if(WZ.tq){const q=WZ.tq,L=q.lines[q.i][1];if(q.n<L.length){const n0=q.n;q.n=Math.min(L.length,q.n+dt*42);if(window.voxRun){if(q._vi!==q.i){q._vi=q.i;q.vox=null;q.lc=0}const w=q.lines[q.i][0];window.voxRun(w,L,n0,q.n,q,/^\(/.test(L))}if(act())q.n=L.length}else if(act()){SFX.blip();q.i++;q.n=0;if(q.i>=q.lines.length){WZ.tq=null;q.cb&&q.cb()}}
   setHud('<span class=chip>E / Boşluk: devam</span>');return}
  if(WZ.cat&&WZ.cat.ph==='play')return catUpdate(dt);
  if(WZ.ground){if(act()){const it=GROUND[WZ.gi];it.on=1;WZ.gi++;st.anx=Math.max(0,st.anx-8);SFX.good();
    if(WZ.gi>=5){WZ.ground=false;wtalk([['Zeynep','Bir de dokunabildiğin dört şey falan vardı... neyse, gerisini unuttum.'],['Ali','(Çantamın askısı. Ceketim. Kaldırım taşları. Zeynep’in... yok, yok.)'],['Zeynep','İşe yaradı mı bari? Yoksa ikimiz de saçmaladık mı?'],['Ali','Bilmiyorum. Ama sen benimle saydın ya... o yaradı galiba.'],['Zeynep','(güler) Tamam o zaman. Bundan sonra kafan dolunca beraber sayarız. Ne olduğunu bilmesek bile.']],()=>{st.zBond+=2})}}
   anxHud(`Gördüğün şeyleri say (E): ${WZ.gi}/5`);return}
  const ix=(keys.R?1:0)-(keys.L?1:0);if(ix)WZ.an+=dt;else WZ.an=0;WZ.x=clamp(WZ.x+ix*55*dt,20,860);WZ.cam=clamp(WZ.x-120,0,900-W);
  const T=[110,320,505,560,760];if(WZ.s<5&&WZ.x>T[WZ.s]){WZ.an=0;walkStage(WZ.s++)}
  anxHud('Zeynep’le eve yürüyorsun · → yürü')},
 draw(){drawSunset();drawMid(WZ.cam*.6);c.fillStyle='rgba(255,140,90,.18)';c.fillRect(0,0,W,150);c.save();c.translate(-q4(WZ.cam),0);
  sidewalk({x:-20,y:150,w:960},false);R(500,118,80,32,'#b8a088');R(500,118,80,2,'#d8c8a8');if(!WZ.catGone)drawCat(548,118,WZ.catHappy?'calm':'sleep',1,WZ.t,WZ.catK);
  R(598,98,4,52,'#6a4028');circ(600,92,16,'#c8902a');circ(590,98,10,'#d8a030');R(632,122,36,20,'#c0262d');R(636,126,28,8,'#cfe8f2');txt('SİMİT',650,136,'#fff',5);
  R(800,90,70,60,'#d9c3a5');R(806,98,12,14,'#7a8a96');R(846,98,12,14,'#7a8a96');R(826,118,16,32,'#6a4028');
  for(const g of GROUND)if(g.on)circ(g.x,g.y,9,'rgba(255,255,255,.35)');
  const f=WZ.an?(Math.floor(WZ.an*8)%2)+1:0;drawAli(WZ.x,150,{bag:true,dir:1,f,love:WZ.s>=4});drawZeyW(WZ.x+16,150,WZ.an?1:-1,WZ.t,f);
  for(const h of WZ.hearts)heart(h.x,h.y,1,'#ff4f7a');c.restore();
  if(WZ.ground){c.fillStyle='rgba(20,14,30,.25)';c.fillRect(0,0,W,H);GROUND.forEach((g,i)=>{const sx=g.x-WZ.cam;if(g.on){R(sx-3,g.y-20,6,8,'#2a8a4a');txt(String(GROUND.filter(q=>q.on).indexOf(g)+1),sx,g.y-16,'#fff',6);bubble(sx,g.y-30,g.l)}else if(i===WZ.gi)txt('?',sx,g.y-16,'#ffd86b',9)})}
  wzOverlay()}};
function walkStage(s){
 if(s===0)wtalk([['Zeynep','Bugün marşta yüzün bembeyazdı. Gerçekten iyi misin?']],()=>choose(['“İyiyim ya, uykusuzluk.”','“Aslında... sana bir şey söyleyeyim mi?”'],i=>{WZ.open=i===1;
  if(WZ.open)wtalk([['Ali','Bilmiyorum ki... Bazen böyle oluyor işte. Midem düğüm oluyor, nefesim daralıyor.'],['Ali','Bugün marşta neredeyse yere yığılıyordum. Saçma geliyor, biliyorum.'],['Zeynep','Saçma değil ki. Yani... ne denir bilmiyorum açıkçası.'],['Zeynep','Ama iyi ki söyledin. Ciddiyim.'],['Ali','(Söyledim. Ve dünya yıkılmadı.)']],()=>{st.zBond+=2;st.anx=Math.max(0,st.anx-10)});
  else wtalk([['Zeynep','Hmm. Peki.'],['Zeynep','Ama bir şey olursa... yani, ben buralardayım. Bir şey bilmem ama dinlerim.']])}));
 else if(s===1){if(WZ.open)choose(['“En kötüsü, kimse anlamıyor sanıyorum.”','“Hep her şeyi berbat edeceğim sanıyorum.”'],i=>wtalk([['Ali',i===0?'Herkes rahat, bir tek ben savaşıyormuşum gibi geliyor.':'Bir şey söylesem yanlış olacak, bir adım atsam düşeceğim gibi.'],['Zeynep','Biliyor musun... ben de öyleyim.'],['Zeynep','Annem doktor olmamı istiyor. Her deneme sınavından sonra odama kapanıp ağlıyorum. Kimse bilmiyor.'],['Ali','(Zeynep mi? Hep o kadar rahat görünüyordu ki...)'],['Zeynep','Herkes bir şey taşıyor galiba. Sadece göstermiyoruz.'],['Ali','O zaman... birbirimize gösterelim. En azından biz.'],['Zeynep','(gülümser) Anlaştık.']],()=>{st.zBond+=2}));
  else wtalk([['Zeynep','Ahsen yarın saçını siyaha boyatacakmış. Müdür sabah fena yakaladı onu.'],['Ali','Ergenlik zor hocam.'],['Zeynep','Hahaha! Aynen öyle dedi!']],()=>{st.zBond++})}
 else if(s===2)catEncounter();
 else if(s===3){if(WZ.open)wtalk([['Zeynep','Bir videoda görmüştüm, saçma gelebilir... Kafan çok dolunca etrafta gördüğün şeyleri sayıyormuşsun.'],['Ali','Ciddi misin?'],['Zeynep','Bilmiyorum ki! Deneyelim. Ben de seninle sayarım. Beş tane, hadi.'],['','E ile etrafındaki beş şeyi tek tek say.']],()=>{WZ.ground=true;WZ.gi=0});
  else wtalk([['Zeynep','Yarın matematik sınavı var. Birlikte çalışalım mı? Necati Hoca’nın soruları zor.'],['Ali','Olur! Ben... çok isterim.']],()=>{st.zBond++})}
 else wtalk([['Zeynep','Benim sokak burası.'],['Zeynep','Yarın da yürüyelim mi?'],['Ali','Olur. Çok... çok isterim.'],['Zeynep',WZ.open?'Ve Ali... Kötü olursan yaz bana. Ne diyeceğimi bilemem belki ama yazarım işte.':'Görüşürüz Ali! Bugün güzeldi.']].concat(WZ.catHappy?[['Zeynep','Bu arada, kedi seni sevdi. Bu iyiye işaret.']]:[]),()=>{for(let i=0;i<8;i++)WZ.hearts.push({x:WZ.x+8+(Math.random()-.5)*30,y:120,l:1.6});SFX.good();WZ.endT=1.8})}
// --- kedi sevme mini oyunu ---
const CZ={kulakL:{x:122,y:58,r:11,n:'sol kulak arkası',g:1},kulakR:{x:198,y:58,r:11,n:'sağ kulak arkası',g:1},yanakL:{x:122,y:104,r:11,n:'sol yanak',g:1},yanakR:{x:198,y:104,r:11,n:'sağ yanak',g:1},
 cene:{x:160,y:138,r:12,n:'çene altı',g:1},bas:{x:160,y:66,r:12,n:'başının üstü',g:1},gozL:{x:142,y:92,r:9,n:'göz',g:0},gozR:{x:178,y:92,r:9,n:'göz',g:0},burun:{x:160,y:112,r:8,n:'burun',g:0}};
const GOODZ=['kulakL','kulakR','yanakL','yanakR','cene','bas'];
function catEncounter(){WZ.cat={ph:'intro'};
 wtalk([['Zeynep','Aaa! Kedi! Bak, duvarın üstünde!'],['Zeynep','Üç renkli, ne tatlı... Pısss pıss pıss...'],['','Kedi gözlerini açtı. Esneyip size baktı.'],['Ali','(Kedi bana bakıyor. Kediler de mi biliyor anksiyetemi?)'],['Zeynep','Sen sev, ben fotoğrafını çekeyim. Ama dikkat: kediler her yerden sevilmez. Gözüne, burnuna dokunma!'],['','Oklarla elini gezdir, E / Boşluk basılı tut: okşa. Kedinin istediği yeri bul. Sinirlenirse tıslar ve kaçar.']],
  ()=>{Object.assign(WZ.cat,{ph:'play',hx:160,hy:150,purr:0,ang:0,want:'cene',wt:0,on:0,t:0,stroke:0,msg:'',msgT:0,pt:0,lean:0,hint:0});catNewWant(true)})}
function catNewWant(first){const C=WZ.cat;let w;do{w=GOODZ[Math.floor(Math.random()*GOODZ.length)]}while(!first&&w===C.want);C.want=w;C.wt=0;C.hint=2.4;
 C.msg=['Bence '+CZ[w].n+' istiyor!','Bak, '+CZ[w].n+' tarafına eğildi!','Şimdi '+CZ[w].n+'...'][Math.floor(Math.random()*3)];C.msgT=2.4}
function catZone(x,y){for(const k in CZ){const z=CZ[k];if(Math.hypot(x-z.x,y-z.y)<z.r)return k}return Math.hypot((x-160)/52,(y-96)/50)<1?'kafa':null}
function catUpdate(dt){const C=WZ.cat;C.t+=dt;C.msgT-=dt;C.hint-=dt;C.lean+=((C.want.endsWith('L')?-1:C.want.endsWith('R')?1:0)*3-C.lean)*Math.min(1,dt*3);
 const sp2=95*dt;if(keys.L)C.hx-=sp2;if(keys.R)C.hx+=sp2;if(keys.U)C.hy-=sp2;if(keys.D)C.hy+=sp2;C.hx=clamp(C.hx,20,300);C.hy=clamp(C.hy,30,170);
 const pet=keys.J||keys.E;C.on=pet;if(pet)C.stroke+=dt*10;
 const z=pet?catZone(C.hx,C.hy):null;
 if(z){if(z===C.want){C.purr+=26*dt;C.wt+=dt;if(Math.random()<dt*5)snd(48+Math.random()*10,.09,'sawtooth',.035)}
  else if(CZ[z]&&!CZ[z].g){C.ang+=48*dt;if(Math.random()<dt*4)snd(900,.12,'square',.02,500);if(C.msgT<0){C.msg='Ay, gözüne değme!';C.msgT=1.2}}
  else if(CZ[z]&&CZ[z].g){C.purr+=5*dt;C.ang+=4*dt}
  else C.ang+=9*dt}
 else{C.purr=Math.max(0,C.purr-4*dt);C.ang=Math.max(0,C.ang-6*dt)}
 if(C.wt>3.2&&C.purr<100)catNewWant(false);
 C.purr=clamp(C.purr,0,100);C.ang=clamp(C.ang,0,100);
 if(C.purr>=100){C.ph='out';C.res='ok';C.outT=2.2;SFX.good();for(let i=0;i<6;i++)snd(46+i,.12,'sawtooth',.04,0,i*.13)}
 else if(C.ang>=100){C.ph='out';C.res='hiss';C.outT=1.8;snd(2600,.5,'sawtooth',.05,600);snd(1800,.4,'square',.03,400,.05)}
 
 setHud(`<span class=chip>Mırlama ${bar(C.purr,'#7fd36b')}</span><span class=chip>Sinir ${bar(C.ang,'#ff5a5a')}</span><span class=chip>Oklar: el · basılı tut E: okşa</span>`)}
function catEnd(){const ok=WZ.cat.res==='ok';WZ.cat.ph='done';if(!ok)GROUND[0].l='Kedinin kaçtığı duvar';
 if(ok){WZ.catHappy=true;st.anx=Math.max(0,st.anx-10);st.zBond++;wtalk([['','Kedi gözlerini kıstı ve mırlamaya başladı: mrrr... mrrr...'],['Zeynep','Aaa, mırlıyor! Seni sevdi Ali!'],['Ali','(Bir kedi beni sevdi. Bugün güzel bir gün.)'],['Zeynep','Fotoğrafı çektim. Sana da atarım.']])}
 else{WZ.catGone=true;st.anx=Math.min(99,st.anx+6);wtalk([['','HHHSSSS! Kedi kulaklarını yatırıp tısladı ve duvarın arkasına kaçtı.'],['Zeynep','Ay, kaçtı! Hahaha, olsun.'],['Zeynep','Kediler de bizim gibi. Bazen dokunulmak istemiyorlar.'],['Ali','(Kedi bile benden kaçtı. ...Ama Zeynep güldü. O da bir şey.)']])}}
// --- Aseprite sprite'ları: calico kedi + Ali'nin 3D eli (kedi_sprite.js) ---
(function(){if(document.querySelector('script[data-kedi]'))return;const s=document.createElement('script');s.src='kedi_sprite.js';s.dataset.kedi=1;document.head.appendChild(s)})();
function sprNow(){return performance.now()/1000}
function sprSet(o,tag){if(o.tag!==tag){o.tag=tag;o.t0=sprNow()}}
function sprF(M,o,loop){const r=M.tags[o.tag],a=r[0],b=r[1];let tot=0;for(let i=a;i<=b;i++)tot+=M.ms[i];let ms=(sprNow()-o.t0)*1000;o.done=ms>=tot;if(loop)ms%=tot;else if(o.done)return b;
 for(let i=a;i<=b;i++){if(ms<M.ms[i])return i;ms-=M.ms[i]}return b}
function catDrawSpr(){const C=WZ.cat,K=window.KEDI_SPR,hiss=C.res==='hiss'||C.ang>70,now=sprNow();
 if(!C.sc){C.sc={tag:'bekle',t0:now};C.sh={tag:'bekle',t0:now};C.blink=now+2}
 const lv=C.ph==='out'&&C.res==='hiss'?(2.2-C.outT)*160:0;
 c.fillStyle='rgba(20,14,30,.55)';c.fillRect(0,0,W,H);const g=c.createRadialGradient(160,96,10,160,96,120);g.addColorStop(0,'rgba(255,190,140,.5)');g.addColorStop(1,'rgba(255,190,140,0)');c.fillStyle=g;c.fillRect(0,0,W,H);
 const pet=C.ph==='play'&&C.on,z=pet?catZone(C.hx,C.hy):null,bad=z&&CZ[z]&&!CZ[z].g;
 // kedi durumu
 let ct;
 if(C.ph==='out')ct=C.res==='ok'?'mutlu':'tisla';
 else if(hiss)ct='tisla';
 else if(pet&&z===C.want&&C.purr>15)ct='mirla';
 else if(C.ang>35||bad)ct='rahatsiz';
 else if(C.ph==='play'&&C.hint>0&&C.want.endsWith('L'))ct='egil_sol';
 else if(C.ph==='play'&&C.hint>0&&C.want.endsWith('R'))ct='egil_sag';
 else if(C.purr>60)ct='mirla';
 else ct=C.sc.tag==='kirp'&&!C.sc.done?'kirp':'bekle';
 if(ct==='bekle'&&now>C.blink){ct='kirp';C.blink=now+2.4+Math.random()*2.5;C.sc.tag=''}
 sprSet(C.sc,ct);const cl=!(ct==='kirp'||ct.startsWith('egil')),cf=sprF(K.cat,C.sc,cl);
 const shake=hiss&&C.ph==='play'?Math.round((Math.random()-.5)*2):0;
 c.drawImage(K.cat.img,cf*K.cat.w,0,K.cat.w,K.cat.h,Math.round(96+lv+shake),24,K.cat.w,K.cat.h);
 if(C.ph==='play'&&C.hint>0&&Math.floor(now*4)%2){const w=CZ[C.want];heart(w.x,w.y-w.r-4,1,'#ff9ab0')}
 if(hiss)txt('HHSSSS!',262,96,'#ff6a6a',12);
 // el durumu
 if(C.ph==='play'||C.ph==='out'){let ht;
  if(C.ph==='out')ht=C.res==='ok'?'mutlu':'irkil';
  else if(bad){ht='irkil';C.irkT=now+.5}
  else if(C.irkT&&now<C.irkT)ht='irkil';
  else if(pet&&z===C.want)ht=(C.want==='cene'||C.want.startsWith('yanak'))?'kasi':'oksa';
  else if(pet)ht=z?'oksa':'pat';
  else ht=C.ang>50?'titre':'bekle';
  sprSet(C.sh,ht);const hf=sprF(K.hand,C.sh,ht!=='irkil');
  const hx=Math.round(C.ph==='out'?C.ohx:C.hx),hy=Math.round(C.ph==='out'?C.ohy:C.hy);if(C.ph==='play'){C.ohx=C.hx;C.ohy=C.hy}
  c.drawImage(K.hand.img,hf*K.hand.w,0,K.hand.w,K.hand.h,hx-K.hand.hot[0],hy-K.hand.hot[1],K.hand.w,K.hand.h)}
 if(C.ph==='play'&&C.msgT>0)speech(70,48,C.msg,C.msg,false)}
function catDraw(){if(window.KEDI_SPR&&KEDI_SPR.cat.img.ok&&KEDI_SPR.hand.img.ok)return catDrawSpr();const C=WZ.cat,v=CATV[5],hiss=C.res==='hiss'||C.ang>70,purring=C.res==='ok'||(C.purr>40&&!hiss);
 const lv=C.ph==='out'&&C.res==='hiss'?(2.2-C.outT)*160:0;
 c.fillStyle='rgba(20,14,30,.55)';c.fillRect(0,0,W,H);const g=c.createRadialGradient(160,96,10,160,96,120);g.addColorStop(0,'rgba(255,190,140,.5)');g.addColorStop(1,'rgba(255,190,140,0)');c.fillStyle=g;c.fillRect(0,0,W,H);
 c.save();c.translate(lv+C.lean+(hiss?(Math.random()-.5)*2:0)+(purring?Math.sin(C.t*40)*.6:0),0);
 const B=v.b,O=v.p,K=v.s;
 R(100,140,120,40,B);R(110,150,30,30,O);R(185,148,30,32,K);
 if(hiss){poly([[106,62],[100,40],[132,56]],B);poly([[214,62],[220,40],[188,56]],K)}else{poly([[108,58],[116,22],[140,48]],B);poly([[212,58],[204,22],[180,48]],K);poly([[114,50],[118,30],[132,46]],'#f0a0b0');poly([[206,50],[202,30],[188,46]],'#f0a0b0')}
 circ(160,96,52,B);circ(186,72,26,K);circ(132,78,20,O);circ(160,96,40,B);circ(178,78,14,K);circ(140,82,12,O);
 R(126,118,68,26,B);circ(160,132,16,'#fff8f0');
 if(purring&&!hiss){R(136,92,14,2,'#2a2a2a');R(170,92,14,2,'#2a2a2a');R(134,90,2,2,'#2a2a2a');R(184,90,2,2,'#2a2a2a')}
 else{for(const ex of[142,178]){circ(ex,92,8,'#d8c040');R(ex-1,86,hiss?2:4,12,'#1a1a1a');R(ex+2,88,2,2,'#fff')}}
 poly([[154,108],[166,108],[160,114]],'#e07a8a');
 if(hiss){R(150,118,20,8,'#5a1a2a');R(152,118,2,4,'#fff');R(166,118,2,4,'#fff')}else{R(156,116,4,1,'#8a5a5a');R(160,116,4,1,'#8a5a5a');R(159,114,1,2,'#8a5a5a')}
 for(let i=0;i<3;i++){R(100,108+i*5,40,1,'rgba(255,255,255,.8)');R(180,108+i*5,40,1,'rgba(255,255,255,.8)')}
 if(C.ph==='play'&&C.hint>0&&Math.floor(C.t*4)%2){const w=CZ[C.want];heart(w.x,w.y-w.r-4,1,'#ff9ab0')}
 c.restore();
 if(purring){for(let i=0;i<3;i++){const a=(C.t*2+i)%1;txt('mrrr',230+i*6,70-a*30,`rgba(255,255,255,${1-a})`,7)}}
 if(hiss)txt('HHSSSS!',160,24,'#ff6a6a',12);
 if(C.ph==='play'){const st2=C.on?Math.sin(C.stroke)*4:0;const hx=Math.round(C.hx+st2),hy=Math.round(C.hy);
  R(hx-6,hy-2,12,10,SKIN);R(hx-6,hy-6,3,5,SKIN);R(hx-3,hy-8,3,7,SKIN);R(hx,hy-8,3,7,SKIN);R(hx+3,hy-6,3,5,SKIN);R(hx-5,hy+8,10,6,'#2c3a66');R(hx-6,hy-2,12,1,'#c98d66');
  if(C.msgT>0)speech(70,48,C.msg,C.msg,false)}}

// --- tek başına + doktor ---
const AL={};
SC.alone={enter(){Object.assign(AL,{x:40,an:0,cam:0,s:0,t:0,th:'',thL:0})},
 update(dt){AL.t+=dt;if(AL.thL>0)AL.thL-=dt;if(busy())return;
  const ix=(keys.R?1:0)-(keys.L?1:0);if(ix)AL.an+=dt;else AL.an=0;AL.x=clamp(AL.x+ix*55*dt,20,660);AL.cam=clamp(AL.x-120,0,700-W);
  if(AL.s===0&&AL.x>120){AL.s=1;AL.th='Neden hayır dedim...';AL.thL=3}
  if(AL.s===1&&AL.x>240){AL.s=2;AL.th='Zeynep şimdi ne düşünüyor?';AL.thL=3}
  if(AL.s===2&&AL.x>360){AL.s=3;AL.an=0;SFX.alarm();say([['','Telefonun titredi. Hatırlatıcı:'],['','“Dr. Aylin Kaya · Çocuk ve Ergen Psikiyatrisi · Bugün 16:30”'],['Ali','(Randevu! Bugündü! Annem iki hafta önce almıştı.)'],['Ali','(Ya doktor bana “deli” derse? Ya her şey daha kötü olursa?)'],['Ali','(Korkuyorum. Ama gideceğim.)']],()=>go('doctor'))}
  anxHud('Eve tek başına yürüyorsun · → yürü')},
 draw(){drawSunset();drawMid(AL.cam*.6);c.fillStyle='rgba(120,90,160,.15)';c.fillRect(0,0,W,150);c.save();c.translate(-q4(AL.cam),0);
  sidewalk({x:-20,y:150,w:760},false);for(const x of[200,460])lamp(x);
  const f=AL.an?(Math.floor(AL.an*7)%2)+1:0;c.fillStyle='rgba(0,0,0,.18)';c.fillRect(AL.x-30,149,30,2);drawAli(AL.x,150,{bag:true,dir:1,f});
  if(AL.thL>0)bubble(AL.x,110,AL.th);if(AL.s>=3){R(AL.x+6,120,5,8,'#222');R(AL.x+7,121,3,5,'#7ad0ff')}
  c.restore()}};
function drawDoc(x,y,dir,t,f,o){o=o||{};x=q4(x);y=q4(y);const P=sp(x-6,y-22,dir),l=anL(f||0);c.fillStyle='rgba(0,0,0,.25)';c.fillRect(x-5,y-1,10,2);
 P(3+l,16,2,5,'#3a3a4a');P(7-l,16,2,5,'#3a3a4a');P(2+l,21,3,1,'#222');P(7-l,21,3,1,'#222');
 if(o.reach){P(10,11,8,2,'#f4f4f2');P(18,11,1,2,SKIN);if(o.reach==='steth'){P(18,10,2,3,'#9aa0a8');P(19,11,1,1,'#d8dce0');P(9,10,1,2,'#888');P(10,9,8,1,'#888')}if(o.reach==='light'){P(18,9,1,3,'#ddd');P(19,10,1,1,'#fff6a0')}if(o.reach==='bp'){P(18,12,2,3,'#2a2a2a');P(17,11,1,1,'#555')}}
 P(1,9,10,9,'#f4f4f2');P(5,9,2,7,'#7a9ac0');P(3,10,1,5,'#888');P(3,15,2,1,'#888');P(8,11,2,2,'#c03030');P(1,16,1,1,SKIN);P(10,16,1,1,SKIN);
 P(3,2,6,7,SKIN);P(2,0,8,3,'#5a3a2a');P(2,3,2,4,'#5a3a2a');P(1,0,3,3,'#5a3a2a');P(6,4,3,1,'#333');P(7,5,1,1,'#1a1010');P(7,7,2,1,'#c06a6a')}
const DC={};if(window.anWrap){drawZeyW=anWrap('zeyw',drawZeyW,{waist:18,f:a=>a[4]||0,d:a=>a[2]});drawDoc=anWrap('doc',drawDoc,{waist:16,d:a=>a[2],f:a=>a[4]||0})}
SC.doctor={enter(o){Object.assign(DC,{ph:'wait',t:0,num:44,nt:0,wt:0,off:0,fled:0,need:'L',hist:[],flash:0});
  if(o&&o.after){Object.assign(DC,{ph:'after',num:47,sit:1,ax:238,dx:200,door:0,et:0,hb:0,s1:1,s2:1});say(docAfter(),()=>{st.doctor=true;go('evening')});return}
  say([['','Devlet hastanesi. Poliklinik koridoru. Sıra numaran: 47.'],['Ali','(Herkes bana bakıyor gibi. Bakmıyorlar, biliyorum. Ama gibi.)']])},
 update(dt){DC.t+=dt;if(DC.flash>0)DC.flash-=dt;if(busy())return;
  if(DC.ph==='wait'){DC.nt+=dt;st.anx=Math.min(95,st.anx+.8*dt);if(DC.nt>2.2){DC.nt=0;DC.num++;snd(880,.15,'sine',.05);snd(660,.2,'sine',.05,0,.15);
    if(DC.num>=47){DC.ph='room0';say([['Anons','47 numara. 3 numaralı oda.'],['Ali','(Benim. Kalk Ali.)']],()=>{DC.ph='walkin';DC.ax=-4;DC.door=0;DC.sit=0;DC.dx=-20;DC.s1=DC.s2=0;snd(300,.2,'triangle',.03)})}}
   anxHud('Sıra numaran: 47 · Ekrandaki numara: '+DC.num);return}
  if(DC.ph==='walkin'){DC.door=Math.min(1,DC.door+dt*3);DC.ax+=36*dt;if(DC.ax>=238){DC.ax=238;DC.ph='sitdn';DC.et=0;snd(500,.08,'square',.02,300)}anxHud('3 numaralı oda');return}
  if(DC.ph==='sitdn'){DC.et+=dt;DC.door=Math.max(0,DC.door-dt*2);if(DC.et>.45){DC.sit=1;DC.ph='alone';snd(1400,.12,'sawtooth',.008,700);
    say([['','Muayene odası. Dezenfektan kokusu. Duvarda bir kalp şeması, köşede bir lavabo.'],['Ali','(Sedyeye oturdum. Altımdaki kağıt her kıpırdadığımda hışırdıyor.)'],['Ali','(Bacağım kendi kendine sallanıyor. Duramıyor.)'],['','Kapı açılıyor.']],()=>{DC.ph='docin';DC.dx=-6;snd(300,.2,'triangle',.03)})}return}
  if(DC.ph==='docin'){DC.door=DC.dx<40?Math.min(1,DC.door+dt*3):Math.max(0,DC.door-dt*2);DC.dx+=30*dt;if(DC.dx>=200){DC.dx=200;DC.ph='greet';
    say([['Dr. Aylin','Merhaba Ali, ben Dr. Aylin. Hoş geldin.'],['Dr. Aylin','Konuşmadan önce seni bir muayene edeyim, olur mu? Rutin şeyler.'],['Ali','O-olur.']],()=>{DC.ph='steth';DC.et=0;DC.hb=0})}return}
  if(DC.ph==='steth'){DC.et+=dt;DC.hb-=dt;const bpm=Math.max(84,124-DC.et*7);if(DC.hb<=0){DC.hb=60/bpm;snd(62,.12,'sine',.24);snd(52,.12,'sine',.2,0,.13);DC.beat=.18}DC.beat=Math.max(0,(DC.beat||0)-dt);
   if(DC.et>1.3&&!DC.s1){DC.s1=1;say([['Dr. Aylin','Derin bir nefes al... Tut... Şimdi yavaşça ver.'],['Ali','(Hhhh... Kalbimi kulaklarımda duyuyorum.)']])}
   if(DC.et>5){DC.ph='light';DC.et=0;say([['Dr. Aylin','Kalbin hızlı ama ritmi düzgün. Şimdi gözlerine bakacağım. Işığa bak, gözünü kırpma.']])}anxHud('Nabız: '+Math.round(bpm));return}
  if(DC.ph==='light'){DC.et+=dt;if(DC.et>3.2){DC.ph='bp';DC.et=0;DC.pump=0;say([['Dr. Aylin','Göz bebeklerin normal. Son olarak tansiyonuna bakalım. Kolunu uzat.']])}anxHud('Işığa bak');return}
  if(DC.ph==='bp'){DC.et+=dt;DC.pump-=dt;if(DC.et<2.2&&DC.pump<=0){DC.pump=.3;snd(170,.12,'sawtooth',.022,110)}
   if(DC.et>3.8&&!DC.s2){DC.s2=1;snd(900,.1,'sine',.04);
    say([['','Tansiyon 128/82 · Nabız 104'],['Dr. Aylin','Fiziksel olarak her şey yolunda, Ali. Kalbin sağlam, ciğerlerin temiz.'],['Ali','Ama... o zaman neden böyle oluyor?'],['Dr. Aylin','İşte bunu konuşalım. Kalbin bu kadar hızlıysa, sebebi vücudunda değil.']],()=>{DC.ph='room';docTalk()})}
   anxHud('Tansiyon ölçülüyor...');return}
  if(DC.ph==='wave'){DC.wt+=dt;let w=DC.wt<6?40+60*DC.wt/6:DC.wt<9?100:100-75*(DC.wt-9)/6;
   if(st.breath){const o=DC.need==='L'?'R':'L';if(hit(DC.need)){DC.off=Math.min(30,DC.off+3);DC.need=o}else if(hit(o))DC.off=Math.max(0,DC.off-2)}
   w=Math.max(20,w-DC.off);st.anx=w;DC.hist.push(w);if(DC.hist.length>200)DC.hist.shift();
   if(w>70&&(hit('E')||hit('J'))){DC.fled++;DC.wt=0;DC.off=0;DC.hist=[];SFX.bad();banner('Kaçtın. Dalga yeniden geliyor...',1.4);return}
   if(DC.wt>=15){DC.ph='after';st.anx=25;say(docAfter(),()=>{st.doctor=true;go('evening')})}
   anxHud(w>70?'KAÇMA. İzle. '+(st.breath?'A/D ile nefes al.':'Nefes al.'):'Dalgayı izle...');return}
  anxHud('Dr. Aylin’in odası')},
 draw(){if(DC.ph==='wait'||DC.ph==='room0'){R(0,0,W,H,'#d8ece8');R(0,110,W,40,'#c8e0da');R(0,108,W,2,'#9ac0b8');R(0,150,W,30,'#c8d0d0');for(let x=0;x<W;x+=16)R(x,150,1,30,'#b8c0c0');
   R(120,20,80,24,'#222');txt('SIRA '+DC.num,160,32,DC.num>=47?'#ff5050':'#ff9040',12);R(30,30,60,40,'#fff');txt('Ruh sağlığı',60,44,'#2a6a5a',7);txt('da sağlıktır',60,54,'#2a6a5a',7);R(252,124,16,26,'#e8f4f8');R(254,113,12,11,'#9ad0f0');R(256,111,8,2,'#5a8ab0');R(258,132,4,3,'#c03030');
   for(let x=20;x<310;x+=22){if(x>234&&x<276)continue;R(x,124,18,11,'#2a60c0');R(x+1,124,16,1,'#4a80e0');R(x,135,18,3,'#2350a8');R(x+2,138,2,12,'#555');R(x+14,138,2,12,'#555')}
   AN.k=1.7;drawTeyze(40,154,{dir:1});drawDede(84,154,{dir:1});drawKadin(170,154,{dir:-1});drawStudent(206,154,{dir:-1,shirt:'#5a7a3a',pants:'#2a2a33',hair:'#4a2a1a',acc:'phone',t:DC.t});drawStudent(290,154,{dir:-1,shirt:'#b84a4a',pants:'#3a3a48',hair:'#1a1010',acc:'sling',t:DC.t});drawAli(122,154,{bag:true,dir:1,red:clamp((st.anx-60)/40,0,1)*.4});AN.k=1;
   if(Math.floor(DC.t*2)%2&&st.anx>60)R(128,118,1,4,'#9fd3ff');return}
  drawExamRoom();
  if(DC.ph==='wave'){c.fillStyle='rgba(20,30,50,.8)';c.fillRect(20,20,280,120);txt('KAYGI DALGASI',160,30,'#cfe3ff',8);
   c.strokeStyle='#7fb0ea';c.lineWidth=2;c.beginPath();DC.hist.forEach((v,i)=>{const x=30+i*1.3,y=130-v*.9;i?c.lineTo(x,y):c.moveTo(x,y)});c.stroke();c.lineWidth=1;
   const last=DC.hist.length?DC.hist[DC.hist.length-1]:40,lx=30+(DC.hist.length-1)*1.3,ly=130-last*.9;c.save();c.translate(lx,ly);c.scale(.7,.7);drawAli(0,0,{dir:1});c.restore();
   R(30,130-70*.9,260,1,'rgba(255,90,90,.5)');
   if(last>70&&Math.floor(DC.t*3)%2)txt('KAÇ!  [E]',240,50,'#ff6a6a',10)}}};
function sitAli(x,seatY,dir,K,o){const bi=st.bot,bc=['#3b3f4a','#3d5d8c','#2a2a33','#5a7a4a'][bi]||'#3b3f4a',jig=st.anx>55?Math.abs(Math.sin(DC.t*16))*K*.6:0;
 c.save();c.beginPath();c.rect(x-40,0,80,seatY+.4);c.clip();AN.k=K;drawAli(x,seatY+6*K,Object.assign({dir,noBob:true},o||{}));AN.k=1;c.restore();
 const kx=x+dir*6*K,a=Math.min(x-2*K,kx),b=Math.max(x+2*K,kx);R(a,seatY-2.2*K,b-a,2.2*K,bc);R(kx-K,seatY-jig,2*K,6*K,bi===3?SKIN:bc);R(dir>0?kx-K:kx-2*K,seatY+6*K-jig,3*K,K,SHOE)}
function drawExamRoom(){const t=DC.t,K=1.75,ph=DC.ph;
 R(0,0,W,H,'#e4eee8');R(0,0,W,6,'#d2e0d8');R(0,108,W,42,'#cfe2d8');R(0,106,W,2,'#a8c4b8');R(0,150,W,30,'#cbc4b4');for(let x=0;x<W;x+=22)R(x,150,1,30,'#bab2a2');R(0,150,W,2,'#a89e8c');
 for(const lx of[70,240]){R(lx,6,40,3,'#f4f8f6');c.globalAlpha=.2;R(lx-6,9,52,10,'#fff');c.globalAlpha=1}
 const dop=DC.door||0;R(8,74,44,76,'#8a7a6a');R(11,77,38,73,'#2a2622');R(11,77,38*(1-dop*.85),73,'#c8b090');R(14,80,32*(1-dop*.85),30,'#d4bc9c');R(14,114,32*(1-dop*.85),32,'#d4bc9c');R(11+38*(1-dop*.85)-5,112,3,4,'#e0c060');R(20,63,22,9,'#1f4a8a');txt('3',31,67.5,'#fff',6);
 R(62,54,32,30,'#f4f4f0');R(64,56,28,26,'#dfe8ec');R(77,56,1,26,'#c0c8cc');R(60,100,36,4,'#eef4f6');R(62,104,32,10,'#d8e0e4');R(76,92,2,8,'#9aa4a8');R(76,92,7,2,'#9aa4a8');R(60,114,36,36,'#ece8de');R(77,116,1,32,'#c8c0b0');R(70,126,4,2,'#a89e8c');R(82,126,4,2,'#a89e8c');R(98,88,8,12,'#f0f0f0');R(99,86,6,3,'#4a9ad0');
 R(108,28,32,42,'#fff');R(109,29,30,40,'#fdf8f2');circ(119,44,5.5,'#d04050');circ(127,44,5.5,'#d04050');poly([[114,46],[132,46],[123,58]],'#d04050');R(117,40,2,8,'#5a7ad0');txt('KALP',123,64,'#2a6a5a',5);
 R(146,32,42,30,'#f8f4ea');txt('KAYGI',167,42,'#2a6a5a',7);txt('= DALGA',167,53,'#2a6a5a',6);
 circ(204,22,7,'#fff');circ(204,22,6,'#f6f6f2');R(204,17,1,5,'#333');R(204,22,4,1,'#333');
 R(222,22,84,58,'#fff');R(226,26,76,50,'#a9d8f2');R(263,26,2,50,'#fff');for(let y=27;y<48;y+=3)R(226,y,76,1,'rgba(255,255,255,.6)');circ(290,70,9,'#7ab868');R(226,66,76,10,'#8ac078');
 R(196,10,120,2,'#9aa8b0');for(let i=0;i<6;i++){R(198+i*4,12,3,94,i%2?'#9ad0d8':'#86bcc6')}
 // masa + bilgisayar + sandalye
 R(108,130,70,5,'#8a5a32');R(108,130,70,1,'#a87448');R(110,135,66,15,'#7a4c28');R(142,137,1,13,'#6a3c18');R(128,141,6,2,'#c8a070');R(152,141,6,2,'#c8a070');
 R(146,112,26,16,'#2a2a30');R(148,114,22,12,'#5a8ab0');R(150,116,10,1,'#a8d0f0');R(150,119,14,1,'#a8d0f0');R(157,128,4,2,'#2a2a30');R(114,126,16,4,'#f4f4f0');R(132,125,8,5,'#e8e0d0');R(170,122,5,8,'#e0e0e0');
 R(182,124,14,4,'#2a2a30');R(194,104,3,22,'#2a2a30');R(188,128,2,20,'#3a3a40');R(183,147,12,2,'#3a3a40');
 // sedye
 const sx=214,sw=92;R(sx+4,136,3,14,'#8a9aa0');R(sx+sw-8,136,3,14,'#8a9aa0');R(sx+2,145,sw-4,2,'#8a9aa0');
 R(sx,128,sw,8,'#6aaec0');R(sx,128,sw,2,'#8ac8d8');R(sx+sw-22,116,24,13,'#6aaec0');R(sx+sw-22,116,24,2,'#8ac8d8');R(sx+6,127,sw-30,3,'#fafaf6');R(sx+sw-28,124,8,4,'#f0f0ea');R(sx+2,130,4,6,'#e8e8e4');
 // tansiyon aleti (duvar)
 R(276,88,16,14,'#e8e8e8');circ(284,95,5,'#fff');R(284,92,1,3,'#c03030');
 // karakterler
 if(DC.sit)sitAli(DC.ax,128,-1,K,{bag:false,red:clamp((st.anx-60)/40,0,1)*.4,sleepy:ph==='light'&&DC.et>.3&&DC.et<2.8&&Math.floor(DC.et*5)%3===0});
 else{AN.k=K;drawAli(DC.ax,150,{bag:true,dir:1,f:ph==='walkin'?(Math.floor(t*7)%2)+1:0});AN.k=1}
 if(DC.sit)R(296,139,10,11,'#2a6a4a'),R(296,139,10,2,'#3a8a5a'),R(299,136,4,3,'#1e4a32');
 if(DC.dx>-15){const walking=ph==='docin',rc=ph==='steth'?'steth':ph==='light'?'light':ph==='bp'&&DC.et<3.8?'bp':null;AN.k=K;drawDoc(DC.dx,150,1,t,walking?(Math.floor(t*6)%2)+1:0,{reach:rc});AN.k=1}
 if(ph==='steth'&&DC.beat>0){c.globalAlpha=DC.beat*4;heart(DC.ax-4*K,104,1,'#ff5a7a');c.globalAlpha=1}
 if(ph==='light'&&DC.et>.3&&DC.et<2.9){const fl=.55+Math.sin(t*30)*.15,hx=DC.dx+12.5*K,hy=150-11.5*K,ex=DC.ax-2*K,ey=128+6*K-17*K;c.save();c.globalCompositeOperation='lighter';c.fillStyle=`rgba(255,246,190,${.35*fl})`;c.beginPath();c.moveTo(hx,hy-1);c.lineTo(ex,ey-4);c.lineTo(ex,ey+4);c.lineTo(hx,hy+1);c.fill();const g=c.createRadialGradient(ex,ey,1,ex,ey,12);g.addColorStop(0,`rgba(255,250,210,${.6*fl})`);g.addColorStop(1,'rgba(255,250,210,0)');c.fillStyle=g;c.fillRect(ex-14,ey-14,28,28);c.restore()}
 if(ph==='bp'){const cx=DC.ax-3*K,cy=128+6*K-11*K;R(cx-3,cy-1,6,6,'#2a4a8a');R(cx-3,cy-1,6,1,'#4a6aaa');const pr=DC.et<2.2?DC.et/2.2*160:Math.max(0,160-(DC.et-2.2)*60),gx=160,gy=54;
  R(gx-24,gy-22,48,40,'rgba(14,9,26,.85)');R(gx-24,gy-22,48,1,'#7ab8c8');circ(gx,gy,13,'#f4f4f0');circ(gx,gy,12,'#fff');for(let i=0;i<=8;i++){const a=Math.PI*.75+i/8*Math.PI*1.5;R(gx+Math.cos(a)*10,gy+Math.sin(a)*10,1,1,'#333')}
  const na=Math.PI*.75+pr/200*Math.PI*1.5;c.strokeStyle='#c03030';c.lineWidth=1;c.beginPath();c.moveTo(gx,gy);c.lineTo(gx+Math.cos(na)*9,gy+Math.sin(na)*9);c.stroke();circ(gx,gy,1.5,'#333');txt(Math.round(pr)+' mmHg',gx,gy+15,'#fff',5)}
 if(st.anx>55&&DC.sit&&Math.floor(t*2)%2)R(DC.ax-3*K,128+6*K-21*K,1,4,'#9fd3ff')}
function docTalk(){say([['Dr. Aylin','(steteskobu boynuna asar, bir tabure çekip karşına oturur) Peki Ali... Bugün nasılsın? Gerçekten.']],()=>choose(['“İyiyim.”','“Aslında... pek iyi değilim.”'],i=>say((i===0?[['Dr. Aylin','Buraya kadar gelmişsin; bence bu da bir şey anlatıyor. İstersen bugünü anlat.']]:[['Dr. Aylin','Bunu söyleyebilmen çok değerli. Anlat bakalım.']]).concat([
 ['Ali','Her sabah midem düğüm oluyor. Kalbim hızlanıyor. Bugün marşta nefes alamadım. Ben... deli miyim?'],
 ['Dr. Aylin','Hayır, değilsin. Anlattığın şey kaygı, yani anksiyete. Çok yaygın ve tedavi edilebilir bir durum. Senin yaşında pek çok genç yaşıyor.'],
 ['Dr. Aylin','Kaygı çoğu zaman tek bir şey değildir. Küçük düşünceler birikir, birbirine yapışır, büyür.'],
 ['Dr. Aylin','Hadi bir şey deneyelim. Gözlerini kapat ve seni en çok neyin rahatsız ettiğini düşün. Ben buradayım.'],
 ['Ali','(Gözlerimi kapatıyorum... Beni en çok ne rahatsız ediyor?)']]),()=>{DC.ph='mind';go('mindboss')})))}
function docAfter(){return[['','Ali gözlerini açıyor. Muayene odası. Dr. Aylin karşısında oturmuş, gülümsüyor.'],
 ['Dr. Aylin','Tekrar hoş geldin. Uzun bir yolculuktu, değil mi?'],
 ['Ali','Siz... oradaydınız. Dedem de vardı. Kung-fu yapıyordu.'],
 ['Dr. Aylin','Zihnin seni korumak için çok yaratıcı yollar buluyor. Bu iyi bir şey.'],
 ['Dr. Aylin','Düşüncelerin birleşip bir canavara dönüştü; bastırdıkların da üstüne eklendi. Ama sen kaçmadın. Nefes aldın ve yüzleştin.'],
 st.bossLost?['Dr. Aylin','Bir ara yere düştün, sonra yine kalktın. Asıl beceri bu.']:['Dr. Aylin','Hiç yere düşmeden başardın. Bu gerçekten güçlü bir adım.'],
 ['Dr. Aylin','Kutu nefesini her gün dene. 4 al, 4 tut, 4 ver, 4 tut. Serviste, sınıfta, marşta...'],
 ['Dr. Aylin','Bir de defter tutmanı istiyorum. Kaygılı düşünceni yaz, mesela “Herkes bana gülecek.” Sonra kanıtlarına bak.'],
 ['Dr. Aylin','Haftaya yine görüşelim. Bu bir süreç; birkaç seansta fark etmeye başlarsın. Ailene ve güvendiğin insanlara anlatmak da çok iyi gelir.'],
 ['Ali','(Güvendiğim insanlar... Zeynep’e anlatabilir miydim acaba?)'],['Ali','Teşekkür ederim. Gerçekten.'],
 ['Dr. Aylin','Bu arada... dedene selam söyle.'],['Ali','...?!']]}
// --- akşam, evde ---
const EV={t:0};
SC.evening={enter(){EV.t=0;SC.room.enter({room:'salon',pos:[2.2,3.4]});RS.mom={gx:3.7,gy:3.6,dir:-1,walking:false};setHud('<span class=chip>Akşam · Evde</span>');
  const g=st.hwGrade||'orta',doc=st.path==='yalniz';let l=[];
  if(g==='iyi')l=[['Baba','Necati Hoca aradı. Ödevin tam doğruymuş! Aferin aslanım!'],['Ali','(Babam... beni övdü mü az önce?)'],['Baba','Serviste yaptım demiştin sabah. Hıh. Neyse... aferin.']];
  else if(g==='orta')l=[['Baba','Necati Hoca aradı. Ödevin yarımmış.'],['Baba','Yarım iş olmaz oğlum. Ama... yarısını yapmışsın, o da bir şey. Yarın tamamını görmek istiyorum.'],['Ali','(Kızmadı. Sanırım.)']];
  else{l=[['Baba','Necati Hoca aradı. Ödev hiç yokmuş!'],['Baba','Ali, bu ne demek? Biz senin yaşındayken...'],['Anne','Bey, çocuğa yüklenme. Bugün zor bir gün geçirdi.']];
   l=l.concat(doc?[['Ali','Baba... Bugün doktora gittim. Anksiyetem var. Akşamları kafam duruyor, ödevi yapamıyorum.'],['Baba','...'],['Baba','Neden daha önce söylemedin oğlum? ...Gel buraya.'],['','Baban sana sarıldı. Uzun zamandır ilk kez bu kadar uzun.']]:[['Ali','Özür dilerim baba. Yarın yapacağım.'],['Baba','Göreceğiz.']])}
  if(st.path==='zeynep')l=l.concat([['Anne','Yüzün gülüyor bugün. Hayırdır?'],['Ali','Hiiç. Bir arkadaşla yürüdük sadece.'],['Anne','Arkadaş, hı? (gülümser)']]);
  else if(doc&&g!=='kotu')l=l.concat([['Anne','Doktor nasıldı oğlum?'],['Ali','İyiydi anne. Haftaya yine gideceğim. Kaygı bir dalgaymış; yükseliyor ama iniyor.'],['Anne','Aferin benim cesur oğluma.']]);
  say(l,()=>go('end'))},
 update(dt){EV.t+=dt},
 draw(){SC.room.draw();c.fillStyle='rgba(30,20,70,.3)';c.fillRect(0,0,W,H);const g=c.createRadialGradient(240,70,4,240,70,90);g.addColorStop(0,'rgba(255,220,150,.35)');g.addColorStop(1,'rgba(255,220,150,0)');c.fillStyle=g;c.fillRect(0,0,W,H)}};
// --- final ---
SC.end={enter(){const c1=st.ch1||{total:0,v:'-'},hw=Math.round(st.hw||0),b=st.zBond||0;
  const Z=st.path==='zeynep'?(b>=6?['Yalnız değilsin','Zeynep’le yürüdün, kaygını anlattın. O da kendi yükünü paylaştı. Yarın yine birlikte yürüyeceksiniz.']:['Bir başlangıç','Zeynep’le yürüdün. Belki her şeyi anlatmadın ama yarın yine yürüyeceksiniz.'])
   :['Dalgayı izledin','Tek yürüdün ama bugünün en cesur adımını attın: doktora gittin. Kaygı bir dalga; yükselir ve iner. Haftaya yine gideceksin.'];
  const g={iyi:'İyi',orta:'Orta',kotu:'Kötü'}[st.hwGrade]||'-';
  showPanel(`<div class=card><small>4 bölüm tamam · Devam edecek...</small><h2>${Z[0]}</h2><p>${Z[1]}</p><div class=res>
  <span>1. bölüm (durak)</span><span>${c1.total}/320</span>
  <span>Ödev / Necati Hoca notu</span><span>%${hw} · ${g}</span>
  <span>Üst kontrolü uyarısı</span><span>${st.uniV||0}</span>
  <span>Dersler</span><span>${(st.les||[]).map(s=>s.split(': ')[1]).join(', ')||'-'}</span>
  <span>Çıkış kararı</span><span>${st.path==='zeynep'?'Zeynep’le yürüdün':'Tek yürüdün'}${XT.timeout?' (süre doldu)':''}</span>
  <span>Zeynep ile bağ</span><span>${'♥'.repeat(Math.min(8,b))||'-'}</span>
  <span>Panik atak</span><span>${st.panic||0}</span></div>
  <p class=sum>Gerçek hayatta kaygı yaşıyorsan bir uzmana, ailene ya da okulundaki rehber öğretmene anlatmak gerçekten işe yarar.</p>
  <button class=go data-a=again>Yarın sabah tekrar</button><button class=alt data-a=title>Ana menü</button></div>`);
  panelClick=b=>{if(b.dataset.a==='again'){resetStats();go('map',{ch:1})}if(b.dataset.a==='title')go('title')}},
 update(){},
 draw(){drawSunset();c.fillStyle='rgba(40,20,60,.35)';c.fillRect(0,0,W,H);tt+=1/60;for(let i=0;i<24;i++)heart((i*47)%W,(i*31+tt*10)%H,1,'rgba(255,120,160,.35)');
  R(0,140,W,40,'#5a4a5a');if(st.path==='zeynep'){drawAli(140,140,{dir:1,bag:true});drawZey(162,140,-1,tt);heart(151,112,2,'#ff4f7a')}else{drawAli(150,140,{dir:1,bag:true});R(156,118,5,8,'#222')}}};

// ===== EK: gerçekçi binalar, kedi cinsleri, tam ekran, geliştirici bölüm seçimi =====
const hsh=n=>{n=Math.imul(n^61,2654435761)>>>0;return(n^(n>>>13))>>>0};
const SHOPS=[['BERBER','#2a5a8a'],['ECZANE','#c0262d'],['EMLAK','#2a6a4a'],['KASAP','#8a2a2a'],['TERZİ','#5a3a6a'],['BÜFE','#c08a1a'],['MANAV','#3a7a2a'],['TERMİNAL','#3a4a6a'],['FIRIN','#a0602a'],['LOKANTA','#7a3a1a']];
drawMid=function(cam){const o=cam*.45,night=SKYP<.5;c.save();c.translate(0,-18);
 for(const a of APTS){const x=Math.round(a.x-o);if(x>W||x+a.w<0)continue;const hs=hsh(a.x+1000),top=148-a.h,col=a.col,dk=shade(col,.82),lt=shade(col,1.08);
  const pitched=hs%3===0,bal=hs%2===0,shopK=hs%5;
  if(pitched){poly([[x-3,top],[x+a.w+3,top],[x+a.w-8,top-12],[x+8,top-12]],'#9a4a3a');for(let i=0;i<4;i++)R(x-2+i*2,top-3-i*3,a.w+4-i*4,1,'#7a3a2e');R(x+a.w-18,top-17,5,9,'#8a6a5a');R(x+a.w-19,top-18,7,2,'#6a4a3a');R(x+16,top-22,1,10,'#555');R(x+12,top-20,9,1,'#555');R(x+13,top-17,7,1,'#555')}
  else{R(x-1,top-3,a.w+2,3,dk);if(a.sun){poly([[x+6,top-3],[x+20,top-3],[x+16,top-10],[x+2,top-10]],'#3a5a8a');for(let i=0;i<3;i++)R(x+4+i*5,top-9,1,6,'#6a8aba');R(x+20,top-9,9,6,'#e8e8e8');R(x+21,top-9,7,1,'#fff')}if(a.dish){circ(x+a.w-9,top-7,3,'#ddd');R(x+a.w-9,top-5,1,3,'#999')}R(x+a.w-26,top-8,6,5,'#b8b0a0')}
  R(x,top,a.w,a.h,col);R(x+a.w-3,top,3,a.h,dk);R(x,top,1,a.h,lt);
  R(x+a.w-6,top+2,1,a.h-2,'#8a8a8a');
  const floors=Math.floor((a.h-22)/14);
  for(let f=0;f<floors;f++){const y=top+6+f*14;R(x,y+11,a.w-3,1,dk);
   for(let wx=x+4,wi=0;wx<x+a.w-10;wx+=12,wi++){const k=hsh(a.x*7+f*13+wi);
    const lit=night?k%4===0:k%19===0;R(wx-1,y-1,9,10,'#f2efe8');R(wx,y,7,8,lit?'#e8c878':mixC(dk,'#6a7a8a',.5));
    if(!lit){R(wx+1,y+1,1,3,'rgba(255,255,255,.25)');R(wx+3,y,1,8,'#f2efe8')}
    if(k%5===1){R(wx,y,7,3,'#e8e0d0');R(wx,y+3,7,1,'#d8d0c0')}
    else if(k%5===2){for(let i=0;i<8;i+=2)R(wx,y+i,7,1,'#b8b0a0')}
    else if(k%5===3){R(wx,y,2,8,'#e0c8c8');R(wx+5,y,2,8,'#e0c8c8')}
    R(wx-1,y+8,9,1,'#c8c0b0');
    if(k%11===4){R(wx+8,y+3,4,4,'#d8d8d4');circ(wx+10,y+5,1.4,'#9a9a9a')}}
   if(bal&&f%2===0){R(x+2,y+9,a.w-7,2,shade(col,.7));for(let i=x+3;i<x+a.w-6;i+=2)R(i,y+6,1,3,'#8a8478');R(x+2,y+6,a.w-7,1,'#8a8478');
    if(hsh(a.x+f)%3===0){R(x+5,y+4,3,2,'#c04a30');R(x+5,y+3,3,1,'#4a8a3a');R(x+10,y+4,3,2,'#c04a30');R(x+10,y+3,3,1,'#4a8a3a')}}
   if(a.hali===f%3&&f%2===0){const hx=x+a.w/2-8;R(hx,y+10,16,11,'#a8323a');R(hx+2,y+12,12,7,'#283a6b');R(hx+6,y+14,4,3,'#e0a526');for(let i=0;i<16;i+=2)R(hx+i,y+21,1,2,'#f0e2c0')}
   if(a.line&&f===1){R(x+2,y-2,a.w-6,1,'#666');['#e04040','#4080e0','#f0f0f0','#e0c040','#7a5ab0'].forEach((cl,i)=>R(x+5+i*8,y-1,5,5+(i%2),cl))}}
  const gy=148-16;R(x,gy,a.w-3,16,shade(col,.9));R(x,gy,a.w-3,1,dk);
  if(shopK<3){const[nm,sc]=SHOPS[(hs>>>4)%SHOPS.length],sw=Math.min(a.w-12,40);R(x+3,gy+1,sw,5,sc);txt(nm,x+3+sw/2,gy+3.6,'#fff',4);
   R(x+3,gy+6,sw,9,'#7a8a96');R(x+3,gy+6,sw,1,'#5a6a76');for(let i=x+5;i<x+3+sw;i+=6)R(i,gy+7,1,8,'#9aaab6');for(let i=0;i<sw;i+=4){R(x+3+i,gy+6,2,2,sc);R(x+5+i,gy+6,2,2,'#f4f4f4')}
   R(x+sw+6,gy+4,7,12,'#5a3a2a')}
  else{R(x+a.w/2-6,gy+3,12,13,'#6a4a2a');R(x+a.w/2-5,gy+4,4,11,'#8fb3cc');R(x+a.w/2+1,gy+4,4,11,'#8fb3cc');R(x+a.w/2-8,gy+1,16,2,'#d8d0c0');R(x+a.w/2+8,gy+6,3,2,'#2a5a9a');R(x+4,gy+8,6,5,'#4a8a3a')}}
 c.restore();c.globalAlpha=.3;c.fillStyle=skyCols(SKYP)[2];c.fillRect(0,0,W,150);c.globalAlpha=1;if(typeof midYard==='function')midYard(cam);nightTint((1-SKYP)*.5)};
// --- kedi cinsleri (hepsi sokak kedisi) ---
const CATV=[{n:'sarman',b:'#e08a3a',s:'#a85a22',e:'#5a8a2a'},{n:'tekir',b:'#8a8478',s:'#4a4640',e:'#7aa02a'},{n:'kara',b:'#2a2628',s:'#1a1618',e:'#e0c030'},
 {n:'van',b:'#f2f0ea',s:'#dcd6cc',e:'#3a8ad0',e2:'#d0a020'},{n:'smokin',b:'#2a2628',s:'#2a2628',ch:'#f4f2ec',e:'#9ac040'},{n:'calico',b:'#f2ece0',s:'#2a2628',p:'#d0803a',e:'#c0a030'},{n:'boz',b:'#b8a890',s:'#8a7a62',e:'#5a8a6a',tip:1}];
let catN=0;
drawCat=function(x,y,s,dir,t,k){const v=k?(k.cv||(k.cv=CATV[(catN++)%CATV.length])):CATV[0];
 x=q4(x);y=q4(y);const ox=x-5,oy=y-8,P=(a,b,w,h,col)=>{c.fillStyle=col;c.fillRect(dir>0?ox+a:ox+10-a-w,oy+b,w,h)};
 const o=v.b,d=v.s;c.fillStyle='rgba(0,0,0,.25)';c.fillRect(x-5,y-1,10,2);
 const marks=(yy)=>{if(v.p){P(2,yy,2,2,v.p);P(5,yy+1,2,1,d)}else if(v.ch){P(6,yy+1,2,2,v.ch)}else if(v.n!=='kara'&&v.n!=='van'){P(3,yy,1,1,d);P(5,yy,1,1,d)}};
 if(s==='sleep'){P(1,4,8,4,o);marks(4);P(6,3,3,3,o);P(6,2,1,1,o);P(8,2,1,1,v.tip?mixC(o,'#000',.2):o);P(0,6,3,2,v.p?v.p:d);P(7,5,1,1,shade(o,.5));return}
 if(s==='crazy'){const j=Math.abs(Math.sin(t*20))*3;P(1,2-j,7,4,o);for(let i=0;i<7;i+=2)P(1+i,1-j,1,1,d);P(7,0-j,3,4,o);P(7,-1-j,1,1,o);P(9,-1-j,1,1,o);P(8,1-j,1,1,'#ff2020');P(0,0-j,1,3,d);P(2,6-j,1,2,o);P(6,6-j,1,2,o);return}
 P(2,3,5,5,o);marks(4);if(v.ch)P(6,4,2,3,v.ch);P(6,1,3,3,o);P(6,0,1,1,o);P(8,0,1,1,v.tip?shade(o,.7):o);P(8,2,1,1,v.e);if(v.e2)P(7,2,1,1,v.e2);P(0,6,3,1,v.p||d);P(1,5,1,1,v.p||d)};
// --- tam ekran ---
{const css=document.createElement('style');css.textContent=`
body.fs{overflow:hidden;background:#000}body.fs .top,body.fs .help{display:none}
body.fs .cab{max-width:none;padding:0;height:100vh;height:100dvh;display:grid;place-items:center}
body.fs .frame{padding:0;border-radius:0;box-shadow:none;background:none;width:min(100vw,calc(100vh*16/9));width:min(100vw,calc(100dvh*16/9))}
body.fs .screen{border:0;border-radius:0}
body.fs .pad{position:fixed;left:0;right:0;bottom:8px;margin:0;z-index:5;opacity:.8}
#fsb{position:absolute;right:1.2%;bottom:2.5%;z-index:3;background:rgba(20,14,30,.72);color:#fff;border:2px solid rgba(255,255,255,.35);border-radius:4px;font:inherit;font-size:.8em;padding:.1em .55em;pointer-events:auto;cursor:pointer}
#fsb:focus-visible,.dev button:focus-visible{outline:3px solid #ffd86b}
.dev{font-size:.78em}.dev h3{margin:.5em 0 .2em;font-size:1em;color:#1f2747}
.dev .g{display:flex;flex-wrap:wrap;gap:.3em}.dev .g button{background:#1f2747;color:#fff;border:0;border-radius:4px;padding:.25em .6em;font:inherit;cursor:pointer}
.dev .g button.t{background:#fff;color:#1f2747;border:2px solid #1f2747}.dev .g button.t b{color:#b3262e}`;document.head.appendChild(css);
 const scr=document.getElementById('screen');scr.insertAdjacentHTML('beforeend','<button id=fsb aria-label="Tam ekran">⛶ Tam ekran</button>');
 const fsb=document.getElementById('fsb'),upd=()=>{fsb.textContent=document.body.classList.contains('fs')?'✕ Küçült':'⛶ Tam ekran'};
 const toggle=()=>{if(!document.body.classList.contains('fs')){document.body.classList.add('fs');try{const r=document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen();if(r&&r.catch)r.catch(()=>{})}catch(e){}}
  else{document.body.classList.remove('fs');try{if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})}catch(e){}}upd()};
 fsb.addEventListener('click',e=>{e.stopPropagation();toggle();fsb.blur()});
 document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&document.body.classList.contains('fs')){document.body.classList.remove('fs');upd()}});
 addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('input'))return;if(e.key==='f'||e.key==='F'){toggle();e.preventDefault()}else if(e.key==='Escape'&&document.body.classList.contains('fs')&&!document.fullscreenElement){document.body.classList.remove('fs');upd()}});
 const hp=document.querySelector('.help ul');if(hp)hp.insertAdjacentHTML('beforeend','<li><kbd>F</kbd> tam ekran</li>')}
// --- geliştirici: bölüm seç ---
const DEV={hw:60,out:0,breath:1,anx:20};
const OUTS=[['Forma',0,0,0],['Sweat + kot',2,1,0],['T-shirt + şort',1,3,1]];
const JUMPS=[['1. Bölüm',[['Uyanma','wake'],['Yatak odası','room',{room:'bed'}],['Banyo','room',{room:'bath'}],['Yüz yıkama','wash'],['Mutfak','room',{room:'kitchen'}],['Kahvaltı','food'],['Salon','room',{room:'salon'}],['Sokak','street']]],
 ['2. Bölüm',[['Servis','bus']]],['3. Bölüm',[['Okul kapısı','school'],['Matematik','lesson',{i:0}],['Fizik','lesson',{i:1}],['Türkçe','lesson',{i:2}]]],
 ['4. Bölüm',[['Okul çıkışı','exit'],['Zeynep’le yürü','walkZ'],['Tek yürü','alone'],['Doktor','doctor'],['Zihin Canavarı','mindboss'],['Canavar · Faz 1','mindboss',{f1:1}],['Canavar · Son Form','mindboss',{p2:1}],['Akşam (Zeynep yolu)','evening',{p:'zeynep'}],['Akşam (doktor yolu)','evening',{p:'yalniz'}],['Final','end']]],
 ['Harita',[['Harita 1','map',{ch:1}],['Harita 2','map',{ch:2}],['Harita 3','map',{ch:3}],['Harita 4','map',{ch:4}]]]];
function devJump(sc,opt){opt=opt||{};resetStats();const s=st,O=OUTS[DEV.out];
 Object.assign(s,{top:O[1],bot:O[2],col:O[3],dressed:true,washed:true,ate:true,clean:80,tea:100,food:70,energy:70,kitchenSeen:true,simit:3,hw:DEV.hw,anx:DEV.anx,breath:!!DEV.breath,cologne:false,
  hwGrade:DEV.hw>=100?'iyi':DEV.hw>=50?'orta':'kotu',les:['Matematik: dinledi','Fizik: Zeynep’e baktı','Türkçe: uyudu'],uniV:DEV.out?2:0,zBond:4,path:opt.p||(sc==='alone'||sc==='doctor'||sc==='mindboss'?'yalniz':'zeynep'),
  ch1:{look:70,road:70,en:70,ch:10,total:220,v:'Zeynep seninle konuştu'}});
 if(sc==='wake'||(sc==='room'&&opt.room==='bed'))Object.assign(s,{dressed:false,washed:false,ate:false,kitchenSeen:false});
 if(sc==='room'&&opt.room==='bath'||sc==='wash')Object.assign(s,{washed:false,ate:false,kitchenSeen:false});
 if(sc==='room'&&opt.room==='kitchen'||sc==='food')Object.assign(s,{ate:false,kitchenSeen:sc==='food'});
 if(sc==='school'||sc==='lesson')s.les=[];
 hidePanel();go(sc,opt)}
window.__showDev=()=>showDev();function showDev(){const tg=(id,lab,val)=>`<button class=t data-d=${id}>${lab}: <b>${val}</b></button>`;
 showPanel(`<div class="card dev"><h2>Bölüm seç</h2><p>Geliştirici menüsü: istediğin sahneden başla. Ayarlar atlanan sahnelerin yerine geçer.</p>
 <div class=g>${tg('hw','Ödev','%'+DEV.hw)}${tg('out','Kıyafet',OUTS[DEV.out][0])}${tg('breath','Nefes tekniği',DEV.breath?'biliyor':'bilmiyor')}${tg('anx','Anksiyete',DEV.anx)}</div>
 ${JUMPS.map(([h,l],gi)=>`<h3>${h}</h3><div class=g>${l.map((j,ji)=>`<button data-j=${gi}-${ji}>${j[0]}</button>`).join('')}</div>`).join('')}
 <button class=alt data-a=back style="margin-top:.6em">Geri</button></div>`);
 panelClick=b=>{const d=b.dataset;if(d.a==='back'){go('title');return}
  if(d.d){if(d.d==='hw')DEV.hw=DEV.hw===0?60:DEV.hw===60?100:0;if(d.d==='out')DEV.out=(DEV.out+1)%3;if(d.d==='breath')DEV.breath=!DEV.breath;if(d.d==='anx')DEV.anx=DEV.anx===20?55:DEV.anx===55?90:20;showDev();return}
  if(d.j){const[g,j]=d.j.split('-').map(Number),it=JUMPS[g][1][j];devJump(it[1],it[2])}}}
{const _te=SC.title.enter;SC.title.enter=function(o){_te.call(this,o);const card=panel.querySelector('.card');if(card&&!card.querySelector('[data-a=dev]')){const btns=card.querySelectorAll('button');const last=btns[btns.length-1];last.insertAdjacentHTML('afterend',' <button class=alt data-a=dev>Bölüm seç (geliştirici)</button>')}
  const pc=panelClick;panelClick=b=>{if(b.dataset.a==='dev')showDev();else pc(b)}}}
{const _ee=SC.evening.enter;SC.evening.enter=function(o){if(o&&o.p)st.path=o.p;_ee.call(this,o)}}

// ===== SINIF v2: perspektif sınıf, 3 sıra dizisi, pencereden maç, NPC davranışları, Kim Milyoner sorusu =====
const PV={f:200,hz:64,h:1.15,cx:-1.25};
const P3=(X,Y,Z)=>[160+(X-PV.cx)*PV.f/Z,PV.hz+(PV.h-Y)*PV.f/Z];
const quad=(a,b,cc,d,col)=>poly([a,b,cc,d],col);
const RW=2.2,FZ=6.6,CH3=3;
// oturma düzeni: [X, Z, kim, davranış]
const SEATS=[
 [-1.8,5,'g','notes'],[-1.2,5,'b','look'],[-0.3,5,'b','notes'],[0.3,5,'g','notes'],[1.2,5,'b','notes'],[1.8,5,'g','look'],
 [-1.8,4.1,'b','notes'],[-1.2,4.1,'g','notes'],[-0.3,4.1,'g','look'],[0.3,4.1,'b','notes'],[1.2,4.1,'g','look'],[1.8,4.1,'b','notes'],
 [-1.8,3.2,'g','notes'],[-1.2,3.2,'osman','notes'],[-0.3,3.2,'b','look'],[0.3,3.2,'g','notes'],[1.2,3.2,'b','notes'],[1.8,3.2,'g','look'],
 [-1.8,2.3,'b','look'],[-0.3,2.3,'ahsen','phone'],[0.3,2.3,'zey','zey'],[1.2,2.3,'bahadir','sleep'],[1.8,2.3,'fiko','sleep']];
const HAIRS=['#2b1a12','#5a3a1a','#1a1010','#7a5030','#3a2418'];
function desk3(Xc,Z){const z0=Z+.12,z1=Z+.58,x0=Xc-.6,x1=Xc+.6,Y=.75;
 for(const lx of[x0+.05,x1-.05]){const a=P3(lx,0,z1-.04),b=P3(lx,Y,z1-.04);R(a[0]-.5,b[1],1.6,a[1]-b[1],'#3a4048');const a2=P3(lx,0,z0+.04),b2=P3(lx,Y,z0+.04);R(a2[0]-.7,b2[1],2,a2[1]-b2[1],'#4a5058')}
 quad(P3(x0,Y,z1),P3(x1,Y,z1),P3(x1,Y,z0),P3(x0,Y,z0),'#b88a58');quad(P3(x0,Y,z0),P3(x1,Y,z0),P3(x1,Y-.04,z0),P3(x0,Y-.04,z0),'#7a5a38');
 quad(P3(x0,.42,z1),P3(x1,.42,z1),P3(x1,.72,z1),P3(x0,.72,z1),'#5a6a62')}
function bench3(Xc,Z){const z=Z-.1,x0=Xc-.6,x1=Xc+.6;quad(P3(x0,.44,z-.06),P3(x1,.44,z-.06),P3(x1,.44,z+.16),P3(x0,.44,z+.16),'#8a6a48');
 quad(P3(x0,.5,z-.12),P3(x1,.5,z-.12),P3(x1,.64,z-.12),P3(x0,.64,z-.12),'#6a5038');for(const lx of[x0+.05,x1-.05]){const a=P3(lx,0,z-.1),b=P3(lx,.64,z-.1);R(a[0]-.7,b[1],2,a[1]-b[1],'#3a4048')}}
// ===== 2.5D hacimli piksel karakterler (sınıf) =====
let G=null;const GC=()=>G||c;
const RR=(x,y,w,h,col)=>{G.fillStyle=col;G.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
const VL=(()=>{const x=-.62,y=-.5,z=.6,n=Math.hypot(x,y,z);return[x/n,y/n,z/n]})();
const TON={};
function tones(b){return TON[b]||(TON[b]=[shade(b,.5),shade(b,.66),shade(b,.82),b,mixC(b,'#fff6e0',.25)])}
const BY=[[0,.5],[.75,.25]];
// piksel piksel gölgeleme; fn(px,py) -> null | [tonlar, 0..1]
function pix(x0,y0,x1,y1,fn){x0=Math.floor(x0);y0=Math.floor(y0);x1=Math.ceil(x1);y1=Math.ceil(y1);
 for(let y=y0;y<y1;y++){let rc=null,rs=0;
  for(let x=x0;x<=x1;x++){let col=null;if(x<x1){const r=fn(x+.5,y+.5);if(r){const T=r[0],n=T.length-1,v=clamp(r[1],0,1)*n,f=Math.floor(v),th=BY[y&1][x&1];col=T[Math.min(n,f+(v-f>.5+(th-.375)*.35?1:0))]}}
   if(col!==rc){if(rc){G.fillStyle=rc;G.fillRect(rs,y,x-rs,1)}rc=col;rs=x}}}}
const lit=(nx,ny,nz)=>nx*VL[0]+ny*VL[1]+nz*VL[2];
// küre/elips
function vEll(cx,cy,rx,ry,base,o){o=o||{};const T=Array.isArray(base)?base:tones(base),amb=o.amb??.28,k=o.k??.78;if(rx<.6||ry<.6)return;
 pix(cx-rx,cy-ry,cx+rx,cy+ry,(x,y)=>{const nx=(x-cx)/rx,ny=(y-cy)/ry,d=nx*nx+ny*ny;if(d>1)return null;if(o.clip&&!o.clip(x,y))return null;
  const nz=Math.sqrt(1-d);return[T,amb+k*Math.max(0,lit(nx,ny,nz))+(o.add?o.add(x,y,nx,ny):0)]})}
// gövde (sırttan): omuz yuvarlak, aşağı doğru hafif daralan silindir
function vTorso(cx,top,bot,hw,base,o){o=o||{};const T=tones(base),H=bot-top,rs=Math.max(2,hw*.42);
 pix(cx-hw-1,top,cx+hw+1,bot,(x,y)=>{const dy=y-top,t=dy/H;let w=hw*(1-.1*t);if(dy<rs){const q=(rs-dy)/rs;w*=.55+.45*Math.sqrt(1-q*q)}
  const nx=(x-cx)/w;if(Math.abs(nx)>1)return null;const ny=dy<rs?-.75*(1-dy/rs):.05,nz=Math.sqrt(Math.max(0,1-nx*nx-ny*ny));
  let v=.3+.72*Math.max(0,lit(nx,ny,nz))-t*t*.22;
  if(o.seam&&Math.abs(x-cx)<.7&&t>.12)v-=.2;
  if(o.yoke&&Math.abs(dy-H*.18)<.5&&Math.abs(nx)<.8)v-=.12;
  if(t>.6&&Math.abs(dy-H*.8-Math.sin(x*.5)*.8)<.5&&Math.abs(nx)<.6)v-=.14;
  return[T,v]})}
// saç: arkadan uzun saç perdesi, dikey tutam çizgileri
function vHairFall(cx,top,len,hw,base,o){o=o||{};const T=tones(base);
 pix(cx-hw-1,top,cx+hw+1,top+len,(x,y)=>{if(o.front&&Math.abs(x-cx)<o.front&&y>top+hw*.9)return null;if(o.side&&(x-cx)*o.side>-hw*.15&&y>top+hw*.75)return null;const t=(y-top)/len,w=hw*(1-.35*t*t)+(o.wave?Math.sin(y*.7+(o.ph||0))*.6:0),nx=(x-cx)/w;if(Math.abs(nx)>1)return null;
  if(t>.86&&(Math.floor(x)%3===0)&&t>.86+((Math.floor(x)*5)%7)/60)return null;
  const nz=Math.sqrt(1-nx*nx);let v=.22+.75*Math.max(0,lit(nx,-.1,nz))-t*.15;if(Math.floor(x+Math.sin(y*.3)*1.2)%3===0)v-=.1;
  let TT=T;if(o.roots&&y<top+o.roots)TT=tones(o.rootCol);return[TT,v]})}
// kafa arkası: saç kubbesi + ense
function vHeadBack(hx,hy,hr,hair,o){o=o||{};const sk=tones(SKIN);
 vEll(hx-hr*.98,hy+hr*.12,hr*.2,hr*.32,sk,{amb:.35});vEll(hx+hr*.98,hy+hr*.12,hr*.2,hr*.32,sk,{amb:.35});
 const T=tones(hair),fade=o.fade??.72,buzz=o.buzz;
 vEll(hx,hy,hr,hr*1.06,T,{add:(x,y,nx,ny)=>{let a=0;
  // tutam çizgileri tepe noktasından aşağı
  const ang=Math.atan2(ny+.6,nx),s=Math.floor(ang*hr*.9);if(!buzz&&s%3===0&&ny>-.3)a-=.08;
  if(ny>fade)a-=.35*(ny-fade)/(1-fade)*(buzz?1.6:1);return a},clip:o.clip});
}
// profil yüz (yana bakış)
function vProfile(hx,hy,hr,sd,hair){const sk=tones(SKIN);
 vEll(hx+sd*hr*.45,hy+hr*.18,hr*.62,hr*.78,sk,{clip:(x,y)=>((x-hx)*(x-hx))/(hr*hr)+((y-hy)*(y-hy))/(hr*hr*1.1)<=1.02});
 vEll(hx-sd*hr*.15,hy-hr*.05,hr*.9,hr*1.02,hair,{clip:(x,y)=>(y<hy+hr*(-.05+.25*(1-((x-hx)*sd/hr)))||(x-hx)*sd<hr*.05)});
 const ex=Math.round(hx+sd*hr*.62),ey=Math.round(hy+hr*.12);RR(ex,ey,1,1,'#2a1810');RR(Math.round(hx+sd*hr*1.02),Math.round(hy+hr*.35),1,Math.max(1,hr*.2),shade(SKIN,.8));
 RR(Math.round(hx-sd*hr*.05)-0,Math.round(hy+hr*.2),1,Math.max(1,hr*.25),shade(SKIN,.72))}
// önden yüz (Zeynep dönünce / hoca)
function vFace(hx,hy,hr,o){const sk=tones(o.skin||SKIN),hair=o.hair;
 if(hair&&o.long)vHairFall(hx,hy-hr*.4,hr*(o.long),hr*1.32,hair,{wave:o.wave,front:hr*.6});
 vEll(hx,hy+hr*.08,hr*.86,hr*1.0,sk);
 const ew=Math.max(1,Math.round(hr*.22)),ey=Math.round(hy+hr*.12),dx=(o.look||0)*hr*.18;
 for(const s of[-1,1]){const ex=Math.round(hx+s*hr*.36+dx-ew/2);
  if(o.closed){RR(ex,ey+1,ew,1,'#3a2018')}else{RR(ex,ey,ew,Math.max(1,ew),'#fbf7f2');RR(ex+(s>0?0:ew-1)+(o.look>0?1:0)*0,ey,Math.max(1,ew-1),Math.max(1,ew),'#2a1810');if(ew>1)RR(ex,ey,1,1,'#fff')}
  RR(ex-(s<0?0:0),ey-Math.max(1,Math.round(hr*.22)),ew+1,1,o.brow||shade(hair||'#3a2a20',.9))}
 RR(Math.round(hx+dx*.6),Math.round(hy+hr*.38),1,Math.max(1,Math.round(hr*.18)),shade(o.skin||SKIN,.78));
 if(o.blush){G.globalAlpha=.45;vEll(hx-hr*.5,hy+hr*.5,hr*.2,hr*.1,'#f08a90',{amb:.9,k:0});vEll(hx+hr*.5,hy+hr*.5,hr*.2,hr*.1,'#f08a90',{amb:.9,k:0});G.globalAlpha=1}
 if(o.smile){const mw=Math.max(2,Math.round(hr*.5)),my=Math.round(hy+hr*.66);RR(Math.round(hx-mw/2+dx*.5),my,mw,1,'#b8424e');RR(Math.round(hx-mw/2+dx*.5)-1,my-1,1,1,'#b8424e');RR(Math.round(hx+mw/2+dx*.5),my-1,1,1,'#b8424e')}
 else RR(Math.round(hx-hr*.18+dx*.5),Math.round(hy+hr*.66),Math.max(1,Math.round(hr*.36)),1,shade(o.skin||SKIN,.62));
 if(o.mous){vEll(hx+dx*.5,hy+hr*.55,hr*.42,hr*.12,o.mous,{amb:.5})}
 if(hair){if(o.bald){vEll(hx-hr*.86,hy-hr*.05,hr*.2,hr*.45,hair);vEll(hx+hr*.86,hy-hr*.05,hr*.2,hr*.45,hair)}
  else vEll(hx,hy-hr*.35,hr*.95,hr*.75,hair,{clip:(x,y)=>y<hy-hr*.42+Math.abs(x-hx-dx)*.25*(o.part?1:0)+(o.long?Math.abs(x-hx)>hr*.6?hr*2:0:0)})}
 if(o.glasses){const gw=Math.max(2,Math.round(hr*.42)),gy=ey-1;for(const sd of[-1,1]){const gx=Math.round(hx+sd*hr*.36+dx-gw/2);if(gw>=4){G.strokeStyle='#2a2a30';G.lineWidth=1;G.strokeRect(gx+.5,gy+.5,gw,Math.round(gw*.7))}else{RR(gx-1,gy,gw+1,1,'#2a2a30');G.globalAlpha=.45;RR(gx,gy+1,gw,1,'#bfe0f0');G.globalAlpha=1}}RR(Math.round(hx+dx-.5),gy,1,1,'#2a2a30')}}
function softShadow(cx,cy,rx,ry,a){G.save();G.globalAlpha=a;G.fillStyle='#1a1420';G.beginPath();G.ellipse(cx,cy,Math.max(1,rx),Math.max(.5,ry),0,0,7);G.fill();G.restore()}

// --- öğrenci (sırttan) ---
const UNI=['#f2f0ea','#2a3560','#f2f0ea','#3a4a6e','#e9e6dc'];
function seatedRaw(X,Z,who,beh,t,i,Q){const s=PV.f/Z,u=v=>v*s,ph=i*1.7;
 const big=who==='bahadir'?1.22:who==='fiko'?.94:1,sleep=beh==='sleep';
 const[bx,by]=P3(X,.45,Z),hw=u(.2*big);
 let headY=1.12,hx0=0;if(beh==='notes')headY-=.05+Q.bob*.04;if(beh==='phone')headY-=.08;if(sleep)headY=.83;
 const top=sleep?.84:.97,[,ty]=P3(X,top,Z);
 const shirt=who==='osman'?'#2c3a66':who==='ahsen'?'#e88aa8':who==='bahadir'?'#e8e6e0':who==='fiko'?'#2a4aa0':who==='zey'?'#2c3a66':UNI[i%UNI.length];
 const jacket=shirt!=='#f2f0ea'&&shirt!=='#e8e6e0'&&shirt!=='#e9e6dc'&&who!=='ahsen';
 // gölgeler: banka ve sağa düşen masa gölgesi
 softShadow(bx+u(.05),by+u(.02),hw*1.15,u(.05),.28);softShadow(bx+u(.16),P3(X,.75,Z+.2)[1],hw*.9,u(.04),.16);
 // kollar
 const wr=beh==='notes'?Q.wr*u(.02):0,armT=ty+u(.06),armB=by-u(.02);
 if(sleep){vEll(bx,ty+u(.02),hw*1.45,u(.07),shirt);}
 else{vEll(bx-hw*.98,(armT+armB)/2,hw*.27,(armB-armT)/2,shirt,{amb:.22});vEll(bx+hw*.98+wr,(armT+armB)/2,hw*.27,(armB-armT)/2,shirt,{amb:.18})}
 // gövde
 vTorso(bx,ty,by,hw,shirt,{seam:jacket,yoke:!jacket});
 // yaka + boyun
 const[hx,hy]=P3(X+hx0,headY,Z),hr=u(.105);
 if(!sleep){vEll(hx,hy+hr*1.0,hr*.42,hr*.45,SKIN,{amb:.25});
  if(jacket)vEll(hx,ty+u(.01),hr*.55,hr*.22,'#f2f0ea',{amb:.5});else vEll(hx,ty+u(.005),hr*.5,hr*.18,shade(shirt,.92),{amb:.4})}
 // telefon ışığı
 if(beh==='phone'){const g=G.createRadialGradient(bx-u(.1),ty+u(.06),1,bx-u(.1),ty+u(.06),u(.28));g.addColorStop(0,'rgba(140,200,255,.5)');g.addColorStop(1,'rgba(140,200,255,0)');G.fillStyle=g;G.fillRect(bx-u(.45),ty-u(.25),u(.7),u(.55))}
 // kafa
 const hair=who==='ahsen'?'#f0cf62':who==='zey'?'#1e1210':who==='osman'?'#3a2418':who==='bahadir'?'#2e2420':who==='fiko'?'#141010':HAIRS[i%HAIRS.length];
 const girl=who==='zey'||who==='ahsen'||(who==='g'),turn=Q.turn,zt=Q.zt;
 if(zt){vFace(hx,hy,hr*1.05,{hair,long:2.9,wave:1,smile:1,blush:1,look:-1});
  vEll(hx-hr*.55,hy-hr*.75,hr*.22,hr*.13,'#d03040',{amb:.5});return}
 if(girl&&!sleep&&!zt){const long=who==='zey'?2.7:who==='ahsen'?2.2:(i%2?1.5:2.3);vHairFall(hx,hy-hr*.2,hr*long,hr*1.02,hair,{wave:who==='zey',ph,side:Math.abs(turn)>.55?(turn>0?1:-1):0,roots:who==='ahsen'?hr*.9:0,rootCol:'#4a3020'})}
 if(Math.abs(turn)>.55)vProfile(hx,hy,hr,turn>0?1:-1,hair);
 else vHeadBack(hx,hy,hr,hair,{buzz:who==='bahadir',fade:girl?undefined:.7,clip:null});
 if(who==='ahsen')vEll(hx,hy-hr*.45,hr*.85,hr*.5,'#4a3020',{clip:(x,y)=>y<hy-hr*.55});
 if(who==='zey')vEll(hx-hr*.5,hy-hr*.7,hr*.22,hr*.14,'#d03040',{amb:.5});
 if(girl&&!sleep&&who==='g'&&i%2&&Math.abs(turn)<=.55){vEll(hx,hy+hr*.95,hr*.22,hr*.18,'#c03050',{amb:.5})}
 if(who==='fiko')for(let k=-2;k<=2;k++)vEll(hx+k*hr*.38,hy-hr*1.05-(k%2?0:hr*.2),hr*.2,hr*.3,hair);
 if(who==='osman'){RR(Math.round(hx-hr*1.05),Math.round(hy-hr*.05),Math.max(1,hr*.5),1,'#202024');RR(Math.round(hx+hr*.6),Math.round(hy-hr*.05),Math.max(1,hr*.5),1,'#202024')}
 if(beh==='phone'){RR(Math.round(bx-hw-u(.02)),Math.round(ty+u(.08)),Math.max(2,u(.05)),Math.max(3,u(.09)),'#1a1a22');RR(Math.round(bx-hw-u(.02))+1,Math.round(ty+u(.09)),1,Math.max(1,u(.06)),Q.blink?'#7ad0ff':'#ffd0f0')}
 }

// --- öğretmen (önden, 2.5D, yürüyüş) ---
const TCH={old:{suit:'#6a5644',vest:'#5a4a3a',tie:'#7a2a2a',shirt:'#efe8d8',hair:'#e6e4de',bald:1,glasses:1,mous:'#d4d2cc',pants:'#4a4038',hunch:.03,h:1.66},
 young:{suit:'#8a4a2a',shirt:'#f4ead8',hair:'#5a3220',long:2.6,pants:'#3a2e3a',skirt:1,h:1.62},
 mid:{suit:'#2e3a5a',vest:null,tie:'#a83a3a',shirt:'#f2f2f4',hair:'#2a2018',stub:1,pants:'#262c3e',h:1.74}};
function teacher3(X,Z,kind,t,dir,spd){const K=TCH[kind]||TCH.mid,s=PV.f/Z,u=v=>v*s,P=(x,y)=>P3(X+x,y,Z);
 const ph=X*7.5,am=Math.min(1,Math.abs(spd)*1.6),lk=K.hunch||0;
 softShadow(P(0,0)[0],P(0,0)[1],u(.26),u(.04),.3);
 // bacaklar (yürürken yana adım + diz)
 const legTop=.82;for(const sd of[-1,1]){const p=ph+(sd>0?Math.PI:0),sw=Math.sin(p)*.09*am*dir,lift=Math.max(0,Math.cos(p))*.06*am;
  const[kx,ky]=P(sd*.08+sw*.5,.42+lift*.6),[fx,fy]=P(sd*.08+sw,lift),[hx2,hy2]=P(sd*.08,legTop);
  if(K.skirt){}else{vEll((hx2+kx)/2,(hy2+ky)/2,u(.065),(ky-hy2)/2+1,K.pants,{amb:.25});vEll((kx+fx)/2,(ky+fy)/2-u(.02),u(.058),(fy-ky)/2,K.pants,{amb:.2})}
  if(K.skirt)vEll(fx,(ky+fy)/2,u(.04),(fy-ky)/2,shade(SKIN,.9),{amb:.3});
  vEll(fx+dir*u(.04),fy-u(.02),u(.08),u(.035),'#1d1d22',{amb:.35})}
 if(K.skirt){const[a,b]=P(0,legTop+.08),[,b2]=P(0,.32);pix(a-u(.24),b,a+u(.24),b2,(x,y)=>{const tt=(y-b)/(b2-b),w=u(.16+.08*tt),nx=(x-a)/w;if(Math.abs(nx)>1)return null;let v=.3+.7*Math.max(0,lit(nx,0,Math.sqrt(1-nx*nx)));if(Math.floor(x)%4===0)v-=.12;return[tones(K.pants),v]})}
 // kollar
 for(const sd of[-1,1]){const p=ph+(sd>0?0:Math.PI),sw=Math.sin(p)*.05*am*dir;const[sx,sy]=P(sd*.22,1.4-lk),[ex,ey]=P(sd*.25+sw,1.06),[wx,wy]=P(sd*.24+sw*1.6,.8);
  vEll((sx+ex)/2,(sy+ey)/2,u(.06),(ey-sy)/2+1,K.suit,{amb:.22});vEll((ex+wx)/2,(ey+wy)/2,u(.055),(wy-ey)/2+1,K.suit,{amb:.2});vEll(wx,wy+u(.02),u(.04),u(.045),SKIN);
  if(sd>0&&kind!=='young'&&Math.sin(t*.7)>.3)RR(Math.round(wx),Math.round(wy),2,1,'#fff')}
 // gövde
 const[tx,ty]=P(lk*dir,1.45-lk),[,tb]=P(0,legTop-.02),hw=u(.2);
 vTorso(tx,ty,tb,hw,K.suit,{});
 // gömlek V + kravat + yelek / hırka
 const[,vy2]=P(0,1.12);pix(tx-hw*.5,ty,tx+hw*.5,vy2,(x,y)=>{const tt=(y-ty)/(vy2-ty),w=hw*.42*(1-tt);if(Math.abs(x-tx)>w)return null;return[tones(K.shirt),.75-Math.abs(x-tx)/hw]});
 if(K.vest)pix(tx-hw*.6,vy2-u(.12),tx+hw*.6,tb-u(.04),(x,y)=>{const nx=(x-tx)/(hw*.55);if(Math.abs(nx)>1)return null;if(y<vy2-u(.12)+Math.abs(x-tx)*.0)return null;return[tones(K.vest),.6-nx*.3]});
 if(K.tie){vEll(tx,ty+u(.03),u(.025),u(.02),K.tie);pix(tx-u(.03),ty+u(.04),tx+u(.03),vy2+u(.03),(x,y)=>{const tt=(y-ty)/(vy2-ty),w=u(.012+.02*tt);return Math.abs(x-tx)<=w?[tones(K.tie),.7-(x-tx)/w*.3]:null})}
 if(K.skirt){for(let k=0;k<3;k++)RR(Math.round(tx-1),Math.round(ty+u(.15+k*.1)),1,1,'#e8d8b0')}
 // lapel çizgileri
 G.globalAlpha=.5;RR(Math.round(tx-hw*.42),Math.round(ty+u(.02)),1,Math.round(vy2-ty),shade(K.suit,.6));RR(Math.round(tx+hw*.42),Math.round(ty+u(.02)),1,Math.round(vy2-ty),shade(K.suit,.6));G.globalAlpha=1;
 // boyun + kafa
 const[nx2,ny2]=P(lk*dir*1.6,1.49-lk),hr=u(.135);vEll(nx2,ny2,hr*.4,hr*.45,SKIN,{amb:.22});
 const[hx,hy]=P(lk*dir*2,1.62-lk*1.3);
 vFace(hx,hy,hr,{hair:K.hair,long:K.long,bald:K.bald,glasses:K.glasses,mous:K.mous,look:dir*.8,brow:K.bald?'#cfcac0':null});
 if(K.stub){G.globalAlpha=.35;vEll(hx+dir*hr*.14,hy+hr*.62,hr*.62,hr*.36,'#3a2a22',{amb:.6,k:0,clip:(x,y)=>y>hy+hr*.35});G.globalAlpha=1}
 if(K.bald){G.globalAlpha=.5;RR(Math.round(hx-hr*.3),Math.round(hy-hr*.75),Math.max(1,hr*.25),1,'#fff');G.globalAlpha=1}}
const SCACHE=new Map();
function seated(X,Z,who,beh,t,i){const ph=i*1.7,tn=beh==='look'?Math.sin(t*.9+ph):0;
 const Q={bob:beh==='notes'?Math.round(Math.max(0,Math.sin(t*1.3+ph))*3)/3:0,wr:beh==='notes'?Math.round(Math.sin(t*6+ph)*2)/2:0,turn:Math.abs(tn)>.55?Math.sign(tn):0,zt:who==='zey'&&LX.zS>0,blink:beh==='phone'&&Math.floor(t*2)%2===1};
 const s=PV.f/Z,[bx,by]=P3(X,.45,Z),hw=s*.2*1.25,ox=Math.floor((bx-hw*2.6)/2)*2,oy=Math.floor((P3(X,1.6,Z)[1])/2)*2,w=Math.ceil(hw*5.2)+4,h=Math.ceil(by+s*.12-oy)+2;
 const key=i+'|'+Q.bob+'|'+Q.wr+'|'+Q.turn+'|'+(Q.zt?1:0)+'|'+(Q.blink?1:0)+'|'+(LX.L&&LX.L.n);
 let cv=SCACHE.get(key);
 if(!cv){if(SCACHE.size>300)SCACHE.clear();cv=document.createElement('canvas');cv.width=Math.max(1,w);cv.height=Math.max(1,h);const g=cv.getContext('2d');g.translate(-ox,-oy);G=g;try{seatedRaw(X,Z,who,beh,t,i,Q)}finally{G=null}SCACHE.set(key,cv)}
 const sm=c.imageSmoothingEnabled;c.imageSmoothingEnabled=false;c.drawImage(cv,ox,oy);c.imageSmoothingEnabled=sm;
 const[hx,hy]=P3(X,beh==='sleep'?.83:1.12,Z),hr=s*.105;
 if(Q.zt)heart(hx+hr*1.8,hy-hr*1.6,1,'#ff4f7a');
 if(beh==='sleep'){const zz=(t*.7+i*.3)%1;txt('z',hx+hr+zz*8,hy-hr-zz*10,`rgba(220,220,255,${1-zz})`,5+zz*3)}}
// --- pencereden futbol ---
const FB={t:0,hold:0,from:0,to:1,k:0,score:[0,0],golT:0};
const FBK=[{b:-50,c:'#c03030'},{b:-10,c:'#2a5ab0'},{b:25,c:'#c03030'},{b:60,c:'#2a5ab0'},{b:95,c:'#c03030'},{b:125,c:'#2a5ab0'}];
function fbUpdate(dt){FB.t+=dt;if(FB.golT>0)FB.golT-=dt;FB.k+=dt/.8;
 if(FB.k>=1){FB.from=FB.to;FB.k=0;if(Math.random()<.18){FB.to=FB.from%2?6:7}else{let n;do{n=Math.floor(Math.random()*6)}while(n===FB.from);FB.to=n}
  if(FB.from>=6){FB.golT=1.6;FB.score[FB.from-6]++;FB.from=Math.floor(Math.random()*6);if(LX.zone==='cam')banner('GOOOL! Dışarıda biri gol attı!',1.1)}}}
function fbPos(i){if(i===6)return[-78,86];if(i===7)return[150,86];const k=FBK[i];return[k.b+Math.sin(FB.t*.8+i)*18,90+(i%3)]}
function drawOutside(){const g=c.createLinearGradient(0,-140,0,80);g.addColorStop(0,'#7aa8d8');g.addColorStop(1,'#dbe8ee');c.fillStyle=g;c.fillRect(-120,-150,300,240);
 for(let i=0;i<7;i++){const x=-110+i*42,h=20+(i*13)%18;R(x,66-h,34,h,['#d9c3a5','#c9b3aa','#c4cdb8','#d8c8a8'][i%4]);for(let y=70-h;y<62;y+=6)for(let wx=x+3;wx<x+30;wx+=7)R(wx,y,4,3,'#a8a090')}
 circ(-30+Math.sin(FB.t*.1)*20,-20,10,'#fff');circ(-18+Math.sin(FB.t*.1)*20,-18,7,'#fff');
 R(-120,66,300,40,'#5a9a4a');for(let x=-120;x<180;x+=16)R(x,66,8,40,'rgba(255,255,255,.05)');R(-120,66,300,1,'#e8f0e0');R(35,66,1,40,'rgba(255,255,255,.6)');
 for(const gx of[-86,146]){R(gx,76,1,12,'#fff');R(gx+8,76,1,12,'#fff');R(gx,76,9,1,'#fff')}
 for(let x=-120;x<180;x+=4)R(x,60,1,8,'#6a6a72');R(-120,60,300,1,'#6a6a72');
 const[a,b]=[fbPos(FB.from),fbPos(FB.to)],k=FB.k,bx=a[0]+(b[0]-a[0])*k,by=a[1]+(b[1]-a[1])*k-Math.sin(Math.PI*k)*14;
 FBK.forEach((p,i)=>{const[x,y]=fbPos(i),run=Math.floor(FB.t*8+i)%2;R(x-1,y-9,3,5,p.c);circ(x,y-11,1.6,SKIN);R(x-1,y-12,3,1,'#2a1a12');R(x-1+run,y-4,1,4,'#2a2a3a');R(x+1-run,y-4,1,4,'#2a2a3a')});
 circ(bx,by-2,1.6,'#fff');R(bx-1,by-2,1,1,'#222');
 if(FB.golT>0)txt('GOOOL!',35,40,'#ffd86b',9)}
function winQuads(){return[[1.3,2.4],[2.9,4.0],[4.5,5.6]].map(([z0,z1])=>[P3(-RW,.95,z0),P3(-RW,.95,z1),P3(-RW,2.45,z1),P3(-RW,2.45,z0)])}
function drawRoom(t){const L=LX.L;
 c.fillStyle='#f2ead6';c.fillRect(-200,-40,720,300);
 quad(P3(-RW,CH3,.7),P3(RW,CH3,.7),P3(RW,CH3,FZ),P3(-RW,CH3,FZ),'#eee8da');
 for(const z of[2,3.8,5.6])quad(P3(-.9,CH3,z-.25),P3(.9,CH3,z-.25),P3(.9,CH3,z+.25),P3(-.9,CH3,z+.25),'#fffbe6');
 quad(P3(-RW,0,.7),P3(RW,0,.7),P3(RW,0,FZ),P3(-RW,0,FZ),'#a89878');
 for(let z=1;z<FZ;z+=.6){const a=P3(-RW,0,z),b=P3(RW,0,z);R(a[0],a[1],b[0]-a[0],1,'#988868')}
 for(let x=-RW;x<=RW;x+=.6){c.strokeStyle='#988868';c.beginPath();const a=P3(x,0,.8),b=P3(x,0,FZ);c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}
 quad(P3(-RW,0,.7),P3(-RW,0,FZ),P3(-RW,CH3,FZ),P3(-RW,CH3,.7),'#e8dcc0');quad(P3(-RW,0,.7),P3(-RW,0,FZ),P3(-RW,1.1,FZ),P3(-RW,1.1,.7),'#8fb0a0');
 quad(P3(RW,0,.7),P3(RW,0,FZ),P3(RW,CH3,FZ),P3(RW,CH3,.7),'#e2d6ba');quad(P3(RW,0,.7),P3(RW,0,FZ),P3(RW,1.1,FZ),P3(RW,1.1,.7),'#86a696');
 quad(P3(-RW,0,FZ),P3(RW,0,FZ),P3(RW,CH3,FZ),P3(-RW,CH3,FZ),'#efe4c8');quad(P3(-RW,0,FZ),P3(RW,0,FZ),P3(RW,1.1,FZ),P3(-RW,1.1,FZ),'#94b4a4');
 // pencereler + dışarısı
 const WQ=winQuads();c.save();c.beginPath();for(const q of WQ){c.moveTo(q[0][0],q[0][1]);for(const p of q.slice(1))c.lineTo(p[0],p[1]);c.closePath()}c.clip();drawOutside();c.restore();
 for(const q of WQ){c.strokeStyle='#f4f4f0';c.lineWidth=2;c.beginPath();c.moveTo(q[0][0],q[0][1]);for(const p of q.slice(1))c.lineTo(p[0],p[1]);c.closePath();c.stroke();c.lineWidth=1;
  const m0=[(q[0][0]+q[1][0])/2,(q[0][1]+q[1][1])/2],m1=[(q[2][0]+q[3][0])/2,(q[2][1]+q[3][1])/2];c.strokeStyle='#f4f4f0';c.beginPath();c.moveTo(m0[0],m0[1]);c.lineTo(m1[0],m1[1]);c.stroke()}
 for(const[z0,z1]of[[1.4,2.3],[3,3.9],[4.6,5.5]]){quad(P3(-RW+.02,.25,z0),P3(-RW+.02,.25,z1),P3(-RW+.02,.75,z1),P3(-RW+.02,.75,z0),'#e8e8e4');for(let z=z0;z<z1;z+=.12){const a=P3(-RW+.02,.27,z),b=P3(-RW+.02,.73,z);R(a[0],b[1],1,a[1]-b[1],'#c8c8c2')}}
 // kapı + pano
 {const a=P3(RW,0,5.2),b=P3(RW,2.1,5.2),cc=P3(RW,2.1,6.1),d=P3(RW,0,6.1);quad(a,d,cc,b,'#7a5030');const k=P3(RW,1,5.35);R(k[0]-1,k[1],2,2,'#e0c060');const pw=P3(RW,1.55,5.4),pw2=P3(RW,1.95,5.9);R(pw[0],pw2[1],Math.max(2,pw2[0]-pw[0]),pw[1]-pw2[1],'#cfe8f2')}
 {const a=P3(RW,1.2,3.4),cc=P3(RW,2.1,4.6);quad(a,P3(RW,1.2,4.6),cc,P3(RW,2.1,3.4),'#c8a070');for(let i=0;i<4;i++){const q=P3(RW,1.4+i*.17,3.6+i*.22);R(q[0],q[1],3,2,['#fff','#f0e070','#a8d0f0','#f0a0b0'][i])}}
 for(let z=1.2;z<3;z+=.4){const q=P3(RW,1.5,z);R(q[0]-2,q[1],3,2,'#555')}
 // tahta, bayrak, pano, saat
 const B0=P3(-1.4,2.15,FZ-.02),B1=P3(1.4,1.0,FZ-.02);R(B0[0]-2,B0[1]-2,B1[0]-B0[0]+4,B1[1]-B0[1]+4,'#6a4a2a');R(B0[0],B0[1],B1[0]-B0[0],B1[1]-B0[1],'#2f4a3a');R(B0[0],B1[1],B1[0]-B0[0],2,'#8a6a4a');R(B0[0]+10,B1[1]-1,6,1,'#fff');
 const bw=B1[0]-B0[0];L.b.forEach((s,i)=>txt(s,B0[0]+bw/2,B0[1]+8+i*10,'#f2f2e8',5.5,'center',500));txt(['9 Aralık 2026'][0],B1[0]-3,B0[1]+4,'#c8d8c8',3.5,'right',500);
 {const cx=(B0[0]+B1[0])/2,y=B0[1]-12;R(cx-7,y,14,10,'#c8a050');R(cx-6,y+1,12,8,'#3a3a3a');R(cx-3,y+2,6,5,'#5a5a5a');R(B0[0],y+1,16,9,'#e30a17');circ(B0[0]+6,y+5.5,2.6,'#fff');circ(B0[0]+7,y+5.5,2.1,'#e30a17');R(B0[0]+9,y+5,1,1,'#fff');
  R(B1[0]-16,y,16,10,'#f4f0e4');R(B1[0]-16,y,16,1,'#c8a050');for(let i=0;i<4;i++)R(B1[0]-14,y+3+i*2,12,1,'#888');}
 {const q=P3(1.9,2.4,FZ-.02);circ(q[0],q[1],4,'#6a4a2a');circ(q[0],q[1],3.3,'#f8f4ea');R(q[0],q[1]-2.5,1,2.5,'#222');R(q[0],q[1],2,1,'#222')}
 // öğretmen (masanın arkasında)
 {const tX=-1+Math.sin(t*.45)*1.6,sp=.72*Math.cos(t*.45);G=c;try{teacher3(tX,6.05,L.tk,t,sp>0?1:-1,sp)}finally{G=null}}
 // öğretmen masası
 {const z0=5.5,z1=6.0;quad(P3(-1.7,.78,z1),P3(-.5,.78,z1),P3(-.5,.78,z0),P3(-1.7,.78,z0),'#8a5a32');quad(P3(-1.7,.78,z0),P3(-.5,.78,z0),P3(-.5,0,z0),P3(-1.7,0,z0),'#6a4020');const q=P3(-1.4,.78,5.75);R(q[0],q[1]-3,5,3,'#b3262e');R(q[0]+6,q[1]-2,4,2,'#f4f0e4')}
 // sıralar ve öğrenciler (arkadan öne)
 const byZ={};SEATS.forEach((s2,i)=>{(byZ[s2[1]]=byZ[s2[1]]||[]).push([s2,i])});
 for(const z of Object.keys(byZ).map(Number).sort((a,b)=>b-a)){for(const xc of[-1.5,0,1.5])desk3(xc,z);for(const[[X,Z,who,beh],i]of byZ[z])seated(X,Z,who,beh,t,i);for(const xc of[-1.5,0,1.5])bench3(xc,z)}
}
// --- çizim değişimi ---
SC.lesson.draw=function(){const pan=Math.round(-37-LX.gz*110+(LX.sh>0?(Math.random()-.5)*4:0));c.save();c.translate(pan,0);drawRoom(LX.t);c.restore();
 R(0,158,W,22,'#b88a58');R(0,158,W,2,'#d8aa78');R(0,170,W,10,'#a07a48');R(116,160,88,20,'#fbf7ea');for(let y=164;y<180;y+=4)R(118,y,84,1,'#c8d8ec');R(126,160,1,20,'#e08080');
 const lr=Math.min(1,LX.learn/16);for(let i=0;i<Math.floor(lr*4);i++)R(130,165+i*4,60,1,'#2a2a4a');
 R(40,162,30,14,'#2a6a4a');R(40,162,30,2,'#3a8a5a');txt('Ali',55,170,'#d8f0e0',4.5);R(240,163,24,4,'#e0a526');R(262,163,3,4,'#f0c0a0');
 G=c;{const sl=(COLS[st.col]||COLS[0])[1],wr=Math.sin(LX.t*5)*(LX.zone==='tahta'?1.2:0);
  vEll(88,184,26,14,sl,{amb:.25});vEll(234+wr,184,26,14,sl,{amb:.25});
  vEll(110,173,8,4,st.top===0?'#f2f0ea':sl,{amb:.4});vEll(212+wr,173,8,4,st.top===0?'#f2f0ea':sl,{amb:.4});
  vEll(110,168,9,6.5,SKIN);vEll(212+wr,168,9,6.5,SKIN);for(let k=0;k<3;k++){R(104+k*4,164,1,3,'#c98d66');R(206+wr+k*4,164,1,3,'#c98d66')}
  c.save();c.translate(Math.round(214+wr),166);c.rotate(-.5);R(-1,-12,2,13,'#e0a526');R(-1,-12,2,2,'#f0a0a0');R(0,0,1,2,'#3a3020');c.restore()}G=null;
 const e=clamp((LX.sleep-55)/45,0,1);if(e>0){R(0,0,W,Math.round(e*92),'#0a0810');R(0,H-Math.round(e*92),W,Math.round(e*92),'#0a0810');txt('z z z',250,40+Math.sin(LX.t*2)*3,'#9a8ae0',9)}
 if(LX.cb&&!QZ.on){const n=LX.cb.length;R(60,30,200,28,'rgba(20,14,30,.9)');txt('UYANIK KAL! Sırayla bas:',160,37,'#ffd86b',7);LX.cb.forEach((k,j)=>{const x=160+(j-(n-1)/2)*34;R(x-14,43,28,12,j<LX.ci?'#2a8a4a':'#fbf3e4');txt(CKL[k],x,49,j<LX.ci?'#fff':'#1f2747',7)})}
 if(LX.started&&!LX.done&&!QZ.on)txt(LX.zone==='cam'?'◀ CAM':LX.zone==='zey'?'ZEYNEP ▶':'TAHTA',160,152,LX.zone==='tahta'?'#fff':'#ffd86b',7);
 for(const f of LX.fl)txt(f.t,f.x,f.y,'#ffd86b',9);
 if(QZ.on){c.fillStyle='rgba(10,12,40,.45)';c.fillRect(0,0,W,H)}
 if(PN.on)panicDraw()};
// --- Kim Milyoner Olmak İster: her dersten bir soru ---
LES[2].b=['Söz sanatları','“Okumak, ruhun gıdasıdır.”','Teşbih = benzetme'];
const QS=[{q:'f(x) = x² − 5x + 6 fonksiyonunun kökleri hangileridir?',o:['1 ve 6','2 ve 3','−2 ve −3','5 ve 6'],a:1,why:'(x − 2)(x − 3) = 0'},
 {q:'Kütlesi 2 kg olan bir cisme 3 m/s² ivme kazandıran net kuvvet kaç Newton’dur?',o:['1,5 N','5 N','6 N','9 N'],a:2,why:'F = m · a = 2 · 3 = 6 N'},
 {q:'“Okumak, ruhun gıdasıdır.” cümlesinde hangi söz sanatı vardır?',o:['Kişileştirme','Benzetme (teşbih)','Abartma (mübalağa)','Konuşturma (intak)'],a:1,why:'Okumak gıdaya benzetilmiş.'}];
const JK=[['su','🚱 Hocam sular kesikti'],['kopya','📝 Osman’dan kopya'],['odev','📚 Bu bana ödev olsun']];
const QZ={on:false};
{const _le=SC.lesson.enter;SC.lesson.enter=function(o){QZ.on=false;_le.call(this,o);LX.asked=true;LX.qd=false;st.jk=st.jk||{su:1,kopya:1,odev:1};st.quiz=st.quiz||[];st.odevQ=st.odevQ||[]}}
{const _se=SC.school.enter;SC.school.enter=function(o){_se.call(this,o);st.jk={su:1,kopya:1,odev:1};st.quiz=[];st.odevQ=[]}}
{const _lu=SC.lesson.update;SC.lesson.update=function(dt){fbUpdate(dt);
  if(QZ.on){for(const f of LX.fl){f.y-=12*dt;f.l-=dt}LX.fl=LX.fl.filter(f=>f.l>0);return quizUpdate(dt)}
  if(!LX.qd&&LX.started&&!LX.done&&!busy()&&!PN.on&&LX.t>=14){LX.qd=true;return quizStart()}
  _lu.call(this,dt)}}
function quizStart(){const L=LX.L,Q=QS[LX.i];Object.assign(QZ,{on:true,Q,sel:0,ph:'pick',time:30,gone:[],res:null,shownT:-1});SFX.alarm();
 const learned=LX.learn>=8&&LX.sleep<70;QZ.hint=learned;
 say([[L.tn,'Bakalım kim dinlemiş... '+'ALİ! Kalk bakalım tahtaya... yok, otur yerinde. Soruyorum:'],['',learned?'(Bunu az önce anlattı! Tahtada yazıyordu...)':'(Eyvah. Hiç dinlemedim.)']],()=>quizRender())}
function quizItems(){return[0,1,2,3].filter(i=>!QZ.gone.includes(i)).map(i=>({t:'o',i})).concat(JK.filter(j=>st.jk[j[0]]).map(j=>({t:'j',k:j[0],n:j[1]})))}
function quizRender(){const Q=QZ.Q,L=LX.L,items=quizItems();QZ.sel=Math.min(QZ.sel,items.length-1);QZ.shownT=Math.ceil(QZ.time);
 const ab='ABCD';
 const opt=i=>{const sel=items[QZ.sel]&&items[QZ.sel].t==='o'&&items[QZ.sel].i===i,gone=QZ.gone.includes(i);let cls='qo';if(sel)cls+=' on';if(QZ.res){if(i===Q.a)cls+=' ok';else if(i===QZ.res.pick)cls+=' no'}
  return`<button class="${cls}" data-o=${i} ${gone?'disabled':''}><b>${ab[i]}:</b> ${gone?'':Q.o[i]}</button>`};
 const jk=JK.map(j=>{const used=!st.jk[j[0]],sel=items[QZ.sel]&&items[QZ.sel].k===j[0];return`<button class="qj${sel?' on':''}" data-j=${j[0]} ${used||QZ.ph!=='pick'?'disabled':''}>${used?'<s>'+j[1]+'</s>':j[1]}</button>`}).join('');
 const conf=`<div class=qc style="visibility:${QZ.ph==='confirm'?'visible':'hidden'}">Son kararın mı? <button class=go data-c=1>Evet</button><button class=alt data-c=0>Hayır</button></div>`;
 const first=!(panel&&!panel.hidden&&panel.querySelector('.card.qz'));
 showPanel(`<div class="card qz${first?'':' still'}"><div class=qh><span>${L.n} · ${L.tn}</span><span class=qt>${Math.max(0,Math.ceil(QZ.time))} sn</span></div><p class=qq>${Q.q}</p><div class=qg>${[0,1,2,3].map(opt).join('')}</div><div class=qjs>${jk}</div>${conf}<small>↑ ↓ seç · E onayla · jokerler gün boyu birer kez</small></div>`,'center');
 panelClick=b=>{const d=b.dataset;if(d.c!=null){quizConfirm(d.c==='1');return}if(QZ.ph!=='pick')return;if(d.o!=null){QZ.pend=+d.o;QZ.ph='confirm';quizRender()}else if(d.j)useJoker(d.j)}}
function quizUpdate(dt){if(busy())return;if(QZ.ph==='reveal'){QZ.rt-=dt;if(QZ.rt<=0)quizAfter();return}
 if(QZ.ph==='pick'){QZ.time-=dt;if(Math.ceil(QZ.time)!==QZ.shownT)quizRender();if(QZ.time<=0){QZ.pend=-1;quizConfirm(true);return}
  const items=quizItems();if(hit('U')){QZ.sel=(QZ.sel+items.length-1)%items.length;SFX.blip();quizRender()}if(hit('D')){QZ.sel=(QZ.sel+1)%items.length;SFX.blip();quizRender()}
  if(act()){const it=items[QZ.sel];if(it.t==='o'){QZ.pend=it.i;QZ.ph='confirm';quizRender()}else useJoker(it.k)}}
 else if(QZ.ph==='confirm'){if(hit('L')||hit('U')){}if(act())quizConfirm(true);if(hit('X')||hit('D')){quizConfirm(false)}}
 setHud(`<span class=chip>Kim Ders Geçmek İster?</span><span class=chip>Anksiyete ${bar(st.anx,st.anx>70?'#ff5a5a':'#e0a526')}</span>`)}
function quizConfirm(yes){if(!yes){QZ.ph='pick';quizRender();return}
 const p=QZ.pend;QZ.res={pick:p};QZ.ph='reveal';QZ.rt=1.6;snd(220,.4,'sine',.06,440);quizRender()}
function quizAfter(){const Q=QZ.Q,L=LX.L,p=QZ.res.pick,ok=p===Q.a;hidePanel();
 let l;if(p===-1)l=[[L.tn,'Süre doldu evladım! Uyuyor musun?'],['Ali','(Donup kaldım.)']];
 else if(ok)l=[['Ali',Q.o[Q.a]+' hocam!'],[L.tn,L.tk==='old'?'Aferin evladım! '+Q.why+'. Bak, dinleyince oluyor.':'Doğru! '+Q.why+' Süpersin Ali.'],['Osman','(fısıltıyla) Helal olsun!']];
 else l=[['Ali',Q.o[p]+'?'],[L.tn,'Yanlış! Doğru cevap: '+Q.o[Q.a]+'. '+Q.why],['Fiko','(uyanır) Hahaha! ...Ne oldu?']];
 if(ok){st.anx=Math.max(0,st.anx-6);LX.learn+=4;SFX.good()}else{st.anx=Math.min(99,st.anx+8);SFX.bad()}
 st.quiz.push(L.n+': '+(ok?'doğru':p===-1?'süre doldu':'yanlış'));quizClose(l)}
function quizClose(l){QZ.on=false;hidePanel();say(l,()=>{LX.qdone=true})}
function useJoker(k){if(!st.jk[k]||QZ.ph!=='pick')return;st.jk[k]=0;const L=LX.L,Q=QZ.Q;hidePanel();
 if(k==='su'){const ok=Math.random()<(L.tk==='old'?.35:.55);
  if(ok){st.quiz.push(L.n+': sular kesikti (yırttı)');quizClose([['Ali','Hocam... dün akşam sular kesikti. Çalışamadım.'],[L.tn,L.tk==='old'?'Sular kesik... Hıh. Biz mum ışığında çalışırdık evladım. Neyse, otur. Bu sefer.':'Hmm. Peki Ali, bu sefer geçiyorum.'],['Ali','(Yırttım!)']])}
  else{st.anx=Math.min(99,st.anx+5);say([['Ali','Hocam... dün akşam sular kesikti.'],[L.tn,'Sular kesildiyse beynin de mi kesildi? Cevapla bakalım!'],['Ahsen','Ayy, yandın Ali.']],quizRender)}}
 else if(k==='kopya'){const wrong=[0,1,2,3].filter(i=>i!==Q.a).sort(()=>Math.random()-.5).slice(0,2);QZ.gone=wrong;QZ.sel=0;const caught=Math.random()<.25;
  const l=[['Osman','(fısıltıyla) Ali... ya '+'ABCD'[[0,1,2,3].filter(i=>!wrong.includes(i))[0]]+' ya '+'ABCD'[[0,1,2,3].filter(i=>!wrong.includes(i))[1]]+'. Eminim!']];
  if(caught){st.anx=Math.min(99,st.anx+8);l.push([L.tn,'Osman! Ali! Ne fısıldaşıyorsunuz orada? Bir daha görürsem ikinizi de dışarı atarım!'],['Osman','(Hocam... ben sadece öksürdüm.)'])}
  say(l,quizRender)}
 else{st.odevQ.push(L.n);st.quiz.push(L.n+': ödev olarak aldı');quizClose([['Ali','Hocam, ben bunu nasıl bilmem? Bu bana ödev olsun, yarın araştırıp getireyim.'],[L.tn,L.tk==='old'?'Hıh! Not ettim evladım. Yarın tahtada anlatacaksın, sınıfa.':'Tamam Ali, defterine yaz. Yarın sen anlatacaksın.'],['Ali','(Yarının Ali’si düşünsün.)']])}}
// --- quiz CSS ---
{const css=document.createElement('style');css.textContent=`
.card.qz.still{animation:none!important}
.card.qz{background:linear-gradient(#1a2058,#0c1038);color:#fff;border-color:#e0a526;font-size:.86em}
.qz .qh{display:flex;justify-content:space-between;color:#ffd86b;font-weight:700}.qz .qt{background:#b3262e;padding:0 .5em;border-radius:3px}
.qz .qq{background:#0a0d2c;border:2px solid #6a8ad0;border-radius:20px;padding:.45em .9em;margin:.4em 0;text-align:center}
.qz .qg{display:grid;grid-template-columns:1fr 1fr;gap:.3em}
.qz .qo{background:#0a0d2c;color:#fff;border:2px solid #6a8ad0;border-radius:16px;padding:.3em .7em;text-align:left;font:inherit;cursor:pointer;min-height:2.2em}
.qz .qo b{color:#ffd86b}.qz .qo.on{background:#e0a526;color:#1a1a1a}.qz .qo.on b{color:#7a1a20}.qz .qo.ok{background:#2a8a4a}.qz .qo.no{background:#b3262e}.qz .qo:disabled{opacity:.35}
.qz .qjs{display:flex;flex-wrap:wrap;gap:.3em;margin-top:.45em;justify-content:center}
.qz .qj{background:#2a3070;color:#fff;border:2px solid #6a8ad0;border-radius:14px;padding:.2em .6em;font:inherit;font-size:.9em;cursor:pointer}.qz .qj.on{border-color:#ffd86b;background:#3a4090}.qz .qj:disabled{opacity:.45}
.qz .qc{margin-top:.4em;text-align:center;color:#ffd86b}.qz small{color:#a8b0d8}
@media(max-width:600px){.qz .qg{grid-template-columns:1fr}}`;document.head.appendChild(css)}
{const _en=SC.end.enter;SC.end.enter=function(o){_en.call(this,o);const r=panel.querySelector('.res');if(r&&st.quiz&&st.quiz.length){r.insertAdjacentHTML('beforeend',`<span>Kim Ders Geçmek İster?</span><span>${st.quiz.filter(s=>s.endsWith('doğru')).length}/${st.quiz.length} doğru</span>`+(st.odevQ&&st.odevQ.length?`<span>Ödev olarak aldığın</span><span>${st.odevQ.join(', ')}</span>`:''))}}}

window.ALI_EXT_API={get drawDoc(){return drawDoc},get SX(){return SX},get DC(){return DC},get WZ(){return WZ},get GROUND(){return GROUND},bubble,overlay:wzOverlay,get catKey(){return WZ.catK},devJump};
}};
