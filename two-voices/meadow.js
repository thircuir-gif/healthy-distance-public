"use strict"; const levels=Array(6).fill(null);
// All sprites below are drawn on an integer grid. World units are CSS pixels.
const $ = id => document.getElementById(id);
const ink='#462936', white='#fffde9', shade='#bd8e8c', coral='#f86d71', gold='#ffd544';
function sheet(w,h,draw){
  const cv=document.createElement('canvas');cv.width=w;cv.height=h;
  const ctx=cv.getContext('2d',{willReadFrequently:true});
  const r=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
  const oval=(x,y,rx,ry,c)=>{
    for(let j=-ry;j<=ry;j++){
      const d=Math.floor(rx*Math.sqrt(1-(j/(ry+.3))**2)+.4);
      r(x-d,y+j,2*d+1,1,c);
    }
  };
  // Add one layer of square outline, including the diagonal stair steps.
  const outline=(color=ink,width=1)=>{
    let data=ctx.getImageData(0,0,w,h);
    for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(data.data[(y*w+x)*4+3])r(x-width,y-width,2*width+1,2*width+1,color);
    const buf=document.createElement('canvas');buf.width=w;buf.height=h;
    buf.getContext('2d').putImageData(data,0,0);ctx.drawImage(buf,0,0);
  };
  draw(r,oval,outline,ctx);return cv;
}
function stamp(el,cv){const ctx=el.getContext('2d');ctx.clearRect(0,0,el.width,el.height);ctx.drawImage(cv,0,0)}
function star(r,x,y,c){
  r(x-1,y-2,3,5,c);r(x-2,y-1,5,3,c);r(x-4,y,9,1,c);r(x,y-5,1,11,c);
}
const stars=sheet(19,22,(r,o,b)=>{star(r,6,12,gold);r(5,10,1,2,white);r(14,2,1,5,white);r(12,4,5,1,white);r(13,18,2,2,gold);b()});
document.documentElement.style.setProperty('--stars','url('+stars.toDataURL()+')');
function speaker(on){
 return sheet(16,16,(r)=>{
  r(1,6,4,5,ink);r(4,5,2,7,ink);r(5,4,2,9,ink);r(6,3,2,11,ink);
  if(on){r(9,6,1,5,ink);r(10,7,1,3,ink);r(12,4,1,2,ink);r(12,11,1,2,ink);r(13,6,1,5,ink)}
  else for(let i=0;i<5;i++){r(10+i,6+i,2,2,ink);r(14-i,6+i,2,2,ink)}
 });
}
const heart=sheet(13,12,(r,o,b)=>{
 r(2,3,9,4,coral);r(3,2,3,2,coral);r(7,2,3,2,coral);
 r(3,7,7,1,coral);r(4,8,5,1,coral);r(5,9,3,1,coral);r(6,10,1,1,coral);r(3,3,2,1,white);b();
});
const envelope=sheet(23,16,(r,o,b)=>{
 r(2,2,19,12,'#ffddaa');r(2,2,19,9,white);b();
 for(let i=0;i<7;i++){r(3+i,3+Math.floor(i*.72),2,1,ink);r(18-i,3+Math.floor(i*.72),2,1,ink)}
 r(9,7,5,3,'#c43751');r(9,6,2,1,'#c43751');r(12,6,2,1,'#c43751');r(10,10,3,1,'#c43751');r(11,11,1,1,'#c43751');
});
function flower(chosen){
 return sheet(21,21,(r,o,b)=>{
  const light=chosen?'#ff948e':'#fffcdf', dark=chosen?'#e95365':'#ecbe83';
  for(let i=0;i<6;i++){
    const x=10+Math.round(5*Math.sin(i*Math.PI/3)), y=10+Math.round(5*Math.cos(i*Math.PI/3));
    o(x,y,3,3,dark);o(x,y-1,3,2,light);r(x-1,y-2,2,1,'#fffce4');
  }
  o(10,10,3,3,ink);b();o(10,10,2,2,'#ed9127');o(10,9,2,1,gold);r(9,9,2,1,white);
 });
}
const flowers=[flower(false),flower(true)];
function potatoFrame(index,blink,pose){
 return sheet(60,62,(r,o,b)=>{
  const earth='#8c4e33',toast='#b86a3d',skin='#df984d',light='#ffc96a',shine='#ffdf8d';
  // Rump, elbows and two little feet. Uneven curves and eyes in the skin.
  o(17,54,6,4,earth);o(40,54,6,4,earth);o(16,53,5,3,light);o(39,53,5,3,light);
  if(index===0){o(8,42,6,4,earth);o(7,41,5,3,light)}
  if(index===4){o(7,36,4,6,toast);o(5,32,3,5,light)}
  o(30,38,22,17,earth);o(32,29,18,17,earth);
  o(30,37,22,15,toast);o(32,29,18,16,skin);
  o(28,36,19,15,skin);o(29,34,18,16,light);
  o(32,28,16,15,light);o(24,38,15,10,light);
  o(26,22,6,3,shine);o(19,28,3,2,shine);r(23,20,3,2,white);
  for(const [x,y] of [[18,29],[41,24],[44,29],[34,18],[21,45],[37,47],[14,44],[46,39],[33,50],[24,26]]){
    r(x,y,2,1,toast);r(x,y+1,1,1,shine);
  }
  // One new shoot.
  r(32,8,2,8,earth);r(27,6,6,5,'#375336');r(24,5,6,5,'#375336');r(23,4,5,3,'#375336');
  r(24,5,3,1,'#dbed51');r(25,6,4,2,'#94cf47');r(28,7,3,3,'#76bb43');
  r(34,8,4,3,'#375336');r(36,5,5,5,'#375336');r(39,3,5,5,'#375336');r(36,8,3,1,'#77ba40');r(38,6,4,2,'#bcd941');
  const arm=index===0?39:46;
  o(arm,44,5,4,earth);o(arm,43,5,4,skin);o(arm-1,42,4,3,light);
  if(index===2){o(10,33,3,8,ink);o(12,26,4,3,ink);o(12,40,4,3,ink);o(8,34,4,3,skin)}
  b(ink,2);
  const x0=index===5?21:18;
  for(const x of [x0,x0+15]){
    if(blink||index===5||index===0||index===1){r(x-2,35,5,1,ink);r(x-1,36,3,1,ink)}
    else{r(x-1,32,3,5,ink);r(x,32,1,1,white)}
  }
  const center=x0+7;
  o(center-10,39,3,1,'#f58763');o(center+11,39,3,1,'#f58763');
  r(center-10,38,1,2,'#f66955');r(center+11,38,1,2,'#f66955');
  if(index===2&&pose)o(center,39,2,2,ink);
  else{r(center-2,38,1,1,ink);r(center+3,38,1,1,ink);r(center-1,39,4,1,ink)}
 });
}
const potatoes=levels.map((_,i)=>[potatoFrame(i,0,0),potatoFrame(i,1,0),potatoFrame(i,0,1)]);
const talk=sheet(21,17,(r,o,b)=>{r(2,2,17,10,white);r(13,12,4,2,white);r(15,14,2,1,white);b();for(let x=5;x<17;x+=4)r(x,6,2,2,ink)});
const seed=sheet(17,18,(r,o,b)=>{
 for(let j=0;j<8;j++){r(4+Math.floor(j*.8),14-j,1,2,'#7c522e')}
 for(let i=0;i<6;i++){r(10-i,8-i,1,1,white);r(10+i,8-i,1,1,white);r(10,8-i,1,1,white)}
 for(let i=0;i<5;i++)o(5+i*2,Math.abs(i-2)+2,1,1,white);
 o(3,15,1,2,'#ad7234');
});
const wings=[0,1].map(t=>sheet(18,16,(r,o,b)=>{
 const w=t?2:3;o(8-w,6,w,t?4:3,'#ffac5e');o(9+w,6,w,t?4:3,'#ffd96c');o(8-w,10,w-1,2,coral);o(9+w,10,w-1,2,coral);r(8,6,2,6,ink);b();r(5,4,2,1,white);
}));
const spark=sheet(11,13,r=>star(r,5,6,'#fffacc'));
const moon=sheet(22,22,(r,o,b)=>{
 for(let y=2;y<20;y++)for(let x=2;x<20;x++){
   if((x-11)**2+(y-10)**2<=81&&(x-15)**2+(y-6)**2>62)
     r(x,y,1,1,y>=16?'#ffac45':gold);
 }
 r(4,8,1,4,white);r(5,6,1,2,white);
 r(16,3,1,5,white);r(14,5,5,1,white);b();
});

