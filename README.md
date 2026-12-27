# Hexhold

Build a site called "Hexhold". It is a finished, already-tested browser board game. Your job is ONLY to host these files exactly as given. Do NOT redesign, refactor, reformat, convert to TypeScript/React, "improve", or shorten any of the provided code. Do not enable Lovable Cloud, do not create database tables, do not add auth. Do exactly the 6 steps below and nothing else.

STEP 1. Create the file `public/hexhold/game.js` with EXACTLY the content of the block labelled GAME_JS below (byte for byte, 203 lines, minified JavaScript, no trailing newline needed). It must stay a plain classic script in /public, not bundled.

STEP 2. Create the file `public/hexhold/game.css` with EXACTLY the content of the block labelled GAME_CSS below.

STEP 3. Create `src/hexnet.ts` with EXACTLY the content of the block labelled HEXNET_TS below, and make sure `@supabase/supabase-js` is in package.json dependencies (add it if missing). This file must NOT import from `@/integrations/supabase/client`. It reads env vars that may not exist yet; that is intended, do not "fix" it.

STEP 4. In `src/main.tsx` add the line `import "./hexnet";` near the top.

STEP 5. Replace the index page component (`src/pages/Index.tsx`) so that it renders nothing: `const Index = () => null; export default Index;`. Remove any placeholder/welcome content.

STEP 6. Edit `index.html`:
- set `<title>Hexhold</title>` and meta description "Hexhold: an online hex-island settlement and trading board game for 2 to 4 players." (also og:title / og:description)
- in `<head>` add:
  `<link rel="preconnect" href="https://fonts.googleapis.com">`
  `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=Figtree:wght@400;500;600;700&display=swap">`
  `<link rel="stylesheet" href="/hexhold/game.css">`
- in `<body>`, immediately AFTER the `<div id="root"></div>` element, add exactly:
  `<div class="wrap"><div class="top"><h1>Hexhold</h1><div class="room" id="roomBar"></div></div><div id="view"></div></div><div id="toast" hidden></div>`
- at the very end of `<body>` (after the existing module script) add: `<script src="/hexhold/game.js" defer></script>`

When done, run these shell commands in the project sandbox and paste their raw output in your reply (if you cannot run shell commands, say so):
`node --check public/hexhold/game.js && echo SYNTAX_OK`
`sha256sum public/hexhold/game.js public/hexhold/game.css`
`wc -c public/hexhold/game.js public/hexhold/game.css`
`for f in public/hexhold/game.js public/hexhold/game.css; do while IFS= read -r l || [ -n "$l" ]; do printf '%s' "$l" | md5sum | cut -c1-4; done < "$f" | paste -sd' '; done`

