/* table 1 red, 2 blue, 3 green, the same as the number signs */
globalThis.TCLOTH=i=>[['#d8432f','#96281a','#ff8a70'],['#3b74d4','#234c94','#86b4ff'],['#3f9a45','#246a2c','#8cd88c']][(i|0)%3];
/* Cookino menus. Everything about food and kitchens is in this file.

   MENUS     one block for each cuisine and stage, with five dishes and a drink. The notes above it explain the format.
   KITCHENS  map: 9 rows of 17. Floor ".", counter "#", chopping board "B", pot "O", pan "N", plating table "P", drinks "D",
             serving window "V", compost "X", and a to k are the ingredient crates (a spare crate becomes a plain counter).
             Keep row 8, second from the bottom, clear: chefs start there. Music is in music/v2/, three tracks named after the kitchen.
   FOODS     ingredients: [name, sprite, main colour, dark, light, how it is prepared at a board: 1 to chop, or shave, whisk, shape, marinate, bread]
   A picture is a list of rectangles: colour letter from INK, then x,y,width,height. */
const INK={o:'#4a2412',w:'#ffffff',W:'#e2dcc8',c:'#fff0cf',y:'#f6c868',Y:'#dc9a3a',b:'#8a4b26',B:'#5f2f16',t:'#b5733c',g:'#6fb53a',G:'#3f7d2c',r:'#e2452f',R:'#a8281f',n:'#f58a2c',s:'#f58a68',S:'#ffd0b8',p:'#ee9a92',u:'#8a56b8',U:'#c3a0e6',i:'#eafaff',I:'#a8dcf2',k:'#1f3d30',a:'#7a3a33',f:'#fbdfe6',e:'#ffd84f',d:'#e5a9ba',m:'#d9a04e',l:'#c9dfa0'};

const FOODS={
 kimbapset:['kimbap set','block','#6fae4a','#3a6a2a','#ffd45a'],
 spinach:['spinach','cabbage','#4f9a3a','#25591f','#94d060',1],
 hamradish:['ham and pickled radish','block','#f29a9c','#b85860','#fff04a',1],
 wrapper:['wrapper','sheet','#f4e3bd','#d8bd85','#fff8e4'],
 pork:['pork','meat','#e8837c','#b84f4f','#ffd3c4',1],
 beef:['beef','meat','#b8433a','#7c2822','#f0b8a4',1],
 carrot:['carrot','carrot','#f58a2c','#cc5f18','#ffb566',1],
 garlic:['garlic','bulb','#f4ead6','#cbb592','#ffffff',1],
 rice:['rice','bag','#e9dcbc','#b79a63','#ffffff'],
 banana:['banana','banana','#f7cf45','#c9952a','#ffeb9a',1],
 seaweed:['seaweed','sheet','#2f5a44','#1d3d30','#4f8262',1],
 egg:['egg','egg','#f6e2c4','#d3ae7e','#ffffff','whisk'],
 dough:['dough','ball','#f0d6a4','#cfa766','#fff0cf','shape'],
 tofu:['tofu','block','#f3ead2','#d3c39c','#ffffff',1],
 salmon:['salmon','fish','#f58a68','#c8553f','#ffd0b8',1],
 strawberry:['strawberry','berry','#e2453f','#ab2a2c','#ffd9a0',1],
 redbean:['red bean','beans','#9a4238','#64241f','#d07a68'],
 radish:['radish','root','#f3f1e4','#c5c9a8','#ffffff',1],
 ice:['ice','block','#a8dcf2','#6fb2d6','#eafaff','shave'],
 milk:['milk','carton','#ffffff','#5b9bd5','#dfeefa'],
 ube:['ube','root','#8a56b8','#5c3585','#b98add',1],
 cucumber:['cucumber','cucumber','#5fae3c','#35762a','#a5d977',1],
 ricedough:['rice dough','ball','#f7f3ea','#d5cbb8','#ffffff','shape'],
 flowers:['edible flowers','flower','#f08ab0','#c4557f','#ffd84f'],
 cabbage:['cabbage','cabbage','#a9d96c','#6da53c','#dcf5b0',1],
 batter:['batter','tub','#f6df9c','#c79a45','#fff3cf','whisk'],
 shrimp:['shrimp','shrimp','#cdb4a6','#86706a','#f2e4dc',1],
 sweetpotato:['sweet potato','spud','#c0607a','#8b3a55','#e79aad',1],
 ricenoodles:['rice noodles','bundle','#f3efe2','#cfc6ad','#ffffff'],
 riceballs:['rice balls','beans','#fbf8f0','#cfc5b4','#ffffff','shape'],
 coconut:['coconut milk','carton','#fff8ea','#8a5a34','#e9d3b0'],
 scallion:['scallion','scallion','#6fbf45','#3f8a30','#f6f7e6',1],
 kimchi:['kimchi','tub','#e2553a','#a82c1f','#f6b08c',1],
 noodles:['noodles','bundle','#f3cf62','#c9952f','#ffeaa0'],
 greenmango:['green mango','mango','#7cbc3e','#4a8226','#c2e88a',1],
 mango:['mango','mango','#ffb52e','#d8781c','#ffe07a',1],
 tomato:['tomato','round','#e2452f','#a82a1e','#ff9a80',1],
 shrimppaste:['shrimp paste','tub','#c0607a','#8b3a55','#e79aad'],
 quailegg:['quail eggs','beans','#efe2c8','#8a6a4a','#ffffff'],
 chicken:['chicken','drumstick','#f4bcaa','#c07c70','#ffe4d8','marinate'],
 choppedchicken:['chicken','drumstick','#f4bcaa','#c07c70','#ffe4d8',1],
 marbeef:['beef','meat','#b8433a','#7c2822','#f0b8a4','marinate'],
 oxtail:['oxtail','meat','#a83c34','#6c201c','#f6dcc8'],
 eggplant:['eggplant','eggplant','#7a4aa0','#4a2468','#b890dc',1],
 peanutsauce:['peanut sauce','tub','#c98540','#8a5220','#eebc78'],
 tamarind:['tamarind','pod','#9a6430','#5e3814','#d09a5c'],
 bananaleaf:['banana leaf','sheet','#5aa04a','#2c6430','#98d47c'],
 stickyrice:['sticky rice','bag','#fbf4e2','#c8b890','#ffffff'],
 vinegarsauce:['vinegar sauce','bottle','#8a4a1c','#4a240c','#c88848'],
 nuts:['nuts','beans','#c98a4a','#84501e','#f0c088',1],
 beanmochi:['bean and rice cake','beans','#9a4238','#64241f','#ffffff'],
 cream:['cream','carton','#ffffff','#e8a0b8','#fff0f4'],
 graham:['graham crackers','block','#d09a54','#9a6428','#f0c888'],
 sugar:['brown sugar','bag','#c08044','#84501e','#e8b478'],
 chilisauce:['chili sauce','bottle','#d8321f','#941a10','#ff8a6a'],
 fishcake:['fish cake','sheet','#e8c88a','#b08a48','#fff0cc',1],
 skewers:['skewers','sticks','#d8a868','#9a6a34','#f4d4a0'],
 ricecakes:['rice cakes','beans','#fbf6ea','#cfc2a4','#ffffff'],
 soydip:['soy dip','bottle','#5a2e1c','#341608','#94603c'],
 leftoverrice:['leftover rice','tub','#f2ecdc','#8aa0b8','#ffffff'],
 lettuce:['lettuce','cabbage','#7cc84a','#4a8e2c','#c4f090'],
 onion:['onion','bulb','#d8a05a','#9a6428','#f6d8a0',1],
 blackbean:['black bean paste','tub','#4a2c22','#241008','#80584a'],
 honeydough:['honey dough','ball','#d8a052','#9a6424','#f4cc8a','shape'],
 gingersyrup:['ginger syrup','bottle','#e0962e','#9a5c14','#ffd080'],
 edamame:['edamame','pod','#7cc24a','#3f7d2c','#c8f08a',1],
 salt:['salt','bag','#eef2f6','#a4b4c4','#ffffff'],
 miso:['miso','tub','#c98a3e','#8a5620','#f0c07a'],
 starch:['starch','bag','#f8f4ea','#c4b89c','#ffffff'],
 porkbones:['pork bones','bones','#f4ead6','#b8a484','#ffffff'],
 kelp:['dried kelp','kelp','#3e5a3a','#1e3220','#7a9a68'],
 beanpaste:['sweet bean paste','tub','#7a3028','#46181a','#b46a5a'],
 squid:['squid','squid','#f0b8a8','#a8604c','#fff0e8',1],
 octopus:['octopus','octopus','#d8607a','#98304a','#ffaaba',1],
 sauce:['sauce','bottle','#5c2c18','#341408','#9a5a38'],
 roastpork:['roast pork','meat','#b8685a','#7c3a30','#f0b8a4',1],
 cutlet:['pork cutlet','meat','#e8837c','#b84f4f','#ffd3c4','bread'],
 curryroux:['curry roux','block','#a8641e','#6e3a0c','#dca050'],
 syrup:['syrup','bottle','#e8344a','#a01428','#ff96a4'],
 mochi:['mochi','ball','#fbeef0','#dcb4c0','#ffffff','shape'],
 agar:['agar','carton','#d8f0f6','#6fb2c8','#ffffff'],
 fruit:['orange','citrus','#ff9a2e','#cc6410','#ffd08a',1],
 soyglaze:['soy glaze','bottle','#8a4a1c','#54280a','#c88848']};

/* ───────── Korean kitchen: a pocha tent on a neon street at night ─────────
   All shop signs and posters are invented. Hangul pixels come from the Galmuri9 font (SIL Open Font License 1.1). */
const KO={"C":[0,480,512,512,512,512,512,512,512,480],"P":[0,960,544,544,544,960,512,512,512,512],"く":[0,4,8,48,192,256,192,48,8,4],"ざ":[0,42,1018,16,16,504,520,512,512,504],"す":[0,16,1022,16,240,272,272,240,16,224],"と":[0,256,268,176,192,256,512,512,256,252],"ほ":[0,638,520,638,520,520,568,588,586,560],"ゆ":[0,16,636,658,786,658,658,636,16,96],"り":[0,304,328,388,260,260,260,4,8,112],"カ":[0,64,64,1022,66,66,130,130,258,540],"コ":[0,0,1020,4,4,4,4,4,4,1020],"ニ":[0,0,504,0,0,0,0,0,1020,0],"ビ":[0,266,266,268,496,256,256,256,256,254],"レ":[0,256,256,256,256,260,260,264,304,448],"交":[0,32,1022,136,260,650,80,32,80,910],"司":[0,1022,2,1010,2,1010,530,530,1010,14],"寿":[0,64,1022,64,1022,136,1022,328,584,24],"本":[0,32,32,1022,112,168,292,762,32,32],"湯":[0,636,324,124,580,510,64,510,554,598],"番":[0,508,168,1022,168,508,806,508,292,508],"花":[0,136,1022,136,160,292,824,290,290,316],"薬":[0,1022,168,626,340,626,80,1022,168,806],"酒":[0,638,292,126,602,358,66,382,322,638],"미":[0,996,548,548,548,548,548,548,996,4],"버":[0,548,548,548,1020,548,548,548,996,4],"붕":[0,260,508,260,508,1022,32,248,260,248],"빵":[0,676,996,678,676,996,0,248,260,248],"서":[0,132,132,132,156,324,324,548,548,4],"스":[0,32,32,80,136,260,0,0,1022,0],"실":[0,132,132,324,548,0,508,124,384,508],"약":[0,452,550,548,550,452,0,508,4,4],"용":[0,248,260,248,136,1022,0,248,260,248],"우":[0,248,260,260,248,0,1022,32,32,32],"은":[0,248,260,248,0,1022,0,256,256,508],"의":[0,452,548,548,548,452,4,4,1012,4],"점":[0,996,132,156,324,548,0,508,260,508],"질":[0,996,132,324,548,0,508,124,384,508],"찜":[0,996,324,324,676,676,0,508,260,508],"책":[0,138,1002,142,330,554,0,510,2,2],"체":[0,458,10,1002,138,186,330,330,554,10],"카":[0,996,36,36,996,70,68,132,772,4],"페":[0,1002,330,330,346,330,330,330,1002,10],"편":[0,996,348,324,348,996,4,256,256,508],"행":[0,138,1002,462,554,458,0,252,258,252],"호":[0,32,1022,0,248,260,248,32,1022,0],"!":[0,256,256,256,256,256,256,0,256,256],"A":[0,128,128,320,320,320,992,544,544,544],"B":[0,960,544,544,544,960,544,544,544,960],"H":[0,544,544,544,544,992,544,544,544,544],"I":[0,512,512,512,512,512,512,512,512,512],"K":[0,544,576,576,640,768,640,576,576,544],"M":[0,544,544,864,864,672,672,544,544,544],"N":[0,544,800,800,672,672,608,608,544,544],"U":[0,544,544,544,544,544,544,544,544,448],"Y":[0,544,544,320,320,128,128,128,128,128],"국":[0,508,4,4,4,1022,32,508,4,4],"김":[0,996,36,36,68,900,0,508,260,508],"노":[0,256,256,256,256,508,32,32,1022,0],"다":[0,996,516,516,516,518,516,516,996,4],"떡":[0,1012,580,604,580,1012,0,508,4,4],"래":[0,1002,42,42,1002,526,522,522,1002,10],"만":[0,996,548,550,548,996,4,256,256,508],"맛":[0,996,548,550,548,996,4,32,80,396],"묵":[0,508,260,508,0,1022,32,508,4,4],"밥":[0,548,998,548,996,0,260,508,260,508],"방":[0,548,996,550,548,996,0,248,260,248],"볶":[0,260,508,260,508,32,1022,0,508,36],"분":[0,260,508,260,508,0,1022,32,256,508],"빙":[0,548,996,548,548,996,0,248,260,248],"수":[0,32,80,136,260,0,1022,32,32,32],"시":[0,132,132,132,132,324,324,548,548,4],"식":[0,132,132,132,324,548,0,508,4,4],"야":[0,452,548,550,548,548,550,548,452,4],"어":[0,452,548,548,572,548,548,548,452,4],"이":[0,452,548,548,548,548,548,548,452,4],"있":[0,452,548,548,548,452,0,136,340,546],"장":[0,996,132,134,324,548,0,248,260,248],"전":[0,996,132,156,324,548,4,256,256,508],"집":[0,996,132,324,548,0,260,508,260,508],"차":[0,452,4,996,132,134,324,324,548,4],"치":[0,452,4,996,132,132,324,324,548,4],"킨":[0,996,36,996,68,900,4,256,256,508],"파":[0,1012,292,292,292,294,292,292,1012,4],"포":[0,508,136,136,136,508,32,32,1022,0],"화":[0,132,1012,4,452,550,452,132,1012,4],"ラ":[0,504,0,0,1020,4,8,8,48,192],"ー":[0,0,0,0,1020,0,0,0,0,0],"メ":[0,8,8,136,80,48,48,72,132,768],"ン":[0,0,768,130,2,4,4,8,48,448],"お":[0,72,1012,66,248,324,578,578,578,396],"い":[0,0,520,516,516,514,514,578,322,384],"し":[0,256,256,256,256,256,260,260,264,240],"た":[0,128,1016,128,188,256,256,288,576,572],"こ":[0,0,504,0,0,0,256,512,512,508],"や":[0,288,300,210,914,130,156,64,64,64],"き":[0,32,508,16,1022,8,252,260,256,248],"だ":[0,138,1002,128,188,256,256,288,576,572],"ん":[0,64,64,128,128,320,418,290,548,536],"ご":[0,10,490,0,0,0,256,512,512,508],"で":[0,0,1020,32,74,138,128,128,64,56],"も":[0,128,1008,128,128,1008,132,132,132,120],"ち":[0,64,1020,128,128,504,260,4,4,248],"か":[0,128,136,996,146,146,144,272,272,608]};
/* writes pixel Hangul. vert stacks the letters. Returns the size used. */
const ICO9=[[0,0,254,254,254,124,56,124,0],[0,1,51,123,255,123,51,1,0],[24,60,126,126,126,60,24,16,0],[56,124,124,56,16,124,254,124,16],[16,124,68,124,16,124,68,124,16]],hangul=(R,g,t,x,y,c,vert,gap)=>{let at=0;const n=[...t].filter(q=>q!==' ').length,w=vert?10:[...t].reduce((q,ch)=>q+(ch<'~'?ch===' '?4:ch==='I'?5:7:gap||10),0),k=vert?n:Math.max(1,Math.floor(w/11)),s=[...t].reduce((q,ch)=>q+ch.charCodeAt(0),0);for(let i=0;i<k;i++)ICO9[(s+i*2)%5].forEach((row,r)=>{for(let b=0;b<8;b++)if(row>>(7-b)&1)R(g,c,Math.round(x+(vert?1:(i+.5)*w/k-4))+b,y+(vert?i*10:0)+r,1,1)})};
const glow=(g,c,x,y,w,h,n=3)=>{for(let i=n;i>0;i--){g.fillStyle=c;g.globalAlpha=.1;g.fillRect(Math.round(x-i*2),Math.round(y-i*2),w+i*4,h+i*4)}g.globalAlpha=1};
const SHOPS=[['노래방','#5b2a8c','#ffffff','#ff5fa8'],['국수','#f7efdc','#c8321f','#ffd27a'],['치킨','#d8321f','#fff3cf','#ff9a5a'],['김밥','#fff3cf','#1f6a3c','#9be08a'],['만화','#17171f','#6fe0ff','#6fe0ff'],['맛집','#f2b632','#3a1c0b','#ffe07a'],['분식','#1f5fbf','#ffffff','#7ab8ff'],['야식','#17171f','#ff6fb5','#ff6fb5'],['파전','#2f7d4a','#fff3cf','#8fe0a0'],['어묵','#f7efdc','#1f4f9f','#ffe9b0'],['떡볶이','#e2502f','#fff3cf','#ffb07a'],['빙수','#e8f6ff','#2f7fbf','#bfe8ff']];
/* a round clump of leaves with a dark rim and lit scallops. cols: rim, dark, main, light */
const leafy=(R,g,x,y,r,[o,d,m,l])=>{x|=0;y|=0;const row=(k,c,oy)=>{for(let i=-k;i<=k;i++){const w=Math.round(Math.sqrt(k*k-i*i+k*.6));R(g,c,x-w,y+i+oy,w*2+1,1)}};row(r,o,0);row(r-1,d,0);row(r-2,m,-1);
 for(let b=-r+3,k=0;b<r-1;b+=4,k++)for(let a=-r+3+(k%2)*3;a<r-3;a+=6)if(a*a+b*b<(r-3)*(r-3)){R(g,d,x+a,y+b+2,4,1);R(g,d,x+a+4,y+b,1,2);if(a+b<r*.45){R(g,l,x+a,y+b,3,1);R(g,l,x+a,y+b+1,1,1)}}};
/* the strip along the bottom of the picture: a road, the sea or a canal. Returns where it starts, or nothing if there is no room.
   Tables, or a row of scenery in a tall window, get the ground above it to themselves */
const frontAt=(h,ky,H,deep=52)=>{const low=h-ky-H,y=ky+H+(globalThis.dinersBelow?66:low>deep+44?deep:7);return h-y>=20?y:null};
const clamp2=(v,a,b)=>Math.max(a,Math.min(b,v));
/* the left side: columns of scenery from beside the tables (or the kitchen, when the tables are below it) out to the edge */
const leftCols=kx=>{const o=[];if(globalThis.farmLand)return o;/* Normal mode has its own scenery there */let z=globalThis.dinersBelow?kx-12:kx-78;if(z>=20){const w=Math.min(52,Math.max(34,z-1));o.push([z-w|0,w]);for(z-=w+9;z>=52;z-=61)o.push([z-52|0,52])}return o};
/* ───────── town streets for the Korean and Japanese kitchens: joined-up rows of different buildings, pavements and street furniture.
   Every shop is a kind of shop, such as a pharmacy or a convenience store. None is a real one. lit(colour,x,y,w,h) makes something glow ───────── */