// The white blaze, four socks and splayed legs of the seated horse. Each part
// is painted on the same grid so an ear can turn without shifting the head.
function ponyFrame(flick,blink,grumpy=false){
 return sheet(106,100,(r,o,b,ctx)=>{
  const edge='#392331', deep='#653035', hair='#8e4132', strand='#c66034',
    shadow='#a44730', mid='#ce6234', chestnut='#e78543', sun='#ffb959',
    blaze='#fff4d5', sock='#ffd5a2', blush='#ff9b87', nose='#67363b';
  function p(c,...v){
    let ys=v.filter((_,i)=>i%2);
    for(let j=Math.min(...ys);j<=Math.max(...ys);j++){
      const cuts=[];
      for(let a=0;a<v.length;a+=2){
        let d=(a+2)%v.length;
        const x=v[a],y=v[a+1],u=v[d],z=v[d+1];
        if(j<Math.min(y,z)||j>=Math.max(y,z))continue;
        cuts.push(Math.round(x+(j+.5-y)*(u-x)/(z-y)));
      }
      cuts.sort((a,b)=>a-b);
      for(let k=0;k<cuts.length;k+=2)r(cuts[k],j,cuts[k+1]-cuts[k],1,c);
    }
  }
  if(grumpy){
    // Three-quarter rear view. Both socks point away from the potato.
    p(edge,41,49,27,64,18,75,6,80,4,87,13,88,31,81,46,63);
    p(shadow,43,52,24,73,17,79,21,83,32,77);
    p(sock,20,75,10,79,14,86,24,81);
    p(blaze,19,75,11,80,13,82,20,79);
    p(edge,11,78,6,79,3,84,5,87,15,87);
    r(6,82,4,2,nose);
    o(55,70,28,22,deep);o(55,68,27,21,shadow);
    p(mid,32,57,35,35,52,29,64,48,79,58,80,76,47,82,32,70);
    o(48,60,17,19,chestnut);
    p(edge,38,57,22,81,13,86,14,94,24,94,42,78,49,69);
    p(shadow,40,58,22,83,24,91,40,77,48,66);
    p(chestnut,39,54,24,80,26,86,44,65,45,54);
    p(sun,38,55,31,66,23,79,28,76,34,67);
    p(sock,24,79,16,86,22,93,30,86);
    p(blaze,23,79,16,85,20,88,27,82);
    p(edge,17,84,12,87,11,93,21,94,23,90);r(14,88,3,2,nose);
    // Round haunches and a tail that spills down the near side.
    o(62,73,25,21,deep);o(62,71,25,21,shadow);
    o(61,69,24,19,mid);o(61,66,22,16,chestnut);
    p(chestnut,42,68,43,56,58,43,77,55,78,69);
    p(sun,41,73,43,63,52,58,57,58,48,63);
    p(mid,39,74,45,79,53,81,63,81,55,85,44,82);
    r(46,70,3,2,sun);r(50,68,2,1,sun);
    p(deep,64,69,68,63,78,62,87,67,91,79,97,85,94,86,103,91,99,94,86,94,73,87,69,73);
    p(hair,66,69,72,64,80,65,86,70,89,81,95,88,89,86,99,92,86,91,76,85,72,71);
    p(strand,67,68,73,65,81,66,86,73,87,79,80,70,75,68);
    p(deep,74,72,80,81,89,88,81,85,77,81);
    // Mane covers most of her neck and the back of her head.
    p(deep,46,13,59,19,62,30,71,43,67,42,77,53,72,52,79,60,66,58,68,61,54,55,46,46);
    p(hair,48,16,56,19,62,35,67,41,61,38,72,50,66,48,75,57,62,54,63,57,53,50);
    p(strand,54,29,61,44,68,50,60,47,54,39);
    p(hair,26,21,27,11,31,5,36,9,38,20);
    p(deep,29,18,30,9,34,15,34,19);
    o(38,32,21,20,deep);o(37,31,20,19,mid);
    o(35,30,17,17,chestnut);
    p(chestnut,19,23,12,35,9,42,15,48,32,48,38,36,36,18);
    p(blaze,23,19,17,24,10,37,19,40,20,31,26,21);
    o(36,38,4,2,blush);r(34,37,2,1,'#ffd190');
    o(17,43,12,9,deep);o(17,42,12,8,'#d87863');
    o(16,41,11,7,'#ffa687');o(15,39,9,5,'#ffc19b');
    o(10,40,1,2,nose);r(9,46,6,1,edge);r(14,47,3,1,edge);
    // One raised brow and a resolutely shut eye.
    r(26,27,4,2,edge);r(30,25,4,2,edge);r(33,24,2,2,edge);
    r(26,32,7,2,edge);r(32,31,2,2,edge);
    if(!blink)r(26,33,2,2,edge);
    p(deep,16,23,20,14,30,11,39,12,48,15,55,20,57,42,51,50,49,42,45,47,44,35,39,39,39,25,30,19,23,22,24,19);
    p(hair,19,20,23,14,30,13,39,14,51,18,56,31,53,44,49,35,46,43,45,29,41,34,40,23,29,17,25,19,26,16);
    p(strand,24,15,35,14,45,18,39,18,32,16);
    p(strand,43,20,50,25,52,35,48,27);
    if(flick){
      p(hair,39,20,54,13,66,15,61,20,49,25);
      p(deep,45,19,58,16,62,16,50,22);
    }else{
      p(hair,39,20,45,10,54,4,54,14,48,23);
      p(deep,43,19,48,11,52,8,51,15,47,21);
      p(blush,44,19,50,12,48,17);
    }
    b(edge,2);
    return;
  }
  // Tail lying in a loose curve, then the haunch and extended rear leg.
  p(deep,34,57,18,60,12,67,10,80,3,86,9,85,6,90,16,93,38,90);
  p(hair,30,61,19,63,14,70,12,81,9,83,15,82,11,89,21,88);
  p(strand,28,61,18,65,14,74,20,68,24,67);
  p(edge,28,58,22,67,22,83,29,89,44,94,87,94,91,90,87,84,68,82,55,72);
  p(shadow,29,59,23,72,25,83,40,91,76,92,76,84,59,79,44,68);
  p(sock,74,84,82,84,84,92,72,92);
  p(blaze,74,85,82,85,82,89,74,89);
  p(edge,82,84,89,84,91,88,89,94,81,94);r(85,86,4,2,nose);
  // Far front leg stands out in silhouette behind the near one.
  p(edge,56,55,67,53,76,62,79,69,98,85,103,87,102,94,92,94,72,77,63,74);
  p(mid,61,60,68,57,74,62,78,70,94,84,90,89,72,75);
  p(sun,70,59,74,63,79,72,91,81,89,83,75,71);
  p(blaze,90,80,98,86,94,92,87,86);
  p(edge,99,85,103,87,101,93,93,94);r(98,89,3,2,nose);
  o(48,71,25,19,deep);o(47,69,25,19,shadow);
  p(shadow,24,70,30,57,38,49,43,32,65,35,71,53,73,68,56,78);
  o(44,66,21,16,mid);o(57,56,14,20,chestnut);
  p(chestnut,28,62,43,50,48,34,64,39,54,66,42,73,26,73);
  p(sun,30,61,44,49,40,55,32,62);
  o(34,72,12,13,chestnut);
  p(mid,23,76,28,79,39,81,50,86,46,88,28,84);
  p(shadow,31,84,45,85,52,89,44,90,33,87);
  p(sun,24,68,28,62,36,60,42,64,34,63,29,65);
  p(shadow,40,62,45,64,48,70,47,74,45,67);
  r(27,70,2,2,sun);r(31,68,2,1,sun);
  // Near foreleg with its hard angle, white sock and dark hoof.
  p(deep,48,61,50,71,58,77,76,94,82,98,90,97,89,92,77,80,67,68,65,56);
  p(shadow,49,60,51,70,58,75,78,94,86,91,65,63);
  p(chestnut,49,57,54,68,62,75,77,90,82,85,67,68,66,57);
  p(sun,60,60,65,60,65,67,81,85,78,85,64,71);
  p(sock,76,86,81,84,88,91,84,96,73,90);
  p(blaze,77,85,81,84,87,90,83,94,79,90);
  p(edge,88,89,91,93,90,97,80,97,81,94);r(86,92,3,2,nose);
  // Wind-combed mane.
  p(deep,47,18,35,25,35,36,28,46,32,45,27,54,30,53,26,59,37,56,35,60,45,55,52,42);
  p(hair,46,19,37,28,37,36,31,43,37,41,30,50,37,48,30,56,41,52,48,42);
  p(strand,40,31,38,44,33,49,39,47,43,40);
  // Head turns a little to the viewer. Nearest ear listens on every choice.
  if(flick){
    p(deep,50,22,39,20,27,8,39,9,48,14);p(shadow,43,19,35,13,41,14);
  }else{
    p(hair,46,24,40,16,39,7,40,3,43,4,50,10,53,21);
    p(deep,46,21,42,14,42,8,48,14,49,19);
    p(blush,46,19,44,13,47,16,48,19);
  }
    p(hair,67,19,68,10,76,3,79,3,79,13,75,21);
    p(deep,70,18,71,11,77,6,76,15,73,19);
    p(blush,71,17,75,10,74,16);
  o(59,31,22,19,deep);o(60,30,21,18,mid);o(61,29,19,17,chestnut);
  p(sun,69,14,77,20,79,25,74,21,67,19);
  o(60,39,16,13,chestnut);o(68,39,11,10,sun);
  p(blaze,55,19,63,15,69,19,67,25,69,34,75,40,55,41,59,33,59,27);
  o(48,36,4,2,blush);o(78,35,3,2,blush);r(46,35,2,1,'#ffd190');
  for(const x of [50,75]){
    if(blink){r(x-2,31,5,1,edge);r(x-1,32,3,1,edge)}
    else{o(x,30,2,3,edge);r(x-1,28,2,2,white)}
  }
  o(64,44,14,9,deep);o(64,43,14,8,'#d87863');o(64,42,14,7,'#ffa687');o(64,40,12,5,'#ffc19b');
  o(56,42,1,2,nose);o(72,42,1,2,nose);
  r(61,47,6,1,nose);r(61,46,1,1,nose)
  r(55,38,4,1,blaze);
  // Three locks break the symmetry of the white blaze.
  p(deep,38,26,43,15,50,12,51,9,60,11,65,9,73,13,74,19,67,16,57,17,50,23,51,19,45,24);
  p(hair,40,24,46,15,53,13,52,11,60,12,65,11,71,13,73,17,66,15,57,16,52,20,53,16,48,21);
  p(strand,45,19,50,14,57,13,52,15,49,18);
  r(56,13,5,1,'#ed904e');
  b(edge,2);
 });
}
const ponies=[ponyFrame(false,false),ponyFrame(true,false),ponyFrame(false,true)];
const grumpyPonies=[ponyFrame(false,false,true),ponyFrame(true,false,true),ponyFrame(false,true,true)];