===== GAME_JS (public/hexhold/game.js) =====
~~~~
const RES=["wood","brick","sheep","wheat","ore"],COST={road:{wood:1,brick:1},settle:{wood:1,brick:1,sheep:1,wheat:1},city:{wheat:2,ore:3},dev:{sheep:1,wheat:1,ore:1}},DEV_NAME={K:"Knight",
V:"Victory point",R:"Road building",P:"Year of plenty",M:"Monopoly"
},KEYS=["meta","board","p0","p1","p2","p3","pc","t","dk","aw","tr","lg"],hd=(e,t)=>Math.max(Math.abs(e),Math.abs(t),Math.abs(e+t)),SHAPES={classic:{name:"Classic island",
blurb:"19 tiles. The standard game.",ports:9,deserts:1,in:(e,t)=>hd(e,t)<=2},grand:{name:"Grand island",blurb:"37 tiles. Lots of room, longer game.",ports:11,deserts:2,in:(e,t)=>hd(e,t)<=3},crater:{
name:"Crater lake",blurb:"30 tiles in a ring around a lake.",ports:10,deserts:1,hole:220,in:(e,t)=>hd(e,t)<=3&&hd(e,t)>=2},narrows:{name:"The Narrows",
blurb:"19 tiles in a long strip. Crowded and cutthroat.",ports:9,deserts:1,in:(e,t)=>-1===t&&e>=-2&&e<=3||0===t&&e>=-3&&e<=3||1===t&&e>=-3&&e<=2}},GEO={};function geoFor(e){
if(SHAPES[e]||(e="classic"),GEO[e])return GEO[e];const t=SHAPES[e],a=[],o=[],n=[],s={},r={};for(let e=-3;e<=3;e++)for(let l=-4;l<=4;l++){if(!t.in(l,e))continue
;const i=60*Math.sqrt(3)*(l+e/2),d=90*e,c=a.length,u={x:i,y:d,v:[],e:[]};for(let e=0;e<6;e++){const t=Math.PI/180*(60*e-90),a=i+60*Math.cos(t),n=d+60*Math.sin(t),r=Math.round(a)+","+Math.round(n)
;r in s||(s[r]=o.length,o.push({x:a,y:n,hex:[],adj:[],edges:[]})),u.v.push(s[r]),o[s[r]].hex.push(c)}for(let e=0;e<6;e++){const t=u.v[e],a=u.v[(e+1)%6],s=Math.min(t,a)+"-"+Math.max(t,a)
;s in r||(r[s]=n.length,n.push({a:t,b:a,hex:[]}),o[t].adj.push(a),o[a].adj.push(t),o[t].edges.push(r[s]),o[a].edges.push(r[s])),u.e.push(r[s]),n[r[s]].hex.push(c)}a.push(u)}
const l=e=>[(o[n[e].a].x+o[n[e].b].x)/2,(o[n[e].a].y+o[n[e].b].y)/2],i=n.map((e,t)=>t).filter(e=>1===n[e].hex.length&&Math.hypot(l(e)[0],l(e)[1])>(t.hole||0)).sort((e,t)=>Math.atan2(l(e)[1],l(e)[0])-Math.atan2(l(t)[1],l(t)[0])),d=[],c=new Set
;for(let e=0;e<t.ports;e++){let a=Math.round(e*i.length/t.ports);for(let e=0;e<i.length;e++,a++){const e=i[a%i.length];if(!c.has(n[e].a)&&!c.has(n[e].b)){d.push(e),c.add(n[e].a),c.add(n[e].b);break}}}
const u=a.map(()=>[]);n.forEach(e=>{2===e.hex.length&&(u[e.hex[0]].push(e.hex[1]),u[e.hex[1]].push(e.hex[0]))})
;const h=o.map(e=>e.x),p=o.map(e=>e.y),v=[Math.min.apply(null,h)-54,Math.min.apply(null,p)-54,Math.max.apply(null,h)-Math.min.apply(null,h)+108,Math.max.apply(null,p)-Math.min.apply(null,p)+108].map(e=>Math.round(e))
;return GEO[e]={shape:e,def:t,hex:a,V:o,E:n,portEdges:d,hexAdj:u,mid:l,vb:v}}let G=geoFor("classic");function useShape(e){return G=geoFor(e),G}function shuffle(e){for(let t=e.length-1;t>0;t--){
const a=Math.floor(Math.random()*(t+1));[e[t],e[a]]=[e[a],e[t]]}return e}function hand0(){return{wood:0,brick:0,sheep:0,wheat:0,ore:0}}function P(e,t){return e["p"+t]}function total(e){
return RES.reduce((t,a)=>t+(e[a]||0),0)}function has(e,t){return RES.every(a=>e[a]>=(t[a]||0))}function pay(e,t,a){RES.forEach(o=>{e[o]+=(a||-1)*(t[o]||0)})}function bank(e){const t={}
;return RES.forEach(a=>{t[a]=19;for(let o=0;o<e.meta.n;o++)t[a]-=P(e,o).hand[a]}),t}function newPlayer(e,t,a){return{uid:e,name:t,color:a,hand:hand0(),dev:[],newDev:[],knights:0,ans:null,disc:0,
playedDev:!1}}function newBoard(e){useShape(e);const t=G.def,a=G.hex.length-t.deserts,o={wood:4,sheep:4,wheat:4,brick:3,ore:3},n=["wood","sheep","wheat","brick","ore"],s={};let r=0;n.forEach(e=>{
s[e]=Math.floor(a*o[e]/18),r+=s[e]});for(let e=0;r<a;e++,r++)s[n[e%5]]++;let l=Array(t.deserts).fill("desert");n.forEach(e=>{l=l.concat(Array(s[e]).fill(e))}),shuffle(l)
;const i=[5,2,6,3,8,10,9,12,11,4,8,10,9,4,5,6,3,11];let d;for(let e=0;e<4e3;e++){const e=shuffle(Array.from({length:a},(e,t)=>i[t%18]));d=l.map(t=>({res:t,num:"desert"===t?0:e.pop()}))
;const t=e=>6===d[e].num||8===d[e].num;if(!d.some((e,a)=>t(a)&&G.hexAdj[a].some(t)))break}const c=shuffle(["wood","brick","sheep","wheat","ore"].concat(Array(t.ports-5).fill("any")));return{
shape:G.shape,hex:d,ports:G.portEdges.map((e,t)=>({e:e,type:c[t]}))}}function startGame(e){let t=0;for(;e["p"+t];)t++
;"lobby"===e.meta.status&&e.board||(e.board=newBoard(e.board?e.board.shape:"classic")),useShape(e.board.shape),e.meta.n=t,e.meta.status="play";for(let a=0;a<t;a++){const t=P(e,a)
;Object.assign(t,newPlayer(t.uid,t.name,t.color))}return e.pc={v:{},e:{}},e.dk=shuffle([].concat(Array(14).fill("K"),Array(5).fill("V"),["R","R","P","P","M","M"])),e.aw={army:null,road:null},
e.tr=null,e.t={cur:0,phase:"setupS",setup:0,dice:null,robber:e.board.hex.findIndex(e=>"desert"===e.res),free:0,winner:null,lastSet:null,back:"main",cands:[]},
e.lg=["Game started. Place your first settlements."],e}function countV(e,t,a){let o=0;for(const n in e.pc.v)e.pc.v[n][0]===t&&e.pc.v[n][1]===a&&o++;return o}function countE(e,t){let a=0
;for(const o in e.pc.e)e.pc.e[o]===t&&a++;return a}function canSettle(e,t,a,o){return!e.pc.v[a]&&!G.V[a].adj.some(t=>e.pc.v[t])&&(o||G.V[a].edges.some(a=>e.pc.e[a]===t))}function roadOK(e,t,a){
if(null!=e.pc.e[a])return!1;const o=G.E[a];return[o.a,o.b].some(o=>{const n=e.pc.v[o];return n?n[0]===t:G.V[o].edges.some(o=>o!==a&&e.pc.e[o]===t)})}function roadLen(e,t){let a=0
;const o=new Set,n=new Set;for(const a in e.pc.e)e.pc.e[a]===t&&(n.add(G.E[a].a),n.add(G.E[a].b));function s(n,r){r>a&&(a=r);for(const l of G.V[n].edges){if(e.pc.e[l]!==t||o.has(l))continue
;const i=G.E[l].a===n?G.E[l].b:G.E[l].a,d=e.pc.v[i];o.add(l),d&&d[0]!==t?r+1>a&&(a=r+1):s(i,r+1),o.delete(l)}}return n.forEach(e=>s(e,0)),a}function updateRoadAward(e){const t=[]
;for(let a=0;a<e.meta.n;a++)t.push(roadLen(e,a));const a=Math.max.apply(null,t),o=e.aw.road;let n;if(a<5)n=null;else if(null!=o&&t[o]===a)n=o;else{const e=t.map((e,t)=>e===a?t:-1).filter(e=>e>=0)
;n=1===e.length?e[0]:null}n!==o&&(e.aw.road=n,null!=n&&log(e,P(e,n).name+" takes Longest Road."))}function updateArmy(e,t){const a=P(e,t).knights,o=e.aw.army
;a>=3&&o!==t&&(null==o||a>P(e,o).knights)&&(e.aw.army=t,log(e,P(e,t).name+" takes Largest Army."))}function vp(e,t,a){let o=countV(e,t,1)+2*countV(e,t,2);if(e.aw.army===t&&(o+=2),
e.aw.road===t&&(o+=2),a){const a=P(e,t);o+=a.dev.concat(a.newDev).filter(e=>"V"===e).length}return o}function ratio(e,t,a){let o=4;return e.board.ports.forEach(n=>{const s=G.E[n.e]
;[s.a,s.b].some(a=>e.pc.v[a]&&e.pc.v[a][0]===t)&&("any"===n.type?o=Math.min(o,3):n.type===a&&(o=2))}),o}function log(e,t){e.lg.push(t),e.lg.length>40&&e.lg.shift()}function setupOrder(e){const t=[]
;for(let a=0;a<e;a++)t.push(a);return t.concat(t.slice().reverse())}function produce(e,t){const a=e.meta.n,o=[];for(let e=0;e<a;e++)o.push(hand0());e.board.hex.forEach((a,n)=>{
a.num===t&&n!==e.t.robber&&G.hex[n].v.forEach(t=>{const n=e.pc.v[t];n&&(o[n[0]][a.res]+=n[1])})});const n=bank(e);RES.forEach(t=>{const a=o.map((e,a)=>e[t]>0?a:-1).filter(e=>e>=0)
;a.reduce((e,a)=>e+o[a][t],0)<=n[t]?a.forEach(a=>{P(e,a).hand[t]+=o[a][t]}):1===a.length&&(P(e,a[0]).hand[t]+=n[t])})}function afterRobber(e){const t=e.t,a=t.cur,o=new Set
;G.hex[t.robber].v.forEach(t=>{const n=e.pc.v[t];n&&n[0]!==a&&total(P(e,n[0]).hand)>0&&o.add(n[0])}),t.cands=Array.from(o),
0===t.cands.length?t.phase=t.back:1===t.cands.length?steal(e,t.cands[0]):t.phase="steal"}function steal(e,t){const a=e.t,o=P(e,t),n=[];RES.forEach(e=>{for(let t=0;t<o.hand[e];t++)n.push(e)})
;const s=n[Math.floor(Math.random()*n.length)];o.hand[s]--,P(e,a.cur).hand[s]++,log(e,P(e,a.cur).name+" steals a card from "+o.name+"."),a.cands=[],a.phase=a.back}function act(e,t,a){
if(!e.meta||"play"!==e.meta.status)return"The game is not running.";useShape(e.board&&e.board.shape);const o=e.t,n=o.cur,s=P(e,t),r=e.meta.n;if("over"===o.phase)return"The game is over."
;if(!s)return"You are not seated in this game.";const l=function(){if("discard"===a.k){if("discard"!==o.phase||!s.disc)return"Nothing to discard.";const e=a.cards||{}
;return RES.some(t=>(e[t]||0)<0)||total(e)!==s.disc?"Pick exactly "+s.disc+" cards to discard.":has(s.hand,e)?(pay(s.hand,e),s.disc=0,null):"You don't have those cards."}
if("answer"===a.k)return e.tr&&t!==n?a.yes&&!has(s.hand,e.tr.get)?"You don't have those cards.":(s.ans=a.yes?"yes":"no",null):"There is no offer to answer.";if(t!==n)return"It isn't your turn."
;switch(a.k){case"settle":{const n=a.v;return"setupS"===o.phase?canSettle(e,t,n,!0)?(e.pc.v[n]=[t,1],o.lastSet=n,o.setup>=r&&G.V[n].hex.forEach(t=>{const a=e.board.hex[t].res;"desert"!==a&&s.hand[a]++
}),
o.phase="setupR",null):"You can't build there.":"main"!==o.phase?"You can't build right now.":countV(e,t,1)>=5?"You have no settlements left. Upgrade one to a city first.":has(s.hand,COST.settle)?canSettle(e,t,n,!1)?(pay(s.hand,COST.settle),
e.pc.v[n]=[t,1],log(e,s.name+" builds a settlement."),updateRoadAward(e),null):"You can't build there.":"A settlement costs wood, brick, sheep and wheat."}case"road":{const n=a.e
;return"setupR"===o.phase?null!=e.pc.e[n]||G.E[n].a!==o.lastSet&&G.E[n].b!==o.lastSet?"Place the road next to your new settlement.":(e.pc.e[n]=t,o.setup++,o.setup>=2*r?(o.cur=0,o.phase="roll",
log(e,"Setup done. "+P(e,0).name+" rolls first.")):(o.cur=setupOrder(r)[o.setup],o.phase="setupS"),null):"freeRoad"===o.phase?roadOK(e,t,n)?(e.pc.e[n]=t,o.free--,
(o.free<=0||countE(e,t)>=15)&&(o.free=0,
o.phase="main"),updateRoadAward(e),null):"You can't build a road there.":"main"!==o.phase?"You can't build right now.":countE(e,t)>=15?"You have no roads left.":has(s.hand,COST.road)?roadOK(e,t,n)?(pay(s.hand,COST.road),
e.pc.e[n]=t,updateRoadAward(e),null):"You can't build a road there.":"A road costs wood and brick."}case"city":{if("main"!==o.phase)return"You can't build right now.";const n=e.pc.v[a.v]
;return n&&n[0]===t&&1===n[1]?countV(e,t,2)>=4?"You have no cities left.":has(s.hand,COST.city)?(pay(s.hand,COST.city),e.pc.v[a.v]=[t,2],log(e,s.name+" builds a city."),
null):"A city costs 2 wheat and 3 ore.":"Pick one of your settlements."}case"roll":{if("roll"!==o.phase)return"You already rolled."
;const t=[1+Math.floor(6*Math.random()),1+Math.floor(6*Math.random())],a=t[0]+t[1];if(o.dice=t,log(e,s.name+" rolls "+a+"."),7===a){let t=!1;for(let a=0;a<r;a++){const o=total(P(e,a).hand)
;P(e,a).disc=o>7?Math.floor(o/2):0,P(e,a).disc&&(t=!0)}o.back="main",o.phase=t?"discard":"robber"}else produce(e,a),o.phase="main";return null}case"discDone":if("discard"!==o.phase)return null
;for(let t=0;t<r;t++)if(P(e,t).disc)return"Still waiting for discards.";return o.phase="robber",null;case"robber":
return"robber"!==o.phase?"You can't move the robber now.":a.h!==o.robber&&G.hex[a.h]?(o.robber=a.h,afterRobber(e),null):"Move the robber to a different tile.";case"steal":
return"steal"!==o.phase||o.cands.indexOf(a.from)<0?"You can't steal from that player.":(steal(e,a.from),null);case"buyDev":
return"main"!==o.phase?"You can't buy a card right now.":e.dk.length?has(s.hand,COST.dev)?(pay(s.hand,COST.dev),s.newDev.push(e.dk.pop()),log(e,s.name+" buys a development card."),
null):"A development card costs sheep, wheat and ore.":"The development deck is empty.";case"playDev":{const n=a.card,l=s.dev.indexOf(n);if("V"===n)return"Victory point cards count automatically."
;if(l<0)return"You can't play that card yet.";if(s.playedDev)return"You can play one development card per turn.";if("K"===n){if("roll"!==o.phase&&"main"!==o.phase)return"You can't play that now."
}else if("main"!==o.phase)return"Roll the dice first.";if("R"===n){const a=Math.min(2,15-countE(e,t));if(a<=0)return"You have no roads left.";o.free=a,o.phase="freeRoad"}else if("P"===n){
const t=bank(e),o=a.res||[];if(2!==o.length||o.some(e=>RES.indexOf(e)<0))return"Pick two resources.";const n=hand0();if(o.forEach(e=>n[e]++),!has(t,n))return"The bank is out of that resource."
;pay(s.hand,n,1)}else if("M"===n){if(RES.indexOf(a.res)<0)return"Pick a resource.";let o=0;for(let n=0;n<r;n++)n!==t&&(o+=P(e,n).hand[a.res],P(e,n).hand[a.res]=0);s.hand[a.res]+=o,
log(e,s.name+" takes all the "+a.res+" ("+o+").")}else"K"===n&&(s.knights++,o.back=o.phase,o.phase="robber",updateArmy(e,t));return s.dev.splice(l,1),s.playedDev=!0,
"M"!==n&&log(e,s.name+" plays "+DEV_NAME[n]+"."),null}case"bank":{if("main"!==o.phase)return"Roll the dice first."
;if(RES.indexOf(a.give)<0||RES.indexOf(a.get)<0||a.give===a.get)return"Pick two different resources.";const n=ratio(e,t,a.give)
;return s.hand[a.give]<n?"You need "+n+" "+a.give+" for that trade.":bank(e)[a.get]<1?"The bank is out of "+a.get+".":(s.hand[a.give]-=n,s.hand[a.get]++,
log(e,s.name+" trades "+n+" "+a.give+" for 1 "+a.get+" with the bank."),null)}case"offer":{if("main"!==o.phase)return"Roll the dice first.";const t=hand0(),n=hand0();if(RES.forEach(e=>{
t[e]=Math.max(0,0|(a.give||{})[e]),n[e]=Math.max(0,0|(a.get||{})[e])}),!total(t)||!total(n))return"Choose what you give and what you want.";if(!has(s.hand,t))return"You don't have those cards.";e.tr={
give:t,get:n};for(let t=0;t<r;t++)P(e,t).ans=null;return null}case"accept":{const o=P(e,a.with)
;return e.tr&&o&&a.with!==t&&"yes"===o.ans?has(s.hand,e.tr.give)&&has(o.hand,e.tr.get)?(pay(s.hand,e.tr.give),pay(o.hand,e.tr.give,1),pay(o.hand,e.tr.get),pay(s.hand,e.tr.get,1),e.tr=null,
log(e,s.name+" trades with "+o.name+"."),null):"Someone no longer has the cards for this trade.":"That player has not accepted."}case"cancelTrade":return e.tr=null,null;case"skipFree":
return"freeRoad"!==o.phase||(o.free=0,o.phase="main"),null;case"end":return"main"!==o.phase?"roll"===o.phase?"Roll the dice first.":"Finish your current action first.":(s.dev=s.dev.concat(s.newDev),
s.newDev=[],s.playedDev=!1,e.tr=null,o.cur=(n+1)%r,o.phase="roll",o.dice=null,null)}return"Unknown action."}();return l||(o.setup>=2*r&&"over"!==o.phase&&vp(e,n,!0)>=10&&(o.phase="over",o.winner=n,
e.tr=null,log(e,P(e,n).name+" wins with "+vp(e,n,!0)+" points!")),null)}"undefined"!=typeof module&&(module.exports={get G(){return G},newBoard:newBoard,SHAPES:SHAPES,useShape:useShape,RES:RES,
COST:COST,P:P,act:act,startGame:startGame,newPlayer:newPlayer,bank:bank,total:total,canSettle:canSettle,roadOK:roadOK,vp:vp,roadLen:roadLen,countE:countE,countV:countV,hand0:hand0,has:has,ratio:ratio
});const $=e=>document.querySelector(e),esc=e=>String(e).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[e])),sleep=e=>new Promise(t=>setTimeout(t,e)),lsGet=e=>{
try{return localStorage.getItem(e)}catch(e){return null}},lsSet=(e,t)=>{try{null==t?localStorage.removeItem(e):localStorage.setItem(e,t)}catch(e){}}
;let S=null,mode=null,mySeat=-1,Net=null,pid=null,lastRaw="",unsub=null,code=null,chain=Promise.resolve(),busyN=0,loadTimer=null,netNote="",onlineState="checking";const newSel=()=>({give:hand0(),
get:hand0(),pick:[],bg:null}),PAL=["#d7463b","#2f6fd6","#ea8a2a","#8c52cc","#14a39a","#e0559f","#8a5a33","#f1f0ea"],PAL_NAME=["Red","Blue","Orange","Purple","Teal","Pink","Brown","White"],newUi=()=>({
build:null,panel:null,sel:newSel(),revealed:-1,lname:lsGet("hexhold-name")||"",lcolor:null});let ui=newUi();const preview={board:newBoard("classic"),pc:{v:{},e:{}},t:{}};function toast(e){
const t=$("#toast");t.textContent=e,t.hidden=!1,clearTimeout(toast.tm),toast.tm=setTimeout(()=>{t.hidden=!0},3200)}function ctl(e){return"local"===mode||e>=0&&e===mySeat}function viewSeat(){
if("online"===mode)return mySeat;if("discard"===S.t.phase)for(let e=0;e<S.meta.n;e++)if(P(S,e).disc)return e;return S.t.cur}function ser(e){const t={};return KEYS.forEach(a=>{
void 0!==e[a]&&(t[a]=JSON.stringify(e[a]))}),t}function parse(e){const t={};return KEYS.forEach(a=>{if("string"==typeof e[a])try{t[a]=JSON.parse(e[a])}catch(e){}}),t}function seatOf(e){
for(let t=0;t<4;t++)if(e["p"+t]&&e["p"+t].uid===pid)return t;return-1}function fmt(e){const t=RES.filter(t=>e[t]>0).map(t=>e[t]+" "+t);return t.length?t.join(" + "):"nothing"}function enqueue(e){
busyN++,chain=chain.then(e).catch(()=>{toast("That move could not be saved. Check your connection.")}).then(async()=>{if(busyN--,0===busyN&&code)try{const e=code,t=await Net.load(e)
;0===busyN&&e===code&&t&&t.meta&&loadDoc(t)}catch(e){}})}function sync(e){if("local"===mode)return void lsSet("hexhold-local",JSON.stringify(S));const t=ser(S),a={};let o=!1
;for(const n in t)t[n]!==e[n]&&(a[n]=t[n],o=!0);if(o){const e=code;enqueue(()=>Net.update(e,a))}}function autoStep(){if(S&&"play"===S.meta.status&&"discard"===S.t.phase&&ctl(S.t.cur)){let e=0
;for(let t=0;t<S.meta.n;t++)e+=P(S,t).disc;e||act(S,S.t.cur,{k:"discDone"})}}function doAct(e,t){const a=ser(S),o=act(S,e,t);o?toast(o):(ui.build=null,ui.panel=null,ui.sel=newSel(),autoStep(),sync(a),
render())}function loadDoc(e){const t=S?S.t&&S.t.phase:null;lastRaw=JSON.stringify(e),S=parse(e),mySeat=seatOf(S),netNote="",S.board&&useShape(S.board.shape),S.t&&S.t.phase!==t&&(ui.build=null)
;const a=ser(S);if(autoStep(),S.meta&&"lobby"===S.meta.status&&mySeat>=0&&[0,1,2,3].some(e=>e<mySeat&&S["p"+e]&&S["p"+e].color===P(S,mySeat).color)){const e=P(S,mySeat)
;e.color=PAL.findIndex((t,a)=>!colorTaken(S,a)&&a!==e.color),ui.lcolor=e.color}sync(a),render()}function subscribe(){mode="online",S=null,lastRaw="",lsSet("hexhold-room",code);try{
location.hash!=="#room-"+code&&(location.hash="room-"+code)}catch(e){}clearTimeout(loadTimer),loadTimer=setTimeout(()=>{netNote="Can't reach the room yet. Still trying.",render()},1e4),
unsub=Net.subscribe(code,e=>{e&&e.meta&&(clearTimeout(loadTimer),busyN>0||JSON.stringify(e)===lastRaw||loadDoc(e))}),render()}function leave(){if(unsub)try{unsub()}catch(e){}unsub=null,S=null,
mode=null,mySeat=-1,code=null,netNote="",clearTimeout(loadTimer),ui=newUi();try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}render()}async function createRoom(){
const e="ABCDEFGHJKLMNPQRSTUVWXYZ";try{for(let t=0;t<5;t++){let t="";for(let a=0;a<4;a++)t+=e[Math.floor(24*Math.random())];if(await Net.create(t,ser({meta:{status:"lobby",host:pid,code:t},
board:newBoard("classic"),p0:null,p1:null,p2:null,p3:null})))return code=t,void subscribe()}}catch(e){}toast("Could not create the room. Try again.")}async function joinRoom(e){try{
const t=await Net.load(e);if(!t||!t.meta)return void toast("No room with the code "+e+".")}catch(e){return void toast("Could not reach that room. Try again.")}mode&&leave(),code=e,subscribe()}
function colorTaken(e,t){return[0,1,2,3].some(a=>e["p"+a]&&e["p"+a].uid!==pid&&e["p"+a].color===t)}async function sit(){const e=(ui.lname||"").trim().slice(0,16);if(!e){toast("Enter your name first.")
;const e=$("#lname");return void(e&&e.focus())}lsSet("hexhold-name",e);let t=ui.lcolor;if(null==t&&mySeat>=0&&(t=P(S,mySeat).color),
(null==t||colorTaken(S,t))&&(t=PAL.findIndex((e,t)=>!colorTaken(S,t))),ui.lcolor=t,mySeat>=0){const a=ser(S),o=P(S,mySeat);return o.name=e,o.color=t,sync(a),void render()}try{
const a=code,o=parse(await Net.load(a));if(!o.meta||"lobby"!==o.meta.status)return void toast("This game has already started.");colorTaken(o,t)&&(t=PAL.findIndex((e,t)=>!colorTaken(o,t)),ui.lcolor=t)
;for(let n=0;n<4;n++)if(!o["p"+n]&&await Net.claim(a,"p"+n,JSON.stringify(newPlayer(pid,e,t)))){const e=await Net.load(a);return void(0===busyN&&a===code&&e&&e.meta&&loadDoc(e))}
toast("All four seats are taken.")}catch(e){toast("Could not take a seat. Check your connection.")}}function boardSVG(e,t){useShape(e.board.shape);let a="";e.board.ports.forEach(e=>{
const t=G.E[e.e],o=G.hex[t.hex[0]],n=G.mid(e.e);let s=n[0]-o.x,r=n[1]-o.y;const l=Math.hypot(s,r);s/=l,r/=l;const i=n[0]+32*s,d=n[1]+32*r,c=G.V[t.a],u=G.V[t.b]
;a+=`<g class="port"><line x1="${c.x.toFixed(1)}" y1="${c.y.toFixed(1)}" x2="${i.toFixed(1)}" y2="${d.toFixed(1)}"/><line x1="${u.x.toFixed(1)}" y1="${u.y.toFixed(1)}" x2="${i.toFixed(1)}" y2="${d.toFixed(1)}"/><circle cx="${i.toFixed(1)}" cy="${d.toFixed(1)}" r="15" class="f-${e.type}"/><text x="${i.toFixed(1)}" y="${(d+3.5).toFixed(1)}">${"any"===e.type?"3:1":"2:1"}</text><title>${"any"===e.type?"Harbor: trade any 3 matching cards for 1":"Harbor: trade 2 "+e.type+" for 1"}</title></g>`
});const o=e=>e.v.map(e=>G.V[e].x.toFixed(1)+","+G.V[e].y.toFixed(1)).join(" ");G.hex.forEach((t,n)=>{const s=e.board.hex[n],r="sheep"===s.res||"wheat"===s.res||"desert"===s.res
;if(a+=`<polygon class="hx f-${s.res}" points="${o(t)}"/><text class="hl${r?" dk":""}" x="${t.x.toFixed(1)}" y="${(t.y-24).toFixed(1)}">${s.res.toUpperCase()}</text>`,s.num){
const e=6===s.num||8===s.num?" hot":""
;a+=`<circle class="tk" cx="${t.x.toFixed(1)}" cy="${(t.y+6).toFixed(1)}" r="18"/><text class="tn${e}" x="${t.x.toFixed(1)}" y="${(t.y+10).toFixed(1)}">${s.num}</text><text class="tp${e}" x="${t.x.toFixed(1)}" y="${(t.y+19).toFixed(1)}">${"•".repeat(6-Math.abs(7-s.num))}</text>`
}});for(const t in e.pc.e){
const o=G.E[t],n=G.V[o.a],s=G.V[o.b],r=.16,l=n.x+(s.x-n.x)*r,i=n.y+(s.y-n.y)*r,d=s.x+(n.x-s.x)*r,c=s.y+(n.y-s.y)*r,u=`x1="${l.toFixed(1)}" y1="${i.toFixed(1)}" x2="${d.toFixed(1)}" y2="${c.toFixed(1)}"`
;a+=`<line class="roadbg" ${u}/><line class="road s${e.pc.e[t]}" ${u}/>`}if(e.t.robber>=0){const t=G.hex[e.t.robber]
;a+=`<circle class="robber" cx="${(t.x-30).toFixed(1)}" cy="${(t.y+6).toFixed(1)}" r="10"><title>Robber</title></circle>`}for(const t in e.pc.v){const o=G.V[t],n=o.x,s=o.y,r=e.pc.v[t]
;a+=1===r[1]?`<path class="bld p${r[0]}" d="M${n-8} ${s+7}V${s-3}L${n} ${s-11}L${n+8} ${s-3}V${s+7}Z"/>`:`<path class="bld p${r[0]}" d="M${n-12} ${s+8}V${s-2}H${n-2}V${s-8}L${n+5} ${s-14}L${n+12} ${s-8}V${s+8}Z"/>`
}return t&&(t.h.forEach(e=>{a+=`<polygon class="hoth" data-do="h" data-i="${e}" points="${o(G.hex[e])}"/>`}),t.e.forEach(e=>{const t=G.V[G.E[e].a],o=G.V[G.E[e].b]
;a+=`<line class="hote" data-do="e" data-i="${e}" x1="${t.x.toFixed(1)}" y1="${t.y.toFixed(1)}" x2="${o.x.toFixed(1)}" y2="${o.y.toFixed(1)}"/>`}),t.v.forEach(e=>{
a+=`<circle class="hotv" data-do="v" data-i="${e}" cx="${G.V[e].x.toFixed(1)}" cy="${G.V[e].y.toFixed(1)}" r="11"/>`})),`<svg viewBox="${G.vb.join(" ")}" role="img" aria-label="Game board">${a}</svg>`
}function computeHot(){const e=S.t,t=e.cur,a={v:[],e:[],h:[]};if(!ctl(t)||"over"===e.phase)return a;const o=G.V.map((e,t)=>t),n=G.E.map((e,t)=>t)
;return"setupS"===e.phase?a.v=o.filter(e=>canSettle(S,t,e,!0)):"setupR"===e.phase?a.e=G.V[e.lastSet].edges.filter(e=>null==S.pc.e[e]):"freeRoad"===e.phase||"main"===e.phase&&"road"===ui.build?a.e=n.filter(e=>roadOK(S,t,e)):"robber"===e.phase?a.h=G.hex.map((e,t)=>t).filter(t=>t!==e.robber):"main"===e.phase&&"settle"===ui.build?a.v=o.filter(e=>canSettle(S,t,e,!1)):"main"===e.phase&&"city"===ui.build&&(a.v=o.filter(e=>S.pc.v[e]&&S.pc.v[e][0]===t&&1===S.pc.v[e][1])),
a}preview.t.robber=preview.board.hex.findIndex(e=>"desert"===e.res)
;const costDots=e=>'<span class="cost">'+RES.map(t=>Array(e[t]||0).fill(`<i class="dot bg-${t}" title="${t}"></i>`).join("")).join("")+"</span>";function cards(e){
return'<div class="hand">'+RES.map(t=>`<div class="rc bg-${t} ${t}"><b>${e[t]}</b><span>${t}</span></div>`).join("")+"</div>"}function stepRow(e){
return'<div class="hand">'+RES.map(t=>`<div class="rc bg-${t} ${t}"><b>${ui.sel[e][t]}</b><span>${t}</span><div class="st"><button data-do="step" data-side="${e}" data-r="${t}" data-d="-1" aria-label="Fewer ${t}">−</button><button data-do="step" data-side="${e}" data-r="${t}" data-d="1" aria-label="More ${t}">+</button></div></div>`).join("")+"</div>"
}function pickRow(e,t,a,o){
return'<div class="hand">'+RES.map(n=>`<button class="rc pick bg-${n} ${n}${o===n?" sel":""}" data-do="${e}" data-r="${n}" ${a&&a(n)?'disabled style="opacity:.35"':""}><b>${t?t(n):"+1"}</b><span>${n}</span></button>`).join("")+"</div>"
}function promptText(){const e=S.t,t=e.cur,a=P(S,t).name,o="online"===mode&&t===mySeat,n=o?"You":a;switch(e.phase){case"over":return P(S,e.winner).name+" wins the island!";case"setupS":
return n+(o?": place a settlement":" is placing a settlement")+("local"===mode?" (tap a white spot)":"");case"setupR":return n+(o?": place a road next to it":" is placing a road");case"roll":
return o?"Your turn. Roll the dice.":"local"===mode?a+", roll the dice.":a+" is about to roll.";case"discard":{const e=[]
;for(let t=0;t<S.meta.n;t++)P(S,t).disc&&e.push(P(S,t).name+" ("+P(S,t).disc+")");return"A 7! Discarding: "+e.join(", ")}case"robber":
return n+(o?": move the robber to a tile":"local"===mode?", move the robber to a tile.":" is moving the robber");case"steal":return n+(o?": choose who to steal from":" is choosing who to steal from")
;case"freeRoad":return n+(o||"local"===mode?": place "+e.free+" free road"+(e.free>1?"s":""):" is placing free roads");default:
return ui.build&&ctl(t)?"Tap a highlighted spot on the board.":o?"Your turn. Build, trade or end it.":"local"===mode?a+"'s turn. Build, trade or end it.":a+" is taking their turn."}}
function gameHTML(){const e=S.t,t=S.meta.n,a=e.cur,o=P(S,a),n=viewSeat(),s=ctl(a),r="main"===e.phase
;let l=`<div class="row" style="justify-content:space-between"><div class="row"><i class="dot b${a}"></i><h3>${"over"===e.phase?"Game over":"Turn"}</h3></div>${e.dice?`<div class="dice" aria-label="Dice: ${e.dice[0]+e.dice[1]}"><div class="die">${e.dice[0]}</div><div class="die">${e.dice[1]}</div></div>`:""}</div><div class="prompt">${esc(promptText())}</div>`
;if(netNote&&(l+=`<div class="note">${esc(netNote)}</div>`),"online"===mode&&mySeat<0&&(l+='<div class="note">You are watching this game.</div>'),
"over"===e.phase)"local"!==mode&&S.meta.host!==pid||(l+='<div class="row"><button class="btn primary" data-do="again">Play again</button></div>');else if(s&&("roll"===e.phase&&(l+='<div class="row"><button class="btn primary" data-do="roll">Roll dice</button></div>'),
"steal"===e.phase&&(l+='<div class="row">'+e.cands.map(e=>`<button class="btn" data-do="steal" data-s="${e}"><i class="dot b${e}"></i>Steal from ${esc(P(S,e).name)}</button>`).join("")+"</div>"),
"freeRoad"===e.phase&&(l+='<div class="row"><button class="btn" data-do="skipFree">Done placing</button></div>'),r)){
const e=(e,t,a,o)=>`<button class="btn${ui.build===e?" on":""}" data-do="build" data-x="${e}" ${o?"":"disabled"}>${t} ${costDots(a)}</button>`
;l+='<div class="row">'+e("road","Road",COST.road,has(o.hand,COST.road)&&countE(S,a)<15)+e("settle","Settlement",COST.settle,has(o.hand,COST.settle)&&countV(S,a,1)<5)+e("city","City",COST.city,has(o.hand,COST.city)&&countV(S,a,2)<4&&countV(S,a,1)>0)+`<button class="btn" data-do="buyDev" ${has(o.hand,COST.dev)&&S.dk.length?"":"disabled"}>Card ${costDots(COST.dev)}</button></div>`+`<div class="row"><button class="btn${"bank"===ui.panel?" on":""}" data-do="panel" data-x="bank">Trade with bank</button><button class="btn${"offer"===ui.panel?" on":""}" data-do="panel" data-x="offer">Offer a trade</button><button class="btn primary" data-do="end" style="margin-left:auto">End turn</button></div>`
}let i=""
;s&&r&&"bank"===ui.panel?i=`<div class="card"><h3>Trade with the bank</h3><div class="note">Pick what you give. The number is how many it costs you.</div>${pickRow("bankGive",e=>ratio(S,a,e),e=>o.hand[e]<ratio(S,a,e),ui.sel.bg)}`+(ui.sel.bg?`<div class="note">Pick the one card you get.</div>${pickRow("bankGet",null,e=>e===ui.sel.bg||bank(S)[e]<1)}`:"")+"</div>":s&&r&&"offer"===ui.panel?i=`<div class="card"><h3>Offer a trade</h3><div class="note">You give</div>${stepRow("give")}<div class="note">You want</div>${stepRow("get")}<div class="row"><button class="btn primary" data-do="offer">Send offer</button></div></div>`:s&&r&&"plenty"===ui.panel?i=`<div class="card"><h3>Year of plenty</h3><div class="note">Take any two cards from the bank.${ui.sel.pick.length?" Picked: "+ui.sel.pick.join(", ")+".":""}</div>${pickRow("pickP",null,e=>bank(S)[e]<1)}</div>`:s&&r&&"mono"===ui.panel&&(i=`<div class="card"><h3>Monopoly</h3><div class="note">Every other player gives you all of one resource.</div>${pickRow("pickM",()=>"All")}</div>`)
;let d="";if(S.tr){let e="";for(let o=0;o<t;o++)if(o!==a){const t=P(S,o);let a=""
;a="yes"===t.ans?'<span class="tag">accepts</span>'+(s?` <button class="btn small primary" data-do="accept" data-s="${o}">Trade</button>`:""):"no"===t.ans?'<span class="tag">declines</span>':ctl(o)?`<button class="btn small" data-do="ans" data-s="${o}" data-y="1" ${has(t.hand,S.tr.get)?"":"disabled"}>Accept</button> <button class="btn small" data-do="ans" data-s="${o}" data-y="0">Decline</button>`:'<span class="note">thinking</span>',
e+=`<div class="dev"><span class="row"><i class="dot b${o}"></i>${esc(t.name)}</span><span>${a}</span></div>`}
d=`<div class="card"><h3>Trade offer</h3><div>${esc(o.name)} gives <b>${fmt(S.tr.give)}</b> for <b>${fmt(S.tr.get)}</b>.</div><div class="devs">${e}</div>${s?'<div class="row"><button class="btn small" data-do="cancelTrade">Withdraw offer</button></div>':""}</div>`
}let c="";for(let o=0;o<t;o++){const t=P(S,o)
;c+=`<div class="pl${o===a&&"over"!==e.phase?" cur":""}"><i class="dot b${o}"></i><span class="nm">${esc(t.name)}${"online"===mode&&o===mySeat?" (you)":""}${S.aw.road===o?'<span class="tag">Longest road</span>':""}${S.aw.army===o?'<span class="tag">Largest army</span>':""}</span><span class="vp" title="Victory points">${"over"===e.phase?vp(S,o,!0):vp(S,o,!1)}</span><span class="meta">${total(t.hand)} cards · ${t.dev.length+t.newDev.length} dev · ${t.knights} knights · road ${roadLen(S,o)}</span></div>`
}let u="";if(n>=0&&"over"!==e.phase){const t=P(S,n)
;if("local"===mode&&ui.revealed!==n)u=`<div class="card"><h3>${esc(t.name)}'s hand</h3><div class="note">Pass the device to ${esc(t.name)}, then show the cards.</div><div class="row"><button class="btn primary" data-do="reveal">Show ${esc(t.name)}'s cards</button></div></div>`;else if("discard"===e.phase&&t.disc)u=`<div class="card"><h3>${esc(t.name)}: discard ${t.disc}</h3><div class="note">You hold ${fmt(t.hand)}.</div>${stepRow("give")}<div class="row"><button class="btn primary" data-do="discard" ${total(ui.sel.give)===t.disc?"":"disabled"}>Discard ${total(ui.sel.give)} of ${t.disc}</button></div></div>`;else{
const o=n===a,s=t.dev.map(e=>[e,!0]).concat(t.newDev.map(e=>[e,!1])).map(([a,n])=>{let s=""
;return"V"===a?s='<span class="tag">+1 point</span>':n?o&&!t.playedDev&&(r||"K"===a&&"roll"===e.phase)&&(s=`<button class="btn small" data-do="play" data-x="${a}">Play</button>`):s='<span class="note">next turn</span>',
`<div class="dev"><span>${DEV_NAME[a]}</span>${s}</div>`}).join("")
;u=`<div class="card"><h3>${"online"===mode?"Your hand":esc(t.name)+"'s hand"} · ${vp(S,n,!0)} points</h3>${cards(t.hand)}${s?'<div class="devs">'+s+"</div>":""}</div>`}}
const h='<div class="card"><h3>Log</h3><div class="log">'+S.lg.slice().reverse().map(e=>"<div>"+esc(e)+"</div>").join("")+"</div></div>"
;return`<div class="layout"><div class="sea">${boardSVG(S,computeHot())}</div><div class="col"><div class="card">${l}</div>${d}${i}${u}<div class="card"><h3>Players · first to 10</h3><div class="players">${c}</div></div>${h}${rulesHTML()}</div></div>`
}function rulesHTML(){
return`<details class="card"><summary>How to play</summary><ul><li>Setup: everyone places a settlement and a road, then again in reverse order. Your second settlement pays out its tiles.</li><li>On your turn roll the dice. Every tile with that number pays 1 card per settlement and 2 per city next to it.</li><li>Costs: road ${costDots(COST.road)}, settlement ${costDots(COST.settle)}, city ${costDots(COST.city)}, development card ${costDots(COST.dev)}.</li><li>Settlements need a road of yours and must be two corners away from any other building.</li><li>A 7 makes anyone holding more than 7 cards discard half. The roller moves the robber, which blocks that tile, and steals a card.</li><li>Bank trades cost 4 of a kind for 1. Harbors make that 3, or 2 for the named resource.</li><li>Longest road (5 or more) and largest army (3 or more knights) are worth 2 points each. First to 10 points on their own turn wins.</li></ul></details>`
}function shapeOptions(e){return Object.keys(SHAPES).map(t=>`<option value="${t}" ${t===e?"selected":""}>${SHAPES[t].name}</option>`).join("")}function roomHTML(){
const e=S.meta.host===pid,t=[0,1,2,3].filter(e=>S["p"+e]),a=location.origin+location.pathname+"#room-"+S.meta.code,o=mySeat>=0?P(S,mySeat):null,n=SHAPES[S.board.shape]||SHAPES.classic
;let s=null!=ui.lcolor?ui.lcolor:o?o.color:null;(null==s||colorTaken(S,s))&&(s=PAL.findIndex((e,t)=>!colorTaken(S,t)));const r=t.map(e=>{const t=S["p"+e]
;return`<div class="pl cur"><i class="dot b${e}"></i><span class="nm">${esc(t.name)}${t.uid===pid?" (you)":""}</span><span class="note">${t.uid===S.meta.host?"host":""}</span></div>`
}).join("")+(t.length<4?`<div class="note">${4-t.length} open seat${3===t.length?"":"s"}. 2 to 4 players.</div>`:""),l=PAL.map((e,t)=>`<button class="sw${t===s?" sel":""}" style="background:${e}" data-do="color" data-i="${t}" ${colorTaken(S,t)?"disabled":""} aria-label="${PAL_NAME[t]}" title="${PAL_NAME[t]}${colorTaken(S,t)?" (taken)":""}"></button>`).join(""),i=`<div class="card"><h3>${o?"Your seat":"Take a seat"}</h3><label class="field" for="lname">Your name<input id="lname" maxlength="16" value="${esc(ui.lname)}" placeholder="Name" autocomplete="off"></label><div class="field">Your color<div class="row">${l}</div></div><div class="row">${o?'<button class="btn primary" data-do="sit">Save name</button><button class="btn" data-do="stand">Leave seat</button>':`<button class="btn primary" data-do="sit" ${t.length>=4?"disabled":""}>Take a seat</button>`}</div></div>`,d=`<div class="card"><h3>Map</h3>${e?`<label class="field" for="shape">Layout<select id="shape">${shapeOptions(S.board.shape)}</select></label>`:`<div><b>${n.name}</b></div>`}<div class="note">${n.blurb} Tiles, numbers and harbors are shuffled.</div>${e?'<div class="row"><button class="btn" data-do="reroll">Randomize map</button></div>':'<div class="note">The host picks the map.</div>'}</div>`,c=`<div class="card"><h3>Players</h3><div class="players">${r||'<div class="note">Nobody is seated yet.</div>'}</div>${netNote?`<div class="note">${esc(netNote)}</div>`:""}<div class="row">${e?`<button class="btn primary" data-do="startRoom" ${t.length>=2?"":"disabled"}>Start game</button><span class="note">Turn order is shuffled.</span>`:'<span class="note">Waiting for the host to start.</span>'}</div></div>`
;return`<div class="home"><div class="col"><div class="hero"><h2>Room ${esc(S.meta.code)}</h2><p>Send this link to your friends. They pick their own name and color when they open it.</p></div><div class="row linkrow"><input id="invite" readonly value="${esc(a)}" aria-label="Invite link"><button class="btn primary" data-do="copy">Copy invite link</button></div><div class="sea">${boardSVG({
board:S.board,pc:{v:{},e:{}},t:{robber:S.board.hex.findIndex(e=>"desert"===e.res)}})}</div></div><div class="col">${i}${c}${d}${rulesHTML()}</div></div>`}function homeHTML(){
const e=lsGet("hexhold-local");let t="";const a=/^#room-([A-Za-z]{4})$/.exec(location.hash||"");return t=a?a[1].toUpperCase():lsGet("hexhold-room")||"",
`<div class="home"><div class="col"><div class="hero"><h2>Claim the island before your friends do.</h2><p>Roll for resources, build roads, settlements and cities, trade hard, and be the first to 10 points. For 2 to 4 players, each on their own device.</p></div><div class="sea">${boardSVG(preview)}</div></div><div class="col"><div class="card"><h3>Play online</h3><div class="row"><button class="btn primary" id="btnCreate" data-do="create" disabled>Create a room</button></div><div class="note">You get an invite link to send. Everyone picks a name and color in the room, and the host picks the map.</div><div class="grid2"><label class="field" for="rc">Have a room code?<input id="rc" maxlength="4" value="${esc(t)}" placeholder="ABCD" autocapitalize="characters"></label><div class="field">&nbsp;<button class="btn" id="btnJoin" data-do="join" disabled>Join room</button></div></div><div class="note" id="onlineNote"></div></div><details class="card"><summary>Pass and play on one device</summary><label class="field" for="np">Players<select id="np"><option>2</option><option selected>3</option><option>4</option></select></label><label class="field" for="lshape">Map<select id="lshape">${shapeOptions("classic")}</select></label><div class="grid2">${[0,1,2,3].map(e=>`<label class="field" for="n${e}" id="f${e}" ${e>2?"hidden":""}><span class="row"><i class="dot" style="background:${PAL[e]}"></i>Player ${e+1}</span><input id="n${e}" maxlength="16" value="Player ${e+1}"></label>`).join("")}</div><div class="row"><button class="btn primary" data-do="localStart">Start game</button>${e?'<button class="btn" data-do="resume">Resume saved game</button>':""}</div></details>${rulesHTML()}</div></div>`
}function paintOnline(){const e=$("#onlineNote");if(!e)return;const t="ready"===onlineState;$("#btnCreate").disabled=!t,$("#btnJoin").disabled=!t,
e.textContent="checking"===onlineState?"Checking whether online play is available…":t?"":"Online play could not load. Refresh the page to try again."}function render(){
const e=$("#roomBar"),t=$("#view");for(let e=0;e<4;e++){const a=S&&S["p"+e];t.style.setProperty("--pl"+e,PAL[a&&null!=a.color?a.color:e])}if(!mode)return e.innerHTML="",t.innerHTML=homeHTML(),
void paintOnline();if(e.innerHTML=("online"===mode?`Room <span class="code">${esc(code)}</span>`:"Pass and play")+' <button class="btn small" data-do="leave">Leave</button>',
!S||!S.meta)return void(t.innerHTML=`<div class="card"><div class="prompt">Joining room ${esc(code||"")}…</div>${netNote?`<div class="note">${esc(netNote)}</div>`:""}</div>`)
;S.board&&useShape(S.board.shape);const a=$(".log"),o=a?a.scrollTop:0,n=document.activeElement,s=n&&n.id,r=n&&n.selectionStart;if(t.innerHTML="lobby"===S.meta.status?roomHTML():gameHTML(),
$(".log")&&($(".log").scrollTop=o),s){const e=document.getElementById(s);if(e&&e!==document.activeElement){e.focus();try{e.setSelectionRange(r,r)}catch(e){}}}}document.addEventListener("input",e=>{
"lname"===e.target.id&&(ui.lname=e.target.value)}),document.addEventListener("change",e=>{if("np"===e.target.id){const t=+e.target.value;for(let e=0;e<4;e++)$("#f"+e).hidden=e>=t}
if("shape"===e.target.id&&S&&"lobby"===S.meta.status&&S.meta.host===pid){const t=ser(S);S.board=newBoard(e.target.value),sync(t),render()}}),document.addEventListener("click",e=>{
const t=e.target.closest("[data-do]");if(!t||t.disabled)return;const a=t.dataset,o=S&&S.t?S.t.cur:-1;switch(a.do){case"create":return t.disabled=!0,void createRoom().then(()=>{mode||(t.disabled=!1)})
;case"join":{const e=($("#rc").value||"").trim().toUpperCase();return/^[A-Z]{4}$/.test(e)?(t.disabled=!0,void joinRoom(e).then(()=>{mode||(t.disabled=!1)})):void toast("Room codes are 4 letters.")}
case"sit":return void sit();case"stand":{if(mySeat<0)return;const e=ser(S);return S["p"+mySeat]=null,mySeat=-1,sync(e),void render()}case"color":return ui.lcolor=+a.i,void(mySeat>=0?sit():render())
;case"reroll":{const e=ser(S);return S.board=newBoard(S.board.shape),sync(e),void render()}case"copy":{const e=$("#invite"),t=()=>toast("Invite link copied."),a=()=>{e.focus(),e.select(),
toast("Select the link and copy it.")};try{navigator.clipboard.writeText(e.value).then(t,a)}catch(e){a()}return}case"localStart":{const e=+$("#np").value;S={meta:{status:"lobby",code:"local"},
board:newBoard($("#lshape").value)};for(let t=0;t<e;t++)S["p"+t]=newPlayer("local"+t,($("#n"+t).value||"").trim().slice(0,16)||"Player "+(t+1),t);return mode="local",startGame(S),ui.revealed=0,
lsSet("hexhold-local",JSON.stringify(S)),void render()}case"resume":try{S=JSON.parse(lsGet("hexhold-local")),mode="local",ui.revealed=-1,render()}catch(e){lsSet("hexhold-local",null),
toast("That saved game could not be opened."),render()}return;case"leave":return void leave();case"startRoom":{const e=ser(S),t=shuffle([0,1,2,3].map(e=>S["p"+e]).filter(Boolean)),a=new Set
;t.forEach(e=>{(null==e.color||a.has(e.color))&&(e.color=PAL.findIndex((e,o)=>!a.has(o)&&!t.some(e=>e.color===o))),a.add(e.color)});for(let e=0;e<4;e++)S["p"+e]=t[e]||null;return startGame(S),sync(e),
void render()}case"again":{const e=ser(S);return startGame(S),ui.revealed=-1,sync(e),void render()}case"reveal":return ui.revealed=viewSeat(),ui.sel=newSel(),void render();case"roll":case"end":
case"buyDev":case"skipFree":case"cancelTrade":return void doAct(o,{k:a.do});case"build":return ui.build=ui.build===a.x?null:a.x,ui.panel=null,void render();case"panel":
return ui.panel=ui.panel===a.x?null:a.x,ui.build=null,ui.sel=newSel(),void render();case"v":return void doAct(o,"main"===S.t.phase&&"city"===ui.build?{k:"city",v:+a.i}:{k:"settle",v:+a.i});case"e":
return void doAct(o,{k:"road",e:+a.i});case"h":return void doAct(o,{k:"robber",h:+a.i});case"steal":return void doAct(o,{k:"steal",from:+a.s});case"step":{
const e="give"===a.side?P(S,"discard"===S.t.phase?viewSeat():o).hand[a.r]:9;return ui.sel[a.side][a.r]=Math.max(0,Math.min(e,ui.sel[a.side][a.r]+ +a.d)),void render()}case"discard":
return void doAct(viewSeat(),{k:"discard",cards:ui.sel.give});case"offer":return void doAct(o,{k:"offer",give:ui.sel.give,get:ui.sel.get});case"ans":return void doAct(+a.s,{k:"answer",yes:"1"===a.y})
;case"accept":return void doAct(o,{k:"accept",with:+a.s});case"bankGive":return ui.sel.bg=a.r,void render();case"bankGet":return void doAct(o,{k:"bank",give:ui.sel.bg,get:a.r});case"play":
return void("P"===a.x?(ui.panel="plenty",ui.sel=newSel(),ui.build=null,render()):"M"===a.x?(ui.panel="mono",ui.build=null,render()):doAct(o,{k:"playDev",card:a.x}));case"pickP":
return ui.sel.pick.push(a.r),void(2===ui.sel.pick.length?doAct(o,{k:"playDev",card:"P",res:ui.sel.pick}):render());case"pickM":return void doAct(o,{k:"playDev",card:"M",res:a.r})}}),render()
;const hashRoom=()=>{const e=/^#room-([A-Za-z]{4})$/.exec(location.hash||"");return e?e[1].toUpperCase():null};window.addEventListener("hashchange",()=>{const e=hashRoom()
;e&&Net&&e!==code&&joinRoom(e)}),function(){pid=lsGet("hexhold-pid"),pid||(pid="g_"+Math.random().toString(36).slice(2,12)+Date.now().toString(36),lsSet("hexhold-pid",pid));let e=0;!function t(){
if(window.HexNet){Net=window.HexNet,onlineState="ready",paintOnline();const e=hashRoom();e&&!mode&&joinRoom(e)}else e++<150?setTimeout(t,100):(onlineState="off",paintOnline())}()}();
~~~~