const wordW=t=>[...t].reduce((n,c)=>n+(c<'~'?c==='I'?5:7:10),0);
const signBand=(R,g,t,x,y,w,bg,fg,lit)=>{const O='#1a1420';R(g,O,x,y-1,w,14);R(g,bg,x+1,y,w-2,12);R(g,'#ffffff38',x+1,y,w-2,1);const n=wordW(t);if(n<=w-2)hangul(R,g,t,x+(w-n>>1),y+1,fg);lit(bg.length&&parseInt(bg.slice(1),16)>0xd00000&&bg[3]>'d'?'#807060':bg,x+1,y,w-2,12)};
const blade=(R,g,t,x,y,bg,fg,lit)=>{const O='#1a1420',h=[...t].length*10+4;R(g,O,x,y,14,h+2);R(g,bg,x+1,y+1,12,h);R(g,'#ffffff40',x+1,y+1,1,h);hangul(R,g,t,x+2,y+2,fg,1);lit(bg,x+1,y+1,12,h)};
const building=(R,g,x,y,w,b,lit)=>{
 x|=0;y|=0;w|=0;const O='#1a1420',ups=b.up||[],G=30,h=G+ups.length*18+(b.attic?16:0),top=y-h,wall=b.c[0],dark=b.c[1];
 R(g,'#0004',x,y-1,w,4);R(g,O,x,top,w,h);R(g,wall,x+1,top+1,w-2,h-1);R(g,'#ffffff22',x+1,top+1,1,h-1);R(g,dark,x+w-3,top+1,2,h-1);
 if(b.brick)for(let r=top+3;r<y-G;r+=4)for(let a=x+2+(r>>2&1)*4;a<x+w-4;a+=8)R(g,dark,a,r,5,1);
 /* roof */
 if(b.tile){for(let k=0;k<3;k++){const o=5-k*2;R(g,O,x-o+1,top-12+k*4,w+o*2-2,5);for(let a=x-o+2;a<x+w+o-2;a+=4)R(g,(a>>2)%2?'#4a5478':'#5d6990',a,top-11+k*4,Math.min(4,x+w+o-2-a),3);R(g,'#8a96c0',x-o+2,top-11+k*4,w+o*2-4,1)}}
 else{R(g,O,x-1,top-4,w+2,6);R(g,'#8f8a9c',x,top-3,w,4);R(g,'#b8b4c4',x,top-3,w,1);if(b.tank){R(g,O,x+6,top-14,14,11);R(g,'#3f9a78',x+7,top-13,12,9);R(g,'#7fd0ae',x+7,top-13,12,2)}else if(w>36){R(g,O,x+w-18,top-10,12,7);R(g,'#c4c8d4',x+w-17,top-9,10,5);R(g,'#7c8294',x+w-15,top-8,4,3)}}
 /* upstairs: a business on every floor, with its sign under lit windows */
 ups.forEach((u,i)=>{const Y=y-G-18*(i+1)+(b.attic?0:0);if(u&&wordW(u[0])<=w-4){signBand(R,g,u[0],x+2,Y+4,w-4,u[1],u[2],lit)}else for(let a=x+5,k=0;a<x+w-9;a+=10,k++){const on=(k*7+i*3+w)%4;R(g,O,a,Y+3,8,11);R(g,on?'#ffd98a':'#3a4468',a+1,Y+4,6,9);R(g,O,a+4,Y+4,1,9);if(on)lit('#ffc060',a+1,Y+4,6,9)}});
 if(b.attic)for(let a=x+5,k=0;a<x+w-9;a+=10,k++){R(g,O,a,top+4,8,9);R(g,(k+w)%3?'#ffd98a':'#3a4468',a+1,top+5,6,7);if((k+w)%3)lit('#ffc060',a+1,top+5,6,7)}
 /* the ground floor */
 const s=b.s,F=y-17,k=b.k;
 if(k==='mart'){ /* a bright glass front with full shelves */
  R(g,O,x+1,F-1,w-2,17);R(g,'#f4fbff',x+2,F,w-4,15);for(let r=0;r<3;r++)for(let a=x+4;a<x+w-15;a+=3)R(g,['#e2452f','#f2b632','#4c9a4a','#3f7fe0','#ff8ac8','#ffffff'][(a+r*5)%6],a,F+2+r*4,2,3);R(g,O,x+w-14,F,1,15);R(g,'#c8ecff',x+w-13,F,10,15);R(g,O,x+w-8,F,1,15);R(g,'#ffffff',x+w-12,F+1,1,13);
  signBand(R,g,s[0],x,y-31,w,s[1],s[2],lit);R(g,b.stripe[0],x+1,y-20,w-2,1);R(g,b.stripe[1],x+1,y-19,w-2,1);lit('#5a7480',x+2,F,w-4,15);R(g,'#ffffff30',x+2,y,w-4,3)}
 else if(k==='drug'){R(g,O,x+1,F-1,w-2,17);R(g,'#eafff2',x+2,F,w-4,15);for(let a=x+4;a<x+w-14;a+=4)for(let r=0;r<2;r++)R(g,['#ffffff','#7fd0a0','#ffb0a0'][(a+r)%3],a,F+3+r*6,3,4);R(g,O,x+w-12,F,1,15);R(g,'#c8f4dc',x+w-11,F,8,15);signBand(R,g,s[0],x,y-31,w,s[1],s[2],lit);const X=x+w-13;R(g,O,X-1,y-45,13,13);R(g,'#ffffff',X,y-44,11,11);R(g,'#1fa85a',X+4,y-43,3,9);R(g,'#1fa85a',X+1,y-40,9,3);lit('#2f8a58',X,y-44,11,11);lit('#4a7060',x+2,F,w-4,15)}
 else if(k==='bath'){R(g,O,x+4,F-3,w-8,20);R(g,'#ffcf80',x+5,F-2,w-10,18);const n=Math.max(2,Math.floor((w-12)/12)),q=(w-12)/n;for(let i=0;i<n;i++){R(g,O,x+5+i*q,F-4,q+1,13);R(g,s[1],x+6+i*q,F-3,q-1,11);R(g,'#ffffff40',x+6+i*q,F-3,q-1,1)}hangul(R,g,s[0],x+(w-wordW(s[0])>>1),F-3,s[2]);lit('#ffb050',x+5,F-2,w-10,18)}
 else if(k==='bar'){ /* dark wood, a split curtain and a row of red lanterns */
  R(g,O,x+4,F-1,14,18);R(g,'#ffcf80',x+5,F,12,16);for(let i=0;i<3;i++){R(g,s[1],x+5+i*4,F,3,7);R(g,'#ffffff40',x+5+i*4,F,3,1)}R(g,O,x+21,F+1,w-25,10);R(g,'#ffc870',x+22,F+2,w-27,8);for(let a=x+24;a<x+w-5;a+=3)R(g,'#7a4a2a',a,F+2,1,8);signBand(R,g,s[0],x+1,y-31,w-2,s[1],s[2],lit);
  for(let a=x+22;a<x+w-6;a+=8){R(g,O,a-1,F-3,7,9);R(g,'#f0402c',a,F-2,5,7);R(g,'#ffb090',a+1,F-1,1,5);R(g,'#ffe0a0',a+2,F+1,2,2);lit('#ff6040',a,F-2,5,7)}lit('#ffb050',x+5,F,12,16)}
 else{ /* a small eatery, a cafe or a bookshop: an awning, a door and a wide window */
  R(g,O,x+w-15,F-1,12,18);R(g,'#6a4028',x+w-14,F,10,16);R(g,'#ffd98a',x+w-12,F+2,6,7);R(g,O,x+3,F+1,w-20,11);R(g,'#ffdf9a',x+4,F+2,w-22,9);R(g,'#fff3cc',x+4,F+2,w-22,2);if(k==='book')for(let a=x+5;a<x+w-19;a+=2)R(g,['#c8442f','#3f7fe0','#4c9a4a','#f2b632','#8a56b8'][a%5],a,F+6,1,5);else if(k==='cafe'){for(let a=x+7;a<x+w-20;a+=9){R(g,O,a,F+6,5,5);R(g,'#ffffff',a+1,F+7,3,3)}}else for(let a=x+6;a<x+w-20;a+=6)R(g,'#e08a40',a,F+7,4,3);
  signBand(R,g,s[0],x,y-31,w,s[1],s[2],lit);for(let a=x+1;a<x+w-1;a+=5)R(g,((a-x)/5|0)%2?'#fff3dc':s[1],a,y-19,Math.min(5,x+w-1-a),4);lit('#ffc060',x+4,F+2,w-22,9)}
 if(b.blade)blade(R,g,b.blade[0],x+w-4,top+4,b.blade[1],b.blade[2],lit)};
/* a joined row, built outwards from the kitchen side. dir -1 goes left from x1, 1 goes right from x0 */
const streetRow=(R,g,x0,x1,y,list,seed,dir,lit)=>{let i=seed;const room=x1-x0;for(let x=dir<0?x1:x0,first=1;dir<0?x>x0-2:x<x1+2;i++,first=0){let b=list[i%list.length],w=first?Math.min(b.w,Math.max(26,room)):b.w;if(first&&wordW(b.s[0])>w-2){const f=list.filter(q=>wordW(q.s[0])<=w-2);if(f.length)b=f[seed%f.length]}building(R,g,dir<0?x-w:x,y,w,b,lit);x+=dir*w}};
/* things that stand on the pavement. x is the middle, y the ground */
const FURN={
 vend(R,g,x,y,i,lit){const O='#1a1420',c=['#d8342a','#f4f6fa','#2f6fd0'][i%3];R(g,'#0004',x-8,y-1,17,3);R(g,O,x-8,y-27,16,28);R(g,c,x-7,y-26,14,26);R(g,'#eafcff',x-6,y-24,12,12);for(let r=0;r<2;r++)for(let a=0;a<4;a++)R(g,['#e2452f','#4c9a4a','#f2b632','#3f7fe0','#7a4a2a'][(a+r*2+i)%5],x-5+a*3,y-23+r*6,2,4);R(g,O,x-5,y-7,10,4);R(g,'#ffffff50',x-7,y-26,1,26);lit('#6a8490',x-6,y-24,12,12)},
 bike(R,g,x,y,i){const c=['#3f9ab0','#c8483a','#e8c040'][i%3];['..............oo..', '.....oooo.....o...', '......oo......o...', '......cccccccccc..', '.....cc..c...c.c..', '..oooc...c..c.oooo', '.o..co...c.c.o..co', 'o..c..o..cc.o..c..o', 'o..cccccccc.o..c..o', 'o.....o..o..o.....o', '.o...o.......o...o.', '..ooo.........ooo..'].forEach((r,j)=>{for(let k=0;k<r.length;k++)if(r[k]!=='.')R(g,r[k]==='o'?'#1a1420':c,x-10+k,y-12+j,1,1)})},
 scooter(R,g,x,y,i){const O='#1a1420',c=['#e2502f','#3f7fe0'][i%2];R(g,'#0004',x-11,y,24,2);for(const a of[-9,5]){R(g,O,x+a,y-6,7,7);R(g,'#8a8a9a',x+a+2,y-4,3,3)}R(g,O,x-9,y-12,18,7);R(g,c,x-8,y-11,16,5);R(g,O,x+6,y-19,3,9);R(g,O,x+4,y-20,7,2);R(g,O,x-11,y-21,11,10);R(g,'#f4f0e6',x-10,y-20,9,8);R(g,c,x-10,y-17,9,2)},
 bench(R,g,x,y){const O='#1a1420';R(g,'#0004',x-13,y,27,2);R(g,O,x-13,y-11,27,5);R(g,'#b0764a',x-12,y-10,25,3);R(g,O,x-13,y-6,27,4);R(g,'#d8a06a',x-12,y-5,25,2);R(g,O,x-10,y-2,3,3);R(g,O,x+8,y-2,3,3)},
 board(R,g,x,y,i,lit){const O='#1a1420';R(g,'#0004',x-6,y,13,2);R(g,O,x-6,y-15,12,16);R(g,'#2a2e3a',x-5,y-14,10,12);R(g,'#ffe0a0',x-3,y-12,6,1);R(g,'#ffffff',x-3,y-10,4,1);R(g,'#ff9ac0',x-3,y-8,6,1);R(g,'#ffffff',x-3,y-6,5,1);lit('#ffe0a0',x-5,y-14,10,12)},
 pot(R,g,x,y){leafy(R,g,x,y-9,6,['#14202c','#2c4a3c','#4a7a48','#a8c860']);R(g,'#1a1420',x-5,y-5,11,7);R(g,'#8a5a48',x-4,y-4,9,5)},
 /* a street cart: Korean filled pancakes, or Japanese fish cakes and stew */
 cart(R,g,x,y,i,lit){const O='#1a1420',t=['호떡','붕어빵'][i%2];R(g,'#0004',x-19,y-1,39,4);R(g,O,x-18,y-15,37,15);R(g,'#c8502f',x-17,y-14,35,12);R(g,'#ffffff30',x-17,y-14,35,1);R(g,'#8f98a8',x-17,y-17,35,4);for(let a=0;a<5;a++){R(g,O,x-15+a*7,y-19,5,4);R(g,'#e8a848',x-14+a*7,y-18,3,2)}for(const a of[-18,16]){R(g,O,x+a,y-34,3,20)}for(const a of[-13,8]){R(g,O,x+a,y-4,6,6);R(g,'#8a8a9a',x+a+2,y-2,2,2)}
  R(g,O,x-22,y-44,45,13);for(let a=0;a<43;a+=6)R(g,(a/6)%2?'#fff3dc':'#e2452f',x-21+a,y-43,Math.min(6,43-a),11);const w=wordW(t)+4;R(g,O,x-w/2,y-43,w,11);hangul(R,g,t,x-w/2+2,y-43,'#ffe8b0');for(let q=0;q<3;q++)R(g,'#ffffff30',x-8+q*7,y-28-q*2,2,5);lit('#ffb050',x-17,y-30,35,13)},
 stop(R,g,x,y,i,lit){const O='#1a1420';R(g,'#0004',x-17,y-1,36,3);R(g,O,x-17,y-34,35,4);R(g,'#4a5a78',x-16,y-33,33,2);for(const a of[-16,14])R(g,O,x+a,y-30,3,31);R(g,'#bfe4f440',x-13,y-29,27,20);R(g,'#dff4ff60',x-13,y-29,27,1);R(g,O,x-11,y-9,23,3);R(g,'#c88a50',x-10,y-8,21,1);signBand(R,g,'버스',x-13,y-46,27,'#2f6fd0','#ffffff',lit);R(g,'#ffffff',x+4,y-27,8,13);R(g,'#5a8ac8',x+5,y-26,6,4);lit('#5a7484',x+4,y-27,8,13)},
 hydrant(R,g,x,y){R(g,'#1a1420',x-4,y-12,8,13);R(g,'#e2452f',x-3,y-11,6,11);R(g,'#ff8a70',x-3,y-11,2,11);R(g,'#1a1420',x-6,y-8,12,3)},
 post(R,g,x,y){R(g,'#1a1420',x-6,y-20,12,21);R(g,'#d8342a',x-5,y-19,10,17);R(g,'#ff8a70',x-5,y-19,2,17);R(g,'#1a1420',x-3,y-14,6,2);R(g,'#ffffff',x-3,y-10,6,4)},
 pole(R,g,x,y){const O='#1a1420';R(g,O,x-2,y-74,5,75);R(g,'#7c7686',x-1,y-74,3,74);R(g,'#a8a2b2',x-1,y-74,1,74);for(const b of[-70,-62])R(g,O,x-11,y+b,23,3);R(g,O,x+3,y-58,8,11);R(g,'#8f98a8',x+4,y-57,6,9);for(const b of[-12,-8]){R(g,'#e8c030',x-1,y+b,3,2)}}};
const furnish=(R,g,x0,x1,y,list,seed,dir,lit)=>{let i=seed,x=dir<0?x1:x0;for(;;){const[k,w]=list[i%list.length],m=x+dir*w/2;if(dir<0?m-w/2<x0-8:m+w/2>x1+8)break;typeof k==='string'?FURN[k](R,g,m|0,y+(i%2),i,lit):k(m|0,y);x+=dir*(w+6);i++;if(i>seed+24)break}};
/* pavements: pale slabs, a kerb on the kitchen side, and the yellow guide path of raised bumps */
const slabs=(R,g,x0,x1,y0,y1,[a,b,c,d])=>{R(g,a,x0,y0,x1-x0,y1-y0);for(let y=y0,r=0;y<y1;y+=9,r++)for(let x=x0-(r%2)*7;x<x1;x+=14){const p=Math.max(x0,x),e=Math.min(x1,x+13)-p;if(e>0){R(g,(x*3+r*5)%7<2?c:b,p,y,e,Math.min(8,y1-y));R(g,d,p,y,e,1)}}};
const bumps=(R,g,x0,y0,w,h)=>{R(g,'#b8902c',x0,y0,w,h);for(let y=y0;y<y0+h;y+=3)for(let x=x0;x<x0+w;x+=3)R(g,'#f0cc50',x,y,2,2)};
const wires=(R,g,x0,x1,y)=>{for(const[o,d]of[[0,5],[3,8],[8,4]])for(let x=x0;x<x1;x+=2)R(g,'#14101c',x,y+o+Math.sin((x-x0)/62%1*Math.PI)*d,2,1)};
const KTOWN=[
 {k:'mart',w:50,s:['편의점','#1f7a5a','#ffffff'],stripe:['#ffffff','#f2b632'],c:['#d8d4dc','#a8a2b0'],up:[0]},
 {k:'eat',w:44,s:['분식','#e2502f','#fff3cf'],c:['#b86a52','#8a4a38'],brick:1,up:[['PC방','#2848b8','#c8f0ff'],['노래방','#8a2a9c','#ffe0f8']],tank:1},
 {k:'drug',w:40,s:['약국','#1f8a4a','#ffffff'],c:['#c8ccd8','#9298a8'],attic:1},
 {k:'cafe',w:42,s:['카페','#3a2a24','#ffe0b0'],c:['#8a7468','#64524a'],up:[0]},
 {k:'eat',w:46,s:['치킨','#f2b632','#6a1c08'],c:['#a8a4b8','#7c7890'],up:[['찜질방','#c8382c','#ffffff'],0],tank:1},
 {k:'book',w:40,s:['서점','#2f5f9c','#ffffff'],c:['#c8a884','#967a58'],brick:1,attic:1}];
const JTOWN=[
 {k:'mart',w:52,s:['コンビニ','#2f8a5a','#ffffff'],stripe:['#ffffff','#f08a2c'],c:['#dcdce6','#a8a8b8']},
 {k:'bar',w:52,s:['いざかや','#5a2418','#ffe0a0'],c:['#5a4034','#3a2820'],attic:1,tile:1},
 {k:'drug',w:44,s:['くすり','#fff8f8','#d83a5a'],c:['#d8c8b8','#a8967f'],up:[0]},
 {k:'eat',w:42,s:['すし','#2f4f8a','#ffffff'],c:['#8a6a4a','#64482f'],tile:1},
 {k:'book',w:40,s:['本や','#3f6a4a','#fff3cf'],c:['#a88a70','#7a604a'],up:[0]},
 {k:'bath',w:50,s:['ゆ','#2f5fa8','#ffffff'],c:['#e0d4c0','#a8987c'],attic:1,tile:1},
 {k:'bar',w:52,s:['やきとり','#a8281c','#fff0c0'],c:['#4a4050','#302838'],tile:1}];
/* where the left-hand street ends: beside the tables, or beside the kitchen when the tables are below it */
const leftEdge=kx=>globalThis.dinersBelow?kx-10:kx-78;
/* a Shinto gate with a small shrine path */
const torii=(R,g,x,y,lit)=>{x|=0;y|=0;const O='#1a1420';R(g,'#0004',x-17,y-1,35,4);for(const a of[-13,9]){R(g,O,x+a,y-32,5,33);R(g,'#d8382c',x+a+1,y-32,3,32);R(g,'#ff7a5a',x+a+1,y-32,1,32);R(g,O,x+a-1,y-3,7,4)}R(g,O,x-18,y-39,37,7);R(g,'#d8382c',x-17,y-37,35,4);R(g,'#2a2430',x-18,y-40,37,3);R(g,O,x-14,y-29,29,5);R(g,'#d8382c',x-13,y-28,27,3);R(g,O,x-3,y-34,7,8);R(g,'#ffe0a0',x-2,y-33,5,6);for(const a of[-22,20]){R(g,O,x+a-3,y-16,8,17);R(g,'#a8a2b2',x+a-2,y-15,6,15);R(g,'#ffe08a',x+a-1,y-12,4,4);lit('#ffd070',x+a-1,y-12,4,4)}};
/* one side of the Japanese town, from x0 to x1. dir -1 builds towards the left of the picture, 1 towards the right */
const japanSide=(R,g,x0,x1,y0,end,seed,dir,tree)=>{
 if(x1-x0<18)return;const lit=(c,x,y,w,h)=>glow(g,c,x,y,w,h,3),near=dir<0?x1:x0,A=[];
 const row=(y,s)=>y<=end&&A.push([y,()=>streetRow(R,g,x0,x1,y,JTOWN,s,dir,lit)]),fur=(y,L,s)=>y<=end&&A.push([y,()=>furnish(R,g,x0,x1,y,L,s,dir,lit)]);
 row(y0,seed);fur(y0+25,[['vend',17],['vend',16],['bike',26],['board',13],['pot',12],['bench',28]],seed*2);
 const river=globalThis.farmLand&&dir>0;if(!river)row(y0+92,seed+4);
 if(!river)A.push([y0+118,()=>{if(y0+118>end)return;R(g,'#5a5470',x0,y0+113,x1-x0,2);furnish(R,g,x0,x1,y0+118,[['board',13],[(x,y)=>FURN.pole(R,g,x,y),12],['bike',26],['post',13],['vend',17],['pot',12]],seed+1,dir,lit)}]);
 if(y0+140<=end){const y=Math.min(end,y0+146);A.push([y,()=>furnish(R,g,x0,x1,y,[[(x,y)=>tree(x,y,x&1),34],['bench',28],[(x,y)=>torii(R,g,x,y,lit),46],[(x,y)=>tree(x,y,x&1),36]],0,dir,lit)])}
 row(y0+210,seed+8);fur(y0+232,[['bike',26],['vend',17],['pot',12],['board',13]],seed);
 A.sort((a,b)=>a[0]-b[0]).forEach(a=>a[1]());if(x1-x0>60&&!river)wires(R,g,x0,x1,y0+48)};