// Small, self-contained sound effects. Render each gesture once, when first heard.
const meadowSound = (() => {
  const rate = 24000, clips = new Map(), voices = new Map();
  const tau = Math.PI * 2;
  let ctx, enabled = false, foot = 0, lastStep = -1;

  function make(kind, i) {
    const data = new Float32Array(rate * .6);
    let length = 1;
    // All pitches slide continuously. A little asymmetry gives the squeaks a voice.
    function sound(delay, duration, gain, [a, b, c], color = .12, breath = false) {
      const start = Math.round(delay * rate), n = Math.round(duration * rate);
      length = Math.max(length, start + n);
      let phase = 0, low = 0, high = 0;
      for (let k = 0; k < n; k++) {
        const x = k / n, y = 1 - x;
        const hz = a*y*y + 2*b*x*y + c*x*x;
        const attack = Math.min(1, k / (rate * Math.min(.009, duration*.12)));
        const envelope = attack * (2-attack) * y*y * (1+1.5*x);
        let value;
        if (breath) {
          // Difference of two low passes, for air through the nostrils or paper.
          const noise = Math.random()*2 - 1;
          low += (noise-low) * hz/rate * 2;
          high += (noise-high) * Math.min(.92, hz/rate * 9);
          value = (high-low) * (1 + color * Math.sin(tau*23*k/rate));
        } else {
          phase += tau * hz / rate;
          value = Math.sin(phase + color * y * Math.sin(phase*1.03));
        }
        data[start+k] += value * gain * envelope;
      }
    }
    const air = (t,d,v,f,flutter=0) => sound(t,d,v,f,flutter,true);
    const puff = () => {
      air(0,.19,.24,[800,2400,460],.35);
      sound(.01,.21,.086,[340,112,140],.62);
      air(.083,.16,.12,[1060,670,550]);
    };
    const gestures = [
      () => { // Hug – a squash and a soft release.
        sound(0,.185,.135,[455,145,355],.42);
        sound(.112,.175,.1,[335,690,490],.22);
      },
      () => { // Dream – the light, glassy edge of the moon.
        sound(0,.39,.082,[842,821,818],.05);
        sound(.005,.245,.04,[1776,1754,1749],.01);
        sound(.088,.31,.043,[824,817,824],.01);
      },
      () => { // Call – a tiny telephone trill.
        for(let j=0;j<4;j++) {
          sound(.051*j,.073,.08,[860,706,746],.35);
          sound(.051*j,.071,.04,[1110,977,991],.24);
        }
      },
      () => { // A potato trying to suppress a giggle.
        sound(0,.136,.12,[428,963,344],.65);
        sound(.092,.173,.104,[393,886,239],.55);
        air(.095,.12,.052,[1600,2200,800]);
      },
      () => { // A very small knock on a hollow door.
        for(const t of [0,.117]) {
          sound(t,.125,.133,[442,343,328],.38);
          sound(t,.064,.057,[906,814,817]);
          air(t,.038,.1,[2400,1340,800]);
        }
      },
      puff
    ];
    switch(kind) {
      case 'on':
        sound(0,.16,.12,[375,1030,814]);
        air(0,.04,.055,[1480,2200,1200]);
        break;
      case 'flower':
        gestures[i]();
        break;
      case 'step':
        sound(0,.102,.107,[336+53*i,134,115],.55);
        air(.003,.084,.093,[2200,1420,550]);
        break;
      case 'horse':
        if(i===5) {
          puff();
          air(.165,.23,.22,[1250,970,440],.46);
          sound(.172,.185,.079,[204,124,80],.74);
        } else {
          // A nasal, fluttering nicker in time with the ear.
          air(0,.23,.11,[1580,850,560],.24);
          sound(.012,.205,.099,[331,868,405],.82);
          for(let j=0;j<4;j++) sound(.13+.052*j,.083,.086-j*.009,
            [475-41*j,357-38*j,313-42*j],.87);
        }
        break;
      case 'card':
        air(0,.17,.155,[460,2650,1580]);
        air(.061,.155,.091,[1590,2950,650]);
        sound(.104,.124,.091,[638,332,269],.38);
        break;
      case 'sent':
        air(0,.24,.093,[800,1670,3250]);
        sound(.03,.25,.095,[420,1170,1350],.17);
        break;
    }
    const buffer = ctx.createBuffer(1,length,rate);
    buffer.getChannelData(0).set(data.subarray(0,length));
    return buffer;
  }

  function hush(channel) {
    const voice = voices.get(channel);
    if (!voice) return;
    const t = ctx.currentTime;
    voice.gain.gain.setValueAtTime(1,t);
    voice.gain.gain.linearRampToValueAtTime(0,t+.006);
    voice.source.stop(t+.007);
    voices.delete(channel);
  }

  function setEnabled(value) {
    enabled = !!value;
    if (!enabled) for (const channel of voices.keys()) hush(channel);
  }

  function play(kind, index = 0) {
    if (!enabled) return;
    try {
      ctx ||= new (window.AudioContext || window.webkitAudioContext)();
      if(ctx.state !== 'running') ctx.resume().catch(()=>{});
      if(kind==='step' && ctx.currentTime-lastStep < .083) return;
      if(kind==='step') lastStep=ctx.currentTime;
      const i = kind==='flower' ? index : kind==='horse' && index===5 ? 5 :
        kind==='step' ? (foot ^= 1) : 0;
      const id = kind+i;
      if(!clips.has(id)) clips.set(id,make(kind,i));
      const channel = kind==='step' ? 'feet' : 'gesture';
      hush(channel);
      const source=ctx.createBufferSource(), gain=ctx.createGain();
      source.buffer=clips.get(id);
      source.playbackRate.value=.984 + .032*Math.random();
      source.connect(gain).connect(ctx.destination);
      voices.set(channel,{source,gain});
      source.onended=()=>{
        source.disconnect();gain.disconnect();
        if(voices.get(channel)?.source===source) voices.delete(channel);
      };
      source.start();
    } catch { setEnabled(false); }
  }
  return {setEnabled,play};
})();