===== GAME_CSS (public/hexhold/game.css) =====
~~~~
:root{--bg:#e9f0f1;--panel:#ffffff;--ink:#13262b;--muted:#566d75;--line:#cbd8dc;--sea:#2f8296;--sea-deep:#236b7d;--accent:#0e5f70;--on-accent:#ffffff;--soft:#dfeaec;--danger:#b3372c;--wood:#2f7d4f;--brick:#c2582f;--sheep:#9bcb5c;--wheat:#e8bb3c;--ore:#7c8794;--desert:#dccca2;--token:#fbf4e2;--token-ink:#2a2118;--hot:#d6382e;--piece-line:#10191c;--pl0:#d7463b;--pl1:#2f6fd6;--pl2:#ea8a2a;--pl3:#8c52cc;--display:"Bricolage Grotesque","Avenir Next","Segoe UI",sans-serif;--body:"Figtree","Segoe UI",system-ui,sans-serif;}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){--bg:#0d1a1e;--panel:#15262b;--ink:#e4eff1;--muted:#8ea5ac;--line:#28424b;--sea:#1c5565;--sea-deep:#143f4c;--accent:#58c6d8;--on-accent:#06262d;--soft:#1d343b;--danger:#ff8a7d;--piece-line:#05090a;color-scheme:dark}
}
:root[data-theme="dark"]{--bg:#0d1a1e;--panel:#15262b;--ink:#e4eff1;--muted:#8ea5ac;--line:#28424b;--sea:#1c5565;--sea-deep:#143f4c;--accent:#58c6d8;--on-accent:#06262d;--soft:#1d343b;--danger:#ff8a7d;--piece-line:#05090a;color-scheme:dark}
*{box-sizing:border-box}
body{background:var(--bg);color:var(--ink);font-family:var(--body);font-size:15px;line-height:1.45;padding-block:14px 28px;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}
h1,h2,h3{font-family:var(--display);margin:0;text-wrap:balance}
button,input,select{font:inherit;color:inherit}
.wrap{max-width:1180px;margin:0 auto;display:flex;flex-direction:column;gap:14px}
.top{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.top h1{font-size:26px;font-weight:800;letter-spacing:-.02em}
.top .room{margin-left:auto;display:flex;gap:8px;align-items:center;flex-wrap:wrap;color:var(--muted);font-size:13px}
.code{font-family:var(--display);font-weight:800;letter-spacing:.14em;color:var(--ink);background:var(--soft);padding:2px 8px;border-radius:6px}
.layout{display:grid;grid-template-columns:minmax(0,1fr) 360px;gap:14px;align-items:start}
@media (max-width:900px){.layout{grid-template-columns:minmax(0,1fr)}
}
.sea{background:radial-gradient(circle at 50% 45%,var(--sea),var(--sea-deep));border-radius:18px;padding:6px;min-width:0}
.sea svg{display:block;width:100%;height:auto;max-height:78vh;font-family:var(--body)}
.col{display:flex;flex-direction:column;gap:12px;min-width:0}
.card{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:10px;min-width:0}
.card h3{font-size:12px;font-weight:600;font-family:var(--body);text-transform:uppercase;letter-spacing:.08em;color:var(--muted)}
.prompt{font-family:var(--display);font-size:19px;font-weight:600;line-height:1.2}
.row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.btn{border:1px solid var(--line);background:var(--panel);border-radius:10px;padding:8px 12px;font-weight:600;cursor:pointer;display:inline-flex;gap:6px;align-items:center}
.btn:hover:not(:disabled){border-color:var(--accent)}
.btn:disabled{opacity:.45;cursor:not-allowed}
.btn.primary{background:var(--accent);color:var(--on-accent);border-color:var(--accent)}
.btn.on{outline:2px solid var(--accent);outline-offset:1px}
.btn.small{padding:4px 9px;font-size:13px}
:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.dot{width:11px;height:11px;border-radius:50%;display:inline-block;flex:none;box-shadow:0 0 0 1px var(--line)}
.sw{width:34px;height:34px;border-radius:50%;border:2px solid var(--line);cursor:pointer;padding:0}
.sw.sel{outline:3px solid var(--ink);outline-offset:2px}
.sw:disabled{opacity:.2;cursor:not-allowed}
.linkrow input{flex:1 1 220px;min-width:0;border:1px solid var(--line);background:var(--panel);border-radius:10px;padding:8px 10px;font-size:13px}
.cost{display:inline-flex;gap:2px}
.dice{display:flex;gap:6px}
.die{width:34px;height:34px;border-radius:8px;background:var(--token);color:var(--token-ink);display:grid;place-items:center;font-family:var(--display);font-weight:800;font-size:18px;border:1px solid var(--line)}
.players{display:flex;flex-direction:column;gap:6px}
.pl{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:8px;align-items:center;padding:7px 9px;border-radius:10px;border:1px solid transparent}
.pl.cur{background:var(--soft);border-color:var(--line)}
.pl .nm{font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pl .meta{grid-column:2/4;color:var(--muted);font-size:12.5px;font-variant-numeric:tabular-nums}
.pl .vp{font-family:var(--display);font-weight:800;font-size:18px;font-variant-numeric:tabular-nums}
.tag{font-size:11px;font-weight:700;background:var(--soft);border-radius:5px;padding:1px 6px;margin-left:4px;color:var(--ink)}
.hand{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}
.rc{border-radius:10px;padding:8px 2px 6px;text-align:center;color:#fff;display:flex;flex-direction:column;gap:2px;align-items:center}
.rc b{font-family:var(--display);font-size:20px;line-height:1;font-variant-numeric:tabular-nums}
.rc span{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.04em}
.rc.sheep,.rc.wheat{color:#1f2a10}
.rc .st{display:flex;gap:4px;margin-top:4px}
.rc .st button{width:24px;height:24px;border-radius:6px;border:0;background:rgba(255,255,255,.85);color:#13262b;font-weight:800;cursor:pointer;padding:0}
.rc.pick{cursor:pointer;border:0}
.rc.sel{outline:3px solid var(--ink);outline-offset:1px}
.bg-wood{background:var(--wood)}
.bg-brick{background:var(--brick)}
.bg-sheep{background:var(--sheep)}
.bg-wheat{background:var(--wheat)}
.bg-ore{background:var(--ore)}
.devs{display:flex;flex-direction:column;gap:6px}
.dev{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:14px}
.note{color:var(--muted);font-size:13px}
.log{max-height:150px;overflow:auto;font-size:13px;color:var(--muted);display:flex;flex-direction:column-reverse;gap:3px}
.log div:first-child{color:var(--ink)}
details summary{cursor:pointer;font-weight:600}
details ul{margin:8px 0 0;padding-left:18px;display:flex;flex-direction:column;gap:4px;font-size:13.5px}
.home{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:14px;align-items:start}
@media (max-width:900px){.home{grid-template-columns:minmax(0,1fr)}
}
.hero h2{font-size:clamp(30px,5vw,46px);font-weight:800;letter-spacing:-.03em;line-height:1.02}
.hero p{max-width:52ch;color:var(--muted);margin:8px 0 0}
.field{display:flex;flex-direction:column;gap:4px;font-size:13px;font-weight:600;color:var(--muted)}
.field input,.field select{border:1px solid var(--line);background:var(--bg);border-radius:9px;padding:8px 10px;color:var(--ink);font-weight:500;min-width:0;width:100%}
.grid2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
#toast{position:fixed;left:50%;bottom:calc(18px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);background:var(--ink);color:var(--bg);padding:9px 14px;border-radius:10px;font-weight:600;max-width:min(90vw,460px);z-index:20}
.hx{stroke:var(--sea-deep);stroke-width:3}
.f-wood{fill:var(--wood)}
.f-brick{fill:var(--brick)}
.f-sheep{fill:var(--sheep)}
.f-wheat{fill:var(--wheat)}
.f-ore{fill:var(--ore)}
.f-desert{fill:var(--desert)}
.f-any{fill:var(--token)}
.hl{font-size:10px;font-weight:700;letter-spacing:.08em;fill:rgba(255,255,255,.9);text-anchor:middle}
.hl.dk{fill:rgba(20,30,10,.75)}
.tk{fill:var(--token);stroke:rgba(0,0,0,.25)}
.tn{font-family:var(--display);font-weight:800;font-size:19px;fill:var(--token-ink);text-anchor:middle}
.tn.hot,.tp.hot{fill:var(--hot)}
.tp{font-size:8px;fill:var(--token-ink);text-anchor:middle;letter-spacing:1px}
.port line{stroke:var(--token);stroke-width:2.5;stroke-dasharray:3 4;opacity:.8}
.port circle{stroke:var(--piece-line);stroke-width:1.5}
.port text{font-size:10px;font-weight:800;text-anchor:middle;fill:#fff;paint-order:stroke;stroke:rgba(0,0,0,.55);stroke-width:2.5px}
.road{stroke-width:8;stroke-linecap:round}
.roadbg{stroke:var(--piece-line);stroke-width:11.5;stroke-linecap:round}
.bld{stroke:var(--piece-line);stroke-width:2;stroke-linejoin:round}
.s0{stroke:var(--pl0)}
.s1{stroke:var(--pl1)}
.s2{stroke:var(--pl2)}
.s3{stroke:var(--pl3)}
.p0{fill:var(--pl0)}
.p1{fill:var(--pl1)}
.p2{fill:var(--pl2)}
.p3{fill:var(--pl3)}
.b0{background:var(--pl0)}
.b1{background:var(--pl1)}
.b2{background:var(--pl2)}
.b3{background:var(--pl3)}
.robber{fill:#1b1f22;stroke:#fff;stroke-width:2}
.hotv{fill:#fff;fill-opacity:.85;stroke:var(--piece-line);stroke-width:2;cursor:pointer}
.hote{stroke:#fff;stroke-opacity:.75;stroke-width:10;stroke-linecap:round;cursor:pointer}
.hoth{fill:#fff;fill-opacity:.01;stroke:#fff;stroke-width:4;stroke-dasharray:6 6;cursor:pointer}
.hotv:hover,.hoth:hover{fill-opacity:.35}
.hotv:hover{fill-opacity:1}
.hote:hover{stroke-opacity:1}
@media (prefers-reduced-motion:no-preference){.hotv,.hote{animation:pulse 1.4s ease-in-out infinite}
}
@keyframes pulse{50%{opacity:.55}
}
[hidden]{display:none!important}
details ul{list-style:disc}
body{margin:0;min-height:100vh}
h1,h2,h3{line-height:1.15}
button{font-family:inherit}
~~~~

===== HEXNET_TS (src/hexnet.ts) =====
~~~~
import { createClient } from "@supabase/supabase-js";

const env = import.meta.env as Record<string, string | undefined>;
const url = env.VITE_SUPABASE_URL;
const key = env.VITE_SUPABASE_PUBLISHABLE_KEY || env.VITE_SUPABASE_ANON_KEY;
const T = "hex_state";

if (url && key) {
  const sb: any = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  let seq = 0;
  let applied = 0;
  const fetchAll = async (code: string) => {
    const { data, error } = await sb.from(T).select("k,v").eq("code", code);
    if (error) throw error;
    if (!data || !data.length) return null;
    const o: Record<string, string> = {};
    data.forEach((r: any) => { o[r.k] = r.v; });
    return o;
  };
  (window as any).HexNet = {
    async load(code: string) {
      const id = ++seq;
      const o = await fetchAll(code);
      if (id > applied) applied = id;
      return o;
    },
    async create(code: string, obj: Record<string, string>) {
      const rows = Object.keys(obj).map((k) => ({ code, k, v: obj[k] }));
      const { error } = await sb.from(T).insert(rows);
      if (error) { if (error.code === "23505") return false; throw error; }
      return true;
    },
    async update(code: string, patch: Record<string, string>) {
      const rows = Object.keys(patch).map((k) => ({ code, k, v: patch[k] }));
      const { error } = await sb.from(T).upsert(rows, { onConflict: "code,k" });
      if (error) throw error;
    },
    async claim(code: string, k: string, v: string) {
      const ins = await sb.from(T).insert({ code, k, v });
      if (!ins.error) return true;
      if (ins.error.code !== "23505") throw ins.error;
      const up = await sb.from(T).update({ v }).eq("code", code).eq("k", k).eq("v", "null").select("k");
      if (up.error) throw up.error;
      return !!(up.data && up.data.length);
    },
    subscribe(code: string, cb: (o: Record<string, string> | null) => void) {
      let stop = false;
      let timer: any = null;
      const pull = async () => {
        if (stop) return;
        const id = ++seq;
        try {
          const o = await fetchAll(code);
          if (stop || id < applied) return;
          applied = id;
          cb(o);
        } catch (e) { /* retried by the interval */ }
      };
      const soon = () => { clearTimeout(timer); timer = setTimeout(pull, 60); };
      const ch = sb
        .channel("hex-" + code)
        .on("postgres_changes", { event: "*", schema: "public", table: T, filter: "code=eq." + code }, soon)
        .subscribe();
      const iv = setInterval(pull, 5000);
      const vis = () => { if (!document.hidden) pull(); };
      document.addEventListener("visibilitychange", vis);
      pull();
      return () => {
        stop = true;
        clearTimeout(timer);
        clearInterval(iv);
        document.removeEventListener("visibilitychange", vis);
        sb.removeChannel(ch);
      };
    },
  };
}

export {};
~~~~

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://hexhold.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/dfa55a7e-e195-4f9d-9b1d-13a5a52cb97c).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