const POCHA={
 frame:['#17171f','#24242e','#3a3a48'],plainWall:true,
 roof(R,g,W,c,d){ /* striped awning in the team colour, over a white light bar */
  for(let x=0;x<W;x+=8){const a=(x/8)%2;R(g,'#17171f',x,0,8,18);R(g,a?'#fff3dc':c,x,1,8,13);R(g,a?'#dccfb4':d,x,11,8,3);R(g,a?'#fff3dc':c,x+1,14,6,3);R(g,a?'#ffffff':'#ffffff44',x,1,8,1)}
  R(g,'#0e0e14',0,17,W,4);R(g,'#fff8e0',4,18,W-8,1);
  for(const[x,w]of[[14,46],[W-62,50]]){R(g,'#0d0d13',x-1,0,w+2,16);R(g,'#1b1b26',x,1,w,14)}
  R(g,'#ff8a3a',16,2,42,12);R(g,'#ffb347',17,3,40,10);hangul(R,g,'포차',27,3,'#5a1408');R(g,'#c8321f',19,5,5,6);R(g,'#c8321f',50,5,5,6)},
 live(R,g,X,Y,W,now){ /* string lights and neon, gently twinkling */
  const t=Math.floor(now/420);
  for(const[y0,dip,n]of[[-33,3,30],[-32,5,22]])for(let i=0;i<=n;i++){const x=X+i*W/n,y=Y+y0+Math.sin(i/n*Math.PI*4+(dip>5?1.6:0))**2*dip;R(g,'#3a3024',x,y-1,1,1);const on=(i*7+t)%9;R(g,on?'#ffe9a0':'#c98a3a',x,y,2,2);if(on)glow(g,'#ffc860',x,y,2,2,1)}
  for(const x of[X-6,X+W+3])for(let i=0;i<13;i++){const on=(i*5+t)%8;R(g,on?'#ffe9a0':'#c98a3a',x,Y-24+i*13,2,2);if(on)glow(g,'#ffc860',x,Y-24+i*13,2,2,1)}
  const f=(now/70|0)%53>1,sx=X+W-52,sy=Y-50;if(f)glow(g,'#ff4fb0',sx,sy,42,11,2);hangul(R,g,'맛있다',sx+1,sy+1,f?'#ff8ad0':'#7a3a62');R(g,f?'#fff':'#777',sx+36,sy+2,2,6);R(g,f?'#fff':'#777',sx+36,sy+9,2,1);
  const nx=X+116,ny=Y-29;glow(g,'#30e0a0',nx,ny,14,9,1);R(g,'#4ff0b0',nx,ny+3,14,1);R(g,'#4ff0b0',nx+1,ny+4,1,3);R(g,'#4ff0b0',nx+12,ny+4,1,3);R(g,'#4ff0b0',nx+2,ny+7,10,1);R(g,'#4ff0b0',nx+4,ny+8,6,1);for(let i=0;i<3;i++)R(g,'#8ff8d0',nx+3+i*4,ny-1+((t+i)%2),1,2)},
 /* the street seen from above, drawn once. The kitchen sits at kx,ky and is W by H */
 street(R,g,w,h,kx,ky,W,H,q){
  const pick=a=>a[q()*a.length|0],low=h-ky-H,road=frontAt(h,ky,H)??h+60,lights=[],O='#1a1420';
  /* brick paving */
  R(g,'#5d5570',0,0,w,h);for(let y=0,r=0;y<h;y+=6,r++)for(let x=(r%2)*-6;x<w;x+=12){const k=q();R(g,k<.2?'#6d6480':k<.4?'#574f69':'#645b77',x,y,11,5);R(g,'#756b89',x,y,11,1)}
  globalThis.farmGround?.(g);
  /* road */
  R(g,'#8f889c',0,road-4,w,4);R(g,'#4a4358',0,road-1,w,2);R(g,'#383444',0,road+1,w,h);for(let i=0;i<w/3;i++)R(g,'#443f52',q()*w,road+3+q()*(h-road),4,1);for(let x=4;x<w;x+=24)R(g,'#e8c860',x,h-road>44?road+25:road+3,13,2);
  /* a little shop: roof, front, sign and lantern. y is where it meets the ground */
  let n=q()*12|0;
  const shop=(x,y,bw)=>{x|=0;y|=0;const[t,bg,fg,gl]=SHOPS[n++%SHOPS.length],[rf,rd,rl]=pick([['#5a6f9c','#3f4f78','#7f96c4'],['#9c5a4a','#743c32','#c47c66'],['#5f8a78','#426658','#86b49e'],['#8a6a9c','#664c78','#b08ec4']]),[wl,wd]=pick([['#e8d8bc','#c4ae8c'],['#c9a884','#a08060'],['#b8bccc','#8f94a8']]);
   R(g,'#0003',x+2,y-3,bw+3,7);R(g,O,x,y-52,bw,52);R(g,rf,x+1,y-51,bw-2,19);R(g,rl,x+1,y-51,bw-2,2);for(let a=x+4;a<x+bw-3;a+=5)R(g,rd,a,y-48,1,15);R(g,rd,x+1,y-35,bw-2,3);
   R(g,'#8f94a8',x+bw-13,y-47,8,6);R(g,'#5f647a',x+bw-12,y-45,6,1);
   R(g,wl,x+1,y-31,bw-2,30);R(g,wd,x+1,y-31,bw-2,2);R(g,wd,x+1,y-4,bw-2,3);
   const sw=Math.min(bw-6,t.length*10+6),sx=x+(bw-sw>>1);R(g,O,sx-1,y-33,sw+2,14);R(g,gl,sx,y-32,sw,12);R(g,bg,sx+1,y-31,sw-2,10);if(t.length*10+2<=sw)hangul(R,g,t,sx+(sw-t.length*10>>1)+1,y-31,fg);lights.push([gl,sx,y-32,sw,12]);
   for(let a=x+1;a<x+bw-2;a+=6){R(g,(a/6|0)%2?'#fff3dc':gl,a,y-18,Math.min(6,x+bw-1-a),4);R(g,'#0002',a,y-15,Math.min(6,x+bw-1-a),1)}
   R(g,O,x+4,y-13,11,13);R(g,'#7a4a2c',x+5,y-12,9,12);R(g,'#ffd98a',x+6,y-11,7,5);if(bw>30){R(g,O,x+18,y-13,bw-22,10);R(g,'#ffcf7a',x+19,y-12,bw-24,8);R(g,'#fff0c0',x+19,y-12,bw-24,2);R(g,O,x+18+(bw-22>>1),y-12,1,8);lights.push(['#ffc060',x+19,y-12,bw-24,8])}
   R(g,O,x+bw-7,y-19,6,8);R(g,'#ff5a3a',x+bw-6,y-18,4,6);R(g,'#ffd070',x+bw-5,y-17,2,3);lights.push(['#ff7a4a',x+bw-6,y-18,4,6])};
  const shrub=(x,y)=>{leafy(R,g,x,y-6,6,['#14281f','#24523a','#347050','#5a9a68']);R(g,O,x-6,y-3,13,5);R(g,'#9c6a4a',x-5,y-2,11,3)};
  const lamp=(x,y)=>{R(g,'#0003',x-3,y-1,8,3);R(g,O,x-1,y-30,4,30);R(g,'#6a6f86',x,y-29,2,28);R(g,O,x-3,y-37,8,8);R(g,'#fff0b0',x-2,y-36,6,6);lights.push(['#ffd070',x-2,y-36,6,6],['#ffc860',x-9,y-6,20,6])};
  const crate=(x,y,c)=>{R(g,O,x,y-10,14,11);R(g,c,x+1,y-9,12,9);R(g,'#0003',x+1,y-5,12,1);for(let a=0;a<4;a++){R(g,O,x+1+a*3,y-13,3,5);R(g,'#5ab080',x+2+a*3,y-12,1,4)}};
  const stool=(x,y,c)=>{R(g,'#0003',x,y+4,9,2);R(g,O,x,y-2,9,7);R(g,c[1],x+1,y+1,7,3);R(g,O,x,y-3,9,5);R(g,c[0],x+1,y-2,7,3);R(g,'#ffffff55',x+2,y-2,3,1)};
   /* autumn ginkgo, with its leaves on the ground */
  const ginkgo=(x,y)=>{x|=0;y|=0;const L=['#7a4a10','#e8a81c','#ffd23a','#fff08a'];R(g,'#0003',x-13,y-1,27,4);for(let i=0;i<14;i++)R(g,i%3?'#ffd23a':'#e8a81c',x-17+(i*11)%35,y-3+(i*7)%8,2,1);R(g,O,x-4,y-19,8,20);R(g,'#8a6248',x-3,y-18,6,18);R(g,'#b08a68',x-3,y-18,2,17);R(g,O,x-8,y-22,5,5);R(g,O,x+4,y-22,5,5);
   leafy(R,g,x-8,y-23,9,L);leafy(R,g,x+8,y-23,9,L);leafy(R,g,x-3,y-34,10,L);leafy(R,g,x+5,y-33,9,L);leafy(R,g,x-1,y-27,7,L);for(let i=0;i<34;i++){const a=(i*17)%27-13,b=(i*23)%25-12;if(a*a+b*b<165)R(g,['#ffe257','#d8941a','#fff08a','#ffd23a'][i%4],x+a,y-28+b,i%3?2:3,1)}lights.push(['#ffc030',x-10,y-34,20,18])};
  /* a small pavilion with a curved tile roof */
  const pavilion=(x,y)=>{x|=0;y|=0;R(g,'#0004',x-18,y-1,37,4);R(g,O,x-17,y-6,35,7);R(g,'#8f8a9a',x-16,y-5,33,5);R(g,'#b8b2c0',x-16,y-5,33,1);R(g,'#ffcf80',x-12,y-24,25,17);R(g,'#ffe2a8',x-12,y-24,25,4);for(const a of[-14,-5,4,12]){R(g,O,x+a-1,y-26,4,21);R(g,'#c8382c',x+a,y-25,2,19)}R(g,O,x-13,y-12,27,2);for(let a=-11;a<13;a+=3)R(g,'#c8382c',x+a,y-11,1,5);
   R(g,'#3f8a6a',x-15,y-28,31,3);for(let a=-14;a<15;a+=4)R(g,'#ff8a70',x+a,y-28,2,2);[[20,-31],[21,-33],[19,-35],[16,-37],[12,-39],[8,-41]].forEach(([w2,b],i)=>{R(g,O,x-w2-1,y+b-1,w2*2+3,4);R(g,i%2?'#4a5468':'#5c6880',x-w2,y+b,w2*2+1,2)});R(g,O,x-23,y-34,4,3);R(g,O,x+20,y-34,4,3);R(g,O,x-2,y-46,5,5);R(g,'#8a94a8',x-1,y-45,3,3);lights.push(['#ffb850',x-12,y-24,25,17])};
  /* a pond with a stone edge, reeds, a wooden rail and paper lanterns above it */
  const pond=(x,y,rx)=>{x|=0;y|=0;const ry=13;for(let i=-ry-3;i<=ry+3;i++){const v=Math.sqrt(1-(i/(ry+3.5))**2)*(rx+3);R(g,O,x-v-1,y+i,v*2+2,1);R(g,(i+20)%4<2?'#8f8a9a':'#a8a2b2',x-v,y+i,v*2,1)}for(let i=-ry;i<=ry;i++){const v=Math.sqrt(1-(i/(ry+.5))**2)*rx;R(g,i<-ry+3?'#152a48':'#1f4a78',x-v,y+i,v*2,1)}
   for(let i=0;i<6;i++)R(g,['#ff6a5a','#ffc050','#6ad0a0','#ff8ac8'][i%4],x-rx*.6+(i*11)%(rx*1.2),y-5+(i*5)%12,4,1);for(const s of[-1,1])for(let i=0;i<4;i++)R(g,i%2?'#4e8a48':'#79b45a',x+s*(rx-1)+i*2-3,y-8-i%3,1,9);
   R(g,O,x-rx-2,y+9,rx*2+5,3);R(g,'#8a5a3c',x-rx-1,y+10,rx*2+3,1);R(g,O,x-rx-2,y+14,rx*2+5,3);R(g,'#8a5a3c',x-rx-1,y+15,rx*2+3,1);for(let a=-rx-1;a<=rx;a+=8){R(g,O,x+a-1,y+7,4,12);R(g,'#a8704c',x+a,y+8,2,10)}
   for(let a=-rx-1,i=0;a<rx-3;a+=9,i++){const c=['#ff4a3a','#ffc030','#3fcf6a','#ff5ab0'][i%4],b=y-21+Math.round(Math.sin((a+rx)/(rx*2)*Math.PI)*4);R(g,O,x+a-3,b-1,9,1);R(g,O,x+a-1,b,7,7);R(g,c,x+a,b+1,5,5);R(g,'#ffffff90',x+a+1,b+2,1,3);R(g,'#ffe8c0',x+a+2,b+7,1,3);lights.push([c,x+a,b+1,5,5])}};
  const RED=['#e0483a','#a82c22','#ff8a70'],BLUE=['#3f7fe0','#2856a8','#86b4ff'];let who=q()*12|0;
  const guest=(x,y,d)=>POCHA.guest?.(g,x,y,d,who++%12);
  const table=(x,y,c)=>{const o=c===RED?BLUE:RED;stool(x-13,y-2,o);stool(x+23,y-2,o);guest(x-8,y+1,2);guest(x+28,y+1,1);R(g,'#0003',x-1,y+3,22,4);R(g,O,x+8,y-2,4,7);for(let r=0;r<13;r++){const a=[7,4,3,2,1,1,1,1,1,2,3,4,7][r];R(g,O,x-2+a,y-13+r,24-a*2,1)}for(let r=1;r<11;r++){const a=[0,7,5,4,3,3,3,3,4,5,7][r];R(g,c[0],x-2+a,y-13+r,24-a*2,1)}R(g,c[2],x+4,y-12,8,1);R(g,c[1],x+3,y-3,14,1);
   R(g,O,x+4,y-10,8,5);R(g,'#e8c85a',x+5,y-9,6,3);R(g,'#d8402a',x+6,y-9,4,1);R(g,'#f4f4f4',x+13,y-8,3,2);R(g,O,x+14,y-14,4,6);R(g,'#5ab080',x+15,y-13,2,4)};
  const post=(x,y)=>{R(g,'#0004',x-1,y-2,19,4);R(g,O,x,y-50,17,50);R(g,'#343446',x+1,y-49,15,48);R(g,'#4a4a60',x+1,y-49,2,48);R(g,'#ffd21f',x+1,y-49,15,16);R(g,'#fff08a',x+1,y-49,15,1);for(const[a,b,cw,ch]of[[6,2,5,2],[5,3,2,9],[6,7,5,2],[10,8,2,4],[6,11,5,2]])R(g,O,x+a-1,y-49+b,cw,ch);hangul(R,g,'야시장',x+4,y-32,'#e8e2d4',1);lights.push(['#ffd84f',x+1,y-49,15,16])};
  const taxi=(x,y)=>{x|=0;y|=0;R(g,'#0005',x+1,y-3,50,6);R(g,O,x,y-15,50,14);R(g,O,x+9,y-25,30,12);R(g,'#f08030',x+1,y-14,48,11);R(g,'#ffb060',x+1,y-14,48,2);R(g,'#b85818',x+1,y-5,48,2);R(g,'#f08030',x+10,y-24,28,4);R(g,'#ffb060',x+10,y-24,28,1);R(g,'#a8d0f0',x+11,y-20,12,6);R(g,'#a8d0f0',x+25,y-20,12,6);R(g,'#e0f0ff',x+12,y-20,3,3);R(g,O,x+19,y-29,11,5);R(g,'#fff0a0',x+20,y-28,9,3);R(g,'#fff6c0',x+46,y-11,3,3);R(g,'#ff4a3a',x+1,y-11,2,3);for(const a of[8,33]){R(g,O,x+a,y-7,10,9);R(g,'#5a5a6a',x+a+1,y-6,8,7);R(g,'#b8b8c8',x+a+3,y-4,4,3)}lights.push(['#fff0a0',x+46,y-11,8,4],['#ffe070',x+20,y-28,9,3])};
  /* above the tent */
  if(ky>6)for(let b=ky>54?ky-20:ky>38?ky-9:ky+9;b>-34;b-=56)for(let x=-4;x<w;){const bw=38+(q()*14|0);shop(x,b,bw);x+=bw+2}
  /* both sides */
  const side=(x0,x1,right)=>{const sw=x1-x0;if(sw<40)return;const bw=Math.min(sw-2,54);let y=ky+34;for(;y<ky+H*(right?.5:.2);y+=58)shop(x0+(sw-bw>>1),y,bw);y-=58;const mid=x0+sw/2;
   if(right){shrub(x0+8,y+12);shrub(x1-9,y+12)}if(right){ginkgo(x1-15,y+56);post(x0+3,y+62)}else lamp(x0+3,y+128)};
  /* down the left, a Korean street: shops, a pavement with a yellow guide path, a stream with lanterns, and a park */
  {const Z=leftEdge(kx),gut=Z<60?7:10,end=(road<h?road:h+90)-6,lit=(...a)=>lights.push(a),y0=ky+(ky>54?60:46),s=q()*6|0,A=[];if(Z>17){
   
   /* a crossing where the pavement meets the road */
   if(road<h&&Z>50){for(let a=Z-42;a<Z-8;a+=9)R(g,'#d8d4e0',a,road+3,5,h-road)}
   streetRow(R,g,0,Z-gut,y0,KTOWN,s,-1,lit);
   furnish(R,g,0,Z-gut,y0+27,[['scooter',24],['board',13],['bench',28],['pot',12],['stop',38],['hydrant',10],['bike',26]],s,-1,lit);
   const sy=y0+82;
   if(sy+30<end){ /* the stream runs across, between stone walls, with stepping stones and lanterns */
    const X=Z-gut;R(g,'#4a4458',0,sy-3,X+3,32);for(let a=0;a<X;a+=9)for(const b of[0,24]){R(g,(a/9)%3?'#a8a094':'#8f887e',a,sy+b-2,8,4);R(g,'#c8c0b2',a,sy+b-2,8,1)}R(g,'#173a5c',0,sy+3,X,18);R(g,'#0f2a48',0,sy+3,X,3);for(let i=0;i<X/5;i++)R(g,['#ff6a5a','#ffc050','#5ac8a0','#ff8ac8','#8fd0f0'][i%5],(i*23)%X,sy+7+(i*5)%12,3+i%3,1);
    for(let a=X-30;a>4;a-=72)for(let k=0;k<4;k++){R(g,'#1a1420',a+(k%2)*3-1,sy+3+k*5,10,5);R(g,'#b8b2a8',a+(k%2)*3,sy+3+k*5,8,3)}
    for(let a=8;a<X-4;a+=26)for(let k=0;k<5;k++)R(g,k%2?'#4e8a48':'#79b45a',a+k*2,sy-5-(k*3)%5,1,8);R(g,'#1a1420',X,sy-10,4,40);R(g,'#8a5a3c',X+1,sy-9,2,38);
    A.push([sy+2,()=>{for(let a=0;a<X;a+=2)R(g,'#1a1420',a,sy-16+Math.sin(a/38%1*Math.PI)*5,2,1);for(let a=X-9,i=0;a>2;a-=13,i++){const c=['#ff4a3a','#ffc030','#3fcf6a','#ff5ab0'][i%4],b=(sy-15+Math.sin(a/38%1*Math.PI)*5)|0;R(g,'#1a1420',a-1,b,8,8);R(g,c,a,b+1,6,6);R(g,'#ffffff90',a+1,b+2,1,4);R(g,'#ffe8c0',a+2,b+8,2,3);lights.push([c,a,b+1,6,6])}}]);
    furnish(R,g,0,X,sy-9,[['cart',44],[(x,y)=>ginkgo(x,y),34],['bench',28],[(x,y)=>lamp(x,y),12]],s%2*2,-1,lit)}
   A.forEach(a=>a[1]());
   const py=Math.min(end,y0+142);if(py>sy+40)furnish(R,g,0,Z-gut,py,[[(x,y)=>ginkgo(x,y),34],['bench',28],[(x,y)=>pavilion(x,y),44],[(x,y)=>ginkgo(x,y),34],[(x,y)=>lamp(x,y),12]],0,-1,lit);
   if(y0+206<=end)streetRow(R,g,0,Z-gut,y0+206,KTOWN,s+3,-1,lit)}}
  side(kx+W+7,w,1);
  if(road<h&&kx<46){lamp(5,road-6);lamp(w-7,road-6)}
  if(!globalThis.dinersBelow&&kx>=46&&low>96){const y=road-13;for(let i=0;i<Math.floor(w/104);i++){const x=30+i*104;table(x,y,i%2?BLUE:RED);if(i%2)lamp(x+58,y+3);else{crate(x+44,y+2,i%4?'#3f6fc0':'#c8463a');shrub(x+68,y+4)}}}
  if(ky>6){const y=ky+(ky>54?-3:5);if(ky>54){for(let i=0;i<Math.floor(w/74);i++){const x=26+i*74;table(x,ky-5,i%2?RED:BLUE)}for(let x=62;x<w;x+=74)lamp(x,ky-4)}
   for(const y0 of ky>54?[8,ky-44]:[1])for(let x=0;x<w;x+=5){const v=y0+Math.round(Math.abs(Math.sin(x*.045))*6);R(g,'#1a1420',x,v,5,1);const c=['#ffe08a','#ff7a5a','#7fe0ff','#ff8ac8'][(x/10|0)%4];if(x%10===0){R(g,'#1a1420',x,v+1,4,5);R(g,c,x+1,v+1,2,4);lights.push([c,x+1,v+1,2,4])}}}
  /* night falls, then everything lit glows through it */
  g.globalAlpha=.34;R(g,'#1a1650',0,0,w,h);g.globalAlpha=1;
  g.globalCompositeOperation='lighter';for(const[c,x,y,a,b]of lights){g.fillStyle=c;for(const[p,k]of[[1,.13],[4,.06],[9,.035],[15,.02]]){g.globalAlpha=k;g.fillRect(x-p,y-p+1,a+p*2,b+p*2-2);g.fillRect(x-p+1,y-p,a+p*2-2,b+p*2)}}
  g.fillStyle='#ffb050';for(let i=1;i<6;i++){g.globalAlpha=.045;g.fillRect(kx-i*6,ky+30-i*4,W+i*12,H-22+i*8)}g.globalAlpha=1;g.globalCompositeOperation='source-over'},
 decor(R,g,X,Y,W){ /* black metal walls, wire grid, posters, garlands and printed cloth */
  for(let x=0;x<W;x+=4){R(g,'#2c2c38',X+x,Y-32,2,28);R(g,'#121219',X+x+3,Y-32,1,28)}
  for(let x=140;x<W;x+=7)R(g,'#4a4a5a',X+x,Y-32,1,18);for(let y=0;y<3;y++)R(g,'#4a4a5a',X+140,Y-29+y*6,W-140,1);
  const cloth=(x,a,b,c)=>{R(g,'#0d0d13',x-1,Y-32,15,24);R(g,a,x,Y-32,13,23);for(let i=0;i<7;i++)for(let j=0;j<12;j++)if((i*3+j*5)%7<2)R(g,(i+j)%2?b:c,x+i*2,Y-32+j*2,2,2);R(g,'#0003',x+4,Y-32,1,23);R(g,'#0003',x+9,Y-32,1,23)};
  cloth(X+1,'#c8321f','#ffd84f','#ff8fb0');cloth(X+15,'#1f4f9f','#ffffff','#6fe0ff');cloth(X+W-14,'#2f8f7a','#ffd84f','#ff6a4a');
  const poster=(x,a,b,draw)=>{R(g,'#0d0d13',X+x-1,Y-31,13,17);R(g,a,X+x,Y-30,11,15);R(g,b,X+x,Y-18,11,3);draw(X+x,Y-30)};
  poster(66,'#fff3cf','#c8321f',(x,y)=>{R(g,'#d8382c',x+2,y+6,7,4);R(g,'#ffffff',x+2,y+5,7,1);R(g,'#f2b632',x+3,y+3,2,2);R(g,'#6fb53a',x+6,y+3,2,2)});
  poster(80,'#1f5fbf','#ffd84f',(x,y)=>{R(g,'#f7efdc',x+3,y+2,5,8);R(g,'#c8321f',x+4,y+4,3,3)});
  poster(94,'#f2b632','#2f7d4a',(x,y)=>{R(g,'#7a3a1c',x+1,y+4,9,5);R(g,'#ffe07a',x+2,y+5,7,1);R(g,'#4c9238',x+3,y+7,2,1)});
  poster(144,'#e2502f','#fff3cf',(x,y)=>{for(let i=0;i<3;i++)R(g,'#fff3cf',x+2+i*3,y+3,2,6)});
  poster(158,'#fff3cf','#1f5fbf',(x,y)=>{R(g,'#ff8a4a',x+2,y+3,7,5);R(g,'#ffffff',x+7,y+2,3,2)});
  poster(172,'#2f7d4a','#ffd84f',(x,y)=>{R(g,'#ffffff',x+3,y+3,5,6);R(g,'#e2452f',x+4,y+5,3,2)});
  for(const x of[134,188])for(let i=0;i<6;i++){R(g,'#0d0d13',X+x-1,Y-31+i*3,6,4);R(g,i%2?'#f4ead6':'#c8321f',X+x,Y-30+i*3,4,2)}
  g.fillStyle='#ffb05018';g.fillRect(X,Y-32,W,28)}};