// In the hosted meadow only the server commits changes.
const names = ['Mako','Jérémie'];
const feelings = ['Calm','Tired','Playful','Uneasy','Grumpy','Tender','Missing you'];
const wishes = [
 {label:'Hug',ask:'Could I have a hug?',yes:'Yes, come here.',poem:'One small sky around us both.'},
 {label:'Quiet',ask:'Can we sit quietly together?',yes:'Yes, let’s sit quietly.',poem:'Two shadows. One butterfly.'},
 {label:'Call',ask:'Could I call you?',yes:'Yes, call me.',poem:'A piece of string between two cups.'},
 {label:'Silly',ask:'Tell me something silly?',yes:'Watch my best trick!',poem:'An ear, a leaf, a very small accident.'},
 {label:'Listen',ask:'Just listen, no advice?',yes:'I’m listening.',poem:'All ears. Even the potato.'},
 {label:'Space',ask:'I need some space. I’ll reach out.',poem:'There’s room here to be apart.'}
];
const urgentLine='Only if it’s very important, please.';
const kindLine = e => {
 if(e.type==='yes')return wishes[e.wish].yes;
 if(e.type==='later')return 'Not right now, thank you.';
 if(e.type==='open')return 'I’m open to messages again.';
 if(e.type==='withdraw')return 'I’ve changed my mind.';
 if(e.type==='end')return 'Let’s leave it here for now.';
 if(e.type==='important')return urgentLine;
 if(e.type==='urgent')return 'Something important';
 if(e.type==='wish')return wishes[e.wish].ask;
 return '';
};
function emptyRoom(){
 return {rev:0,log:[],latest:[null,null],moods:[0,0],request:null,joined:null,paused:[null,null]};
}
function nextRoom(s,i,a){
 if(![0,1].includes(i)||!a||a.rev!==s.rev)throw Error('The meadow changed. Please check before sending.');
 if(!Number.isInteger(a.mood)||!feelings[a.mood])throw Error('Choose a feeling.');
 if(typeof a.words!=='string'||a.words.length>160)throw Error('Try a shorter note.');
 const type=a.type,quick=['yes','later','withdraw','end','open'].includes(type);
 const words=quick?'':a.words.trim(),mood=quick||s.paused[1-i]?s.moods[i]:a.mood;
 let wish=a.wish;
 const n={...s,rev:s.rev+1,moods:s.moods.slice(),paused:s.paused.slice(),latest:s.latest.slice()};
 const space = (type==='wish'&&wish===5)||type==='important';
 if(n.paused[i]&&type!=='open')throw Error('Reopen your side first.');
 if(n.paused[1-i]&&!space&&type!=='open'&&!(n.paused[1-i]==='important'&&type==='urgent'&&words))throw Error('Give them space for now.');
 if(space){
  n.paused[i]=type==='important'?'important':'space';
  n.joined=n.request=null;
  wish=5;
 }else if(type==='open'){
  if(!n.paused[i])throw Error('Already open.');
  n.paused[i]=null;
  wish=null;
 }else if(type==='withdraw'){
  if(n.request?.i!==i)throw Error('There’s no open invitation.');
  wish=n.request.wish;n.request=null;
 }else if(type==='end'){
  if(!n.joined)throw Error('That moment has ended.');
  wish=n.joined.wish;n.joined=null;
 }else if(type==='wish'){
  if(!Number.isInteger(wish)||!wishes[wish])throw Error('Choose a wish.');
  n.request={i,wish}; n.joined=null;
 }else if(type==='yes'||type==='later'){
  if(n.request?.i!==1-i)throw Error('There’s no invitation to answer.');
  wish=n.request.wish;
  n.joined=type==='yes'?n.request:null;
  n.request=null;
 }else if(type==='note'||type==='urgent'){
  wish=null;
  if(type==='urgent'&&(n.paused[1-i]!=='important'||!words))throw Error('Write an important message first.');
  if(!words&&s.latest[i]&&s.moods[i]===mood)throw Error('Write a note, choose a wish or change your feeling.');
 }else throw Error('Unknown action.');
 if(n.paused[1-i]&&space&&words)throw Error('You can set space without a message.');
 const e={i,type,words,wish,mood,id:n.rev};
 n.moods[i]=mood;
 n.latest[i]=e;
 n.log=[...s.log.slice(-79),e];
 return n;
}