/* ───────── Filipino kitchen: a thatched hall with bamboo, banderitas and a painted court floor ───────── */
const FIESTA={
 frame:['#4a2c16','#b8863c','#d8ac5c'],plainWall:true,warm:['#ffb040',.09],
 roof(R,g,W,c,d){ /* nipa thatch, a ribbon in the team colour, and a welcome board */
  R(g,'#4a2c16',0,0,W,18);for(let r=0;r<3;r++)for(let x=-2;x<W;x+=3){const k=(x*7+r*5)%4;R(g,['#c89a4a','#dcb25e','#b38440','#e6c274'][k&3],x+(r%2),r*5,2,6);if(k===1)R(g,'#8a5f2a',x,r*5+4,2,2)}
  for(let x=0;x<W;x+=4)R(g,(x/4)%3?'#c89a4a':'#e6c274',x,13,3,3+(x*5%3));
  R(g,c,0,16,W,3);R(g,d,0,18,W,1);R(g,'#4a2c16',0,19,W,2);
  R(g,'#4a2c16',12,0,58,15);R(g,'#7a4a26',13,1,56,13);R(g,'#94602f',13,1,56,1);hangul(R,g,'MABUHAY',18,3,'#ffd84f');
  R(g,'#4a2c16',W-70,0,58,15);R(g,'#7ab8b0',W-69,1,56,13);R(g,'#a4d8d0',W-69,1,56,1);hangul(R,g,'KAIN NA!',W-65,3,'#fff3cf')},
 floorArt(R,g,X,Y,W,H,farm){ /* worn paint and court lines. The Farm kitchen is all blue */
  const L='#f4ead0';if(!farm){R(g,'#e0a850',X+16,Y+48,40,64);R(g,'#e0a850',X+W-56,Y+48,40,64)}for(let i=0;i<140;i++){const a=i*53%W,b=i*37%H;R(g,i%3?'#ffffff12':'#0000000d',X+a,Y+b,5+i%6,2)}
  if(!farm)for(const x of[16,W-56]){R(g,L,X+x,Y+48,40,1);R(g,L,X+x,Y+111,40,1);R(g,L,X+(x===16?55:W-56),Y+48,1,64)}
  if(!farm)R(g,L,X+W/2,Y+16,1,H-32);if(!farm)for(let a=0;a<200;a++){const t=a/200*Math.PI*2;R(g,L,X+W/2+Math.cos(t)*27,Y+92+Math.sin(t)*25,1,1);R(g,L,X+W/2+Math.cos(t)*26,Y+92+Math.sin(t)*24,1,1)}},
 decor(R,g,X,Y,W){
  /* lime wall, woven bamboo, orange wall */
  R(g,'#b8c04a',X,Y-32,92,28);for(let i=0;i<24;i++)R(g,'#a4ac3c',X+i*4,Y-32+(i%3)*9,3,1);
  for(let i=0;i<22;i++)for(let j=0;j<7;j++)R(g,(i+j)%2?'#e0b45e':'#c8963e',X+92+i*4,Y-32+j*4,4,3);
  R(g,'#e0702e',X+180,Y-32,W-180,28);for(let i=0;i<23;i++)R(g,'#cc5f22',X+180+i*4,Y-32+(i%4)*7,3,1);
  R(g,'#8a5a2a',X,Y-10,W,5);R(g,'#b8803e',X,Y-10,W,1);
  /* tall grid windows with morning light */
  for(const x of[6,40]){R(g,'#2a2620',X+x,Y-31,28,20);R(g,'#dff2e0',X+x+1,Y-30,26,18);R(g,'#a8d89a',X+x+1,Y-20,26,8);R(g,'#fff8d8',X+x+1,Y-30,26,4);for(let i=1;i<4;i++)R(g,'#2a2620',X+x+i*7,Y-30,1,18);for(let i=1;i<3;i++)R(g,'#2a2620',X+x+1,Y-30+i*6,26,1)}
  /* sari-sari shelves */
  for(const[x,c]of[[186,'#f2c230'],[208,'#d8382c'],[230,'#38a0a0']]){R(g,c,X+x,Y-31,20,1);R(g,c,X+x,Y-23,20,1);R(g,c,X+x,Y-31,1,17);R(g,c,X+x+19,Y-31,1,17);for(let i=0;i<5;i++){R(g,['#fff3cf','#e2452f','#6fb53a','#ffd84f','#4c78cf'][(i+x)%5],X+x+2+i*3,Y-28,2,5);R(g,['#4c78cf','#ffd84f','#fff3cf','#e2452f','#6fb53a'][(i+x)%5],X+x+2+i*3,Y-21,2,5)}}
  /* a basketball hoop and a woven sun */
  R(g,'#4a2c16',X+252,Y-32,17,12);R(g,'#fffdf4',X+253,Y-31,15,10);R(g,'#e2452f',X+257,Y-28,7,1);R(g,'#e2452f',X+257,Y-28,1,5);R(g,'#e2452f',X+263,Y-28,1,5);R(g,'#f07a26',X+256,Y-21,9,2);for(let i=0;i<4;i++)R(g,'#ffffff',X+257+i*2,Y-19,1,5);
  for(let i=0;i<8;i++){const t=i*Math.PI/4;for(let k=4;k<8;k++)R(g,'#ffd84f',X+168+Math.cos(t)*k,Y-22+Math.sin(t)*k,2,2)}R(g,'#4a2c16',X+165,Y-25,8,8);R(g,'#ffd84f',X+166,Y-24,6,6);R(g,'#fff3a0',X+167,Y-23,2,2);
  /* banderitas */
  const F=['#e2452f','#ffd84f','#ffffff','#38a0a0','#f58ab0'];for(let i=0;i<W/6;i++){const x=X+i*6,y=Y-33+Math.round(Math.abs(Math.sin(i*.42))*3);R(g,'#4a2c16',x,y,6,1);R(g,F[i%5],x+1,y+1,4,2);R(g,F[i%5],x+2,y+3,2,2)}
  /* hanging vines with white flowers */
  for(const[x,n]of[[34,5],[92,6],[118,4],[178,6],[248,4]])for(let i=0;i<n;i++)for(let k=0;k<3;k++){R(g,(i+k)%2?'#3f8a3a':'#66b84a',X+x+k*3-3,Y-32+i*3,3,3);if((i+k)%3===0)R(g,'#ffffff',X+x+k*3-2,Y-31+i*3,1,2)}
  /* bamboo posts down both sides */
  for(const x of[X-7,X+W+1]){R(g,'#d8ac5c',x,Y-32,6,184);R(g,'#f0cf88',x+1,Y-32,1,184);R(g,'#a8763a',x+5,Y-32,1,184);for(let y=Y-24;y<Y+150;y+=15){R(g,'#7a5226',x,y,6,1);R(g,'#f0cf88',x,y+1,6,1)}}},
 live(R,g,X,Y,W,now){const t=Math.floor(now/500);for(let i=0;i<=20;i++){const x=X+4+i*(W-8)/20,y=Y-26+Math.abs(Math.sin(i*.63))*4;const on=(i*5+t)%7;R(g,on?'#fff0b0':'#d89a4a',x,y,2,2);if(on)glow(g,'#ffc860',x,y,2,2,1)}},
 yard(R,g,w,h,kx,ky,W,H,q,left,py){
  const O='#3a2016',L=kx-6,Rr=w-kx-W-8,low=h-ky-H,g1=(x,y,d,k)=>POCHA.guest?.(g,x,y,d,k);
  const jeep=(x,y)=>{x|=0;y|=0;R(g,'#0003',x+1,y-2,54,5);R(g,O,x,y-24,44,22);R(g,O,x+40,y-15,14,13);R(g,'#e2452f',x+1,y-23,42,3);R(g,'#ffd84f',x+1,y-20,42,2);R(g,'#d8dfe8',x+1,y-12,42,9);R(g,'#4c78cf',x+1,y-10,42,2);R(g,'#ffd84f',x+1,y-7,42,1);R(g,'#e2452f',x+1,y-5,42,2);for(let i=0;i<4;i++){R(g,'#5a7a9a',x+3+i*9,y-18,7,6);R(g,'#a8d0f0',x+3+i*9,y-18,7,2)}R(g,'#a8d0f0',x+39,y-18,4,6);R(g,'#d8dfe8',x+41,y-14,12,9);R(g,'#f4f8fc',x+41,y-14,12,2);R(g,'#ffd84f',x+51,y-11,2,3);R(g,'#e2452f',x+45,y-18,2,4);for(const a of[7,38]){R(g,O,x+a,y-6,10,9);R(g,'#5a5a6a',x+a+1,y-5,8,7);R(g,'#e8eef4',x+a+3,y-3,4,3)}};
  const store=(x,y)=>{x|=0;y|=0;R(g,'#0003',x+2,y-2,46,5);R(g,O,x+2,y-34,42,34);R(g,'#c8963e',x+3,y-33,40,32);for(let i=0;i<10;i++)R(g,'#a8763a',x+3+i*4,y-33,1,32);R(g,O,x+7,y-26,32,15);R(g,'#5a3420',x+8,y-25,30,13);for(let i=0;i<9;i++){R(g,['#e2452f','#ffd84f','#6fb53a','#4c78cf','#fff3cf'][i%5],x+9+i*3,y-25,2,4+i%3);R(g,['#fff3cf','#4c78cf','#e2452f','#ffd84f'][i%4],x+9+i*3,y-17,2,4)}R(g,'#e8c080',x+6,y-12,34,3);R(g,O,x+6,y-9,34,1);
   for(let r=0;r<5;r++)for(let i=0;i<24-r*2;i++)R(g,(i+r)%3?'#d8ac5c':'#a87a38',x-1+r*2+i*2,y-37-r*3,2,4);R(g,O,x-2,y-34,50,1);R(g,O,x+10,y-49,26,9);R(g,'#38a0a0',x+11,y-48,24,7)};
  const rattan=(x,y,a,b)=>{x|=0;y|=0;for(const[c,d]of[[x-13,2],[x+21,1]]){R(g,'#0003',c,y+1,10,2);R(g,O,c,y-12,10,13);R(g,'#a8703c',c+1,y-11,8,7);R(g,'#dca868',c+2,y-10,6,1);R(g,'#dca868',c+2,y-8,6,1);R(g,'#c88a4a',c+1,y-4,8,3)}g1(x-8,y+1,2,a);g1(x+26,y+1,1,b);R(g,'#0003',x,y+2,20,3);R(g,O,x+7,y-3,5,6);R(g,O,x-2,y-11,24,9);R(g,'#e8bc74',x-1,y-10,22,6);R(g,'#f8dca4',x-1,y-10,22,1);R(g,O,x+7,y-15,7,7);R(g,'#4c9238',x+8,y-14,5,4);R(g,'#f07a26',x+8,y-10,5,2)};
  const rooster=(x,y,f)=>{x|=0;y|=0;const p=(c,a,b,e,k)=>R(g,c,f?x+13-a-e:x+a,y+b,e,k);p('#0003',2,-1,9,2);p(O,2,-8,9,7);p(O,0,-12,5,7);p(O,8,-12,5,6);p('#e8e0cc',3,-7,7,5);p('#c8642f',5,-6,4,3);p('#f4ecd8',1,-11,3,5);p('#e2452f',1,-13,3,2);p('#e2452f',0,-8,1,2);p('#ffb030',0,-10,1,1);p(O,2,-10,1,1);p('#2f7a5a',9,-11,2,4);p('#4aa87a',11,-10,1,3);p('#ffb030',5,-1,1,2);p('#ffb030',8,-1,1,2)};
  const pot=(x,y)=>{leafy(R,g,x,y-13,8,['#1c4030','#2f7a3c','#4ea84a','#9ad86a']);R(g,'#2f7a3c',x-10,y-17,5,2);R(g,'#2f7a3c',x+6,y-19,5,2);R(g,O,x-5,y-7,11,8);R(g,'#d86a34',x-4,y-6,9,6);R(g,'#f09058',x-4,y-6,9,1)};
  const strip=(x0,sw,road)=>{if(sw<44)return;const m=x0+sw/2;if(road){jeep(m-27,py+24);pot(x0+9,py+56);rattan(m-8,py+80,8,3);rooster(x0+4,py+104,0);rooster(x0+sw-18,py+108,1)}else{store(m-23,ky+H*.46);rooster(x0+4,ky+H*.46+18,0);rooster(x0+sw-18,ky+H*.46+24,1);rattan(m-8,ky+H*.46+62,6,1);pot(x0+9,ky+H*.46+86)}};
  strip(kx+W+7,Rr,!left);
  if(low>34){const y=ky+H+Math.min(38,low-6);R(g,'#e0b878',0,y-6,w,16);R(g,'#c89a58',0,y+9,w,2);jeep(w*.62,y+6);store(w*.06,y-2);rooster(w*.27,y+6,0);rooster(w*.35,y+9,1);rattan(w*.46,y,8,3)}}};

/* ───────── the world outside each kitchen. street: drawn once. ambient: the parts that move ───────── */
const palm=(R,g,x,y,lean=1,s=1)=>{x|=0;y|=0;const O='#3a2016',H=34*s;R(g,'#0003',x-9,y-1,22,4);let tx=x;for(let i=0;i<H;i+=3){tx=x+Math.round(Math.sin(i/H*1.5)*7*lean);R(g,O,tx-3,y-i-3,7,4);R(g,(i/3|0)%2?'#a87444':'#c89058',tx-2,y-i-3,5,3);R(g,'#e0b07a',tx-2,y-i-3,1,3)}
 const top=y-H-1;for(const[a,n]of[[-2.9,9],[-2.35,9],[-1.7,7],[-1.2,7],[-.7,9],[-.15,9],[.35,8],[2.8,8]]){let px=tx,py=top,v=a;for(let k=0;k<n;k++){px+=Math.cos(v)*2.6*s;py+=Math.sin(v)*2.6*s;v+=Math.cos(a)>0?.2:-.2;const w=k>n-3?3:5;R(g,'#1c4a30',px-w/2-1,py-2,w+2,6);R(g,'#3f9a45',px-w/2,py-1,w,4);R(g,'#8fd460',px-w/2,py-1,w,1)}}
 R(g,O,tx-4,top-1,9,6);R(g,'#8a5a2a',tx-3,top,3,4);R(g,'#8a5a2a',tx+1,top,3,4);R(g,'#c08a4a',tx-3,top,1,1);R(g,'#c08a4a',tx+1,top,1,1)};
const sakura=(R,g,x,y,k=1)=>{x|=0;y|=0;const L=k?['#7a3458','#d87898','#f5a8c0','#ffe0ea']:['#8a4468','#e29ab4','#fbc4d6','#fff2f6'];R(g,'#0002',x-15,y-1,31,6);for(let i=0;i<9;i++)R(g,i%2?'#ffd0e0':'#f5a0bc',x-16+i*4,y+(i*5%7)-1,2,1);R(g,'#3a2016',x-4,y-17,9,18);R(g,'#7a4a34',x-3,y-16,6,16);R(g,'#a06a4a',x-3,y-16,2,15);R(g,'#3a2016',x-9,y-19,6,4);R(g,'#3a2016',x+4,y-20,6,4);leafy(R,g,x-10,y-21,10,L);leafy(R,g,x+10,y-21,10,L);leafy(R,g,x-4,y-33,11,L);leafy(R,g,x+6,y-31,10,L);leafy(R,g,x,y-24,10,L)};
/* sea for x or y beyond the shore line. Returns nothing; horizontal shore if flat */
const sea=(R,g,x0,y0,w,h,edge)=>{for(let b=y0;b<y0+h;b+=2){const o=Math.round(Math.sin(b*.09)*3);if(edge==='right'){R(g,'#2f8fc8',x0,b,w+o,2);R(g,'#4fb4dc',x0+w*.45+o,b,w*.55,2);R(g,'#8fe0ea',x0+w-6+o,b,6,2);R(g,'#ffffff',x0+w-1+o,b,3,2);R(g,'#d8bc84',x0+w+2+o,b,4,2)}}
 if(edge==='down'){R(g,'#2f8fc8',x0,y0,w,h);R(g,'#4fb4dc',x0,y0+h*.55,w,h*.45);for(let a=x0;a<x0+w;a+=2){const o=Math.round(Math.sin(a*.07)*3);R(g,'#8fe0ea',a,y0+h-6+o,2,6);R(g,'#ffffff',a,y0+h+o,2,2);R(g,'#d8bc84',a,y0+h+2+o,2,3)}}
 for(let i=0;i<w*h/90;i++){const a=x0+((i*61+(i*i*13)%197)%Math.max(1,w-8)),b=y0+((i*37+(i*i)%31)%Math.max(1,h-6));R(g,i%2?'#6fcbe8':'#247ab4',a,b,5,1)}};
const bangka=(R,g,x,y,c)=>{x|=0;y|=0;const O='#3a2016';R(g,'#1f6fa8',x-2,y+3,44,3);R(g,O,x+2,y-6,1,14);R(g,O,x+34,y-6,1,14);for(const b of[-8,8]){R(g,O,x-2,y+b-1,42,3);R(g,'#e8c080',x-1,y+b,40,1)}R(g,O,x-3,y-3,44,8);R(g,O,x-6,y-4,5,4);R(g,O,x+39,y-4,5,4);R(g,c,x-2,y-2,42,5);R(g,'#ffffff',x-2,y-2,42,1);R(g,'#7a4a26',x+4,y-1,28,2);R(g,O,x+17,y-26,2,24);for(let i=0;i<16;i++){R(g,O,x+19,y-25+i,i+3,1);R(g,i%6<3?'#fff3dc':c,x+19,y-25+i,i+1,1)}};
const parasol=(R,g,x,y,c)=>{x|=0;y|=0;const O='#3a2016';R(g,'#0003',x-9,y-1,22,4);R(g,O,x,y-20,2,20);for(let i=0;i<8;i++){const w=[6,12,16,20,22,24,24,22][i];R(g,O,x+1-w/2-1,y-27+i,w+2,1);for(let a=0;a<w;a++)R(g,(Math.abs(a-w/2)/3|0)%2?'#fff3dc':c,x+1-w/2+a,y-27+i,1,1)}R(g,O,x,y-29,2,3)};
/* the last x with dry sand beside the sea on the right */
const sandEnd=(w,kx,W)=>kx>44?w-Math.max(8,w-kx-W-30)-16:w+20;
FIESTA.street=(R,g,w,h,kx,ky,W,H,q,left,py)=>{ /* the kitchen stands on a beach */
 R(g,'#f2d9a2',0,0,w,h);for(let i=0;i<w*h/60;i++)R(g,q()<.5?'#e6c98c':'#fbe8bc',q()*w,q()*h,2+q()*3|0,1);for(let i=0;i<w*h/2600;i++){const x=q()*w|0,y=q()*h|0,k=q();if(k<.4){R(g,'#c8744a',x+2,y,1,5);R(g,'#c8744a',x,y+2,5,1);R(g,'#ff9a6a',x+1,y+1,3,3)}else if(k<.7){R(g,'#a88a5a',x,y+2,5,1);R(g,'#ffffff',x,y,4,2)}else{R(g,'#5a9a4a',x,y,1,4);R(g,'#5a9a4a',x+2,y-1,1,5);R(g,'#5a9a4a',x+4,y,1,4)}}
 const wide=kx>44,top=ky>34;
 globalThis.farmGround?.(g);if(!top&&ky>6)shoreline(R,g,w,ky,q);
 const shore=frontAt(h,ky,H);if(!globalThis.dinersBelow&&wide&&h-ky-H>96){const y=ky+H+40;for(let i=0;i<Math.ceil(w/124);i++){const x=12+i*124;if(x+104>sandEnd(w,kx,W))break;if(i%2){hut(R,g,x,y,i%3);POCHA.guest?.(g,x+60,y+2,1,i+1);POCHA.guest?.(g,x+82,y+1,0,i+4)}else{parasol(R,g,x+32,y,['#e2452f','#38a0a0','#ffb03a'][i/2%3]);POCHA.guest?.(g,x+10,y+3,2,i+2);POCHA.guest?.(g,x+54,y+3,1,i+5);palm(R,g,x+94,y+4,i%4?1:-1,.72)}}}
 if(top){sea(R,g,0,0,w,ky-30,'down');for(const[a,b]of[[.3,34],[.74,46]]){const x=w*a;for(let i=0;i<9;i++){const v=b*Math.sin((i+1)/10*Math.PI/2);R(g,i<3?'#7ccf6a':'#3f8a4a',x-v/2,2+i,v,1)}R(g,'#e6c98c',x-b/2-1,11,b+2,2)}if(ky>62){bangka(R,g,w*.5,ky*.5,'#e2452f');bangka(R,g,w*.12,ky*.5,'#4c78cf')}}
 if(wide){const s=w-kx-W-8;g.save();g.translate(w,0);g.scale(-1,1);sea(R,g,0,top?ky-34:0,Math.max(8,s-22),h,'right');bangka(R,g,-14,ky+190,'#e2452f');bangka(R,g,-20,ky+70,'#ffd84f');g.restore()}
 if(top){for(let i=0;i<6;i++){const x=w*(.06+i*.18)+q()*8;if(x<sandEnd(w,kx,W))palm(R,g,x,ky-9,i%2?1:-1,.85)};for(const[a,k]of[[.15,0],[.52,1],[.87,2]])hut(R,g,w*a-20,ky-7,k);for(const[a,c]of[[.33,'#e2452f'],[.7,'#38a0a0'],[.98,'#ffb03a']])if(w*a<sandEnd(w,kx,W))parasol(R,g,w*a,ky-7,c);flags(R,g,w,ky-34)}
 if(wide){const a=kx+W+8;for(const[y,l]of globalThis.dinersBelow?[[48,-1],[118,1]]:globalThis.farmLand?[[48,-1],[118,1]]:[[48,-1],[118,1],[H-8,-1]])palm(R,g,a+10,ky+y,l*.7);globalThis.farmLand?parasol(R,g,a+1,ky+147,'#e2452f'):parasol(R,g,a+16,ky+160,'#e2452f');leftCols(kx).forEach(([a,cw],c)=>{const X=a+cw,end=(shore??h+90)-7;for(let y=ky+(top?56:46),i=c;y<=end;y+=52,i++){if(i%4===3){surf(R,g,X-34,y);parasol(R,g,X-12,y+1,['#e2452f','#38a0a0','#ffb03a'][c%3])}else if(i%2){palm(R,g,X-13,y,-1,.9);if(cw>40)parasol(R,g,X-38,y+2,'#ffb03a')}else{hut(R,g,X-45,y,(i/2+c)%3|0);if(y+12<=end)for(let k=0;k<3;k++)R(g,['#5a9a4a','#7ab85a'][k%2],X-40+k*13,y+6-k%2*2,1,5)}}})
}
 if(shore!=null){g.save();g.translate(0,h);g.scale(1,-1);sea(R,g,0,0,w,h-shore-4,'down');g.restore();
  if(wide){const sw=Math.max(8,w-kx-W-30),x0=w-sw,dk=w-Math.round(sw*.45);R(g,'#4fb4dc',x0+7,shore-10,sw,24);R(g,'#2f8fc8',dk,shore-10,w-dk,h-shore+10);for(let i=0;i<8;i++)R(g,'#8fe0ea',x0+1+i,shore-3+(i>>1),8-i+3,3+i);for(let i=0;i<(h-shore)*sw/110;i++)R(g,i%2?'#6fcbe8':'#247ab4',x0+10+(i*61+(i*i*13)%97)%Math.max(1,sw-16),shore-6+(i*37+(i*i)%31)%Math.max(1,h-shore),5,1)}}};
/* two surfboards standing in the sand */
const surf=(R,g,x,y)=>{x|=0;y|=0;[['#38a0a0','#fff3dc'],['#f58ab0','#ffd84f']].forEach(([a,b],k)=>{const X=x+k*9;R(g,'#0003',X-1,y-1,9,3);for(let i=0;i<27;i++){const v=[2,4,5,6,6,7][Math.min(5,i,26-i+2)];R(g,'#3a2016',X+3-v/2-1,y-27+i,v+2,1);R(g,i>9&&i<14?b:a,X+3-v/2,y-27+i,v,1)}R(g,b,X+3,y-25,1,24)})};
/* a stilt hut with a thatched roof */
const hut=(R,g,x,y,k=0)=>{x|=0;y|=0;const O='#3a2016';R(g,'#0003',x+2,y-1,40,3);for(const a of[5,20,35])R(g,O,x+a,y-8,3,9);R(g,O,x+3,y-24,38,17);R(g,['#d8a85e','#c8743c','#7ab8a8'][k],x+4,y-23,36,15);for(let a=x+7;a<x+39;a+=4)R(g,'#0002',a,y-23,1,15);R(g,O,x+8,y-21,9,9);R(g,'#ffe8a0',x+9,y-20,7,7);R(g,O,x+25,y-21,9,13);R(g,'#6a3c1c',x+26,y-20,7,12);R(g,'#f0cc88',x+2,y-9,40,2);
 for(let r=0;r<6;r++)for(let a=0;a<23-r*3;a++)R(g,(a+r)%3?'#dcb25e':'#a87a38',x-1+r*3+a*2,y-26-r*2,2,4);R(g,O,x-2,y-23,48,1)};
const flags=(R,g,w,y0)=>{const F=['#e2452f','#ffd84f','#ffffff','#38a0a0','#f58ab0','#4c78cf'];for(let i=0;i<w/7;i++){const x=i*7,y=Math.max(0,y0)+Math.round(Math.abs(Math.sin(i*.26))*5);R(g,'#3a2016',x,y,7,1);R(g,F[i%6],x+1,y+1,5,2);R(g,F[i%6],x+2,y+3,3,2);R(g,F[i%6],x+3,y+5,1,1)}};
/* the narrow strip of beach above the hall */
const shoreline=(R,g,w,ky,q)=>{const s=Math.max(5,ky-15);sea(R,g,0,0,w,s,'down');for(const[a,b]of[[.42,40],[.8,30]])for(let i=0;i<5;i++){const v=b*Math.sin((i+2)/7*Math.PI/2);R(g,i<2?'#7ccf6a':'#3f8a4a',w*a-v/2,i,v,1)}
 bangka(R,g,w*.3,s-3,'#e2452f');bangka(R,g,w*.64,s-5,'#4c78cf');
 for(const[a,k]of[[.13,0],[.5,1],[.88,2]])hut(R,g,w*a-20,ky+7,k);for(const[a,c]of[[.27,'#ffb03a'],[.7,'#e2452f'],[.4,'#38a0a0']])parasol(R,g,w*a,ky+7,c);
 for(const[a,l]of[[.02,1],[.23,-1],[.37,1],[.6,-1],[.77,1],[.985,-1]])palm(R,g,w*a,ky+8,l,.72);flags(R,g,w,0)};
/* an island ferry. x is the stern, y the waterline */
const ferry=(R,g,x,y,now)=>{x|=0;y|=0;const O='#23303c';for(let i=0;i<5;i++)R(g,i%2?'#ffffff':'#c8f4fa',x-8-i*7-(now/160|0)%4,y+(i%2),6,1);
 R(g,O,x,y-10,84,11);R(g,O,x+4,y,74,3);R(g,O,x+82,y-10,8,4);R(g,O,x+82,y-7,5,4);R(g,'#2f6fc0',x+1,y-9,82,6);R(g,'#5a9ae8',x+1,y-9,82,2);R(g,'#ffffff',x+1,y-5,82,1);R(g,'#c8382c',x+3,y-3,77,3);R(g,'#2f6fc0',x+83,y-9,5,2);
 R(g,O,x+6,y-19,64,10);R(g,'#ffffff',x+7,y-18,62,8);R(g,'#dfe7ee',x+7,y-12,62,2);for(let i=0;i<9;i++){R(g,O,x+10+i*6,y-17,5,5);R(g,'#8fd4f0',x+11+i*6,y-16,3,3)}
 R(g,O,x+38,y-26,24,8);R(g,'#ffffff',x+39,y-25,22,6);R(g,'#8fd4f0',x+50,y-24,9,3);R(g,'#ffd84f',x+6,y-20,64,1);R(g,O,x+18,y-29,10,11);R(g,'#e2452f',x+19,y-28,8,9);R(g,'#ffd84f',x+19,y-25,8,2);
 for(let i=0;i<3;i++){const u=(now/1500+i/3)%1;g.globalAlpha=.5*(1-u);R(g,'#f4f4f4',x+20-u*16,y-31-u*9,4+u*4,3+u*2);g.globalAlpha=1}
 for(let i=0;i<7;i++){const a=x+62+i*3,b=y-26+i*2;R(g,O,a,b,3,1);R(g,['#e2452f','#ffd84f','#38a0a0'][i%3],a,b+1,2,2)}};
FIESTA.ambient=(R,g,w,h,kx,ky,W,H,now)=>{if(ky>34){/* strollers turn round where the sand ends */const E=sandEnd(w,kx,W),L=E+20;for(let i=0;i<3;i++){const t=(now/(44+i*9)+i*L*.7)%(L*2),back=t>L;POCHA.walk?.(g,back?E-(t-L):t-20,ky-1-(i%2)*2,back?1:2,(i*3+3)%8,Math.floor(now/150)+i)}}const t=now/900,wide=kx>44,top=ky>34,low=h-ky-H;const shore=frontAt(h,ky,H);if(shore!=null){const B=h-shore;for(let i=0;i<16;i++)R(g,'#c8f4fa',(i*47+now/90*(i%2?1:-1)+4000)%w,h-2-(i*7)%Math.max(4,B-12)+Math.sin(t+i),7,1);const L=w+150,x=(now/52)%L-100,y=Math.min(h-4,shore+34)+Math.round(Math.sin(now/800));ferry(R,g,x,y,now);if(B>92)bangka(R,g,w-(now/38+80)%(w+110)+50,h-12+Math.sin(now/600),'#ffd84f')}
 if(top)for(let i=0;i<14;i++){const x=(i*47+now/90*(i%2?1:-1)+4000)%w,y=16+(i*23)%Math.max(4,ky-46);R(g,'#c8f4fa',x,y+Math.sin(t+i)*1.5,7,1)}
 if(wide)for(let i=0;i<16;i++){const y=(i*29+now/110)%h;R(g,'#c8f4fa',w-8-(i*17)%Math.max(4,w-kx-W-38)+Math.sin(t+i)*2,y,6,1)}
 for(let i=0;i<3;i++){const x=(now/28+i*170)%(w+60)-30,y=(top?10:26)+i*14+Math.sin(now/400+i)*4,f=Math.floor(now/180+i)%2;R(g,'#3a4a5a',x-5,y-(f?2:0),4,1);R(g,'#ffffff',x-4,y+(f?-1:1),3,1);R(g,'#ffffff',x-1,y,3,2);R(g,'#ffffff',x+2,y+(f?-1:1),3,1);R(g,'#3a4a5a',x+3,y-(f?2:0),4,1)}};
const BLOSSOM={
 street(R,g,w,h,kx,ky,W,H,q,left,py){ /* a garden in full bloom */
  R(g,'#9ed27c',0,0,w,h);for(let y=0;y<h;y+=8)for(let x=0;x<w;x+=8){if((x+y)/8%2)R(g,'#a8da86',x,y,8,8);if(q()<.3){const a=x+(q()*4|0),b=y+(q()*3|0);R(g,'#7cb860',a,b+1,1,3);R(g,'#7cb860',a+2,b,1,4);R(g,'#7cb860',a+4,b+1,1,3)}}
  const O='#2a2a34',wide=kx>44,top=ky>34,low=h-ky-H;
  const path=(x,y,a,b)=>{R(g,'#8f9a86',x,y,a,b);for(let j=0;j<b;j+=8)for(let i=(j/8%2)*-5;i<a;i+=11){const p=Math.max(0,i),e=Math.min(10,a-p);if(e>1){R(g,'#c4ccbc',x+p,y+j+1,e,6);R(g,'#dde3d6',x+p,y+j+1,e,1)}}};
  const lantern=(x,y)=>{x|=0;y|=0;R(g,'#0003',x-7,y-1,16,3);for(const[a,b,c,d,k]of[[-5,-4,12,5,'#a8aeb4'],[-2,-12,6,9,'#8f959c'],[-5,-15,12,4,'#a8aeb4'],[-4,-23,10,9,'#8f959c'],[-7,-28,16,6,'#a8aeb4'],[-2,-31,6,4,'#c4cad0']]){R(g,O,x+a,y+b,c,d);R(g,k,x+a+1,y+b+1,c-2,d-2)}R(g,'#ffe08a',x-2,y-21,6,5);R(g,'#fff6c8',x-1,y-20,3,3)};
  const pond=(cx,cy,rx,ry)=>{for(let i=-ry-3;i<=ry+3;i++){const v=Math.sqrt(Math.max(0,1-(i/(ry+3))**2))*(rx+3);R(g,'#7d857a',cx-v,cy+i,v*2,1)}for(let i=-ry;i<=ry;i++){const v=Math.sqrt(Math.max(0,1-(i/ry)**2))*rx;R(g,i<-ry+4?'#3f7f9c':'#5fb0c8',cx-v,cy+i,v*2,1)}for(let i=0;i<9;i++)R(g,'#8fd4e0',cx-rx*.6+(i*13%(rx*1.2)),cy-ry*.6+(i*7%(ry*1.2)),4,1);
   for(let i=0;i<10;i++){const t=i/10*Math.PI*2,x=cx+Math.cos(t)*(rx+3)|0,y=cy+Math.sin(t)*(ry+3)|0;R(g,O,x-3,y-2,7,5);R(g,'#a8b0a4',x-2,y-1,5,3);R(g,'#d0d6cc',x-2,y-1,4,1)}for(const[a,b]of[[-.5,.4],[.45,-.3]]){R(g,'#2f7a4a',cx+rx*a,cy+ry*b,7,4);R(g,'#5aa860',cx+rx*a,cy+ry*b,6,2);R(g,'#ffb0cc',cx+rx*a+2,cy+ry*b-2,3,2)}};
  const bridge=(x,y,l)=>{x|=0;y|=0;for(let i=0;i<l;i++){const u=Math.round(Math.sin(i/l*Math.PI)*7);R(g,'#5a1c1c',x+i,y-u,1,10);R(g,'#c8402f',x+i,y-u+1,1,8);R(g,i%4?'#e06a4a':'#8a2a20',x+i,y-u+2,1,5)}for(let i=0;i<=l;i+=l/4){const u=Math.round(Math.sin(i/l*Math.PI)*7);R(g,'#5a1c1c',x+i-2,y-u-7,4,10);R(g,'#e2503a',x+i-1,y-u-6,2,8);R(g,'#ffd070',x+i-1,y-u-7,2,1)}for(let i=0;i<l;i++){const u=Math.round(Math.sin(i/l*Math.PI)*7);R(g,'#e2503a',x+i,y-u-5,1,2)}};
  const S=[];
  if(top){path(0,ky-6,w,12);for(let i=0;i<7;i++)S.push([w*(.02+i*.16),ky*.5+6,i%2]);for(let i=0;i<8;i++)S.push([w*(.08+i*.15),ky-2,(i+1)%2])}
  if(wide){S.push([5,ky+34,1],[3,ky+96,0],[5,ky+158,1]);
   const x=kx+W+8,s=w-x;const m=x+s/2;pond(m,ky+186,Math.min(23,s/2-5),15);bridge(m-14,ky+188,28);S.push([w-12,ky+60,0],[x+10,ky+96,1],[w-9,ky+142,1],[x+9,ky+150,0]);lantern(x+9,ky+H+4)}
  if(low>34&&kx<44){const y=ky+H+66;if(h-y>14){path(0,y,w,8);for(let i=0;i<8;i++)S.push([w*(.03+i*.135),h+6+(i%2)*6,i%2])}S.push([w-6,ky+H+40,1]);if(ky<=34)for(const a of[.08,.3,.5,.72,.94])S.push([w*a,ky+4,a*10%2|0])}
  function table2(x,y){x|=0;y|=0;R(g,'#0002',x-9,y,30,3);R(g,'#5a1c1c',x-8,y-9,28,9);R(g,'#d8402f',x-7,y-8,26,5);R(g,'#ff7a5a',x-7,y-8,26,1);R(g,O,x,y-13,5,5);R(g,'#8fc46a',x+1,y-12,3,3);R(g,O,x+9,y-12,8,4);R(g,'#ffc0d4',x+10,y-13,2,3);R(g,'#ffffff',x+12,y-13,2,3);R(g,'#a8d880',x+14,y-13,2,3)}
  for(let i=0;i<w*h/420;i++)R(g,q()<.6?'#ffd4e2':'#f7a8c2',q()*w,q()*h,2,1);
  S.sort((a,b)=>a[1]-b[1]).forEach(([x,y,k])=>sakura(R,g,x,y,k));
  g.globalAlpha=.06;R(g,'#ffb0d0',0,0,w,h);g.globalAlpha=1},
 ambient(R,g,w,h,kx,ky,W,H,now){const wide=kx>44,low=h-ky-H,cx=(kx+W+8+w)/2,cy=ky+186,rx=wide?14:24,ry=wide?10:7;
  if(wide)for(let i=0;i<3;i++){const t=now/2600*(i%2?1:-1)+i*2.1,x=cx+Math.cos(t)*rx,y=cy+Math.sin(t)*ry;R(g,'#2f6f88',x-3,y+2,7,1);R(g,['#ff7a3a','#ffffff','#ffb03a'][i],x-3,y,6,2);R(g,['#ffffff','#ff5a3a','#ffffff'][i],x-1,y,2,1);R(g,'#ffd0b0',x+(Math.sin(t)*(i%2?1:-1)>0?3:-5),y,2,2)}
  for(let i=0;i<56;i++){const s=.6+(i%5)*.16,x=(i*71+now/34*s+Math.sin(now/700+i)*7)%(w+10)-5,y=(i*43+now/26*s)%(h+10)-5;R(g,i%3?'#ffc4d8':'#fff0f5',x,y,(i+Math.floor(now/260))%3?2:1,i%4?1:2)}}};
/* the fountain on the right of the Korean street. Its place, or nothing if there is no room */
const fountainAt=(w,h,kx,ky,W,H)=>{const x0=kx+W+7,sw=w-x0;if(sw<40)return null;let y=ky+34;while(y<ky+H*.5)y+=58;y=y-58+92;const road=frontAt(h,ky,H)??h+60;return[x0+sw/2|0,Math.min(y,road-14)|0]};
const fountain=(R,g,x,y,now)=>{const O='#1a1420',rx=21,ry=9,ring=(rx,ry,c,oy)=>{for(let i=-ry;i<=ry;i++){const v=Math.round(Math.sqrt(1-(i/(ry+.5))**2)*rx);R(g,c,x-v,y+i+oy,v*2+1,1)}};
 ring(rx+2,ry+2,O,4);ring(rx+1,ry+1,'#7f7a92',3);ring(rx+2,ry+2,O,-1);ring(rx+1,ry+1,'#c4bed0',-1);ring(rx-2,ry-2,O,-1);ring(rx-3,ry-3,'#3f8fc8',-1);
 for(let i=0;i<3;i++){const u=(now/1400+i/3)%1;g.globalAlpha=.8*(1-u);const v=Math.round(5+u*12);R(g,'#c8f0ff',x-v,y-1+Math.round(u*3),v*2+1,1);g.globalAlpha=1}
 R(g,O,x-3,y-15,7,15);R(g,'#a8a2b8',x-2,y-15,5,14);R(g,'#d8d2e0',x-2,y-15,1,14);R(g,O,x-10,y-20,21,6);R(g,'#c4bed0',x-9,y-19,19,3);R(g,'#7f7a92',x-7,y-16,15,1);R(g,'#7fd0f4',x-8,y-20,17,1);
 for(let i=0;i<44;i++){const s=i%4,u=(now/(s<2?1000:850)+i*.137)%1,a=((i*29)%11-5)/5;let X,Yy;if(s<2){X=x+a*9*u;Yy=y-20-(1-(2*u-.75)**2/.5625)*17*(u<.75?1:1)+Math.max(0,u-.75)*4;if(u>.75)Yy=y-20}else{const d=i%8<4?-1:1;X=x+d*(9+u*6);Yy=y-17+u*u*15}R(g,i%3?'#d8f6ff':'#8fdcff',X,Yy,1,i%2?2:1)}
 R(g,'#ffffff',x,y-37+(now/120|0)%2,1,16);R(g,'#bfeeff',x+1,y-34,1,13);R(g,'#bfeeff',x-1,y-33,1,12)};
POCHA.ambient=(R,g,w,h,kx,ky,W,H,now)=>{if(ky>38&&ky<=54)for(let i=0;i<4;i++){const r=i%2,x=(now/(40+i*8)+i*113)%(w+40)-20;POCHA.walk?.(g,r?w-x:x,ky-2-r*3,r?1:2,(i*3+1)%8,Math.floor(now/150)+i)} /* people out for a walk, and traffic */
 const low=h-ky-H,road=frontAt(h,ky,H)??h+60,wide=kx>44,go=(x,y,d,k,i)=>POCHA.walk?.(g,x,y,d,k,Math.floor(now/150)+i);
 if(wide){const span=h-ky-52;for(let i=0;i<2;i++){const t=(now/42+i*110)%(span+50);0}}
 if(road<h){const O='#14101c',wheels=(x,y,a)=>{for(const b of a){R(g,O,x+b,y-6,8,8);R(g,'#8a8a9a',x+b+2,y-4,4,4)}},beam=(x,y,r,W)=>{R(g,'#fff6c0',r?x:x+W-3,y-9,3,3);R(g,'#ff4a3a',r?x+W-2:x,y-9,2,3);g.globalAlpha=.16;R(g,'#fff0a0',r?x-26:x+W,y-9,26,7);g.globalAlpha=1};
  const car=(x,y,c,r,cab)=>{x|=0;R(g,'#0005',x+1,y-3,40,5);R(g,O,x,y-13,42,12);R(g,O,x+8,y-20,24,9);R(g,c[0],x+1,y-12,40,9);R(g,c[1],x+1,y-12,40,2);R(g,c[0],x+9,y-19,22,3);R(g,'#ffe6a0',x+10,y-16,9,4);R(g,'#ffe6a0',x+21,y-16,9,4);if(cab){R(g,O,x+15,y-24,11,5);R(g,'#fff0a0',x+16,y-23,9,3)}beam(x,y,r,42);wheels(x,y,[6,28])};
  const bus=(x,y,c,r)=>{x|=0;R(g,'#0005',x+1,y-3,68,5);R(g,O,x,y-23,70,22);R(g,c[0],x+1,y-22,68,19);R(g,c[1],x+1,y-22,68,3);for(let a=0;a<6;a++){R(g,'#ffe6a0',x+4+a*11,y-17,9,6);R(g,'#fff6d0',x+4+a*11,y-17,9,1)}R(g,'#fff3dc',x+1,y-9,68,1);beam(x,y,r,70);wheels(x,y,[9,52])};
  /* everyone in a lane drives at the same speed, so nobody bumps into anybody */
  const lane=(y,r,speed,list)=>{const L=Math.max(w+90,list.length*112),gap=L/list.length;list.forEach((c,i)=>{const s=(now/speed+i*gap)%L-80,x=r?w-s-70:s;c==='bus'?bus(x,y,r?['#3a8a5a','#6fc08a']:['#c8382c','#f0705a'],r):car(x,y,c==='taxi'?['#f08030','#ffb060']:c,r,c==='taxi')})};
  if(h-road>44){lane(road+22,1,24,[['#e8e4f0','#ffffff'],'taxi','bus']);lane(Math.min(h-2,road+48),0,18,[['#3f6fc8','#7aa4f0'],['#d8a020','#ffd860'],'taxi'])}else lane(Math.min(h-2,road+27),0,20,[['#3f6fc8','#7aa4f0'],'taxi','bus',['#e8e4f0','#ffffff']])}
 {const f=fountainAt(w,h,kx,ky,W,H);if(f)fountain(R,g,f[0]+3,f[1],now)}
 /* windows and signs that blink */
 for(let i=0;i<8;i++){const on=Math.floor(now/600+i*1.7)%4;if(on){g.globalAlpha=.5;R(g,['#ff6fb5','#6fe0ff','#ffd84f'][i%3],wide?(i%2?3+i:w-6-i):(i*53+20)%w,wide?ky+30+i*9:6+(i*13)%Math.max(8,ky-20),2,2);g.globalAlpha=1}}};


/* ───────── tables for the customers. chairs are drawn behind the diners, top in front. x is the middle, y the floor ───────── */
{const O='#1a1420',W='#3a2016';
/* the server in each restaurant */
POCHA.server={s:['#f3c9a0','#d6a078'],h:['#2a1c22','#160e12','#5a424c'],f:'pony',top:['#d8382c','#9c2018'],apron:'#24242e'};
FIESTA.server={s:['#c98d5e','#a56e44'],h:['#241a18','#120c0a','#4e3c38'],f:'plain',top:['#fff6e0','#d8c8a0'],apron:'#e0702e'};
BLOSSOM.server={s:['#f7d0ae','#dba684'],h:['#2a2226','#161014','#564a50'],f:'buns',top:['#3a4f8a','#26365f'],apron:'#fff6e4'};
FIESTA.pad=(R,g,x,y)=>{R(g,W,x-26,y-14,53,24);for(let b=0;b<4;b++){R(g,b%2?'#d8a85e':'#c8964c',x-25,y-13+b*6,51,5);R(g,'#f0cc88',x-25,y-13+b*6,51,1)}};
BLOSSOM.pad=(R,g,x,y)=>{R(g,'#7d857a',x-26,y-12,53,21);for(let r=0;r<2;r++)for(let i=0;i<4;i++){R(g,'#c4ccbc',x-25+i*13,y-11+r*10,12,9);R(g,'#dde3d6',x-25+i*13,y-11+r*10,12,1)}};
POCHA.wow=['Mashisseoyo!','Jinjja mashitda!','Daebak!'];
POCHA.chairs=(R,g,x,y,i)=>{const c=i%2?['#e0483a','#a82c22','#ff8a70']:['#3f7fe0','#2856a8','#86b4ff'];for(const a of[x-22,x+13]){R(g,'#0004',a,y+2,10,2);R(g,O,a,y-7,9,10);R(g,c[1],a+1,y-4,7,6);R(g,O,a+3,y-3,3,5);R(g,c[0],a+1,y-6,7,3);R(g,c[2],a+2,y-6,4,1)}};
POCHA.top=(R,g,x,y,i)=>{const c=TCLOTH(i);R(g,'#0004',x-9,y+3,19,3);R(g,O,x-5,y-2,2,7);R(g,O,x+4,y-2,2,7);R(g,'#c8ccd8',x-4,y-2,1,6);R(g,'#c8ccd8',x+4,y-2,1,6);
 for(let r=0;r<10;r++){const w=[12,16,18,20,22,22,22,20,18,14][r];R(g,O,x-w/2,y-10+r,w,1)}for(let r=1;r<8;r++){const w=[0,12,16,18,20,20,18,16][r];R(g,c[0],x-w/2,y-10+r,w,1)}R(g,c[2],x-6,y-9,9,1);R(g,c[1],x-7,y-3,14,1);
 R(g,O,x+4,y-15,4,8);R(g,'#4ab080',x+5,y-12,2,4);R(g,'#8fe0b8',x+5,y-14,2,1);R(g,O,x-9,y-10,4,4);R(g,'#e8ecf4',x-8,y-9,2,2)};
FIESTA.wow=['Sarap!','Ang sarap!','Salamat!'];
FIESTA.chairs=(R,g,x,y)=>{for(const a of[x-23,x+13]){R(g,'#0003',a,y+2,11,2);R(g,W,a,y-13,11,16);R(g,'#b87a40',a+1,y-12,9,9);for(let k=0;k<3;k++){R(g,'#e6b878',a+2,y-11+k*3,7,1);R(g,'#8a5528',a+2+k*3,y-12,1,9)}R(g,'#d89a58',a+1,y-4,9,3);R(g,W,a+3,y-1,5,3)}};
FIESTA.top=(R,g,x,y,i)=>{R(g,'#0003',x-10,y+3,21,3);R(g,W,x-7,y-2,3,7);R(g,W,x+5,y-2,3,7);R(g,W,x-11,y-10,23,9);{const c=TCLOTH(i);R(g,c[0],x-10,y-9,21,5);R(g,c[2],x-10,y-9,21,1);R(g,c[1],x-10,y-4,21,2);R(g,c[2],x-4,y-7,9,1)}
 R(g,W,x+3,y-16,7,8);R(g,'#4ea84a',x+4,y-15,5,4);R(g,'#9ad86a',x+4,y-15,2,2);R(g,['#e2452f','#38a0a0','#ffd84f'][i%3],x+4,y-11,5,2);R(g,W,x-10,y-11,4,4);R(g,'#fff3cf',x-9,y-10,2,2)};
BLOSSOM.wow=['Oishii!','Umai!','Gochisousama!'];
BLOSSOM.chairs=(R,g,x,y)=>{for(const a of[x-23,x+13]){R(g,'#0003',a,y+2,11,2);R(g,W,a,y-5,11,8);R(g,'#7a4a2c',a+1,y-1,9,3);R(g,'#c8382c',a+1,y-4,9,3);R(g,'#f0705a',a+1,y-4,9,1)}};
BLOSSOM.top=(R,g,x,y,i)=>{R(g,'#0003',x-10,y+3,21,3);R(g,W,x-11,y-9,23,13);R(g,'#5f3820',x-9,y-1,19,4);R(g,'#a86a3c',x-10,y-8,21,5);R(g,'#d09060',x-10,y-8,21,1);R(g,'#8a5230',x-10,y-3,21,1);R(g,W,x+4,y-13,6,6);R(g,'#6f9c5a',x+5,y-12,4,3);R(g,'#a8d090',x+5,y-12,4,1);R(g,W,x-10,y-11,5,4);R(g,'#4a6a9c',x-9,y-10,3,2)}}