// The old meadow's grid, plus props for invitations and independent expressions.
const phone = sheet(22,22,(r,o,b)=>{
 o(10,14,9,5,'#c4494d'); r(3,14,16,5,coral);r(5,11,12,4,'#ff977f');
 r(3,6,2,6,ink);r(16,6,2,6,ink);r(3,4,15,3,'#da5453');r(6,3,9,2,coral);
 o(4,7,3,2,'#ee634e');o(17,7,3,2,'#ee634e');r(5,4,8,1,'#ffcd97');b();
 o(10,14,4,4,ink);o(10,14,3,3,white);o(10,14,1,1,ink);
});
const ear = sheet(22,22,(r,o,b)=>{
 o(10,9,7,7,'#f99370');o(9,14,4,5,'#ffad78');o(10,9,5,5,'#b65143');o(10,10,4,4,'#ffca88');
 o(12,10,2,2,'#b65143');r(9,11,3,3,'#b65143');r(7,15,3,2,'#ffe8ba');r(7,4,4,1,white);b();
});
const sprout = sheet(22,22,(r,o,b)=>{
 r(10,9,2,8,'#55854a');o(6,8,4,3,'#71b147');o(15,6,4,3,'#80bb44');
 r(2,4,4,3,'#86bf4c');r(14,3,6,2,'#9bce51');r(4,6,3,1,'#e6ef78');r(16,4,2,1,'#ebf398');
 o(11,17,7,2,'#b17042');o(11,16,4,2,'#da9650');b();
});
const cup=sheet(19,22,(r,o,b)=>{
 r(3,4,13,5,'#f78a68');r(4,9,11,5,'#e2575c');r(5,13,9,4,'#bd4349');
 r(2,3,15,3,white);r(5,7,2,6,'#ffc586');r(7,16,5,1,'#ffc586');b();
});
const icons=[heart,moon,phone,flowers[0],ear,sprout];
const rowIcons = icons.map(icon=>sheet(24,24,(r,o,b,g)=>{
 const d=icon===heart?22:icon.width;
 g.imageSmoothingEnabled=false;
 g.drawImage(icon,Math.floor((24-d)/2),Math.floor((24-d)/2),d,d);
}));
function portrait(i){
 return sheet(38,34,(r,o,b,g)=>{
  g.imageSmoothingEnabled=false;
  if(i) g.drawImage(potatoes[3][0],0,0,60,62,3,0,32,34);
  else g.drawImage(ponies[0],24,0,62,56,0,0,38,34);
 });
}
const cast = [0,1].map(i=>feelings.map((label,mood)=>[0,1,2,3].map(beat=>{
 const snooze=mood===1, play=mood===2, nervous=mood===3, cross=mood===4, soft=mood===5;
 const shut=beat===2||soft||snooze;
 return sheet(i?60:106,i?62:100,(r,o,b,g)=>{
  if(!i){
   const sprite=cross?grumpyPonies[beat%3]:ponies[shut?2:beat===1||play?1:0];
   g.drawImage(sprite,0,0);
   if(snooze){
    g.clearRect(33,0,20,10);g.clearRect(36,9,11,7);
    g.drawImage(ponies[1],24,0,26,23,24,0,26,23);
   }
   if(nervous||mood===6){
    r(48,24,4,2,ink);r(52,23,2,2,ink);r(71,23,3,2,ink);r(74,24,4,2,ink);
    r(60,46,8,2,'#ffa687');r(62,46,4,1,'#67363b');
   }
   if(soft||play){
    o(48,36,5,2,'#ff807c');o(78,36,4,2,'#ff807c');
    r(66,46,2,1,ink);r(60,46,2,1,ink);if(play)o(64,47,3,2,'#82333b');
   }
  }else{
   const sprite=potatoes[beat===3?0:play?4:3][shut||cross?1:0];
   g.drawImage(sprite,0,0);
   if(snooze||cross||nervous||(beat===1&&play)){
    g.clearRect(16,0,33,10);
    r(32,8,2,5,ink);r(28,6,6,4,ink);o(24,9,6,3,ink);
    o(20,12,3,3,ink);o(24,9,4,2,'#94cf47');o(20,12,1,2,'#77ba40');
    o(37,8,5,2,ink);o(42,10,4,3,ink);o(38,8,4,1,'#94cf47');o(43,10,2,1,'#bcda61');
   }
   if(cross||nervous||mood===6){
    r(22,38,7,3,'#ffc96a');r(23,39,5,1,ink);
    if(cross){r(16,30,4,2,ink);r(19,32,3,2,ink);r(32,30,4,2,ink);r(30,32,3,2,ink)}
    else{r(16,29,4,1,ink);r(19,28,2,1,ink);r(31,28,2,1,ink);r(33,29,4,1,ink)}
   }
   if(soft){o(15,39,4,2,coral);o(37,39,4,2,coral)}
   if(play)o(25,40,3,2,'#853b30');
  }
 });
})));
const resting=sheet(35,21,(r,o,b)=>{
 for(const [x,y,z] of [[2,12,1],[13,3,1],[23,0,0]]){
  const k=z?4:7;r(x,y,k,2,ink);r(x,y+k,k,2,ink);
  for(let j=1;j<k;j++)r(x+k-j-1,y+j,2,1,ink);
 }
});
const world=$('scene'),ctx=world.getContext('2d');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let lastTime=-1,stageState,stageStart=0,fromX=[0,0],actorX=[0,0],positions=[0,0],bounceAt=-5000;
function measure(){
 const w=Math.min(560,Math.max(284,Math.round(140*world.clientWidth/world.clientHeight)));
 if(world.width!==w){world.width=w;actorX=[0,0]}
 if(stageState)setStage(stageState,true);
}
function setStage(s,resize=false){
 const w=world.width,c=w/2,compact=w<380,away=s.paused.some(Boolean);
 const base=compact?[.245*w,.759*w]:[.245*w,.755*w];
 const pose=s.joined?.wish;
 const target = away?[Math.max(55,w*.18),Math.min(w-36,w*.82)]:[
   [c-25,c+24],[c-66,c+61],base,[c-77,c+74],[c-67,c+57]
 ][pose]||base;
 if(!stageState||resize||stageState.rev!==s.rev){
  fromX=actorX[0]&&!resize?actorX.slice():target.slice();
  stageStart=performance.now();
  positions=target;
 }
 stageState=s;
 const who=s.request||s.joined;
 world.setAttribute('aria-label',names.map((n,i)=>n+' is '+feelings[s.moods[i]].toLowerCase()).join('. ')+'. '+
  (away?'They sit apart.':s.joined?['They hug.','They watch a butterfly together.','They hold a string telephone.','A sprout imitates a horse’s ear.','One leans in to listen.'][pose]:who?names[who.i]+' asks, “'+wishes[who.wish].ask+'”':'They wait in the meadow.'));
 $('poem').textContent=away?wishes[5].poem:s.joined?wishes[pose].poem:s.request?
  ['An open arm','A little moon','One end of a string','A dare','A pocket of words'][s.request.wish]+' for '+names[1-s.request.i]+'.':s.log.at(-1)?.type==='later'?'Another time is a fine time.':'';
 draw(performance.now());
}
function draw(now){
 if(!stageState)return;
 const s=stageState, w=world.width,c=w/2, floor=116;
 const elapsed=reduced.matches?5000:now-stageStart;
 const t=reduced.matches?1.18:Math.floor(now/85)*.085;
 const u=Math.min(1,elapsed/735),travel=u*u*(3-2*u);
 actorX=positions.map((x,i)=>Math.round(fromX[i]+(x-fromX[i])*travel));
 const [a,d]=actorX, join=s.joined, pose=join?.wish, ask=s.request, away=s.paused.some(Boolean);
 const last=s.log.at(-1);
 ctx.imageSmoothingEnabled=false;ctx.clearRect(0,0,w,140);
 const paste=(v,x,y)=>ctx.drawImage(v,Math.round(x-v.width/2),Math.round(y));
 const rect=(x,y,b,h,col)=>{ctx.fillStyle=col;ctx.fillRect(Math.round(x),Math.round(y),b,h)};
 const dot=(x,y,col)=>rect(x,y,2,2,col);
 for(const [x,r] of [[a,50],[d,30]]){
  for(let j=-5;j<=5;j++){
   const k=Math.round(r*Math.sqrt(1-(j/5.6)**2));
   rect(x-k,floor-2+j,2*k,1,'#4e35196b');
  }
 }
 if(!away&&pose!==0){
  const begin=a+25,end=d-18;
  for(let x=begin;x<end;x++){
   const p=(x-begin)/(end-begin);
   const y=pose===2?65+p*28+10*Math.sin(Math.PI*p):88+8*Math.sin(Math.PI*p)+1.4*Math.sin(x*.09+t*2);
   if(pose===2||x%6<3)dot(x,y,pose===2?ink:'#fffbe5');
  }
 }
 const silly=pose===3,cycle=t%3.8;
 const playful=s.moods.map(m=>m===2);
 let positionsY=[];
 [0,1].forEach(i=>{
  const x=actorX[i],mood=s.moods[i],listen=pose===4&&join.i!==i;
  const march=Math.abs(positions[i]-fromX[i])>4?Math.abs(Math.sin(u*Math.PI*4))*5:0;
  let bounce=playful[i]?5*Math.max(0,Math.sin(t*4)):0;
  if(silly&&i&&cycle>1&&cycle<1.6)bounce=15*Math.sin((cycle-1)*Math.PI/.6);
  if(!reduced.matches&&now-bounceAt<700)bounce+=7*Math.abs(Math.sin((now-bounceAt)/700*Math.PI*2));
  if(reduced.matches)bounce=0;
  const beating=Math.sin(t*2.35+(pose===1?0:i*2))>.72?1:0;
  const worried=mood===3&&t%2.1<.52?Math.round(1.7*Math.sin(t*37)):0;
  const flick=(silly?(i?cycle>1&&cycle<1.9:cycle<.8):listen||t%(i?5.1:4.7)<.52);
  const closed=(t+i*1.6)%4.24<.18;
  let beat=pose===0&&i?3:closed?2:flick?1:0;
  const frame=cast[i][mood][beat];
  const down=(i&&mood===4)?(away?48:19):mood===1?4:0;
  const y=Math.round(floor-frame.height+down-bounce-march-beating);
  positionsY.push(y);
  ctx.save();
  ctx.beginPath();ctx.rect(0,0,w,floor+1);ctx.clip();
  ctx.translate(x+worried,y+frame.height);
  if(listen||pose===0)ctx.rotate((i?-1:1)*(pose===0?.085:.115));
  paste(frame,0,-frame.height);
  ctx.restore();
  if(i&&down>10)for(let k=-23;k<24;k++)rect(x+k,113+Math.sin(k*2),1,4,'#77983e');
  if(mood===1)paste(resting,x+(i?32:-31),y+4+Math.sin(t*1.6)*2);
  if(mood===5&&pose!==0)paste(heart,x+(i?23:-27),y+5+Math.sin(t*2)*2);
  if(mood===6&&pose!==0)paste(seed,x+(i?31:-32),y+11+Math.sin(t*2)*2);
  if(mood===3)for(let k=0;k<4;k++)rect(x+(i?28:-32)+k*2,y+7+(k%2)*2,3,2,'#49647e');
 });
 if(ask){
  const source=ask.i?d-42:a+49;
  paste(icons[ask.wish],source,(ask.i?52:32)+Math.sin(t*2)*2);
  const bx=(a+d)*.5;
  paste(envelope,bx,73+Math.sin(t*2)*2);
 }else if(pose===0){
  paste(heart,c+29,20+Math.sin(t*2)*3);
  paste(spark,c+48,12+Math.sin(t)*2);
 }else if(pose===1){
  paste(wings[Math.floor(t*7)%2],c+26*Math.cos(t*1.45),34+Math.sin(2*t)*9);
 }else if(pose===2){
  paste(cup,a+33,51);paste(cup,d-24,82);
  paste(talk,Math.floor(t/2)%2?a+58:d-40,26);
 }else if(pose===3){
  const fall=Math.min(1,Math.max(0,(cycle-1.6)/.48));
  paste(flowers[1],d+3-10*fall,positionsY[1]-9+36*fall);
  if(fall===1)paste(spark,d+23,45);
 }else if(pose===4){
  const q=(t*.48)%1;
  paste(ear,join.i?a+27:d-29,join.i?12:34);
  paste(seed,join.i?d-34-q*(d-a-85):a+51+q*(d-a-85),60-11*Math.sin(q*Math.PI));
 }else if(!away){
  paste(wings[Math.floor(t*6)%2],c+24*Math.sin(t),68+Math.sin(2*t)*9);
 }
 if(!reduced.matches&&last&&s.rev>0&&elapsed<680&&!away&&!ask){
  const q=elapsed/680;
  paste(spark,(last.i?d:a)+(last.i?-32:38),48-28*q);
 }
}
function tick(t){
 if(!reduced.matches&&t-lastTime>49){lastTime=t;draw(t)}
 if(!reduced.matches)requestAnimationFrame(tick);
}
reduced.addEventListener('change',()=>{draw(performance.now());if(!reduced.matches)requestAnimationFrame(tick)});
new ResizeObserver(measure).observe(world);
measure();requestAnimationFrame(tick);