/* ───────── Japanese kitchen: a ramen bar among cherry trees at night ───────── */
{const O='#16121c',NIGHT=['#5a2a62','#b060a8','#ee9cd0','#ffe4f6'],NIGHT2=['#62306c','#c078b8','#f8b8e0','#fff4fc'];
const wash=(R,g,c,x,y,w,h,a)=>{g.globalAlpha=a;R(g,c,x,y,w,h);g.globalAlpha=1};
/* a tree lit from below */
const litTree=(R,g,x,y,k,s=1)=>{x|=0;y|=0;g.globalCompositeOperation='lighter';for(const[r,a]of[[30,.05],[23,.06],[16,.07]]){g.globalAlpha=a;g.fillStyle='#ff70d0';for(let i=-r;i<=r;i+=2){const w=Math.sqrt(r*r-i*i);g.fillRect(x-w,y-26+i,w*2,2)}}g.globalAlpha=.16;g.fillStyle='#ffb0e8';g.fillRect(x-11,y-3,23,6);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 const L=k?NIGHT:NIGHT2;R(g,O,x-4,y-18,9,19);R(g,'#8a5a78',x-3,y-17,6,17);R(g,'#e0a0c8',x-3,y-17,2,16);R(g,O,x-10,y-20,7,4);R(g,O,x+4,y-21,7,4);leafy(R,g,x-11,y-22,10,L);leafy(R,g,x+11,y-22,10,L);leafy(R,g,x-4,y-34,11,L);leafy(R,g,x+7,y-32,10,L);leafy(R,g,x,y-25,10,L);R(g,'#fff0a0',x-13,y-1,3,2);R(g,'#fff0a0',x+11,y-1,3,2)};
const tower=(R,g,x,y,w,h,q)=>{x|=0;y|=0;R(g,O,x,y,w,h);R(g,'#2c3a64',x+1,y+1,w-2,h-1);R(g,'#4a5c90',x+1,y+1,3,h-1);R(g,'#8fb0ff',x+1,y+1,w-2,1);for(let b=y+4;b<y+h-3;b+=5)for(let a=x+6;a<x+w-3;a+=4)R(g,q()<.55?(q()<.7?'#dce8ff':'#ffd98a'):'#22305a',a,b,3,3);R(g,'#ffffff',x+w/2-1,y-3,2,4)};
const lamp=(R,g,x,y)=>{x|=0;y|=0;R(g,O,x-1,y-34,3,34);R(g,'#6a6f86',x,y-33,1,33);R(g,O,x-4,y-38,9,6);R(g,'#fff2c0',x-3,y-37,7,4);glow(g,'#ffd070',x-3,y-37,7,4,4);wash(R,g,'#ffd070',x-12,y-4,25,7,.14)};
/* a food stall with a striped awning, its own lanterns and someone cooking */
const STALLS=[['たこやき','#d8302a'],['だんご','#e078a8'],['おでん','#3f6fc0'],['もち','#4a9a5a'],['いか','#e8842a']];
const stall=(R,g,x,y,i)=>{x|=0;y|=0;const[n,c]=STALLS[i%5];R(g,'#0004',x,y-1,46,4);R(g,'#2a2030',x+2,y-28,42,27);R(g,'#ffcf80',x+3,y-26,40,12);R(g,'#ffe8b0',x+3,y-26,40,3);
 POCHA.guest?.(g,x+15+i%2*14,y-3,0,i*3+1);R(g,O,x,y-13,46,13);R(g,'#a86a3a',x+1,y-12,44,11);R(g,'#e8b06a',x+1,y-12,44,3);for(let a=x+5;a<x+44;a+=8)R(g,'#7a4826',a,y-9,1,8);
 for(let k=0;k<5;k++){R(g,O,x+4+k*8,y-17,6,5);R(g,[['#c8782e','#f0b060'],['#f0a0c0','#ffe0ec'],['#e8d0a0','#fff0d0'],['#f4f0e4','#ffffff'],['#e08a5a','#ffc090']][i%5][k%2],x+5+k*8,y-16,4,3)}
 for(const a of[x+1,x+43]){R(g,O,a-1,y-36,4,25);R(g,'#c88a50',a,y-35,2,23)}
 R(g,O,x-3,y-44,52,13);for(let a=0;a<50;a+=7)R(g,(a/7)%2?'#fff4e8':c,x-2+a,y-43,Math.min(7,50-a),11);R(g,'#ffffff50',x-2,y-43,50,1);for(let a=0;a<50;a+=7)R(g,(a/7)%2?'#fff4e8':c,x-1+a,y-32,5,2);
 const wd=n.length*10+4;R(g,O,x+23-wd/2,y-42,wd,11);R(g,'#1c1620',x+24-wd/2,y-41,wd-2,9);hangul(R,g,n,x+26-wd/2,y-42,'#fff0c8');glow(g,'#ffb050',x+3,y-28,40,14,4);
 for(const a of[x-1,x+44]){R(g,O,a-1,y-30,6,8);R(g,'#ff5a3a',a,y-29,4,6);R(g,'#ffd070',a+1,y-27,2,2);glow(g,'#ff7040',a,y-29,4,6,2)}};
/* a shop on the alley beside the kitchen: tiled roof, wooden front, sign, noren and lanterns. x is its left side, y the ground */
const FRONTS=[['ラーメン','#c8302a','#6a4a3a'],['おでん','#2f4f8a','#4a4454'],['だんご','#b8508a','#7a5238'],['もち','#3f7a52','#5a4a48'],['いか','#c86a24','#3f4460']];
const alleyShop=(R,g,x,y,w,i)=>{x|=0;y|=0;const slim=w<46,[n,c,wall]=FRONTS[slim?3+i%2:i%5];
 R(g,'#0005',x-2,y-1,w+4,4);R(g,O,x,y-50,w,50);R(g,wall,x+1,y-36,w-2,35);for(let b=y-35;b<y-2;b+=4)R(g,'#00000026',x+1,b,w-2,1);
 /* roof tiles */
 R(g,O,x-3,y-55,w+6,17);for(let b=0;b<3;b++)for(let a=0;a<w+4;a+=5){const k=Math.min(4,w+4-a);R(g,'#4a5478',x-2+a,y-54+b*5,k,4);R(g,'#7884ae',x-2+a,y-54+b*5,k,1)}R(g,'#9aa6d0',x-2,y-54,w+4,1);R(g,'#2a2f48',x-2,y-40,w+4,2);
 /* lit window and door, with a split curtain in the shop's colour */
 R(g,O,x+4,y-23,16,23);R(g,'#ffcf80',x+5,y-22,14,21);R(g,'#ffe9b8',x+5,y-22,14,3);for(const a of[9,14])R(g,'#8a5a34',x+a,y-22,1,21);R(g,'#8a5a34',x+5,y-10,14,1);
 for(let k=0;k<3;k++){R(g,O,x+4+k*5,y-24,6,10);R(g,c,x+5+k*5,y-23,4,8);R(g,'#ffffff40',x+5+k*5,y-23,4,1)}R(g,'#ffcf80aa',x+3,y,18,2);
 if(!slim){R(g,O,x+24,y-21,w-28,13);R(g,'#ffc870',x+25,y-20,w-30,11);R(g,'#ffe9b8',x+25,y-20,w-30,3);for(let a=x+28;a<x+w-6;a+=4)R(g,'#8a5a34',a,y-20,1,11);R(g,'#8a5a34',x+25,y-15,w-30,1);R(g,O,x+24,y-7,w-28,5);for(let a=x+25;a<x+w-6;a+=4){R(g,'#2f6a44',a,y-6,3,3);R(g,'#6fb06a',a,y-6,2,1)}}
 /* name board */
 const s=Math.min(w-4,n.length*10+4);R(g,O,x+2,y-38,s+2,13);R(g,c,x+3,y-37,s,11);R(g,'#ffffff40',x+3,y-37,s,1);if(n.length*10<=w-6)hangul(R,g,n,x+5,y-37,'#fff4dc');
 for(let k=0;k<2&&x+28+k*8<x+w;k++){const a=x+22+k*8;R(g,O,a-1,y-25,7,10);R(g,'#f0402c',a,y-24,5,8);R(g,'#ff9a70',a+1,y-23,1,6);R(g,'#ffe0a0',a+2,y-21,2,3);glow(g,'#ff6040',a,y-24,5,8,3)}
 glow(g,'#ffb050',x+5,y-22,14,20,4);if(!slim)glow(g,'#ffb050',x+25,y-20,w-30,11,3)};
/* a red street lamp with a paper lantern on a curved arm */
const redLamp=(R,g,x,y)=>{x|=0;y|=0;R(g,'#0004',x-3,y-1,8,3);R(g,O,x-1,y-26,4,27);R(g,'#c8382c',x,y-26,2,26);R(g,'#ff7a5a',x,y-26,1,26);R(g,O,x-6,y-29,9,4);R(g,'#c8382c',x-5,y-28,7,2);R(g,O,x-11,y-33,9,14);R(g,'#c8382c',x-10,y-32,7,3);R(g,'#fff0d0',x-10,y-29,7,7);R(g,'#ffffff',x-9,y-28,2,5);R(g,'#c8382c',x-10,y-22,7,2);R(g,'#4a2a30',x-6,y-28,1,5);glow(g,'#ffd890',x-10,y-29,7,7,4)};
/* a line of paper lanterns */
const paper=(R,g,w,y0,sway)=>{for(let x=0;x<w;x+=4)R(g,O,x,y0+Math.round(Math.abs(Math.sin(x*.05))*6),4,1);for(let x=10;x<w;x+=21){const y=y0+Math.round(Math.abs(Math.sin(x*.05))*6)+1,c=(x/21|0)%3;R(g,O,x-4,y,9,10);R(g,['#f0402c','#fff0d0','#ff9ac0'][c],x-3,y+1,7,8);R(g,['#ff9a70','#ffffff','#ffd0e0'][c],x-2,y+2,2,6);R(g,O,x-2,y,5,1);R(g,O,x-2,y+9,5,1);glow(g,['#ff6040','#ffe0a0','#ff80b0'][c],x-3,y+1,7,8,3)}};
const water=(R,g,x,y,w,h,q)=>{R(g,'#241d48',x,y,w,h);for(let i=0;i<w/5;i++){const a=x+q()*w,b=q()*h*.9;wash(R,g,['#ff90d8','#ffc8ee','#8fb0ff','#ffd98a'][i%4],a,y+2,1+q()*3|0,b,.3)}for(let i=0;i<w*h/60;i++)wash(R,g,'#c8a0f0',x+q()*w,y+q()*h,4,1,.35);R(g,'#8a80a8',x,y,w,1)};
Object.assign(BLOSSOM,{
 frame:['#121016','#24222c','#c88a48'],plainWall:true,
 roof(R,g,W,c,d){ /* black tiles, a slatted canopy with menu boards, a noren and a lit sign */
  R(g,O,0,0,W,21);for(let x=-2;x<W;x+=7){R(g,'#3a3844',x,0,6,5);R(g,'#5a5868',x+1,0,3,1);R(g,'#1e1c26',x+5,0,1,6)}R(g,c,0,5,W,2);R(g,d,0,7,W,1);
  for(let x=0;x<W;x+=6){R(g,(x/6)%2?'#e0a45c':'#d0924a',x,8,5,9);R(g,'#8a5528',x+5,8,1,9)}
  for(let x=82;x<W-80;x+=12){R(g,O,x,7,7,11);R(g,'#fff6e0',x+1,8,5,9);for(let k=0;k<3;k++){R(g,'#2a2028',x+2,9+k*3,3,1);R(g,'#2a2028',x+(k%2?2:4),10+k*3,1,1)}}
  R(g,'#fff0c0',0,17,W,1);R(g,O,0,18,W,3);
  for(let i=0;i<4;i++){R(g,'#7a2408',12+i*13,0,13,17);R(g,'#f0601c',13+i*13,1,12,15);R(g,'#ff8a40',13+i*13,1,12,1)}hangul(R,g,'ラーメン',14,3,'#1c0c08',0,13);
  R(g,O,W-66,0,54,17);R(g,'#2a2430',W-65,1,52,15);hangul(R,g,'おいしい',W-59,4,'#ffffff')},
 floorArt(R,g,X,Y,W,H){for(let i=0;i<170;i++)R(g,i%3?'#ffffff0a':'#00000014',X+i*53%W,Y+i*37%H,5+i%8,1);for(let i=0;i<4;i++){R(g,'#ffc87010',X+16-i*2,Y+16,W-32+i*4,10+i*5)}},
 decor(R,g,X,Y,W){ /* charcoal walls, bowls on shelves, posters and red tassels */
  for(let x=0;x<W;x+=5)R(g,'#24202c',X+x,Y-32,1,28);R(g,'#e6b878',X,Y-10,W,2);R(g,'#8a5a30',X,Y-8,W,3);
  const poster=(x,bg,f)=>{R(g,O,X+x-1,Y-32,18,20);R(g,bg,X+x,Y-31,16,18);f(X+x,Y-31)};
  const ramen=(x,y)=>{R(g,'#8a1c14',x+2,y+5,12,7);R(g,'#f0c060',x+3,y+4,10,4);R(g,'#ffffff',x+4,y+4,3,2);R(g,'#ff9a30',x+5,y+4,1,1);R(g,'#b86a5a',x+8,y+4,3,2);R(g,'#5aa84a',x+11,y+5,2,1);R(g,'#c8302a',x+2,y+14,12,2)};
  poster(4,'#1c1820',ramen);poster(24,'#fff3dc',(x,y)=>{for(let i=0;i<4;i++){R(g,'#d89a4a',x+2+i*3,y+5,3,4);R(g,'#ffe0a0',x+2+i*3,y+5,2,1)}R(g,'#c8302a',x+3,y+12,10,3)});poster(W-22,'#f0601c',ramen);
  for(const x of[48,96,152,202]){R(g,'#c88a48',X+x,Y-19,38,2);R(g,'#7a5028',X+x,Y-17,38,1);for(let i=0;i<4;i++){const c=[['#e8743a','#fff0dc'],['#f4f0ea','#5a7ab0'],['#2a2630','#c84a3a'],['#e8743a','#fff0dc']][(i+x/2)%4|0]||['#f4f0ea','#5a7ab0'];for(let k=0;k<3+(i%2);k++){R(g,O,X+x+1+i*9,Y-22-k*3,9,3);R(g,c[0],X+x+2+i*9,Y-22-k*3,7,2);R(g,c[1],X+x+2+i*9,Y-22-k*3,7,1)}}}
  for(const x of[90,146,196]){R(g,'#d8302a',X+x,Y-32,1,5);R(g,'#d8302a',X+x-1,Y-27,3,2);R(g,'#ff6a5a',X+x-1,Y-25,3,6)}},
 live(R,g,X,Y,W,now){ /* caged bulbs and a little steam */
  for(let i=0;i<9;i++){const x=X+18+i*(W-36)/8|0,on=(i*7+Math.floor(now/600))%23;R(g,O,x,Y-33,1,3);R(g,O,x-3,Y-30,7,2);R(g,on?'#fff2c0':'#c89a50',x-2,Y-28,5,4);R(g,O,x-3,Y-27,1,3);R(g,O,x+3,Y-27,1,3);if(on)glow(g,'#ffb840',x-2,Y-28,5,4,2)}},
 street(R,g,w,h,kx,ky,W,H,q){
  const low=h-ky-H,wide=kx>44,top=ky>34;
  R(g,'#2f3a58',0,0,w,h);for(let y=0;y<h;y+=8)for(let x=0;x<w;x+=8){if((x+y)/8%2)R(g,'#334060',x,y,8,8);if(q()<.3){const a=x+(q()*4|0),b=y+(q()*3|0);R(g,'#48608a',a,b+1,1,3);R(g,'#48608a',a+2,b,1,4);R(g,'#5a4a88',a+4,b+1,1,3)}}
  const hedge=(x,y,n)=>{for(let i=0;i<n;i++)leafy(R,g,x+i*10,y,6,['#14202c','#2c4a3c','#4a7a48','#c8d060'])};
  /* every brick sits on one shared grid, so paved areas side by side show no seam */
  const pave=(x,y,a,b)=>{x=Math.round(x);y=Math.round(y);R(g,'#4a4664',x,y,a,b);for(let r=Math.floor(y/8);r*8<y+b;r++)for(let i=Math.floor(x/12)-1;i*12<x+a;i++){const X=i*12+(r&1)*6,p=Math.max(x,X),q=Math.min(x+a,X+11),u=Math.max(y,r*8),v=Math.min(y+b,r*8+7);if(q>p&&v>u){R(g,'#5c5878',p,u,q-p,v-u);if(u===r*8)R(g,'#6e6a8c',p,u,q-p,1)}}};
  const T=[],later=[];
  if(top){for(let i=0;i<ky-24;i+=3)R(g,['#2c1f58','#4a2a68','#7a3f70','#a85a68'][Math.min(3,i/(ky-24)*4|0)],0,i,w,3);for(const[a,b,c]of[[.08,24,.75],[.3,18,.5],[.52,30,.85],[.72,20,.6],[.9,28,.8]])tower(R,g,w*a,(ky-24)*(1-c),b,(ky-24)*c,q);for(let i=0;i<8;i++)T.push([w*(.01+i*.14),ky-(ky>56?24:14),i%2])}
  else if(ky>8)for(let i=0;i<7;i++)T.push([w*(.02+i*.16),ky+4,i%2]);
  pave(0,ky+(wide?0:H),wide?kx+W+30:w,wide?h:Math.min(low,66));if(wide&&!top)pave(kx+W,0,30,ky+4);
  const edge=frontAt(h,ky,H,74),alley=[];
  if(wide){ /* an alley: a paved path, then shops with a cherry tree and a red lamp between each two */
   const x=kx+W+30,v=top?ky+4:0,end=(edge??h+90)-4,sw=52;pave(x-1,v,w-x+1,h-v);globalThis.farmGround?.(g);
   {const s=q()*7|0,tree=(a,b,k)=>litTree(R,g,a,b,k),Z=leftEdge(kx),y0=top?ky+60:ky+46,t0=top?ky+2:0,H2=Math.min(h,(edge??h)-2);
    alley.push([-9,()=>japanSide(R,g,x+7,w,y0,end,s,1,tree)]);for(const u of[y0+30])if(u<=end&&!globalThis.farmLand)alley.push([u,()=>redLamp(R,g,x+7,u)]);
    if(Z>17){alley.push([-10,()=>{for(let y=t0+58;y<H2-6;y+=92){R(g,'#2a2638',Z-20,y,11,6);R(g,'#6a6680',Z-19,y+1,9,4);R(g,'#2a2638',Z-17,y+2,5,1)}}],[-8,()=>japanSide(R,g,0,Z-(Z<60?5:8),y0,end,s+2,-1,tree)])}}
}
  /* a koi canal along the bottom, behind a low hedge. In a tall window there is a terrace above it: trees, benches and lamps, each with space around it */
  if(edge!=null){water(R,g,0,edge,w,h-edge,q);g.globalAlpha=.62;R(g,'#1d5a86',0,edge,w,h-edge);g.globalAlpha=.3;for(let y=edge+7;y<h;y+=9)for(let x=(y*7)%23;x<w;x+=37)R(g,'#8fd0f0',x,y,11,1);g.globalAlpha=1;R(g,'#8a80a8',0,edge-2,w,3);R(g,'#5c5878',0,edge+1,w,2);
   for(let i=0;i<w/46;i++){const x=12+i*46+(i*17)%19,y=edge+9+(i*23)%Math.max(4,h-edge-16);R(g,'#1c3a3a',x-1,y,11,5);R(g,'#3f8a5a',x,y,9,4);R(g,'#7ac07a',x+1,y,5,1);R(g,'#1c3a3a',x+5,y+2,3,2);if(i%2){R(g,'#ff9ac8',x+2,y-2,4,3);R(g,'#ffe0f0',x+3,y-2,2,1)}}}
  if(!globalThis.dinersBelow&&wide&&low>118){const x1=kx+W+4,y=ky+H+56,bench=(a,b)=>{a|=0;b|=0;R(g,'#0004',a,b,30,3);R(g,O,a,b-12,30,5);R(g,'#c8843c',a+1,b-11,28,3);R(g,O,a,b-6,30,5);R(g,'#e8b06a',a+1,b-5,28,3);R(g,O,a+3,b-2,3,4);R(g,O,a+24,b-2,3,4)};
   const n=Math.max(2,Math.round(x1/150));for(let i=0;i<n;i++){const a=x1*(i+.5)/n;T.push([a,y,i%2]);if(i<n-1){const m=x1*(i+1)/n;bench(m-15,y-2);later.push([m+24,y])}}}
  if(top){pave(0,ky-14,w,16)}
  for(let i=0;i<w*h/500;i++)R(g,q()<.6?'#e89ad0':'#ffd0f0',q()*w,q()*h,2,1);
  T.sort((a,b)=>a[1]-b[1]).forEach(a=>litTree(R,g,a[0],a[1],a[2]));
  if(ky>8){const y=top?ky-11:ky+12,n=Math.max(3,Math.floor(w/92)),e=wide?w-70:w;paper(R,g,w,ky>70?ky-70:1);if(ky>100)paper(R,g,w,ky-94);for(let i=0;i<n;i++)stall(R,g,e*(i+.5)/n-23,y,i)}
  alley.sort((a,b)=>a[0]-b[0]).forEach(a=>a[1]());for(const[a,b]of later)lamp(R,g,a,b);if(!wide&&edge!=null)lamp(R,g,ox0(w),edge-4)},
 ambient(R,g,w,h,kx,ky,W,H,now){const wide=kx>44,low=h-ky-H,ripple=(x,y,a,b,n)=>{if(a>8&&b>4)for(let i=0;i<n;i++)wash(R,g,'#ffd8f4',x+(i*43+now/130)%(a-5),y+(i*17)%b+Math.sin(now/700+i),5,1,.6)};
  if(ky>34)for(let i=0;i<(w>330?5:3);i++){const r=i%2,x=(now/(42+i*7)+i*97)%(w+40)-20;POCHA.walk?.(g,r?w-x:x,ky-1-r*2,r?1:2,(i*3+2)%8,Math.floor(now/150)+i)}
  const edge=frontAt(h,ky,H,74);if(edge!=null){ripple(0,edge+5,w,h-edge-8,16);const B=h-edge,n=Math.max(4,Math.floor(w/58));
   /* koi, seen from above, each keeping to its own depth */
   for(let i=0;i<n;i++){const r=i%2,L=w+40,s=(now/(58+i%4*14)+i*L/n)%L-20,x=Math.round(r?w-s:s),y=Math.round(edge+10+(i*(B-20)/n)+Math.sin(now/900+i*2)*2),c=[['#ff7a3a','#ffffff'],['#ffffff','#ff5a3a'],['#ffb03a','#fff0c0'],['#f4f0ea','#2a2a34']][i%4],d=r?-1:1,f=Math.floor(now/170+i)%2;const p=(k,a,b,ww,hh)=>R(g,k,d>0?x+a:x-a-ww,y+b,ww,hh);
    p('#0d2c48',-8,6,19,2);p('#1a1430',-8,0,18,6);p('#1a1430',-6,-1,14,8);p('#1a1430',10,1,2,4);p(c[0],-7,1,16,4);p(c[0],-5,0,12,6);p(c[0],9,2,2,2);p(c[1],-4,0,4,4);p(c[1],3,1,4,4);p(c[0],-1,2,3,2);p('#1a1430',8,1,1,1);p('#1a1430',8,4,1,1);
    p('#1a1430',-13,f?-1:2,6,4);p(c[0],-12,f?0:3,5,2);p(c[0],-10,2,3,2);p(c[1],1,-2,3,1);p(c[1],1,7,3,1);p('#ffffff',-3,1,7,1)}
   if(edge>0)for(let i=0;i<3;i++){const u=(now/2600+i/3)%1,x=(i*131+60)%w,y=edge+8+(i*19)%Math.max(4,B-14);g.globalAlpha=.4*(1-u);R(g,'#cfe4ff',x-u*9,y,u*18,1);R(g,'#cfe4ff',x-u*6,y-2,u*12,1);R(g,'#cfe4ff',x-u*6,y+2,u*12,1);g.globalAlpha=1}}
  if(wide){if(edge!=null)redBridge(R,g,kx+W+1,edge-5,28,h);
   /* people come along the street, turn down the path and cross the bridge */
   for(let i=0;i<2;i++){const X=kx+W+(i?9:19),a=ky>34?w+16-X:0,v=ky>34?ky-1:-14,L=a+h+24-v;let t=(now/46+i*L/2)%L;if(i)t=L-t;const s=Math.floor(now/150)+i;if(t<a)POCHA.walk?.(g,w+16-t,v,i?2:1,i*3+2,s);else POCHA.walk?.(g,X,v+t-a,i?3:0,i*3+2,s)}}
  for(let i=0;i<60;i++){const s=.6+(i%5)*.16,x=(i*71+now/34*s+Math.sin(now/700+i)*7)%(w+10)-5,y=(i*43+now/26*s)%(h+10)-5;R(g,i%3?'#ffb8e4':'#fff0fb',x,y,(i+Math.floor(now/260))%3?2:1,i%4?1:2)}}});
const ox0=w=>w*.045;
/* a wooden bridge with red rails, running down the picture from y0 to y1 */
const redBridge=(R,g,x,y0,w,y1)=>{x|=0;y0|=0;const O='#2a1420',n=y1-y0;R(g,'#0a1c3066',x+w,y0+7,5,n);R(g,O,x,y0,w,n+1);
 for(let y=0;y<n;y+=5){R(g,y%10?'#b9793f':'#c88a4c',x+3,y0+y,w-6,4);R(g,'#e6ae6c',x+3,y0+y,w-6,1);R(g,'#8a5228',x+3,y0+y+4,w-6,1)}
 for(const a of[x,x+w-4]){R(g,O,a-1,y0,6,n+1);R(g,'#c8382c',a,y0,4,n);R(g,'#ff7a5a',a,y0,1,n);for(let y=0;y<n;y+=16){R(g,O,a-2,y0+y-5,8,9);R(g,'#e2503a',a-1,y0+y-4,6,7);R(g,'#ffd070',a-1,y0+y-4,6,2)}}};
BLOSSOM.pad=(R,g,x,y)=>{R(g,O,x-27,y-13,55,23);R(g,'#4c3a34',x-26,y-12,53,21);for(let i=0;i<4;i++)R(g,'#5e4a40',x-26,y-11+i*5,53,3)};
BLOSSOM.chairs=(R,g,x,y)=>{for(const a of[x-23,x+13]){R(g,'#0004',a,y+2,11,2);R(g,O,a+1,y-3,2,7);R(g,O,a+8,y-3,2,7);R(g,'#c8803c',a+1,y-2,1,5);R(g,'#c8803c',a+9,y-2,1,5);R(g,O,a,y-7,11,5);R(g,'#d8904a',a+1,y-6,9,3);R(g,'#f4bc74',a+1,y-6,9,1)}};
BLOSSOM.top=(R,g,x,y,i)=>{const c=TCLOTH(i);R(g,'#0004',x-10,y+3,21,3);R(g,O,x-11,y-11,23,15);R(g,'#2e2a34',x-9,y-3,19,6);for(let i=0;i<6;i++)R(g,'#46424e',x-9+i*3,y-3,1,6);R(g,c[0],x-10,y-10,21,6);R(g,c[2],x-10,y-10,21,1);R(g,c[1],x-10,y-4,21,1);R(g,O,x+5,y-15,4,6);R(g,'#c8302a',x+6,y-14,2,4);R(g,O,x-9,y-14,6,5);R(g,'#e8743a',x-8,y-13,4,3);R(g,'#fff0dc',x-8,y-13,4,1)};
BLOSSOM.server={s:['#f7d0ae','#dba684'],h:['#2a2226','#161014','#564a50'],f:'ballcap',hat:['#fff6e8','#d8302a','#ffffff'],top:['#2a2a34','#18181f'],apron:'#f0601c'}}