const pagesURL='https://thircuir-gif.github.io/healthy-distance-public/two-voices/';
const serviceURL='https://two-voices-meadow.jeremie.chatgpt.site';
const pagesClient=document.documentElement.dataset.client==='pages';
const storageKey='healthy-distance:two-voices:v1';
let phoneKey='',lastCode=null,showSetup=!pagesClient&&location.hash==='#phones';
const stampTime=ms=>new Date(ms).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
const stampDate=ms=>new Date(ms).toLocaleDateString([],{year:'numeric',month:'short',day:'numeric'});
const hiddenCode=()=>{lastCode=null;$('setup').replaceChildren();$('pairError').textContent=''};
function discardKey(){
 phoneKey='';
 for(const kind of ['localStorage','sessionStorage']){
  try{window[kind].removeItem(storageKey)}catch{}
 }
}
function rememberPhone(key,remember){
 try{window[remember?'localStorage':'sessionStorage'].setItem(storageKey,key);return true}catch{return false}
}
function address(label,url){
 const a=element('a',label);a.href=url;a.rel='noreferrer';a.target='_blank';return a;
}
function entry(message=''){
 locked=true;clearTimeout(timer);
 $('mode').textContent='Two Voices';
 $('logout').hidden=true;$('pairing').hidden=true;
 $('b0').disabled=$('b1').disabled=true;
 $('subtitle').textContent='One meadow, two voices';
 const input=element('input');input.id='pairCode';input.type='text';
 input.autocomplete='off';input.autocapitalize='characters';input.spellcheck=false;input.maxLength=32;
 input.setAttribute('aria-label','One-time pairing code');input.placeholder='Enter your pairing code';
 const alert=element('p',message,'entryError');alert.setAttribute('role','status');
 const check=element('input');check.type='checkbox';check.id='remember';check.checked=true;
 const label=element('label');label.htmlFor='remember';label.append(check,' Keep me linked on this device');
 const go=action('Join the meadow',link,'send');
 const box=element('div',null,'entryBox');
 box.append(input,label,go,alert,address('Get a code or manage phones',serviceURL+'/#phones'));
 welcome('A gate for two','Use the one-time code for your character.',[box]);
 const here=location.origin===serviceURL;
 function unavailable(){
  if(!box.isConnected)return;
  $('mode').textContent='Connection unavailable';
  if(box.querySelector('.alt'))return;
  const alt=here?action('Retry connection',checkConnection,'secondary'):address('Try the direct connection',serviceURL+'/play');
  alt.classList.add('alt');box.append(alt);
 }
 async function checkConnection(){
  $('mode').textContent='Connecting…';
  try{
   const status=await phoneRequest('/ready',{},'');
   if(box.isConnected&&status.ready){$('mode').textContent='Ready to pair';box.querySelector('.alt')?.remove()}
  }catch{unavailable()}
 }
 checkConnection();
 input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();link()}};
 async function link(){
  if(go.disabled)return;
  const code=input.value.toUpperCase().replace(/[\s-]/g,'');
  if(!/^[A-HJ-NP-Z2-9]{20}$/.test(code)){
   alert.textContent='Enter all 20 letters and numbers from the code.';return;
  }
  go.disabled=true;go.textContent='Linking…';alert.textContent='';
  const key=Array.from(crypto.getRandomValues(new Uint8Array(32)),b=>b.toString(16).padStart(2,'0')).join('');
  let result;
  try{
   result=await phoneRequest('/link',{code,revision:-1},key);
  }catch(e){
   // A dropped link response may already have consumed the code.
   if(!e.status||e.status>=500){
    try{result=await phoneRequest('/sync',{revision:-1},key)}catch{}
   }
   if(!result){
    alert.textContent=e.status?e.message:'Could not confirm the link. Check your connection before trying again.';
    if(!e.status)unavailable();
    go.disabled=false;go.textContent='Join the meadow';return;
   }
  }
  input.value='';box.remove();phoneKey=key;
  const remembered=rememberPhone(key,check.checked);
  locked=false;apply(result);later(1800);
  if(!remembered)forms[account].querySelector('.hint').textContent='This browser cannot save your link. Keep this tab open.';
 }
}
async function phoneRequest(path,body,key){
 const response=await fetch(serviceURL+'/phone'+path,{method:'POST',credentials:'omit',cache:'no-store',redirect:'error',
  referrerPolicy:'no-referrer',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({...body,key}),signal:AbortSignal.timeout(10000)});
 const result=await response.json();
 if(!response.ok){
  if(path!=='/link'&&phoneKey===key&&[401,403].includes(response.status)){
   discardKey();forget();entry('This link has ended. Enter a new code to reconnect.');
  }
  const err=Error(result.error||'Unable to connect.');err.status=response.status;throw err;
 }
 return result;
}
function phoneStart(){
 $('logout').hidden=true;$('logout').removeAttribute('target');$('logout').href='#';
 $('logout').textContent='Unlink';
 $('logout').onclick=async e=>{
  e.preventDefault();
  if(sending||!confirm('Unlink this browser? You will need a fresh code to come back.'))return;
  sending=true;sequence++;
  try{await api('/leave',{});discardKey();forget();entry('This browser is unlinked.')}
  catch{if(!locked)$('mode').textContent='Couldn’t unlink. Please try again.'}
  finally{sending=false;later(3000)}
 };
 try{phoneKey=sessionStorage.getItem(storageKey)||localStorage.getItem(storageKey)||''}catch{}
 if(!/^[a-f0-9]{64}$/.test(phoneKey))entry();
 else sync();
}
function ownerButtons(box,s){
 if(pagesClient){
  box.append(element('p','Linked as '+names[account]+' until '+stampDate(s.until)+'. Unlink this browser before handing it to someone else.'));
  if(account===1)box.append(address('Manage phones',serviceURL+'/#phones'));
  return;
 }
 const list=account===1&&!s.hasPartnerAccount?[0,1]:[account];
 for(const slot of list){
  if(!s.paired&&s.guest&&slot===0)continue;
  const p=s.devices[slot],panel=element('div',null,'device');
  const label=slot===account?'My phone':names[slot]+'’s phone';
  panel.append(element('strong',label),element('span',p.until?'Linked until '+stampDate(p.until):'No phone linked'));
  const commands=element('div',null,'commands');
  const issue=action(p.expires?'New code':p.until?'Replace phone':'Get code',()=>change('/issue',slot),'send');
  commands.append(issue);
  if(p.expires)commands.append(action('Cancel code',()=>change('/cancel-code',slot),'secondary'));
  if(p.until)commands.append(action('Disconnect',()=>change('/revoke',slot),'secondary'));
  panel.append(commands);
  if(p.expires){
   const code=lastCode?.slot===slot&&p.expires===lastCode.expires?lastCode.text:null;
   if(code){
    panel.append(element('p','For '+names[slot]+' only · until '+stampTime(p.expires)),element('code',code));
    panel.append(copyControl('Copy code',code),copyControl('Copy link and code',pagesURL+'\n'+code));
   }else panel.append(element('p','A code was issued. It expires at '+stampTime(p.expires)+'.'));
  }
  box.append(panel);
 }
 box.append(address('Open the GitHub game',pagesURL));
}
function copyControl(text,value){
 const b=action(text,async()=>{
  try{await navigator.clipboard.writeText(value);b.textContent='Copied!'}
  catch{b.textContent='Select the code above to copy it'}
 },'copy');
 return b;
}
async function change(path,slot){
 if(sending||locked)return;
 const target=names[slot];
 if(path==='/revoke'&&!confirm('Disconnect '+target+'’s GitHub device and cancel outstanding codes?'))return;
 if(path==='/issue'&&connection.devices[slot].until&&!confirm('Pairing a new browser will disconnect '+target+'’s current one. Continue?'))return;
 sequence++;sending=true;$('setup').inert=true;
 try{
  const result=await api(path,{slot,revision:connection.revision});
  if(locked)return;
  if(result.code){
   if($('settings').open)lastCode={slot,expires:result.devices[slot].expires,text:result.code.match(/.{4}/g).join('-')};
   delete result.code;
  }else if(lastCode?.slot===slot)lastCode=null;
  apply(result);if($('settings').open)settings();
 }catch(e){if(!locked)$('pairError').textContent=e.status?e.message:'Couldn’t connect. Check your connection and try again.'}
 finally{$('setup').inert=false;sending=false;later(100)}
}