const KITCHENS={
filipino:{n:'Filipino',place:'Thatched hall with a painted court floor',tree:'palm',land:['#8fcf5a','#7dbd48','#a6dd70'],
 floor:['#3f9cab','#3a94a4','#2f8494','court'],wall:['#e0b45e','#c8963e','#8a5a2a'],wood:['#a8743c','#e0b070','#f6d8a0','#c8602c','#e4843f','#24807f','#3aa3a0'],
 map:['#a#b#c#d#OO#NN#e#','f...............h','#...............#','g...............i','#....BBPPP#.....#','k...............j','V...............#','V...............#','#VV#X##DD##BB####'],
 ...FIESTA},
korean:{n:'Korean',place:'Pocha tent on a neon street',tree:'none',land:['#3a3947','#444354','#4e4d60'],
 floor:['#8f6040','#845738','#4e3020','deck'],wall:['#1f1f29','#16161d','#4a4a58'],wood:['#6d7683','#aab4c0','#dfe7ee','#a52a20','#cf3f30','#1f4a96','#2f6fd8'],
 map:['#a#b#c#d#NN#OO#e#','f...............h','#...............#','g....#BBB###....i','#....##PPP##....#','k...............j','V...............#','V...............#','#VV#X##DD##BB####'],
 ...POCHA},
japanese:{n:'Japanese',place:'Ramen bar under the night blossoms',tree:'none',land:['#2f3a58','#48608a','#334060'],
 floor:['#3c3e48','#383a44','#2c2e36','court'],wall:['#1e1a24','#18141e','#8a5a30'],wood:['#b07c44','#e8bc7c','#ffe0ac','#2e2832','#46404c'],
 map:['#a#OO#NN#b#c#d#e#','f...............h','#....#.....#....#','g....B.....B....i','#....B.....B....#','k....#.....#....j','V...............#','V...............#','#VV##PPP##DD##X##'],
 ...BLOSSOM}};

/* The Stations mode uses one kitchen shape in every cuisine: serve on the left, cook in the middle, prep on the right.
   "=" is a Pass counter, which can be reached from both sides. The only way round is along the bottom. */
/* teams of one or two get two halves instead: cook, plate and serve on the left, prep and drinks on the right */
const DUO_MAP=['#####OO#NN#a#b#c#','#.........=.....d','#.........B.....#','#...PPP...B.....e','#...###...B.....#','#.........=.....f','V.........k.....#','V...............g','#VV##X##DD#h#i#j#'];
/* Normal with two or three chefs: a kitchen in two halves, one for each cuisine. "|" is a door that only opens for empty hands, so food has to be passed or thrown.
   move: the counters that slide when the surprise comes, as [x, y, width, height, how far across, how far down] */
const SPLITS=[
 {map:['#####OO#NN#a#b#c#','#.........=.....d','#.........=.....X','#...PPP...|..B..e','#...###...=..B..#','#.........D..B..f','V.........D.....#','V.........k.....g','#VV##X#####h#i#j#'],move:[[4,3,3,2,2,0],[13,3,1,3,-1,0]]},
 {map:['#PPP#OO#NN#a#b#c#','#.........=.....d','#.........D..B..X','#..####...D..B..e','#.........=..B..#','#.........|.....f','V.........=.....#','V.........k.....g','#VV##X#####h#i#j#'],move:[[3,3,4,1,0,2],[13,2,1,3,0,2]]},
 {map:['#OO#NN#PPP#a#b#c#','#.........=.....d','#.........=..B..X','#..##.....k..B..e','#..##.....=..B..#','#.........D.....f','V.........D.....#','V.........|.....g','#VV##X#####h#i#j#'],move:[[3,3,2,2,3,0],[13,2,1,3,-1,0]]}];
const STATION_MAP=['#PPP#OO#NN#a#b#c#','#...=.....=.....d','D...=.....B.....#','D...=.....B.....e','#...=.....B.....#','#...=.....B.....f','V...=.....k.....#','V...............g','#VV####X###h#i#j#'];

/* The menu. Each block is one cuisine and one stage: five dishes from easiest to hardest, and a drink.
   ing: its ingredients, each with its own CAPITAL letter. The small letter means "prepared" (chopped, whisked and so on).
   out: cooked things, one digit each: [name, sprite, main, dark, light, what the cook is told to do].
   O and N: what goes together in the pot and the pan, and what comes out. A cooked thing can be cooked again.
   dish: [name, what goes on the plate, plate or bowl or glass, picture]. The order is the level, 1 to 5.
   No dish may hold everything another dish of its block needs, and the same goes for pots and pans.
   drink: cup, colours, picture, and act: the quick jobs that make it. */