const forms=[],drafts=[{},{}];
let room=emptyRoom(),account=null,connection=null,sending=false,locked=false,timer,sequence=0,unconfirmed=null;
function element(tag,text,cls){
 const node=document.createElement(tag);if(cls)node.className=cls;
 if(text!=null)node.textContent=text;return node;
}
const moodLine = mood=>mood===6?'I miss you.':'I’m feeling '+feelings[mood].toLowerCase()+'.';
function action(text,fn,cls){
 const btn=element('button',text,cls);btn.type='button';btn.addEventListener('click',fn);return btn;
}
function makeForm(i){
 const form=$('controller').content.firstElementChild.cloneNode(true);
 forms[i]=form;form.classList.add('active');
 const other=names[1-i],who=names[i],d=drafts[i];
 form.setAttribute('aria-label','Write as '+who);
 form.querySelector('h2 span').textContent=who;
 stamp(form.querySelector('h2 canvas'),portrait(i));
 stamp(form.querySelector('.send canvas'),envelope);
 const m=form.elements.mood;
 m.setAttribute('aria-label',who+'’s feeling');
 feelings.forEach((label,j)=>m.add(new Option(label,String(j))));
 m.onchange=()=>{d.mood=+m.value;form.querySelector('.hint').textContent='';meadowSound.play('step')};
 const text=form.elements.words;
 text.setAttribute('aria-label','Write to '+other);
 text.oninput=()=>{form.querySelector('.hint').textContent=''};
 const group=form.querySelector('.choices');
 group.setAttribute('aria-label',who+'’s wish');
 wishes.forEach((v,j)=>{
  const btn=action('',()=>{
   d.wish=d.wish===j?null:j;d.important=false;
   form.querySelector('.hint').textContent='';
   meadowSound.play('flower',j);refresh(i);
  });
  btn.title=v.ask;btn.setAttribute('aria-label',v.label);
  btn.append(rowIcons[j].cloneNode(),element('span',v.label));
  stamp(btn.firstChild,rowIcons[j]);group.append(btn);
 });
 form.onsubmit=e=>{
  e.preventDefault();
  const type=d.wish===5&&d.important?'important':d.wish!=null?'wish':room.paused[1-i]==='important'?'urgent':'note';
  submit(i,type);
 };
 $('panels').append(form);
}
function refresh(i){
 const form=forms[i],d=drafts[i],who=names[i],other=names[1-i];
 const selected=d.wish,sleep=room.paused[i],blocked=room.paused[1-i];
 const invited=room.request?.i===1-i;
 const bar=form.querySelector('.response'),btn=form.querySelector('.send');
 const text=form.elements.words;
 // An important-only message always starts with a separate, blank input.
 // Switching contact modes must never reclassify a normal draft as urgent.
 const urgent=blocked==='important'&&!sleep&&selected!==5;
 if(urgent!==!!d.urgent){
  if(urgent){d.savedText=text.value;text.value=''}
  else{text.value=d.savedText||'';d.savedText=''}
  d.urgent=urgent;
 }
 form.elements.mood.value=String(blocked||sleep?room.moods[i]:d.mood??room.moods[i]);
 form.elements.mood.disabled=Boolean(sleep||blocked);
 text.disabled=!!sleep||blocked==='space'||(!!blocked&&selected===5);
 text.placeholder=sleep||blocked==='space'?'Room to breathe…':blocked?'Important message…':'Write to '+other+'…';
 btn.disabled=!!sleep||(blocked==='space'&&selected!==5);
 btn.querySelector('span').textContent=selected===5?'Set':blocked==='important'?'Urgent':'Send';
 btn.setAttribute('aria-label',(selected===5?'Set a boundary for '+who:blocked==='important'?'Send important message to '+other:'Send to '+other));
 [...form.querySelectorAll('.choices button')].forEach((b,j)=>{
  b.setAttribute('aria-pressed',String(selected===j||!!sleep&&j===5));
  b.disabled=!!sleep||!!blocked&&j!==5;
 });
 bar.replaceChildren();
 if(sleep){
  bar.append(action('Reopen my side',()=>submit(i,'open'),'accept'));
 }else if(selected===5){
  const mode=element('select');mode.setAttribute('aria-label','Contact while apart');
  mode.add(new Option('No contact until I reopen','no'));
  mode.add(new Option('Very important messages only','important'));
  mode.value=d.important?'important':'no';
  mode.onchange=()=>{d.important=mode.value==='important'};
  bar.append(mode);
 }else if(blocked){
  bar.textContent=blocked==='space'?other+' needs space. They’ll reopen.':'Very important messages only.';
 }else if(selected!=null){
  bar.textContent=wishes[selected].ask;
 }else if(invited){
  bar.append(action(wishes[room.request.wish].yes,()=>submit(i,'yes'),'accept'),action('Not now',()=>submit(i,'later')));
 }else if(room.request?.i===i){
  bar.append('Invitation open',action('Withdraw',()=>submit(i,'withdraw')));
 }else if(room.joined){
  bar.append(['Sharing a hug','Sitting quietly','Ready for a call','Sharing a laugh',room.joined.i===i?other+' is listening.':'You’re listening.'][room.joined.wish],action('End',()=>submit(i,'end')));
 }else bar.textContent='Pick a wish or just write.';
}
function showBubble(i){
 const b=$('b'+i),e=room.latest[i],m=room.moods[i],request=room.request;
 b.replaceChildren(element('small',names[i]+(e?' · '+feelings[m]:'')));
 if(!e){b.append(element('strong',i?'One little potato.':'One sleepy horse.'));return}
 const line=kindLine(e);
 const pending=request?.i===i&&e.type==='note'?wishes[request.wish].ask:'';
 const phrase=line||pending;
 if(phrase)b.append(element('strong',phrase));
 if(e.words||!phrase)b.append(element('span',e.words||moodLine(m),phrase?'':'solo'));
 b.title=[names[i],feelings[m],phrase,e.words].filter(Boolean).join(' · ');
}
function conversation(){
 const log=$('log');log.replaceChildren();
 if(!room.log.length)log.append(element('p','There’s room here for your first words.'));
 room.log.forEach(e=>{
  const note=element('article',null,e.i?'other':'');
  note.append(element('small',names[e.i]+' · '+feelings[e.mood]));
  if(e.time)note.append(element('time',new Date(e.time).toLocaleString(undefined,{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'})));
  if(kindLine(e))note.append(element('strong',kindLine(e)));
  if(e.words)note.append(element('p',e.words));
  if(e.type==='note'&&!e.words)note.append(element('p',moodLine(e.mood)));
  log.append(note);
 });
 log.scrollTop=log.scrollHeight;
}
function readMessages(){
 if(account===null)return;
 $('history').removeAttribute('data-new');$('book').showModal();conversation();
}
function update(s,reset=false){
 if(!reset&&room&&s.rev<=room.rev)return;
 room=s;
 for(let i=0;i<2;i++){
  showBubble(i);if(account!==i)continue;
  if(reset){
   Object.assign(drafts[i],{wish:null,mood:null,important:false,urgent:false,savedText:''});
   forms[i].elements.words.value='';forms[i].querySelector('.hint').textContent='';
  }
  if(room.paused[1-i]&&drafts[i].wish!==5)drafts[i].wish=null;
  refresh(i);
 }
 setStage(s);
 if($('book').open)conversation();
}
$('history').onclick=readMessages;
$('b0').onclick=$('b1').onclick=readMessages;
$('close').onclick=()=>$('book').close();
$('book').onclick=e=>{if(e.target===$('book')){
 const b=$('book').getBoundingClientRect();
 if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)$('book').close();
}};
stamp($('history').firstChild,talk);
function sound(on){
 meadowSound.setEnabled(on);stamp($('sound').firstChild,speaker(on));
 $('sound').setAttribute('aria-pressed',String(on));$('sound').title=on?'Mute sound':'Turn sound on';
 if(on)meadowSound.play('on');
}
$('sound').onclick=()=>sound($('sound').getAttribute('aria-pressed')!=='true');
sound(false);
world.onclick=e=>{
 if(account===null)return;
 const x=(e.clientX-world.getBoundingClientRect().left)*world.width/world.clientWidth;
 if(Math.abs(x-actorX[0])<50){meadowSound.play('horse',room.moods[0]===4?5:1);bounceAt=performance.now()}
 else if(Math.abs(x-actorX[1])<35){meadowSound.play('step');bounceAt=performance.now()}
};
function welcome(title,message,buttons=[]){
 $('greeter').textContent=title;
 $('instructions').textContent=message;
 $('actions').replaceChildren(...buttons);
 $('welcome').hidden=false;
}
function forget(){
 locked=true;sequence++;clearTimeout(timer);account=null;connection=null;unconfirmed=null;
 for(const d of drafts)for(const key of Object.keys(d))delete d[key];
 for(const d of [$('book'),$('settings')])if(d.open)d.close();
 $('panels').replaceChildren();forms.length=0;
 $('panels').hidden=true;$('pairing').hidden=true;$('history').disabled=true;
 $('mode').textContent='Session ended';
 $('log').replaceChildren();$('setup').replaceChildren();
 $('subtitle').textContent='One meadow, two voices';
 room=emptyRoom();setStage(room);
 for(const i of [0,1]){showBubble(i);$('b'+i).title='';$('b'+i).disabled=true}
 lastCode=null;
 if(pagesClient){$('welcome').hidden=true;return}
 welcome('The meadow is closed.','Sign in to open it again.',[action('Sign in',()=>location.assign('/signin-with-chatgpt?return_to=%2F'),'send')]);
}
function button(label,path){
 return action(label,()=>manage(path),path==='/cancel'||path==='/decline'?'secondary':'send');
}
function settings(){
 const box=$('setup'),s=connection;
 if(!s||s.kind!=='member')return;
 const para=t=>element('p',t);
 box.replaceChildren();$('pairError').textContent='';
 $('pairTitle').textContent=pagesClient?'Our meadow':'Pair phones';
 if(!pagesClient&&!s.paired&&s.guest){
  $('pairTitle').textContent='Is this Mako?';
  box.append(para('This account has asked to join.'),element('strong',s.guest),
   para('Approve only if this is Mako. She will see your shared scene and all the messages already here. This links her account permanently.'),
   button('Approve Mako','/approve'),button('Decline','/decline'));
 }else if(!pagesClient){
  box.append(para('Use one code per phone. Share it privately. Whoever enters it first can read this conversation and send as that character. Codes expire in 15 minutes.'));
 }
 ownerButtons(box,s);
 box.append(para('Your last 80 messages and the current scene are saved on the server. Drafts stay on this device. Messages are not end-to-end encrypted.'));
 box.append(para('For a home screen icon, open this page in your phone browser and choose Add to Home Screen or Install app.'));
}
$('pairing').onclick=()=>{settings();$('settings').showModal()};
$('finish').onclick=()=>$('settings').close();
$('settings').addEventListener('close',hiddenCode);
$('logout').onclick=forget;
window.addEventListener('pagehide',forget);
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
let installPrompt;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;$('install').hidden=false});
$('install').onclick=async()=>{if(installPrompt){await installPrompt.prompt();installPrompt=null;$('install').hidden=true}};
async function api(path,body){
 if(pagesClient)return phoneRequest(path,body,phoneKey);
 const res=await fetch(path,{method:'POST',credentials:'same-origin',redirect:'manual',cache:'no-store',
  headers:{'Content-Type':'application/json','X-Meadow':'1'},body:JSON.stringify(body),signal:AbortSignal.timeout(10000)});
 if([0,401,403].includes(res.status)||res.redirected){forget();throw Error('Sign in again.')}
 const data=await res.json();
 if(!res.ok){
  const e=Error(data.error||'Unable to connect.');e.status=res.status;throw e;
 }
 return data;
}
function apply(data){
 if(locked)return;
 if(account!==null&&(data.kind!=='member'||account!==data.role)){forget();return}
 if(connection&&data.revision<connection.revision)return;
 const before=connection;
 connection=data;
 if(data.kind!=='member'){
  $('mode').textContent='Private meadow';
  if(before?.kind===data.kind)return;
  if(data.kind==='waiting')welcome('Just a moment','Jérémie needs to open the meadow first.');
  if(data.kind==='reserved')welcome('The meadow is reserved.','A pairing request is already being reviewed.');
  if(data.kind==='guest')welcome('Is that you, Mako?','Ask Jérémie to link this ChatGPT account. He’ll see your sign-in email so he can check it’s you.',[button('Request to join','/request')]);
  if(data.kind==='pending')welcome('A little knock at the gate.','Jérémie can now approve your account. You can come back later.',[button('Cancel request','/cancel')]);
  return;
 }
 const first=account===null;
 if(first){
  account=data.role;makeForm(account);
  $('subtitle').textContent='Here as '+names[account];
  $('welcome').hidden=true;$('panels').hidden=false;
  $('history').disabled=false;
  $('b0').disabled=$('b1').disabled=false;
  $('pairing').hidden=false;
  $('logout').hidden=false;
 }
 if(data.room){
  const incoming=!first&&data.room.rev>room.rev&&data.room.latest[1-account]?.id>room.rev;
  if(unconfirmed&&data.room.log.some(e=>e.uid===unconfirmed.uid&&e.i===account))finishSend();
  update(data.room,first);
  if(incoming&&!$('book').open&&!room.paused[account]){
   $('history').dataset.new='yes';
   meadowSound.play('card');
  }
 }
 $('mode').textContent=data.paired?'Linked · '+names[account]:data.guest?'Pairing request':'Only you so far';
 $('pairing').textContent=pagesClient?'Our meadow':!data.paired&&data.guest?'Review account':'Pair phones';
 $('pairing').classList.toggle('notify',!data.paired&&!!data.guest);
 if($('settings').open&&(before?.paired!==data.paired||before?.guest!==data.guest||JSON.stringify(before?.devices)!==JSON.stringify(data.devices)))settings();
 if(showSetup){showSetup=false;$('pairing').click()}
}
function later(ms){
 clearTimeout(timer);
 if(!document.hidden&&!locked&&!sending)timer=setTimeout(sync,ms);
}
async function sync(){
 if(locked||sending||document.hidden)return;
 const ticket=++sequence;
 try{
  const fresh=await api('/sync',{revision:connection?.revision??-1});
  if(locked||ticket!==sequence)return;
  apply(fresh);
  if(locked)return;
  later(fresh.kind==='member'&&fresh.paired?1800:3500);
 }catch(e){
  if(locked||ticket!==sequence)return;
  $('mode').textContent='Offline · Retrying…';
  if(!connection)welcome('The meadow is out of reach.','Check your connection. Your messages will load when you reconnect.',[action('Try again',sync,'send')]);
  later(5000);
 }
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){clearTimeout(timer);sequence++}else sync();
});
window.addEventListener('online',sync);
async function manage(path){
 if(sending||locked||!connection)return;
 sequence++;sending=true;
 try{
  const result=await api(path,{revision:connection.revision});
  if(!locked){apply(result);if($('settings').open)$('settings').close()}
 }catch(e){
  if(!locked)($('settings').open?$('pairError'):$('instructions')).textContent=e.status?e.message:'Could not connect. Try again.';
 }finally{sending=false;later(50)}
}
function finishSend(){
 const {event,quick}=unconfirmed;
 const d=drafts[account],form=forms[account],field=form.elements.words;
 if(!quick){
  if(!form.elements.mood.disabled&&event.mood===d.mood)d.mood=null;
  if(d.wish===event.wish){d.wish=null;d.important=false}
  if(field.value===event.words)field.value='';
 }
 form.querySelector('.hint').textContent='';
 unconfirmed=null;
}
async function submit(i,type){
 if(sending||locked||i!==account||!connection)return;
 const d=drafts[i],form=forms[i],field=form.elements.words,hint=form.querySelector('.hint');
 const quick=['yes','later','withdraw','end','open'].includes(type);
 const event={rev:room.rev,words:quick||field.disabled?'':field.value,mood:quick||form.elements.mood.disabled?room.moods[i]:d.mood??room.moods[i],type,wish:quick?null:d.wish};
 if(!unconfirmed||JSON.stringify(event)!==JSON.stringify(unconfirmed.event))unconfirmed={uid:crypto.randomUUID(),event,quick};
 const payload={uid:unconfirmed.uid,event,role:i,revision:connection.revision};
 sequence++;sending=true;form.inert=true;hint.textContent='';$('mode').textContent='Sending…';
 try{
  const data=await api('/send',payload);
  if(locked)return;
  apply(data);
  if(!locked)meadowSound.play(type==='yes'?'flower':'card',room.joined?.wish??0);
 }catch(e){
  if(locked)return;
  if(e.status&&e.status<500){unconfirmed=null;hint.textContent=e.message}
  else hint.textContent='Delivery unconfirmed. Checking the meadow…';
 }finally{sending=false;form.inert=false;later(100)}
}
$('history').disabled=true;
for(const i of [0,1]){showBubble(i);$('b'+i).disabled=true}
setStage(room);
if(pagesClient)phoneStart();else sync();