const MENUS=[
{kit:'filipino',c:0,ing:{G:'greenmango',T:'tomato',S:'shrimppaste',Q:'quailegg',B:'batter',H:'shrimp',P:'sweetpotato',W:'wrapper',K:'pork',C:'carrot',F:'tofu',V:'vinegarsauce'},
 out:{1:['boiled quail eggs','beans','#f6ead2','#cdb48c','#ffffff','Boil the eggs'],2:['kwek-kwek','beans','#f58a2c','#b9531a','#ffc070','Fry the eggs'],3:['ukoy','mound','#e08a35','#a5561a','#f8c070','Fry the fritters'],4:['lumpia','rolls','#dc9a3a','#a9661e','#f6c868','Fry the rolls'],5:['boiled pork','mound','#d99a86','#a0604f','#f6cdbd','Boil the pork'],6:['fried tofu','block','#d99a4a','#a0621f','#f3d59a','Fry the tofu'],7:['raw lumpia','rolls','#f4e0b4','#c8a468','#fff8e0','Wrap the lumpia'],8:['pork and carrot','mound','#d98a78','#9c5040','#ffc8b8','Mince the pork and carrot']},
 O:{Q:'1',k:'5'},N:{'1B':'2',HpB:'3','7':'4',f:'6'},B:{KC:'8','8W':'7'},
 dish:[['Ensaladang mangga','gtS','plate','o1,1,12,6 l2,2,10,4 g3,2,2,2 l6,1,3,2 r5,3,2,2 r9,2,2,2 d4,5,4,1 g10,4,1,1'],
  ['Kwek-kwek','2','plate','o1,1,12,6 n2,2,3,3 n6,1,3,3 n10,2,2,3 n4,4,3,2 n8,4,3,2 y3,2,1,1 y7,1,1,1 y10,2,1,1 y5,4,1,1 y9,4,1,1'],
  ['Ukoy','3','plate','o1,1,12,6 Y2,3,10,3 n3,2,8,2 y4,2,2,1 s8,2,2,2 y6,4,3,1 r9,3,1,1 t2,5,10,1'],
  ['Lumpia','4','plate','o2,1,10,6 y3,1,8,1 Y3,2,8,1 t3,3,8,1 y3,4,8,1 Y3,5,8,1 t11,1,1,5'],
  ["Tokwa't baboy",'56V','plate','o1,1,12,6 y2,2,3,2 Y2,4,3,2 p6,2,3,2 b6,4,3,1 y9,3,3,2 Y9,5,3,1 g5,2,1,1 U7,5,2,1']],
 drink:{n:'Calamansi juice',cup:'glass',c:['#e9dc62','#c0b03a','#fff8b8'],fruit:['round','#6fae3c','#3f7d2c','#b5e06a'],art:'w5,2,2,2 w7,4,2,2 g8,-1,3,3 l9,0,1,1',act:[['beat','Squeeze the calamansi','squeeze'],['beat','Stir it with ice','whisk']]}},
{kit:'filipino',c:1,ing:{K:'pork',D:'radish',H:'chicken',R:'rice',N:'ricenoodles',S:'shrimp',C:'carrot',G:'garlic',O:'oxtail',E:'eggplant',A:'peanutsauce',B:'shrimppaste',T:'tomato',Z:'tamarind',V:'vinegarsauce'},
 out:{1:['sinigang','mound','#e6dcaa','#b0a468','#fcf8dc','Simmer the sour soup'],2:['grilled chicken','drumstick','#dc8a34','#8a4316','#ffc46a','Grill the chicken'],3:['cooked rice','mound','#e9e2d0','#cfc6b0','#ffffff','Boil the rice'],4:['soaked noodles','mound','#f0e6c8','#cbb98c','#ffffff','Soak the noodles'],5:['pancit','mound','#f0d89a','#b9532a','#ffc09a','Cook the noodles in broth'],6:['adobo','mound','#6e3818','#40200c','#a86a3a','Simmer it in vinegar and soy'],7:['tender oxtail','mound','#8f5038','#5c2e20','#c08468','Simmer the oxtail'],8:['kare-kare','mound','#d08a3a','#96581e','#f2c070','Stir in the peanut sauce'],9:['pork and radish','mound','#d98a78','#9c5040','#ffc8b8','Cut the pork and radish'],0:['pork and garlic','mound','#d98a78','#9c5040','#ffc8b8','Cut the pork and garlic']},
 O:{'9T':'1',R:'3','0':'6',O:'7','7eA':'8'},N:{h:'2','4Sc':'5'},B:{N:'4',KD:'9',KG:'0'},
 dish:[['Sinigang','1','bowl','m2,1,10,3 p3,1,3,2 w7,1,2,1 w9,3,2,1 g5,3,3,1 r10,1,2,1 G7,2,2,1'],
  ['Chicken inasal and rice','23','plate','o1,1,12,6 w2,2,4,4 W3,5,4,1 Y7,2,5,4 y8,2,2,1 b8,4,1,1 b10,3,1,2 k11,1,1,1 g6,1,2,1'],
  ['Pancit bihon','5','plate','o1,1,12,6 c2,3,10,3 y3,2,7,2 W4,4,5,1 n4,2,2,1 s8,2,2,2 g6,3,2,1 n9,4,2,1 e11,2,1,2'],
  ['Adobo and rice','36','plate','o2,1,10,6 w3,2,4,4 W3,5,4,1 b7,2,4,4 t8,2,2,1 B7,5,4,1 g8,1,2,1'],
  ['Kare-kare','8B','bowl','Y2,1,10,3 y3,1,4,1 b4,2,3,1 G8,1,1,2 G10,1,1,2 u6,1,1,2 d7,3,2,1']],
 drink:{n:'Sago’t gulaman',cup:'glass',c:['#9a5426','#6a3414','#d08a4a'],art:'i5,2,2,2 B4,6,2,2 B7,6,2,2 B6,5,1,1 r8,4,2,2 w8,1,2,1',act:[['notes','Scoop in the pearls and jelly','drop'],['pour','Pour the syrup drink']]}},
{kit:'filipino',c:2,ing:{I:'ice',M:'milk',U:'ube',G:'mango',C:'cream',B:'graham',W:'wrapper',N:'banana',R:'riceballs',K:'coconut',P:'sweetpotato',A:'sugar',E:'egg',S:'stickyrice',F:'bananaleaf'},
 out:{1:['turon','rolls','#c9742a','#8a4316','#ffcf6a','Fry the banana rolls'],2:['bilo-bilo','mound','#faf4e6','#cfc2a2','#ffffff','Simmer in coconut milk'],3:['caramel','mound','#c0661e','#7e3a0e','#f0a850','Melt the sugar'],4:['leche flan','block','#f2b83e','#a8611e','#ffe07a','Steam the flan'],5:['raw turon','rolls','#f4e0b4','#c8a468','#fff8e0','Wrap the banana'],6:['mango float','block','#ffd890','#c88a40','#fff4d8','Layer it and let it chill'],7:['raw suman','rolls','#5aa04a','#2c6430','#98d47c','Wrap the rice in the leaf'],8:['suman','rolls','#4c9040','#24542a','#88c46c','Steam the suman']},
 O:{rKp:'2',e3M:'4','7':'8'},N:{'5':'1',A:'3'},B:{Wn:'5',gCB:'6',SFK:'7'},
 dish:[['Halo-halo','iMU','glass','i4,1,6,2 u5,-1,4,3 U6,-1,2,1 e4,3,6,2 r4,5,6,1 g4,6,6,1 u4,7,6,1'],
  ['Mango float','6','plate','o2,0,10,7 e3,1,8,1 c3,2,8,1 t3,3,8,1 c3,4,8,1 t3,5,8,1 n4,1,2,1 n8,1,2,1'],
  ['Turon','1','plate','o1,2,12,5 n2,3,10,1 b2,4,10,1 n2,5,10,1 y3,3,2,1 y8,5,2,1 e1,3,1,3 e12,3,1,3'],
  ['Ginataang bilo-bilo','2','bowl','f2,1,10,3 w3,1,2,2 w8,2,2,2 u6,1,2,1 U5,3,2,1 e10,1,2,1'],
  ['Leche flan','4','plate','o2,1,10,6 b3,2,8,1 y3,3,8,2 Y3,5,8,1 t1,6,12,1 c4,3,3,1'],
  ['Suman','8','plate','o1,2,12,5 G2,3,10,3 g3,3,8,1 e5,2,1,4 e8,2,1,4']],
 drink:{n:'Tsokolate',cup:'mug',c:['#7a4226','#4e2612','#b87848'],art:'b4,1,6,2 c5,1,3,1',act:[['pour','Pour the hot chocolate'],['beat','Froth it with the batirol','whisk']]}},
{kit:'korean',c:0,ing:{C:'cucumber',S:'chilisauce',F:'fishcake',K:'skewers',T:'ricecakes',N:'scallion',Q:'squid',B:'batter',Y:'soydip',R:'rice',W:'seaweed',A:'carrot',E:'egg',D:'wrapper',P:'pork',G:'spinach',H:'hamradish',Z:'kimbapset'},
 out:{1:['eomuk skewers','sticks','#e8c07a','#a8743a','#fff0c8','Simmer the skewers'],2:['tteokbokki','mound','#e0442c','#9c2214','#ff9a70','Stir in the chili sauce'],3:['pajeon','ball','#e3b04e','#a8702a','#8fc452','Fry the pancake'],4:['cooked rice','mound','#e9e2d0','#cfc6b0','#ffffff','Boil the rice'],5:['cooked fillings','mound','#f08a30','#b85212','#ffc070','Cook the fillings'],7:['fish cake skewers','sticks','#f0d49c','#b08850','#fff4d4','Put the fish cakes on skewers'],8:['oi-muchim','mound','#8cc05a','#4a7a2c','#f0a078','Salt, squeeze and toss it'],9:['raw mandu','rolls','#f4e8cc','#c8b48c','#ffffff','Shape the mandu'],0:['mandu','rolls','#fbf1dc','#cdb68e','#ffffff','Steam the mandu'],':':['gimbap','rolls','#24443a','#10241e','#4a7a64','Roll the gimbap'],';':['pork and scallion','mound','#d98a78','#9c5040','#ffc8b8','Mince the pork and scallion'],'<':['squid and scallion','mound','#f6d8cc','#c08c7c','#ffffff','Cut the squid and scallion'],'=':['filling strips','mound','#f58a2c','#b85414','#ffc070','Cut the fillings in strips']},
 B:{FK:'7',cS:'8',PN:';','D;':'9',NQ:'<',Z:'=','45':':'},O:{'7':'1',Tfn:'2',R:'4','9':'0'},N:{'<b':'3','=E':'5'},
 dish:[['Oi-muchim','8','plate','o2,1,10,6 G3,2,3,2 l4,2,1,1 G7,2,3,2 l8,2,1,1 G4,4,3,2 l5,4,1,1 G8,4,3,2 l9,4,1,1 r6,3,1,1 r10,3,1,1 r3,5,1,1'],
  ['Eomuk skewers','1','bowl','m2,1,10,3 t3,-2,1,5 t7,-3,1,6 t10,-2,1,5 c2,-1,3,1 Y2,0,3,1 c2,1,3,1 c6,-2,3,1 Y6,-1,3,1 c6,0,3,2 c9,-1,3,1 Y9,0,3,1 c9,1,3,1'],
  ['Tteokbokki','2','plate','o1,1,12,6 R2,2,10,4 r2,2,10,2 n3,2,4,1 S5,3,4,1 n8,4,3,1 c9,2,2,2 g4,4,1,1 g7,2,1,1'],
  ['Pajeon','3','plate','o1,1,12,6 y2,2,10,4 Y2,5,10,1 g3,2,6,1 G5,4,6,1 g9,3,2,1 r4,3,1,1'],
  ['Gimbap',':','plate','o1,1,12,6 k2,2,3,4 k6,2,3,4 k10,2,2,4 w3,3,1,2 w7,3,1,2 n2,3,1,1 e8,4,1,1 g6,4,1,1 w10,3,1,2 n11,3,1,1'],
  ['Mandu','0','plate','o1,2,12,5 c2,3,3,2 Y2,5,3,1 c6,3,3,2 Y6,5,3,1 c10,3,2,2 Y10,5,2,1']],
 drink:{n:'Iced maesil-cha',cup:'glass',c:['#d8b84a','#a8842a','#f6e8a0'],art:'w5,2,2,2 w7,4,2,2 g5,5,2,2',act:[['pour','Pour the green plum syrup'],['beat','Stir in cold water','whisk']]}},
{kit:'korean',c:1,ing:{K:'kimchi',C:'leftoverrice',E:'egg',P:'pork',T:'tofu',B:'marbeef',R:'rice',L:'lettuce',O:'onion',J:'blackbean',N:'noodles',A:'carrot'},
 out:{1:['cooked rice','mound','#e9e2d0','#cfc6b0','#ffffff','Boil the rice'],2:['kimchi rice','mound','#e8713a','#a83e1c','#ffb080','Fry the kimchi and rice'],3:['fried egg','friedegg','#ffffff','#e0dccf','#ffc93a','Fry the egg'],4:['kimchi jjigae','mound','#d8432c','#961f16','#f39a78','Simmer the stew'],5:['bulgogi','mound','#8a4430','#5a2618','#b86a48','Sear the beef'],6:['black bean sauce','mound','#4a2c22','#2a1610','#7e5242','Stir-fry the sauce'],7:['cooked noodles','mound','#f0dca0','#c9a45a','#fff3cf','Boil the noodles'],8:['kimchi, pork and tofu','mound','#e2553a','#a02c1c','#ffb088','Cut the kimchi, pork and tofu'],9:['pork and onion','mound','#d98a78','#9c5040','#ffc8b8','Dice the pork and onion'],0:['beef and carrot','mound','#8a4a34','#502418','#c08468','Cook the beef and carrot']},
 O:{R:'1','8':'4',N:'7'},N:{k:'2',E:'3',b:'5','9':'6',a:'0'},B:{KPT:'8',PO:'9'},
 dish:[['Kimchi fried rice','23','plate','o1,1,12,6 n2,2,10,4 r3,3,1,1 r10,4,1,1 R4,5,2,1 w5,1,5,3 e6,1,3,2 g3,2,1,1 k9,5,2,1'],
  ['Kimchi jjigae','4','darkbowl','r2,1,10,3 R3,3,4,1 w4,1,2,2 w8,2,2,1 p6,1,2,1 g10,1,1,1 n2,2,1,1'],
  ['Bulgogi and rice','15L','plate','o2,1,10,6 w3,2,4,4 W3,5,4,1 b7,2,4,2 B7,4,4,2 t8,3,2,1 g7,1,2,1 w9,2,1,1'],
  ['Jjajangmyeon','67','bowl','c2,1,10,3 B3,1,7,2 b4,1,2,1 y2,3,10,1 g9,0,1,2 g10,1,1,1 g8,1,1,1'],
  ['Bibimbap','130','bowl','n2,1,3,2 b5,1,2,2 g9,1,3,2 k2,3,3,1 w5,0,4,3 e6,1,2,1 r9,3,3,1']],
 drink:{n:'Boricha',cup:'mug',c:['#c07a30','#8a5018','#eab46a'],art:'m4,1,6,2 c4,1,2,1',act:[['pour','Pour the barley tea']]}},
{kit:'korean',c:2,ing:{I:'ice',A:'redbean',M:'milk',T:'beanmochi',N:'nuts',D:'ricedough',F:'flowers',O:'dough',S:'sugar',B:'batter',Y:'honeydough',G:'gingersyrup'},
 out:{1:['rice pancakes','ball','#fff6ea','#d5cbb8','#ffffff','Fry the rice pancakes'],2:['hotteok','ball','#d99a4a','#a0621f','#f2c57c','Griddle the hotteok'],3:['bungeoppang','fish','#d99a4a','#9a5c22','#f5cf8a','Bake it in the fish mold'],4:['fried cookies','flower','#c9803a','#8a4c1c','#f2c57c','Fry the cookies slowly'],5:['yakgwa','flower','#a85c22','#6e3410','#f0a850','Soak in ginger syrup'],6:['sweet bean filling','mound','#7a3a33','#4f201c','#a55a4e','Simmer the red bean filling']},
 O:{'4G':'5',A:'6'},N:{d:'1',onS:'2',b6:'3',y:'4'},
 dish:[['Patbingsu','iMT','bowl','i3,-2,8,3 w5,-3,4,1 a4,-2,5,2 B5,-1,2,1 w3,0,2,1 d9,0,2,1 I2,1,10,2'],
  ['Hwajeon','1F','plate','o1,2,12,5 c2,3,4,3 c8,3,4,3 d3,3,2,2 r9,3,2,2 e3,4,1,1 e10,4,1,1 g5,4,1,1 g11,3,1,1'],
  ['Hotteok','2','plate','o2,1,10,6 Y3,2,8,4 y4,2,5,1 b4,4,2,1 b8,4,2,1 t3,5,8,1'],
  ['Bungeoppang','3','plate','o1,1,12,6 Y2,2,8,4 y3,2,5,1 t4,4,2,1 t7,4,2,1 Y10,2,2,1 Y10,5,2,1 b10,3,1,2 o3,3,1,1'],
  ['Yakgwa','5n','plate','o1,1,12,6 b2,2,4,4 Y3,2,2,1 Y2,3,1,2 m3,3,2,2 b8,2,4,4 Y9,2,2,1 m9,3,2,2 c4,3,1,1 c10,3,1,1']],
 drink:{n:'Sikhye',cup:'bowl',c:['#f0e2c4','#c8b48a','#fffaf0'],art:'w4,1,2,1 w8,2,2,1 w6,1,1,1 Y7,1,1,1 Y5,2,1,1',act:[['pour','Ladle out the sikhye'],['notes','Top it with pine nuts','drop']]}},
{kit:'japanese',c:0,ing:{E:'edamame',S:'salt',T:'tofu',A:'seaweed',M:'miso',C:'starch',D:'kelp',W:'wrapper',P:'pork',G:'cabbage',O:'octopus',B:'batter',U:'sauce',R:'rice',F:'salmon'},
 out:{1:['boiled edamame','pod','#7cc24a','#3f7d2c','#c8f08a','Boil the edamame'],2:['miso soup','mound','#d0a868','#94703a','#f0d8a8','Stir in the miso last'],3:['fried tofu','block','#dca050','#9a5f22','#f6d79a','Fry the tofu'],4:['gyoza','rolls','#f0d9a0','#b9843c','#fff3d4','Pan-fry the gyoza'],5:['takoyaki','beans','#d99a4a','#8a4f1c','#f6cf8a','Keep turning the balls'],6:['raw gyoza','rolls','#f4e0b4','#c8a468','#fff8e0','Fold the gyoza'],7:['dashi broth','mound','#efdfa6','#bca45c','#fffbe0','Make the broth'],8:['cooked rice','mound','#e9e6dc','#cbc6b8','#ffffff','Boil the rice'],9:['onigiri','mound','#fbf8ee','#c8bea8','#24443a','Shape the rice ball'],0:['pork and cabbage','mound','#d98a78','#9c5040','#ffc8b8','Mince the pork and cabbage']},
 O:{D:'7',e:'1',tAM:'2',R:'8'},N:{tC:'3','6':'4',ob:'5'},B:{GP:'0','0W':'6','8Af':'9'},
 dish:[['Edamame','1S','plate','o1,1,12,6 g2,2,5,2 l3,2,1,1 l5,2,1,1 G2,4,4,1 g7,3,5,2 l8,3,1,1 l10,3,1,1 g5,4,4,2 l6,4,1,1 w4,1,1,1 w9,2,1,1'],
  ['Miso soup','2','redbowl','m2,2,10,2 w4,2,2,1 w8,3,2,1 k6,3,2,1 g10,2,1,1'],
  ['Agedashi tofu','37','redbowl','m2,3,10,1 y3,1,4,2 Y3,2,4,1 y8,1,3,2 Y8,2,3,1 w4,0,2,1 g9,0,1,1'],
  ['Gyoza','4','plate','o1,2,12,5 c2,3,3,2 Y2,5,3,1 c6,3,3,2 Y6,5,3,1 c10,3,2,2 Y10,5,2,1 l3,3,1,1 l7,3,1,1'],
  ['Takoyaki','5U','plate','o1,1,12,6 m2,2,3,4 m6,2,3,4 m10,2,2,4 b2,2,3,2 b6,2,3,2 b10,2,2,2 c3,3,1,1 c7,3,1,1 g4,2,1,1 g8,2,1,1 d10,3,1,1'],
  ['Onigiri','9','plate','o2,1,10,6 w4,2,6,4 w5,1,4,1 k6,4,2,2']],
 drink:{n:'Yuzu soda',cup:'glass',c:['#f6ee9a','#d0c050','#fffde0'],fruit:['round','#f7c52e','#c98a14','#fff08a'],art:'w5,3,1,1 w8,2,1,1 w6,5,1,1 w8,6,1,1 e8,-1,3,3 w9,0,1,1',act:[['beat','Squeeze the yuzu','squeeze'],['pour','Pour in the soda']]}},
{kit:'japanese',c:1,ing:{C:'cabbage',B:'batter',U:'sauce',R:'rice',F:'salmon',H:'choppedchicken',O:'onion',E:'egg',N:'noodles',P:'roastpork',K:'cutlet',A:'carrot',Y:'curryroux',D:'porkbones',G:'garlic',S:'scallion'},
 out:{1:['okonomiyaki','ball','#d99a4a','#8a5220','#c8dc80','Fry the pancake'],2:['cooked rice','mound','#e9e6dc','#cbc6b8','#ffffff','Boil the rice'],3:['chicken and egg','mound','#f2c04a','#b8782a','#fff0b0','Simmer and pour in the egg'],4:['cooked noodles','mound','#f0c552','#c98f28','#ffe796','Boil the noodles'],5:['boiled egg','friedegg','#ffffff','#e0dccf','#f5a52c','Boil the egg'],6:['katsu','loaf','#d18a36','#8a4f1c','#f2bd68','Fry the cutlet'],7:['curry','mound','#a8641e','#6e3a0c','#e0a04a','Simmer the curry'],8:['pork broth','mound','#f4e8cc','#c8b084','#fffdf2','Boil the bone broth']},
 O:{D:'8',R:'2',N:'4',E:'5',a:'7'},N:{cB:'1',HoE:'3',k:'6'},
 dish:[['Okonomiyaki','1U','plate','o1,1,12,6 m2,2,10,4 b3,2,8,3 c3,3,8,1 c5,2,1,3 c8,2,1,3 g6,4,1,1 g9,2,1,1 d4,2,1,1'],
  ['Salmon sushi','2f','plate','o0,1,14,6 w1,4,3,2 w5,4,4,2 w10,4,3,2 s1,2,3,2 s5,2,4,2 s10,2,3,2 S2,2,1,2 S7,2,1,2 S11,2,1,2'],
  ['Oyakodon','23','bowl','w2,1,10,3 y3,1,8,2 e4,1,2,1 t6,2,2,1 c8,1,2,1 g5,0,2,1 g9,1,1,1'],
  ['Ramen','458p','bowl','y2,1,10,3 Y3,3,7,1 p3,1,3,2 w7,1,3,2 n8,1,1,1 k11,0,1,3 g6,3,2,1'],
  ['Katsu curry','267','plate','o1,1,12,6 w2,2,4,4 W2,5,4,1 b6,3,6,3 y7,2,1,3 Y8,2,1,3 y9,2,1,3 Y10,2,1,3 n6,5,1,1']],
 drink:{n:'Hojicha',cup:'mug',c:['#a85a2a','#743616','#e09a60'],art:'t4,1,6,2 c4,1,2,1',act:[['pour','Pour the roasted tea']]}},
{kit:'japanese',c:2,ing:{I:'ice',S:'syrup',B:'strawberry',A:'beanpaste',M:'mochi',W:'batter',G:'agar',F:'fruit',D:'ricedough',K:'skewers',Z:'soyglaze',R:'redbean'},
 out:{1:['pancakes','ball','#c98540','#8a5220','#eeb870','Cook the two pancakes'],2:['agar jelly','block','#cfeef6','#8fc4d6','#ffffff','Stir the agar jelly'],3:['boiled dumplings','beans','#fbf6ea','#cfc2a4','#ffffff','Boil the dumplings'],4:['grilled dango','sticks','#f3dcae','#a86a2a','#fff6dc','Grill the skewers'],5:['dango skewers','sticks','#fbf6ea','#cfc2a4','#ffffff','Put the dumplings on skewers'],6:['jelly cubes','block','#cfeef6','#8fc4d6','#ffffff','Chill the jelly and cut it'],7:['strawberry daifuku','ball','#fff0f4','#d8a8b8','#ffffff','Wrap the strawberry'],8:['strawberry syrup','mound','#e8344a','#a01428','#ff96a4','Cook the strawberry syrup'],9:['sweet bean filling','mound','#7a3a33','#4f201c','#a55a4e','Cook the red bean']},
 O:{G:'2',d:'3',B:'8',R:'9'},N:{w:'1','5':'4'},B:{'3K':'5','2':'6',BAm:'7'},
 dish:[['Kakigori','i8','glass','i4,1,6,6 w4,-1,6,2 r4,-2,6,2 r5,-3,4,1 S5,-2,2,1 r7,1,2,1 r5,2,1,1'],
  ['Strawberry daifuku','7','plate','o1,1,12,6 f2,2,4,4 w3,2,2,1 d2,5,4,1 f8,2,4,4 a8,2,4,2 r9,1,2,3 g9,0,2,1 d8,5,4,1'],
  ['Dorayaki','19','plate','o2,0,10,7 y3,1,8,1 Y3,2,8,1 a3,3,8,1 Y3,4,8,1 t3,5,8,1'],
  ['Anmitsu','6fA','bowl','i2,1,10,3 I3,1,2,2 a5,1,3,2 w8,1,2,2 r10,1,1,2 n4,3,2,1 g8,0,1,1'],
  ['Mitarashi dango','4Z','plate','o1,2,12,5 c2,3,2,3 c5,3,2,3 c8,3,2,3 t2,3,2,1 t5,3,2,1 t8,3,2,1 b10,4,3,1 b2,5,1,1']],
 drink:{n:'Matcha',cup:'bowl',c:['#8fbf4a','#5c8a2a','#c8e88a'],art:'l4,1,5,1 l8,2,2,1',act:[['pour','Pour in the hot water'],['beat','Whisk it to a foam','whisk']]}}
];

/* STATION: where each thing is made. S steamer, W wrapping table, Y fryer, H charcoal grill, K mold pan, J flat griddle, M mixing bowl, C chiller. Everything else stays in the pot or the pan */
const STATION=Object.fromEntries(Object.entries({S:'leche flan,suman,mandu',W:'raw lumpia,raw turon,raw gyoza,raw suman,raw mandu,gimbap,strawberry daifuku,onigiri,dango skewers,fish cake skewers',Y:'kwek-kwek,ukoy,lumpia,turon,fried tofu,katsu,fried cookies',H:'grilled chicken,grilled dango',K:'takoyaki,bungeoppang',J:'pancakes,hotteok,rice pancakes',M:'oi-muchim,soaked noodles',C:'mango float,jelly cubes'}).flatMap(([k,v])=>v.split(',').map(n=>[n,k])));
/* A stage offers three of its five dishes: an easy one (level 1 or 2), a hard one (4 or 5) and one ranked between them. */
const SETS=[[0,1,2],[0,1,3],[0,2,4],[0,3,4],[1,2,4],[1,3,4],[2,3,4],[2,3,4]];
/* Every possible stage, in order of cuisine, course and set */
const THEMES=MENUS.flatMap((m,b)=>SETS.map((set,i)=>{
 const k=KITCHENS[m.kit],food=a=>({n:a[0],s:a[1],c:a.slice(2,5),cut:a[5]===1?'chop':a[5]||0}),pic=s=>s.split(' ').map(r=>[INK[r[0]],...r.slice(1).split(',').map(Number)]);
 /* two of the eight sets swap their middle dish for the sixth one, when a menu has one */const menu=set.map(j=>{const[n,k,base,art]=m.dish[m.dish[5]&&j===2&&(i===4||i===7)?5:j];return{c:m.c,lv:j+1,n,k,base,art:pic(art)}}),cook={O:{},N:{},B:{}};
 /* keep only the cooking these three dishes need */
 const need=k=>{for(const x of k)if(x>='0'&&x<'?')for(const q of['O','N','B'])for(const c in m[q])if(m[q][c]===x){cook[q][c]=x;need(c)}};menu.forEach(r=>need(r.k));
 return{...k,id:m.kit+m.c,kit:m.kit,cu:Math.floor(b/3),course:m.c,no:b*8+i,ing:Object.fromEntries(Object.entries(m.ing).map(([c,f])=>[c,food(FOODS[f])])),
  out:Object.fromEntries(Object.entries(m.out).map(([c,a])=>[c,{...food(a.slice(0,5)),say:a[5]}])),cook,menu,drink:{...m.drink,art:pic(m.drink.art)}}}));

/* Shared sprites. 1 main colour, 2 dark, 3 light, o outline. */
const SPRITES={
 mango:['.......oo.','....ooog..','..oo331o..','.o331111o.','.o311111o.','o3111112o.','o1111122o.','.o11222o..','..oooo....'],
 round:['....g.....','..oogGoo..','.o131111o.','o13311111o','o13111112o','o11111112o','.o111122o.','..oooooo..'],
 drumstick:['..ooooo...','.o33111o..','o3311111o.','o3111112o.','o1111122o.','.o11222o..','..ooooWo..','.....oWWo.','.....oWoWo','......o.o.'],
 sticks:['...3..3.3.','.o3oo3oo3o','.o1oo1oo1o','.o3oo3oo3o','.o1oo1oo1o','.o2oo2oo2o','..k..k..k.','..k..k..k.','..K..K..K.'],
 bottle:['....oo....','...o33o...','...o22o...','..o1111o..','..o3111o..','..owwwwo..','..owwwwo..','..o3112o..','..o1122o..','..oooooo..'],
 pod:['........o.','......oo1o','....oo131o','..oo1311o.','.o13112oo.','o13112o...','o1122o....','.oooo.....'],
 squid:['....oo....','...o31o...','..o3111o..','..o1111o..','...oxxo...','..o1111o..','.o1o11o1o.','.oo.oo.oo.'],
 octopus:['...oooo...','..o3311o..','.o331111o.','.o1x11x1o.','.o111111o.','o11o11o11o','o2oo2oo2oo','.oo.oo.oo.'],
 eggplant:['.......gg.','.....oogG.','....o31go.','...o3111o.','..o31112o.','.o311112o.','.o11122o..','..oooo....'],
 meat:['..ooooooo.','.o3333333o','o31111311o','o13331111o','o11111331o','o2111111o.','.oo2222o..','...oooo...'],
 carrot:['.......gg.','.....ggGg.','...oo1Gg..','..o1111og.','..o1211o..','.o1111o...','.o121o....','o11oo.....','ooo.......'],
 bulb:['....oo....','....o3o...','...o31o...','..o3112o..','.o311212o.','.o311212o.','.o211212o.','..oooooo..'],
 bag:['..o.oo.o..','..oo11oo..','...o22o...','..o3111o..','.o311111o.','.o122221o.','.o122221o.','.o211112o.','..oooooo..'],
 bones:['..oo...oo.','.o11o.o11o','.o111o111o','..o11111o.','...o111o..','..o11111o.','.o111o112o','..oo...oo.'],
 kelp:['..........','.oooo.ooo.','o1131o111o','o111111112','.oooooooo.','o1131o111o','o111111112','.ooo..ooo.'],
 spud:['..........','...ooooo..','.oo33111o.','o13111112o','o11111122o','.oo11122o.','...ooooo..','..........'],
 citrus:['....gg....','..oooooo..','.o131111o.','o13311111o','o13111112o','o11111112o','.o111122o.','..oooooo..'],
 root:['.......oo.','.....oo1o.','...oo311o.','..o31121o.','.o311112o.','.o11211o..','.o2112o...','..oooo....'],
 cucumber:['.......oo.','.....oo12o','...oo3112o','..o31321o.','.o313112o.','o313112o..','o11122o...','.ooooo....'],
 banana:['.......oo.','.......o2o','......o11o','.o...o311o','o3ooo311o.','o1333112o.','.o11122o..','..ooooo...'],
 egg:['...oooo...','..o3331o..','.o333111o.','.o331111o.','o33111112o','o11111112o','.o111122o.','..oooooo..'],
 friedegg:['..........','..ooooo...','.o11111oo.','o1113311o.','o1133331o.','o21133111o','.o2111122o','..ooooooo.'],
 ball:['..........','..oooooo..','.o333311o.','o33311111o','o31111112o','o11111122o','.o112222o.','..oooooo..'],
 beans:['..oo..oo..','.o31oo31o.','.o12oo12o.','..oo31oo..','.oo112ooo.','o31oo.o31o','o12o..o12o','.oo....oo.'],
 carton:['...oooo...','..o2222o..','.o222222o.','.oooooooo.','.o111111o.','.o122221o.','.o133331o.','.o111111o.','.oooooooo.'],
 flower:['...ooo....','..o111oo..','.oo131o11o','o1o111o31o','o13ooo111o','o11ogooooo','.oo.g.o11o','...gg.o31o','....g..oo.'],
 cabbage:['..oooooo..','.o113311o.','o13112311o','o11311131o','o31133113o','o11313112o','.o113122o.','..oooooo..'],
 shrimp:['...oooo...','..o1111oo.','.o132131o.','o13oo.o12o','o11o..o31o','.oo..o12o.','...oo21o..','..o22oo...','...oo.....'],
 scallion:['.2.2..2...','.12.1.12..','..1211.1..','..o1111...','...o11o...','....o13o..','....o33o..','.....o33o.','......oo..'],
 block:['..ooooooo.','.o3333331o','o33333311o','o11111121o','o11111121o','o1111112o.','ooooooooo.'],
 sheet:['.oooooooo.','.o111121o.','.o121111o.','.o111131o.','.o211111o.','.o111211o.','.o131111o.','.oooooooo.'],
 fish:['..oooo..oo','.o1111oo1o','o12111111o','o1o12111o.','o11112111o','.o3333oo1o','..oooo..oo'],
 berry:['...gggg...','..gGggGg..','.o1g11g1o.','.o131113o.','.o111311o.','..o1311o..','..o2112o..','...oooo...'],
 loaf:['.oooooooo.','o33333333o','o31313131o','o11111111o','o12222221o','.oooooooo.'],
 bundle:['.3.1.3.1..','.31313131.','..313131..','..oRRRRo..','..313131..','..131313..','.31313131.','.1.3.1.3..'],
 tub:['.oooooooo.','.o333333o.','oooooooooo','.o111111o.','.o122221o.','..o1111o..','..oooooo..'],
 chopped:['..oo..oo..','.o31oo13o.','.o11oo11o.','..oo1oo...','..o131o.oo','.oo21oo12o','..oooo.ooo'],
 mound:['...oooo...','..o3333o..','.o331133o.','o33111113o','o11112112o','.oooooooo.'],
 rolls:['..oooooo..','.o333311o.','.ooooooooo','.o3333311o','.o1111122o','..ooooooo.'],
 burnt:['...ooo....','..oxXxoo..','.oxxxxXxo.','oxXxxxxxxo','oxxxXxxxxo','.oooooooo.']
};
