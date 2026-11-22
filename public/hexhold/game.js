const RES=["wood","brick","sheep","wheat","ore"],COST={road:{wood:1,brick:1},settle:{wood:1,brick:1,sheep:1,wheat:1},city:{wheat:2,ore:3},dev:{sheep:1,wheat:1,ore:1}},DEV_NAME={K:"Knight",
V:"Victory point",R:"Road building",P:"Year of plenty",M:"Monopoly"
},MAXP=6,KEYS=["meta","board","p0","p1","p2","p3","p4","p5","pc","t","dk","aw","tr","lg"],hd=(e,t)=>Math.max(Math.abs(e),Math.abs(t),Math.abs(e+t)),SHAPES={classic:{name:"Classic island",
blurb:"19 tiles. The standard game.",ports:9,deserts:1,in:(e,t)=>hd(e,t)<=2},grand:{name:"Grand island",blurb:"37 tiles. Lots of room, longer game.",ports:11,deserts:2,in:(e,t)=>hd(e,t)<=3},crater:{
name:"Crater lake",blurb:"30 tiles in a ring around a lake.",ports:10,deserts:1,hole:220,in:(e,t)=>hd(e,t)<=3&&hd(e,t)>=2},narrows:{name:"The Narrows",
blurb:"19 tiles in a long strip. Crowded and cutthroat.",ports:9,deserts:1,in:(e,t)=>-1===t&&e>=-2&&e<=3||0===t&&e>=-3&&e<=3||1===t&&e>=-3&&e<=2}},GEO={};function geoFor(e){
if(SHAPES[e]||(e="classic"),GEO[e])return GEO[e];const t=SHAPES[e],a=[],n=[],o=[],s={},r={};for(let e=-3;e<=3;e++)for(let l=-4;l<=4;l++){if(!t.in(l,e))continue
;const i=60*Math.sqrt(3)*(l+e/2),d=90*e,c=a.length,u={x:i,y:d,v:[],e:[]};for(let e=0;e<6;e++){const t=Math.PI/180*(60*e-90),a=i+60*Math.cos(t),o=d+60*Math.sin(t),r=Math.round(a)+","+Math.round(o)
;r in s||(s[r]=n.length,n.push({x:a,y:o,hex:[],adj:[],edges:[]})),u.v.push(s[r]),n[s[r]].hex.push(c)}for(let e=0;e<6;e++){const t=u.v[e],a=u.v[(e+1)%6],s=Math.min(t,a)+"-"+Math.max(t,a)
;s in r||(r[s]=o.length,o.push({a:t,b:a,hex:[]}),n[t].adj.push(a),n[a].adj.push(t),n[t].edges.push(r[s]),n[a].edges.push(r[s])),u.e.push(r[s]),o[r[s]].hex.push(c)}a.push(u)}
const l=e=>[(n[o[e].a].x+n[o[e].b].x)/2,(n[o[e].a].y+n[o[e].b].y)/2],i=o.map((e,t)=>t).filter(e=>1===o[e].hex.length&&Math.hypot(l(e)[0],l(e)[1])>(t.hole||0)).sort((e,t)=>Math.atan2(l(e)[1],l(e)[0])-Math.atan2(l(t)[1],l(t)[0])),d=[],c=new Set
;for(let e=0;e<t.ports;e++){let a=Math.round(e*i.length/t.ports);for(let e=0;e<i.length;e++,a++){const e=i[a%i.length];if(!c.has(o[e].a)&&!c.has(o[e].b)){d.push(e),c.add(o[e].a),c.add(o[e].b);break}}}
const u=a.map(()=>[]);o.forEach(e=>{2===e.hex.length&&(u[e.hex[0]].push(e.hex[1]),u[e.hex[1]].push(e.hex[0]))})
;const h=n.map(e=>e.x),p=n.map(e=>e.y),m=[Math.min.apply(null,h)-54,Math.min.apply(null,p)-54,Math.max.apply(null,h)-Math.min.apply(null,h)+108,Math.max.apply(null,p)-Math.min.apply(null,p)+108].map(e=>Math.round(e))
;return GEO[e]={shape:e,def:t,hex:a,V:n,E:o,portEdges:d,hexAdj:u,mid:l,vb:m}}let G=geoFor("classic");function useShape(e){return G=geoFor(e),G}function shuffle(e){for(let t=e.length-1;t>0;t--){
const a=Math.floor(Math.random()*(t+1));[e[t],e[a]]=[e[a],e[t]]}return e}function hand0(){return{wood:0,brick:0,sheep:0,wheat:0,ore:0}}function P(e,t){return e["p"+t]}function total(e){
return RES.reduce((t,a)=>t+(e[a]||0),0)}function has(e,t){return RES.every(a=>e[a]>=(t[a]||0))}function pay(e,t,a){RES.forEach(n=>{e[n]+=(a||-1)*(t[n]||0)})}function bank(e){
const t={},a=e.meta.n>4?24:19;return RES.forEach(n=>{t[n]=a;for(let a=0;a<e.meta.n;a++)t[n]-=P(e,a).hand[n]}),t}function newPlayer(e,t,a){return{uid:e,name:t,color:a,hand:hand0(),dev:[],newDev:[],
knights:0,ans:null,disc:0,playedDev:!1}}function newBoard(e){useShape(e);const t=G.def,a=G.hex.length-t.deserts,n={wood:4,sheep:4,wheat:4,brick:3,ore:3},o=["wood","sheep","wheat","brick","ore"],s={}
;let r=0;o.forEach(e=>{s[e]=Math.floor(a*n[e]/18),r+=s[e]});for(let e=0;r<a;e++,r++)s[o[e%5]]++;let l=Array(t.deserts).fill("desert");o.forEach(e=>{l=l.concat(Array(s[e]).fill(e))}),shuffle(l)
;const i=[5,2,6,3,8,10,9,12,11,4,8,10,9,4,5,6,3,11];let d;for(let e=0;e<4e3;e++){const e=shuffle(Array.from({length:a},(e,t)=>i[t%18]));d=l.map(t=>({res:t,num:"desert"===t?0:e.pop()}))
;const t=e=>6===d[e].num||8===d[e].num;if(!d.some((e,a)=>t(a)&&G.hexAdj[a].some(t)))break}const c=shuffle(["wood","brick","sheep","wheat","ore"].concat(Array(t.ports-5).fill("any")));return{
shape:G.shape,hex:d,ports:G.portEdges.map((e,t)=>({e:e,type:c[t]}))}}function startGame(e){let t=0;for(;t<6&&e["p"+t];)t++
;"lobby"===e.meta.status&&e.board||(e.board=newBoard(e.board?e.board.shape:"classic")),useShape(e.board.shape),e.meta.n=t,e.meta.status="play";for(let a=0;a<t;a++){const t=P(e,a)
;Object.assign(t,newPlayer(t.uid,t.name,t.color))}return e.pc={v:{},e:{}
},e.dk=shuffle(t>4?[].concat(Array(20).fill("K"),Array(5).fill("V"),["R","R","R","P","P","P","M","M","M"]):[].concat(Array(14).fill("K"),Array(5).fill("V"),["R","R","P","P","M","M"])),
e.meta.goal||(e.meta.goal=10),e.aw={army:null,road:null},e.tr=null,e.t={cur:0,phase:"setupS",setup:0,dice:null,robber:e.board.hex.findIndex(e=>"desert"===e.res),free:0,winner:null,lastSet:null,
back:"main",cands:[],rollN:0,turnN:0,deadline:0},stamp(e),e.lg=["Game started. Place your first settlements."],e}function stamp(e){e.t.turnN=(e.t.turnN||0)+1,
e.t.deadline=e.meta.timer?Date.now()+1e3*e.meta.timer:0}function countV(e,t,a){let n=0;for(const o in e.pc.v)e.pc.v[o][0]===t&&e.pc.v[o][1]===a&&n++;return n}function countE(e,t){let a=0
;for(const n in e.pc.e)e.pc.e[n]===t&&a++;return a}function canSettle(e,t,a,n){return!e.pc.v[a]&&!G.V[a].adj.some(t=>e.pc.v[t])&&(n||G.V[a].edges.some(a=>e.pc.e[a]===t))}function roadOK(e,t,a){
if(null!=e.pc.e[a])return!1;const n=G.E[a];return[n.a,n.b].some(n=>{const o=e.pc.v[n];return o?o[0]===t:G.V[n].edges.some(n=>n!==a&&e.pc.e[n]===t)})}function roadLen(e,t){let a=0
;const n=new Set,o=new Set;for(const a in e.pc.e)e.pc.e[a]===t&&(o.add(G.E[a].a),o.add(G.E[a].b));function s(o,r){r>a&&(a=r);for(const l of G.V[o].edges){if(e.pc.e[l]!==t||n.has(l))continue
;const i=G.E[l].a===o?G.E[l].b:G.E[l].a,d=e.pc.v[i];n.add(l),d&&d[0]!==t?r+1>a&&(a=r+1):s(i,r+1),n.delete(l)}}return o.forEach(e=>s(e,0)),a}function updateRoadAward(e){const t=[]
;for(let a=0;a<e.meta.n;a++)t.push(roadLen(e,a));const a=Math.max.apply(null,t),n=e.aw.road;let o;if(a<5)o=null;else if(null!=n&&t[n]===a)o=n;else{const e=t.map((e,t)=>e===a?t:-1).filter(e=>e>=0)
;o=1===e.length?e[0]:null}o!==n&&(e.aw.road=o,null!=o&&log(e,P(e,o).name+" takes Longest Road."))}function updateArmy(e,t){const a=P(e,t).knights,n=e.aw.army
;a>=3&&n!==t&&(null==n||a>P(e,n).knights)&&(e.aw.army=t,log(e,P(e,t).name+" takes Largest Army."))}function vp(e,t,a){let n=countV(e,t,1)+2*countV(e,t,2);if(e.aw.army===t&&(n+=2),
e.aw.road===t&&(n+=2),a){const a=P(e,t);n+=a.dev.concat(a.newDev).filter(e=>"V"===e).length}return n}function ratio(e,t,a){let n=4;return e.board.ports.forEach(o=>{const s=G.E[o.e]
;[s.a,s.b].some(a=>e.pc.v[a]&&e.pc.v[a][0]===t)&&("any"===o.type?n=Math.min(n,3):o.type===a&&(n=2))}),n}function log(e,t){e.lg.push(t),e.lg.length>40&&e.lg.shift()}function setupOrder(e){const t=[]
;for(let a=0;a<e;a++)t.push(a);return t.concat(t.slice().reverse())}function produce(e,t){const a=e.meta.n,n=[];for(let e=0;e<a;e++)n.push(hand0());e.board.hex.forEach((a,o)=>{
a.num===t&&o!==e.t.robber&&G.hex[o].v.forEach(t=>{const o=e.pc.v[t];o&&(n[o[0]][a.res]+=o[1])})});const o=bank(e);RES.forEach(t=>{const a=n.map((e,a)=>e[t]>0?a:-1).filter(e=>e>=0)
;a.reduce((e,a)=>e+n[a][t],0)<=o[t]?a.forEach(a=>{P(e,a).hand[t]+=n[a][t]}):1===a.length&&(P(e,a[0]).hand[t]+=o[t])})}function afterRobber(e){const t=e.t,a=t.cur,n=new Set
;G.hex[t.robber].v.forEach(t=>{const o=e.pc.v[t];o&&o[0]!==a&&total(P(e,o[0]).hand)>0&&n.add(o[0])}),t.cands=Array.from(n),
0===t.cands.length?t.phase=t.back:1===t.cands.length?steal(e,t.cands[0]):t.phase="steal"}function steal(e,t){const a=e.t,n=P(e,t),o=[];RES.forEach(e=>{for(let t=0;t<n.hand[e];t++)o.push(e)})
;const s=o[Math.floor(Math.random()*o.length)];n.hand[s]--,P(e,a.cur).hand[s]++,log(e,P(e,a.cur).name+" steals a card from "+n.name+"."),a.cands=[],a.phase=a.back}function act(e,t,a){
if(!e.meta||"play"!==e.meta.status)return"The game is not running.";useShape(e.board&&e.board.shape);const n=e.t,o=n.cur,s=P(e,t),r=e.meta.n;if("over"===n.phase)return"The game is over."
;if(!s)return"You are not seated in this game.";const l=function(){if("discard"===a.k){if("discard"!==n.phase||!s.disc)return"Nothing to discard.";const e=a.cards||{}
;return RES.some(t=>(e[t]||0)<0)||total(e)!==s.disc?"Pick exactly "+s.disc+" cards to discard.":has(s.hand,e)?(pay(s.hand,e),s.disc=0,null):"You don't have those cards."}
if("answer"===a.k)return e.tr&&t!==o?a.yes&&!has(s.hand,e.tr.get)?"You don't have those cards.":(s.ans=a.yes?"yes":"no",null):"There is no offer to answer.";if(t!==o)return"It isn't your turn."
;switch(a.k){case"settle":{const o=a.v;return"setupS"===n.phase?canSettle(e,t,o,!0)?(e.pc.v[o]=[t,1],n.lastSet=o,n.setup>=r&&G.V[o].hex.forEach(t=>{const a=e.board.hex[t].res;"desert"!==a&&s.hand[a]++
}),
n.phase="setupR",null):"You can't build there.":"main"!==n.phase?"You can't build right now.":countV(e,t,1)>=5?"You have no settlements left. Upgrade one to a city first.":has(s.hand,COST.settle)?canSettle(e,t,o,!1)?(pay(s.hand,COST.settle),
e.pc.v[o]=[t,1],log(e,s.name+" builds a settlement."),updateRoadAward(e),null):"You can't build there.":"A settlement costs wood, brick, sheep and wheat."}case"road":{const o=a.e
;return"setupR"===n.phase?null!=e.pc.e[o]||G.E[o].a!==n.lastSet&&G.E[o].b!==n.lastSet?"Place the road next to your new settlement.":(e.pc.e[o]=t,n.setup++,n.setup>=2*r?(n.cur=0,n.phase="roll",
log(e,"Setup done. "+P(e,0).name+" rolls first.")):(n.cur=setupOrder(r)[n.setup],n.phase="setupS"),stamp(e),null):"freeRoad"===n.phase?roadOK(e,t,o)?(e.pc.e[o]=t,n.free--,
(n.free<=0||countE(e,t)>=15)&&(n.free=0,
n.phase="main"),updateRoadAward(e),null):"You can't build a road there.":"main"!==n.phase?"You can't build right now.":countE(e,t)>=15?"You have no roads left.":has(s.hand,COST.road)?roadOK(e,t,o)?(pay(s.hand,COST.road),
e.pc.e[o]=t,updateRoadAward(e),null):"You can't build a road there.":"A road costs wood and brick."}case"city":{if("main"!==n.phase)return"You can't build right now.";const o=e.pc.v[a.v]
;return o&&o[0]===t&&1===o[1]?countV(e,t,2)>=4?"You have no cities left.":has(s.hand,COST.city)?(pay(s.hand,COST.city),e.pc.v[a.v]=[t,2],log(e,s.name+" builds a city."),
null):"A city costs 2 wheat and 3 ore.":"Pick one of your settlements."}case"roll":{if("roll"!==n.phase)return"You already rolled."
;const t=[1+Math.floor(6*Math.random()),1+Math.floor(6*Math.random())],a=t[0]+t[1];if(n.dice=t,n.rollN=(n.rollN||0)+1,log(e,s.name+" rolls "+a+"."),7===a){let t=!1;for(let a=0;a<r;a++){
const n=total(P(e,a).hand);P(e,a).disc=n>7?Math.floor(n/2):0,P(e,a).disc&&(t=!0)}n.back="main",n.phase=t?"discard":"robber"}else produce(e,a),n.phase="main";return null}case"discDone":
if("discard"!==n.phase)return null;for(let t=0;t<r;t++)if(P(e,t).disc)return"Still waiting for discards.";return n.phase="robber",null;case"robber":
return"robber"!==n.phase?"You can't move the robber now.":a.h!==n.robber&&G.hex[a.h]?(n.robber=a.h,afterRobber(e),null):"Move the robber to a different tile.";case"steal":
return"steal"!==n.phase||n.cands.indexOf(a.from)<0?"You can't steal from that player.":(steal(e,a.from),null);case"buyDev":
return"main"!==n.phase?"You can't buy a card right now.":e.dk.length?has(s.hand,COST.dev)?(pay(s.hand,COST.dev),s.newDev.push(e.dk.pop()),log(e,s.name+" buys a development card."),
null):"A development card costs sheep, wheat and ore.":"The development deck is empty.";case"playDev":{const o=a.card,l=s.dev.indexOf(o);if("V"===o)return"Victory point cards count automatically."
;if(l<0)return"You can't play that card yet.";if(s.playedDev)return"You can play one development card per turn.";if("K"===o){if("roll"!==n.phase&&"main"!==n.phase)return"You can't play that now."
}else if("main"!==n.phase)return"Roll the dice first.";if("R"===o){const a=Math.min(2,15-countE(e,t));if(a<=0)return"You have no roads left.";n.free=a,n.phase="freeRoad"}else if("P"===o){
const t=bank(e),n=a.res||[];if(2!==n.length||n.some(e=>RES.indexOf(e)<0))return"Pick two resources.";const o=hand0();if(n.forEach(e=>o[e]++),!has(t,o))return"The bank is out of that resource."
;pay(s.hand,o,1)}else if("M"===o){if(RES.indexOf(a.res)<0)return"Pick a resource.";let n=0;for(let o=0;o<r;o++)o!==t&&(n+=P(e,o).hand[a.res],P(e,o).hand[a.res]=0);s.hand[a.res]+=n,
log(e,s.name+" takes all the "+a.res+" ("+n+").")}else"K"===o&&(s.knights++,n.back=n.phase,n.phase="robber",updateArmy(e,t));return s.dev.splice(l,1),s.playedDev=!0,
"M"!==o&&log(e,s.name+" plays "+DEV_NAME[o]+"."),null}case"bank":{if("main"!==n.phase)return"Roll the dice first."
;if(RES.indexOf(a.give)<0||RES.indexOf(a.get)<0||a.give===a.get)return"Pick two different resources.";const o=ratio(e,t,a.give)
;return s.hand[a.give]<o?"You need "+o+" "+a.give+" for that trade.":bank(e)[a.get]<1?"The bank is out of "+a.get+".":(s.hand[a.give]-=o,s.hand[a.get]++,
log(e,s.name+" trades "+o+" "+a.give+" for 1 "+a.get+" with the bank."),null)}case"offer":{if("main"!==n.phase)return"Roll the dice first.";const t=hand0(),o=hand0();if(RES.forEach(e=>{
t[e]=Math.max(0,0|(a.give||{})[e]),o[e]=Math.max(0,0|(a.get||{})[e])}),!total(t)||!total(o))return"Choose what you give and what you want.";if(!has(s.hand,t))return"You don't have those cards.";e.tr={
give:t,get:o};for(let t=0;t<r;t++)P(e,t).ans=null;return null}case"accept":{const n=P(e,a.with)
;return e.tr&&n&&a.with!==t&&"yes"===n.ans?has(s.hand,e.tr.give)&&has(n.hand,e.tr.get)?(pay(s.hand,e.tr.give),pay(n.hand,e.tr.give,1),pay(n.hand,e.tr.get),pay(s.hand,e.tr.get,1),e.tr=null,
log(e,s.name+" trades with "+n.name+"."),null):"Someone no longer has the cards for this trade.":"That player has not accepted."}case"cancelTrade":return e.tr=null,null;case"skipFree":
return"freeRoad"!==n.phase||(n.free=0,n.phase="main"),null;case"end":return"main"!==n.phase?"roll"===n.phase?"Roll the dice first.":"Finish your current action first.":(s.dev=s.dev.concat(s.newDev),
s.newDev=[],s.playedDev=!1,e.tr=null,n.cur=(o+1)%r,n.phase="roll",n.dice=null,stamp(e),null)}return"Unknown action."}()
;return l||(n.setup>=2*r&&"over"!==n.phase&&vp(e,o,!0)>=(e.meta.goal||10)&&(n.phase="over",n.winner=o,e.tr=null,log(e,P(e,o).name+" wins with "+vp(e,o,!0)+" points!")),null)}function forceStep(e){
useShape(e.board.shape);const t=e.t,a=t.cur,n=e=>e[Math.floor(Math.random()*e.length)];if("over"===t.phase)return!1;let o=null;if("setupS"===t.phase)o={k:"settle",
v:n(G.V.map((e,t)=>t).filter(t=>canSettle(e,a,t,!0)))};else if("setupR"===t.phase)o={k:"road",e:n(G.V[t.lastSet].edges.filter(t=>null==e.pc.e[t]))};else if("roll"===t.phase)o={k:"roll"
};else if("discard"===t.phase){for(let t=0;t<e.meta.n;t++){const a=P(e,t);if(!a.disc)continue;const o=hand0(),s=Object.assign({},a.hand);for(let e=a.disc;e>0;e--){const e=n(RES.filter(e=>s[e]>0))
;s[e]--,o[e]++}act(e,t,{k:"discard",cards:o})}o={k:"discDone"}}else o="robber"===t.phase?{k:"robber",h:n(G.hex.map((e,t)=>t).filter(e=>e!==t.robber))}:"steal"===t.phase?{k:"steal",from:n(t.cands)
}:"freeRoad"===t.phase?{k:"skipFree"}:{k:"end"};return null==act(e,a,o)}"undefined"!=typeof module&&(module.exports={forceStep:forceStep,MAXP:6,get G(){return G},newBoard:newBoard,SHAPES:SHAPES,
useShape:useShape,RES:RES,COST:COST,P:P,act:act,startGame:startGame,newPlayer:newPlayer,bank:bank,total:total,canSettle:canSettle,roadOK:roadOK,vp:vp,roadLen:roadLen,countE:countE,countV:countV,
hand0:hand0,has:has,ratio:ratio});const $=e=>document.querySelector(e),esc=e=>String(e).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[e])),lsGet=e=>{try{
return localStorage.getItem(e)}catch(e){return null}},lsSet=(e,t)=>{try{null==t?localStorage.removeItem(e):localStorage.setItem(e,t)}catch(e){}}
;let S=null,mode=null,mySeat=-1,Net=null,pid=null,lastRaw="",unsub=null,code=null,chain=Promise.resolve(),busyN=0,loadTimer=null,netNote="",onlineState="checking"
;const SEATS=[0,1,2,3,4,5],newSel=()=>({give:hand0(),get:hand0(),pick:[],bg:null
}),PAL=["#e04f43","#3b82f6","#f29a2e","#9b5de5","#17b8a6","#ec5fa8","#9a6a3f","#f3f1ea"],PAL_NAME=["Red","Blue","Orange","Purple","Teal","Pink","Brown","White"],PAL_DARK=[0,0,1,0,1,0,0,1],TIMERS=[[0,"No timer"],[30,"30 seconds"],[45,"45 seconds"],[60,"1 minute"],[90,"90 seconds"],[120,"2 minutes"],[180,"3 minutes"],[300,"5 minutes"]],DEV_TXT={
K:"Move the robber and steal a card.",V:"Worth 1 point. Hidden until you win.",R:"Place 2 roads for free.",P:"Take any 2 cards from the bank.",M:"Take all of one resource from everyone."},DEV_G={
K:"⚔",V:"★",R:"≡",P:"+2",M:"ALL"},PIPS={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]},newUi=()=>({build:null,panel:null,sel:newSel(),revealed:-1,lname:lsGet("hexhold-name")||"",
lcolor:null,rollN:null,turnKey:null,dl:0,devSeen:{}});let ui=newUi();const preview={board:newBoard("classic"),pc:{v:{},e:{}},t:{}};preview.t.robber=preview.board.hex.findIndex(e=>"desert"===e.res)
;const FX=document.createElement("div");function toast(e){const t=$("#toast");t.textContent=e,t.hidden=!1,clearTimeout(toast.tm),toast.tm=setTimeout(()=>{t.hidden=!0},3200)}function fx(e,t){
const a=document.createElement("div");a.className="fxitem",a.innerHTML=e,FX.isConnected||document.body.appendChild(FX),FX.appendChild(a),setTimeout(()=>{try{a.remove()}catch(e){}},t)}function beep(){try{
const e=window.AudioContext||window.webkitAudioContext,t=beep.a||(beep.a=new e),a=t.createOscillator(),n=t.createGain();a.frequency.value=660,n.gain.value=.05,a.connect(n),n.connect(t.destination),
a.start(),a.stop(t.currentTime+.18)}catch(e){}}function ctl(e){return"local"===mode||e>=0&&e===mySeat}function viewSeat(){if("online"===mode)return mySeat
;if("discard"===S.t.phase)for(let e=0;e<S.meta.n;e++)if(P(S,e).disc)return e;return S.t.cur}function ser(e){const t={};return KEYS.forEach(a=>{void 0!==e[a]&&(t[a]=JSON.stringify(e[a]))}),t}
function parse(e){const t={};return KEYS.forEach(a=>{if("string"==typeof e[a])try{t[a]=JSON.parse(e[a])}catch(e){}}),t}function seatOf(e){for(const t of SEATS)if(e["p"+t]&&e["p"+t].uid===pid)return t
;return-1}function fmt(e){const t=RES.filter(t=>e[t]>0).map(t=>e[t]+" "+t);return t.length?t.join(" + "):"nothing"}function colIdx(e,t){const a=e&&e["p"+t];return a&&null!=a.color?a.color:t}
function colOf(e){return PAL[colIdx(S,e)]}function inkOf(e){return PAL_DARK[colIdx(S,e)]?"#1d1503":"#ffffff"}function die(e,t){let a=""
;for(let t=0;t<9;t++)a+="<i"+(PIPS[e].indexOf(t)>=0?' class="on"':"")+"></i>";return'<div class="die'+(t?" "+t:"")+'">'+a+"</div>"}function enqueue(e){busyN++,chain=chain.then(e).catch(()=>{
toast("That move could not be saved. Check your connection.")}).then(async()=>{if(busyN--,0===busyN&&code)try{const e=code,t=await Net.load(e);0===busyN&&e===code&&t&&t.meta&&loadDoc(t)}catch(e){}})}
function sync(e){if("local"===mode)return void lsSet("hexhold-local",JSON.stringify(S));const t=ser(S),a={};let n=!1;for(const o in t)t[o]!==e[o]&&(a[o]=t[o],n=!0);if(n){const e=code
;enqueue(()=>Net.update(e,a))}}function autoStep(){if(S&&"play"===S.meta.status&&"discard"===S.t.phase&&ctl(S.t.cur)){let e=0;for(let t=0;t<S.meta.n;t++)e+=P(S,t).disc;e||act(S,S.t.cur,{k:"discDone"})
}}function doAct(e,t){const a=ser(S),n=act(S,e,t);n?toast(n):(ui.build=null,ui.panel=null,ui.sel=newSel(),autoStep(),sync(a),render())}function loadDoc(e){const t=S?S.t&&S.t.phase:null
;lastRaw=JSON.stringify(e),S=parse(e),mySeat=seatOf(S),netNote="",S.board&&useShape(S.board.shape),S.t&&S.t.phase!==t&&(ui.build=null);const a=ser(S);if(autoStep(),
S.meta&&"lobby"===S.meta.status&&mySeat>=0&&SEATS.some(e=>e<mySeat&&S["p"+e]&&S["p"+e].color===P(S,mySeat).color)){const e=P(S,mySeat);e.color=PAL.findIndex((t,a)=>!colorTaken(S,a)&&a!==e.color),
ui.lcolor=e.color}sync(a),render()}function subscribe(){mode="online",S=null,lastRaw="",lsSet("hexhold-room",code);try{location.hash!=="#room-"+code&&(location.hash="room-"+code)}catch(e){}
clearTimeout(loadTimer),loadTimer=setTimeout(()=>{netNote="Can't reach the room yet. Still trying.",render()},1e4),unsub=Net.subscribe(code,e=>{e&&e.meta&&(clearTimeout(loadTimer),
busyN>0||JSON.stringify(e)===lastRaw||loadDoc(e))}),render()}function leave(){if(unsub)try{unsub()}catch(e){}unsub=null,S=null,mode=null,mySeat=-1,code=null,netNote="",clearTimeout(loadTimer),
ui=newUi();try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}render()}async function createRoom(){const e="ABCDEFGHJKLMNPQRSTUVWXYZ";try{for(let t=0;t<5;t++){let t=""
;for(let a=0;a<4;a++)t+=e[Math.floor(24*Math.random())];const a={meta:{status:"lobby",host:pid,code:t,goal:10,timer:0,showBank:!0,openHands:!1},board:newBoard("classic")};if(SEATS.forEach(e=>{
a["p"+e]=null}),await Net.create(t,ser(a)))return code=t,void subscribe()}}catch(e){}toast("Could not create the room. Try again.")}async function joinRoom(e){try{const t=await Net.load(e)
;if(!t||!t.meta)return void toast("No room with the code "+e+".")}catch(e){return void toast("Could not reach that room. Try again.")}mode&&leave(),code=e,subscribe()}function colorTaken(e,t){
return SEATS.some(a=>e["p"+a]&&e["p"+a].uid!==pid&&e["p"+a].color===t)}async function sit(){const e=(ui.lname||"").trim().slice(0,16);if(!e){toast("Enter your name first.");const e=$("#lname")
;return void(e&&e.focus())}lsSet("hexhold-name",e);let t=ui.lcolor;if(null==t&&mySeat>=0&&(t=P(S,mySeat).color),(null==t||colorTaken(S,t))&&(t=PAL.findIndex((e,t)=>!colorTaken(S,t))),ui.lcolor=t,
mySeat>=0){const a=ser(S),n=P(S,mySeat);return n.name=e,n.color=t,sync(a),void render()}try{const a=code,n=parse(await Net.load(a))
;if(!n.meta||"lobby"!==n.meta.status)return void toast("This game has already started.");colorTaken(n,t)&&(t=PAL.findIndex((e,t)=>!colorTaken(n,t)),ui.lcolor=t)
;for(const o of SEATS)if(!n["p"+o]&&await Net.claim(a,"p"+o,JSON.stringify(newPlayer(pid,e,t)))){const e=await Net.load(a);return void(0===busyN&&a===code&&e&&e.meta&&loadDoc(e))}
toast("All six seats are taken.")}catch(e){toast("Could not take a seat. Check your connection.")}}function forceTurn(){const e=ser(S),t=S.t.turnN;log(S,P(S,S.t.cur).name+" ran out of time.")
;for(let e=0;e<14&&"over"!==S.t.phase&&S.t.turnN===t&&forceStep(S);e++);ui.build=null,ui.panel=null,ui.sel=newSel(),sync(e),render()}function tick(){
if(!(S&&S.t&&S.meta&&"play"===S.meta.status&&S.meta.timer&&ui.dl&&"over"!==S.t.phase))return;const e=ui.dl-Date.now(),t=Math.max(0,Math.ceil(e/1e3)),a=$("#clock"),n=$("#clockbar")
;if(a&&(a.textContent=Math.floor(t/60)+":"+String(t%60).padStart(2,"0"),a.className="clock"+(t<=10?" low":"")),n&&(n.style.width=Math.max(0,Math.min(100,e/(10*S.meta.timer)))+"%"),e>0||busyN>0)return
;let o=ctl(S.t.cur);!o&&"online"===mode&&mySeat>=0&&(o=S.meta.host===pid&&e<-6e3||e<-15e3-2e3*mySeat),o&&forceTurn()}function boardSVG(e,t,a){useShape(e.board.shape)
;const n=e=>e.v.map(e=>G.V[e].x.toFixed(1)+","+G.V[e].y.toFixed(1)).join(" ")
;let o='<defs><linearGradient id="shine" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".24"/><stop offset="1" stop-color="#000" stop-opacity=".16"/></linearGradient></defs>'
;G.hex.forEach(e=>{o+=`<polygon class="rim" points="${n(e)}"/>`}),e.board.ports.forEach(e=>{const t=G.E[e.e],a=G.hex[t.hex[0]],n=G.mid(e.e);let s=n[0]-a.x,r=n[1]-a.y;const l=Math.hypot(s,r);s/=l,r/=l
;const i=n[0]+36*s,d=n[1]+36*r,c=G.V[t.a],u=G.V[t.b]
;o+=`<g class="port"><line x1="${c.x.toFixed(1)}" y1="${c.y.toFixed(1)}" x2="${i.toFixed(1)}" y2="${d.toFixed(1)}"/><line x1="${u.x.toFixed(1)}" y1="${u.y.toFixed(1)}" x2="${i.toFixed(1)}" y2="${d.toFixed(1)}"/><circle cx="${i.toFixed(1)}" cy="${d.toFixed(1)}" r="15" class="f-${e.type}"/><text x="${i.toFixed(1)}" y="${(d+3.5).toFixed(1)}">${"any"===e.type?"3:1":"2:1"}</text><title>${"any"===e.type?"Harbor: trade any 3 matching cards for 1":"Harbor: trade 2 "+e.type+" for 1"}</title></g>`
}),G.hex.forEach((t,s)=>{const r=e.board.hex[s],l="sheep"===r.res||"wheat"===r.res||"desert"===r.res
;if(o+=`<polygon class="hx f-${r.res}" points="${n(t)}"/><polygon class="sh" points="${n(t)}"/><text class="hl${l?" dk":""}" x="${t.x.toFixed(1)}" y="${(t.y-24).toFixed(1)}">${r.res.toUpperCase()}</text>`,
r.num){const n=6===r.num||8===r.num?" hot":"",l=a===r.num&&s!==e.t.robber
;o+=`<circle class="tk${l?" lit":""}" cx="${t.x.toFixed(1)}" cy="${(t.y+6).toFixed(1)}" r="${l?21:18}"/><text class="tn${n}" x="${t.x.toFixed(1)}" y="${(t.y+10).toFixed(1)}">${r.num}</text><text class="tp${n}" x="${t.x.toFixed(1)}" y="${(t.y+19).toFixed(1)}">${"•".repeat(6-Math.abs(7-r.num))}</text>`
}});for(const t in e.pc.e){
const a=G.E[t],n=G.V[a.a],s=G.V[a.b],r=.16,l=n.x+(s.x-n.x)*r,i=n.y+(s.y-n.y)*r,d=s.x+(n.x-s.x)*r,c=s.y+(n.y-s.y)*r,u=`x1="${l.toFixed(1)}" y1="${i.toFixed(1)}" x2="${d.toFixed(1)}" y2="${c.toFixed(1)}"`
;o+=`<line class="roadbg" ${u}/><line class="road s${e.pc.e[t]}" ${u}/>`}if(e.t.robber>=0){const t=G.hex[e.t.robber]
;o+=`<g class="robber"><ellipse cx="${(t.x-30).toFixed(1)}" cy="${(t.y+12).toFixed(1)}" rx="10" ry="12"/><circle cx="${(t.x-30).toFixed(1)}" cy="${(t.y-6).toFixed(1)}" r="7"/><title>Robber</title></g>`
}for(const t in e.pc.v){const a=G.V[t],n=a.x,s=a.y,r=e.pc.v[t]
;o+=1===r[1]?`<path class="bld p${r[0]}" d="M${n-9} ${s+8}V${s-3}L${n} ${s-12}L${n+9} ${s-3}V${s+8}Z"/>`:`<path class="bld p${r[0]}" d="M${n-13} ${s+9}V${s-2}H${n-2}V${s-9}L${n+5} ${s-16}L${n+13} ${s-9}V${s+9}Z"/>`
}return t&&(t.h.forEach(e=>{o+=`<polygon class="hoth" data-do="h" data-i="${e}" points="${n(G.hex[e])}"/>`}),t.e.forEach(e=>{const t=G.V[G.E[e].a],a=G.V[G.E[e].b]
;o+=`<line class="hote" data-do="e" data-i="${e}" x1="${t.x.toFixed(1)}" y1="${t.y.toFixed(1)}" x2="${a.x.toFixed(1)}" y2="${a.y.toFixed(1)}"/>`}),t.v.forEach(e=>{
o+=`<circle class="hotv" data-do="v" data-i="${e}" cx="${G.V[e].x.toFixed(1)}" cy="${G.V[e].y.toFixed(1)}" r="11"/>`})),`<svg viewBox="${G.vb.join(" ")}" role="img" aria-label="Game board">${o}</svg>`
}function computeHot(){const e=S.t,t=e.cur,a={v:[],e:[],h:[]};if(!ctl(t)||"over"===e.phase)return a;const n=G.V.map((e,t)=>t),o=G.E.map((e,t)=>t)
;return"setupS"===e.phase?a.v=n.filter(e=>canSettle(S,t,e,!0)):"setupR"===e.phase?a.e=G.V[e.lastSet].edges.filter(e=>null==S.pc.e[e]):"freeRoad"===e.phase||"main"===e.phase&&"road"===ui.build?a.e=o.filter(e=>roadOK(S,t,e)):"robber"===e.phase?a.h=G.hex.map((e,t)=>t).filter(t=>t!==e.robber):"main"===e.phase&&"settle"===ui.build?a.v=n.filter(e=>canSettle(S,t,e,!1)):"main"===e.phase&&"city"===ui.build&&(a.v=n.filter(e=>S.pc.v[e]&&S.pc.v[e][0]===t&&1===S.pc.v[e][1])),
a}FX.id="fx",(($("#toast")||{}).parentNode||document.body).appendChild(FX)
;const costDots=e=>'<span class="cost">'+RES.map(t=>Array(e[t]||0).fill(`<i class="dot bg-${t}" title="${t}"></i>`).join("")).join("")+"</span>";function cards(e){
return'<div class="hand">'+RES.map(t=>`<div class="rc bg-${t} ${t}${e[t]?"":" zero"}"><b>${e[t]}</b><span>${t}</span></div>`).join("")+"</div>"}function stepRow(e){
return'<div class="hand">'+RES.map(t=>`<div class="rc bg-${t} ${t}"><b>${ui.sel[e][t]}</b><span>${t}</span><div class="st"><button data-do="step" data-side="${e}" data-r="${t}" data-d="-1" aria-label="Fewer ${t}">−</button><button data-do="step" data-side="${e}" data-r="${t}" data-d="1" aria-label="More ${t}">+</button></div></div>`).join("")+"</div>"
}function pickRow(e,t,a,n){
return'<div class="hand">'+RES.map(o=>`<button class="rc pick bg-${o} ${o}${n===o?" sel":""}" data-do="${e}" data-r="${o}" ${a&&a(o)?"disabled":""}><b>${t?t(o):"+1"}</b><span>${o}</span></button>`).join("")+"</div>"
}function devCard(e,t){return`<div class="dcard k${e}"><span class="dg">${DEV_G[e]}</span><b>${DEV_NAME[e]}</b><small>${DEV_TXT[e]}</small>${t||""}</div>`}function stackStyle(e,t){
const a=Math.min(7,Math.ceil(e/4)),n=[];for(let e=1;e<=a;e++)n.push(`0 ${3*e-1}px 0 ${t}`,`0 ${3*e}px 0 rgba(0,0,0,.5)`);return`box-shadow:${n.join(",")||"none"};margin-bottom:${3*a+2}px`}
function bankHTML(){if(!S.meta.showBank)return"";const e=bank(S)
;return'<div class="card"><h3>Bank</h3><div class="bank">'+RES.map(t=>`<div class="stkw${e[t]?"":" zero"}"><div class="stk bg-${t} ${t}" style="${stackStyle(e[t],"var(--"+t+")")}"><b>${e[t]}</b></div><span>${t}</span></div>`).join("")+`<div class="stkw${S.dk.length?"":" zero"}"><div class="stk devk" style="${stackStyle(S.dk.length,"var(--devc)")}"><b>${S.dk.length}</b></div><span>dev</span></div></div></div>`
}function promptText(){const e=S.t,t=ctl(e.cur);switch(e.phase){case"over":return"Reached "+S.meta.goal+" points. Game over.";case"setupS":
return t?"Place a settlement on a glowing spot.":"Placing a settlement.";case"setupR":return t?"Place a road next to it.":"Placing a road.";case"roll":return t?"Roll the dice.":"About to roll."
;case"discard":{const e=[];for(let t=0;t<S.meta.n;t++)P(S,t).disc&&e.push(P(S,t).name+" ("+P(S,t).disc+")");return"Rolled a 7. Discarding: "+e.join(", ")}case"robber":
return t?"Move the robber to another tile.":"Moving the robber.";case"steal":return t?"Choose who to steal from.":"Choosing who to steal from.";case"freeRoad":
return t?"Place "+e.free+" free road"+(e.free>1?"s":"")+".":"Placing free roads.";default:
return ui.build&&t?"Tap a glowing spot on the board.":t?"Build, trade, or end the turn.":"Building and trading."}}function gameHTML(){
const e=S.t,t=S.meta.n,a=e.cur,n=P(S,a),o=viewSeat(),s=ctl(a),r="main"===e.phase,l="over"===e.phase,i=l?e.winner:a,d="online"===mode&&i===mySeat,c=`<div class="turnbar${d&&!l?" me":""}" style="background:${colOf(i)};color:${inkOf(i)}"><div class="tb-l"><span class="tb-name">${l?esc(P(S,i).name)+" wins!":d?"Your turn":esc(n.name)+"’s turn"}</span><span class="tb-sub">${esc(promptText())}</span></div>${S.meta.timer&&!l?'<span class="clock" id="clock"></span><i id="clockbar"></i>':""}</div>`
;let u=`<div class="row sb"><div class="dicebox">${e.dice?die(e.dice[0])+die(e.dice[1],"r")+`<b class="sum">${e.dice[0]+e.dice[1]}</b>`:'<span class="note">No roll yet this turn</span>'}</div><div class="goal">First to <b>${S.meta.goal}</b> points</div></div>`
;if(netNote&&(u+=`<div class="note">${esc(netNote)}</div>`),"online"===mode&&mySeat<0&&(u+='<div class="note">You are watching this game.</div>'),
l)"local"!==mode&&S.meta.host!==pid||(u+='<div class="row"><button class="btn primary big" data-do="again">Play again</button></div>');else if(s&&("roll"===e.phase&&(u+='<div class="row"><button class="btn primary big" data-do="roll">Roll dice</button></div>'),
"steal"===e.phase&&(u+='<div class="row">'+e.cands.map(e=>`<button class="btn" data-do="steal" data-s="${e}"><i class="dot b${e}"></i>Steal from ${esc(P(S,e).name)}</button>`).join("")+"</div>"),
"freeRoad"===e.phase&&(u+='<div class="row"><button class="btn" data-do="skipFree">Done placing</button></div>'),r)){
const e=(e,t,a,n)=>`<button class="btn${ui.build===e?" on":""}" data-do="build" data-x="${e}" ${n?"":"disabled"}>${t} ${costDots(a)}</button>`
;u+='<div class="row">'+e("road","Road",COST.road,has(n.hand,COST.road)&&countE(S,a)<15)+e("settle","Settlement",COST.settle,has(n.hand,COST.settle)&&countV(S,a,1)<5)+e("city","City",COST.city,has(n.hand,COST.city)&&countV(S,a,2)<4&&countV(S,a,1)>0)+`<button class="btn" data-do="buyDev" ${has(n.hand,COST.dev)&&S.dk.length?"":"disabled"}>Dev card ${costDots(COST.dev)}</button></div>`+`<div class="row"><button class="btn${"bank"===ui.panel?" on":""}" data-do="panel" data-x="bank">Trade with bank</button><button class="btn${"offer"===ui.panel?" on":""}" data-do="panel" data-x="offer">Offer a trade</button><button class="btn primary" data-do="end" style="margin-left:auto">End turn</button></div>`
}let h=""
;s&&r&&"bank"===ui.panel?h=`<div class="card"><h3>Trade with the bank</h3><div class="note">Pick what you give. The number is how many it costs you.</div>${pickRow("bankGive",e=>ratio(S,a,e),e=>n.hand[e]<ratio(S,a,e),ui.sel.bg)}`+(ui.sel.bg?`<div class="note">Pick the one card you get.</div>${pickRow("bankGet",null,e=>e===ui.sel.bg||bank(S)[e]<1)}`:"")+"</div>":s&&r&&"offer"===ui.panel?h=`<div class="card"><h3>Offer a trade</h3><div class="note">You give</div>${stepRow("give")}<div class="note">You want</div>${stepRow("get")}<div class="row"><button class="btn primary" data-do="offer">Send offer</button></div></div>`:s&&r&&"plenty"===ui.panel?h=`<div class="card"><h3>Year of plenty</h3><div class="note">Take any two cards from the bank.${ui.sel.pick.length?" Picked: "+ui.sel.pick.join(", ")+".":""}</div>${pickRow("pickP",null,e=>bank(S)[e]<1)}</div>`:s&&r&&"mono"===ui.panel&&(h=`<div class="card"><h3>Monopoly</h3><div class="note">Every other player gives you all of one resource.</div>${pickRow("pickM",()=>"All")}</div>`)
;let p="";if(S.tr){let e="";for(let n=0;n<t;n++)if(n!==a){const t=P(S,n);let a=""
;a="yes"===t.ans?'<span class="tag">accepts</span>'+(s?` <button class="btn small primary" data-do="accept" data-s="${n}">Trade</button>`:""):"no"===t.ans?'<span class="tag">declines</span>':ctl(n)?`<button class="btn small primary" data-do="ans" data-s="${n}" data-y="1" ${has(t.hand,S.tr.get)?"":"disabled"}>Accept</button> <button class="btn small" data-do="ans" data-s="${n}" data-y="0">Decline</button>`:'<span class="note">thinking</span>',
e+=`<div class="dev"><span class="row"><i class="dot b${n}"></i>${esc(t.name)}</span><span>${a}</span></div>`}
p=`<div class="card hi"><h3>Trade offer</h3><div>${esc(n.name)} gives <b>${fmt(S.tr.give)}</b> for <b>${fmt(S.tr.get)}</b>.</div><div class="devs">${e}</div>${s?'<div class="row"><button class="btn small" data-do="cancelTrade">Withdraw offer</button></div>':""}</div>`
}let m="";for(let e=0;e<t;e++){const t=P(S,e),n=e===a&&!l
;m+=`<div class="pl${n?" cur":""}" style="--c:${colOf(e)}"><span class="nm">${n?'<i class="arrow">▶</i>':""}${esc(t.name)}${"online"===mode&&e===mySeat?" (you)":""}${S.aw.road===e?'<span class="tag">Longest road</span>':""}${S.aw.army===e?'<span class="tag">Largest army</span>':""}</span><span class="vp" title="Victory points">${vp(S,e,!!l)}<small>/${S.meta.goal}</small></span><span class="meta">${total(t.hand)} cards · ${t.dev.length+t.newDev.length} dev · ${t.knights} knights · road ${roadLen(S,e)}</span>${S.meta.openHands?'<span class="mini">'+RES.map(e=>`<i class="chip bg-${e} ${e}" title="${e}">${t.hand[e]}</i>`).join("")+"</span>":""}</div>`
}let v="";if(o>=0&&!l){const t=P(S,o)
;if("local"===mode&&ui.revealed!==o)v=`<div class="card"><h3>${esc(t.name)}'s hand</h3><div class="note">Pass the device to ${esc(t.name)}, then show the cards.</div><div class="row"><button class="btn primary" data-do="reveal">Show ${esc(t.name)}'s cards</button></div></div>`;else if("discard"===e.phase&&t.disc)v=`<div class="card hi"><h3>${esc(t.name)}: discard ${t.disc}</h3><div class="note">You hold ${fmt(t.hand)}.</div>${stepRow("give")}<div class="row"><button class="btn primary" data-do="discard" ${total(ui.sel.give)===t.disc?"":"disabled"}>Discard ${total(ui.sel.give)} of ${t.disc}</button></div></div>`;else{
const n=o===a,s=t.dev.map(e=>[e,!0]).concat(t.newDev.map(e=>[e,!1])).map(([a,o])=>{let s=""
;return"V"===a?s='<span class="tag">+1 point</span>':o?n&&!t.playedDev&&(r||"K"===a&&"roll"===e.phase)&&(s=`<button class="btn small primary" data-do="play" data-x="${a}">Play</button>`):s='<span class="tag">Playable next turn</span>',
devCard(a,s)}).join("")
;v=`<div class="card"><h3>${"online"===mode?"Your hand":esc(t.name)+"'s hand"} · ${vp(S,o,!0)} points</h3>${cards(t.hand)}${s?'<h3>Development cards</h3><div class="dcards">'+s+"</div>":""}</div>`}}
const f='<div class="card"><h3>Log</h3><div class="log">'+S.lg.slice().reverse().map(e=>"<div>"+esc(e)+"</div>").join("")+"</div></div>",b=e.dice&&(r||l)?e.dice[0]+e.dice[1]:0
;return`<div class="layout"><div class="col">${c}<div class="sea">${boardSVG(S,computeHot(),b)}</div><div class="event">${esc(S.lg[S.lg.length-1]||"")}</div></div><div class="col"><div class="card">${u}</div>${p}${h}${v}<div class="card"><h3>Players</h3><div class="players">${m}</div></div>${bankHTML()}${f}${rulesHTML()}</div></div>`
}function rulesHTML(){
return`<details class="card"><summary>How to play</summary><ul><li>Setup: everyone places a settlement and a road, then again in reverse order. Your second settlement pays out its tiles.</li><li>On your turn roll the dice. Every tile with that number pays 1 card per settlement and 2 per city next to it.</li><li>Costs: road ${costDots(COST.road)}, settlement ${costDots(COST.settle)}, city ${costDots(COST.city)}, development card ${costDots(COST.dev)}.</li><li>Settlements need a road of yours and must be two corners away from any other building.</li><li>A 7 makes anyone holding more than 7 cards discard half. The roller moves the robber, which blocks that tile, and steals a card.</li><li>Bank trades cost 4 of a kind for 1. Harbors make that 3, or 2 for the named resource.</li><li>Longest road (5 or more) and largest army (3 or more knights) are worth 2 points each. The host sets how many points win.</li><li>If a turn timer is on and it runs out, the game finishes that turn for you.</li></ul></details>`
}function shapeOptions(e){return Object.keys(SHAPES).map(t=>`<option value="${t}" ${t===e?"selected":""}>${SHAPES[t].name}</option>`).join("")}function goalOptions(e){let t=""
;for(let a=5;a<=20;a++)t+=`<option value="${a}" ${a===e?"selected":""}>${a} points</option>`;return t}function timerOptions(e){
return TIMERS.map(t=>`<option value="${t[0]}" ${t[0]===e?"selected":""}>${t[1]}</option>`).join("")}function timerName(e){const t=TIMERS.find(t=>t[0]===e);return t?t[1]:e+" seconds"}
function settingsHTML(e,t){
return`<div class="grid2"><label class="field" for="${e}goal">Points to win<select id="${e}goal">${goalOptions(t.goal)}</select></label><label class="field" for="${e}timer">Turn timer<select id="${e}timer">${timerOptions(t.timer)}</select></label></div><label class="check" for="${e}showBank"><input type="checkbox" id="${e}showBank" ${t.showBank?"checked":""}> Show how many cards the bank has left</label><label class="check" for="${e}openHands"><input type="checkbox" id="${e}openHands" ${t.openHands?"checked":""}> Open hands: everyone sees everyone's resource cards</label>`
}function roomHTML(){
const e=S.meta.host===pid,t=SEATS.filter(e=>S["p"+e]),a=location.origin+location.pathname+"#room-"+S.meta.code,n=mySeat>=0?P(S,mySeat):null,o=SHAPES[S.board.shape]||SHAPES.classic,s=S.meta
;let r=null!=ui.lcolor?ui.lcolor:n?n.color:null;(null==r||colorTaken(S,r))&&(r=PAL.findIndex((e,t)=>!colorTaken(S,t)));const l=t.map(e=>{const t=S["p"+e]
;return`<div class="pl" style="--c:${colOf(e)}"><span class="nm">${esc(t.name)}${t.uid===pid?" (you)":""}</span><span class="note">${t.uid===s.host?"host":""}</span></div>`
}).join("")+(t.length<6?`<div class="note">${6-t.length} open seat${5===t.length?"":"s"}. 2 to 6 players.</div>`:""),i=PAL.map((e,t)=>`<button class="sw${t===r?" sel":""}" style="background:${e}" data-do="color" data-i="${t}" ${colorTaken(S,t)?"disabled":""} aria-label="${PAL_NAME[t]}" title="${PAL_NAME[t]}${colorTaken(S,t)?" (taken)":""}"></button>`).join(""),d=`<div class="card"><h3>${n?"Your seat":"Take a seat"}</h3><label class="field" for="lname">Your name<input id="lname" maxlength="16" value="${esc(ui.lname)}" placeholder="Name" autocomplete="off"></label><div class="field">Your color<div class="row">${i}</div></div><div class="row">${n?'<button class="btn primary" data-do="sit">Save name</button><button class="btn" data-do="stand">Leave seat</button>':`<button class="btn primary" data-do="sit" ${t.length>=6?"disabled":""}>Take a seat</button>`}</div></div>`,c=e?`<div class="card"><h3>Game settings</h3><label class="field" for="shape">Map<select id="shape">${shapeOptions(S.board.shape)}</select></label><div class="note">${o.blurb}${t.length>4&&"grand"!==S.board.shape&&"crater"!==S.board.shape?" With 5 or 6 players, Grand island or Crater lake gives everyone room.":""}</div><div class="row"><button class="btn" data-do="reroll">Randomize map</button></div>${settingsHTML("",s)}</div>`:`<div class="card"><h3>Game settings</h3><div class="devs"><div class="dev"><span>Map</span><b>${o.name}</b></div><div class="dev"><span>Points to win</span><b>${s.goal}</b></div><div class="dev"><span>Turn timer</span><b>${timerName(s.timer)}</b></div><div class="dev"><span>Bank card counts</span><b>${s.showBank?"Shown":"Hidden"}</b></div><div class="dev"><span>Hands</span><b>${s.openHands?"Open to everyone":"Private"}</b></div></div><div class="note">The host picks the settings.</div></div>`,u=`<div class="card"><h3>Players</h3><div class="players">${l||'<div class="note">Nobody is seated yet.</div>'}</div>${netNote?`<div class="note">${esc(netNote)}</div>`:""}<div class="row">${e?`<button class="btn primary big" data-do="startRoom" ${t.length>=2?"":"disabled"}>Start game</button><span class="note">Turn order is shuffled.</span>`:'<span class="note">Waiting for the host to start.</span>'}</div></div>`
;return`<div class="home"><div class="col"><div class="hero"><h2>Room ${esc(s.code)}</h2><p>Send this link to your friends. They pick their own name and color when they open it.</p></div><div class="row linkrow"><input id="invite" readonly value="${esc(a)}" aria-label="Invite link"><button class="btn primary" data-do="copy">Copy invite link</button></div><div class="sea">${boardSVG({
board:S.board,pc:{v:{},e:{}},t:{robber:S.board.hex.findIndex(e=>"desert"===e.res)}})}</div></div><div class="col">${d}${u}${c}${rulesHTML()}</div></div>`}function homeHTML(){
const e=lsGet("hexhold-local");let t="";const a=/^#room-([A-Za-z]{4})$/.exec(location.hash||"");return t=a?a[1].toUpperCase():lsGet("hexhold-room")||"",
`<div class="home"><div class="col"><div class="hero"><h2>Claim the island before your friends do.</h2><p>Roll for resources, build roads, settlements and cities, trade hard, and race to the points target. For 2 to 6 players, each on their own device.</p></div><div class="sea">${boardSVG(preview)}</div></div><div class="col"><div class="card"><h3>Play online</h3><div class="row"><button class="btn primary big" id="btnCreate" data-do="create" disabled>Create a room</button></div><div class="note">You get an invite link to send. Everyone picks a name and color in the room. The host picks the map, points to win, and turn timer.</div><div class="grid2"><label class="field" for="rc">Have a room code?<input id="rc" maxlength="4" value="${esc(t)}" placeholder="ABCD" autocapitalize="characters"></label><div class="field">&nbsp;<button class="btn" id="btnJoin" data-do="join" disabled>Join room</button></div></div><div class="note" id="onlineNote"></div></div><details class="card"><summary>Pass and play on one device</summary><div class="grid2"><label class="field" for="np">Players<select id="np"><option>2</option><option selected>3</option><option>4</option><option>5</option><option>6</option></select></label><label class="field" for="lshape">Map<select id="lshape">${shapeOptions("classic")}</select></label></div>${settingsHTML("l",{
goal:10,timer:0,showBank:!0,openHands:!1
})}<div class="grid2">${SEATS.map(e=>`<label class="field" for="n${e}" id="f${e}" ${e>2?"hidden":""}><span class="row"><i class="dot" style="background:${PAL[e]}"></i>Player ${e+1}</span><input id="n${e}" maxlength="16" value="Player ${e+1}"></label>`).join("")}</div><div class="row"><button class="btn primary" data-do="localStart">Start game</button>${e?'<button class="btn" data-do="resume">Resume saved game</button>':""}</div></details>${rulesHTML()}</div></div>`
}function paintOnline(){const e=$("#onlineNote");if(!e)return;const t="ready"===onlineState;$("#btnCreate").disabled=!t,$("#btnJoin").disabled=!t,
e.textContent="checking"===onlineState?"Checking whether online play is available…":t?"":"Online play could not load. Refresh the page to try again."}function effects(){
if(!S||!S.t||!S.meta||"play"!==S.meta.status)return ui.rollN=null,ui.turnKey=null,void(ui.devSeen={});const e=S.t
;null!=ui.rollN&&e.rollN!==ui.rollN&&e.dice&&fx(`<div class="fxbox"><div class="fxdice">${die(e.dice[0])}${die(e.dice[1],"r")}</div><b>${e.dice[0]+e.dice[1]}</b><span>${esc(P(S,e.cur).name)} rolled</span></div>`,1900),
ui.rollN=e.rollN||0,ui.turnKey!==e.turnN&&(ui.dl=null==ui.turnKey?e.deadline:S.meta.timer?Date.now()+1e3*S.meta.timer:0,
null!=ui.turnKey&&"online"===mode&&e.cur===mySeat&&"over"!==e.phase&&(fx('<div class="fxbox turn"><b>Your turn</b></div>',1300),beep()),ui.turnKey=e.turnN);const t=viewSeat();if(t>=0&&P(S,t)){
const a=P(S,t).newDev,n=t+":"+e.turnN;if(ui.devSeen.k===n&&a.length>ui.devSeen.n&&("online"===mode||ui.revealed===t)){
fx('<div class="fxbox draw"><span>You drew</span>'+devCard(a[a.length-1],'<button class="btn primary" data-do="fxClose">Got it</button>')+"</div>",9e3)}ui.devSeen={k:n,n:a.length}}tick()}
function render(){const e=$("#roomBar"),t=$("#view");for(const e of SEATS)t.style.setProperty("--pl"+e,PAL[colIdx(S,e)]);if(!mode)return e.innerHTML="",t.innerHTML=homeHTML(),paintOnline(),
void effects();if(e.innerHTML=("online"===mode?`Room <span class="code">${esc(code)}</span>`:"Pass and play")+' <button class="btn small" data-do="leave">Leave</button>',
!S||!S.meta)return void(t.innerHTML=`<div class="card"><div class="prompt">Joining room ${esc(code||"")}…</div>${netNote?`<div class="note">${esc(netNote)}</div>`:""}</div>`)
;null==S.meta.goal&&(S.meta.goal=10),S.board&&useShape(S.board.shape);const a=$(".log"),n=a?a.scrollTop:0,o=document.activeElement,s=o&&o.id,r=o&&o.selectionStart
;if(t.innerHTML="lobby"===S.meta.status?roomHTML():gameHTML(),$(".log")&&($(".log").scrollTop=n),s){const e=document.getElementById(s);if(e&&e!==document.activeElement){e.focus();try{
e.setSelectionRange(r,r)}catch(e){}}}effects()}document.addEventListener("input",e=>{"lname"===e.target.id&&(ui.lname=e.target.value)}),document.addEventListener("change",e=>{const t=e.target.id
;if("np"===t){const t=+e.target.value;for(const e of SEATS)$("#f"+e).hidden=e>=t}if(!S||!S.meta||"lobby"!==S.meta.status||S.meta.host!==pid||"online"!==mode)return;const a=ser(S)
;if("shape"===t)S.board=newBoard(e.target.value);else if("goal"===t)S.meta.goal=+e.target.value;else if("timer"===t)S.meta.timer=+e.target.value;else if("showBank"===t)S.meta.showBank=e.target.checked;else{
if("openHands"!==t)return;S.meta.openHands=e.target.checked}sync(a),render()}),document.addEventListener("click",e=>{const t=e.target.closest("[data-do]");if(!t||t.disabled)return
;const a=t.dataset,n=S&&S.t?S.t.cur:-1;switch(a.do){case"fxClose":{const e=t.closest(".fxitem");return void(e&&e.remove())}case"create":return t.disabled=!0,void createRoom().then(()=>{
mode||(t.disabled=!1)});case"join":{const e=($("#rc").value||"").trim().toUpperCase();return/^[A-Z]{4}$/.test(e)?(t.disabled=!0,void joinRoom(e).then(()=>{mode||(t.disabled=!1)
})):void toast("Room codes are 4 letters.")}case"sit":return void sit();case"stand":{if(mySeat<0)return;const e=ser(S);return S["p"+mySeat]=null,mySeat=-1,sync(e),void render()}case"color":
return ui.lcolor=+a.i,void(mySeat>=0?sit():render());case"reroll":{const e=ser(S);return S.board=newBoard(S.board.shape),sync(e),void render()}case"copy":{
const e=$("#invite"),t=()=>toast("Invite link copied."),a=()=>{e.focus(),e.select(),toast("Select the link and copy it.")};try{navigator.clipboard.writeText(e.value).then(t,a)}catch(e){a()}return}
case"localStart":{const e=+$("#np").value;S={meta:{status:"lobby",code:"local",goal:+$("#lgoal").value,timer:+$("#ltimer").value,showBank:$("#lshowBank").checked,openHands:$("#lopenHands").checked},
board:newBoard($("#lshape").value)};for(let t=0;t<e;t++)S["p"+t]=newPlayer("local"+t,($("#n"+t).value||"").trim().slice(0,16)||"Player "+(t+1),t);return mode="local",startGame(S),ui.revealed=0,
lsSet("hexhold-local",JSON.stringify(S)),void render()}case"resume":try{S=JSON.parse(lsGet("hexhold-local")),mode="local",ui.revealed=-1,render()}catch(e){lsSet("hexhold-local",null),
toast("That saved game could not be opened."),render()}return;case"leave":return void leave();case"startRoom":{const e=ser(S),t=shuffle(SEATS.map(e=>S["p"+e]).filter(Boolean)),a=new Set;t.forEach(e=>{
(null==e.color||a.has(e.color))&&(e.color=PAL.findIndex((e,n)=>!a.has(n)&&!t.some(e=>e.color===n))),a.add(e.color)});for(const e of SEATS)S["p"+e]=t[e]||null;return startGame(S),sync(e),void render()}
case"again":{const e=ser(S);return startGame(S),ui.revealed=-1,sync(e),void render()}case"reveal":return ui.revealed=viewSeat(),ui.sel=newSel(),void render();case"roll":case"end":case"buyDev":
case"skipFree":case"cancelTrade":return void doAct(n,{k:a.do});case"build":return ui.build=ui.build===a.x?null:a.x,ui.panel=null,void render();case"panel":return ui.panel=ui.panel===a.x?null:a.x,
ui.build=null,ui.sel=newSel(),void render();case"v":return void doAct(n,"main"===S.t.phase&&"city"===ui.build?{k:"city",v:+a.i}:{k:"settle",v:+a.i});case"e":return void doAct(n,{k:"road",e:+a.i})
;case"h":return void doAct(n,{k:"robber",h:+a.i});case"steal":return void doAct(n,{k:"steal",from:+a.s});case"step":{const e="give"===a.side?P(S,"discard"===S.t.phase?viewSeat():n).hand[a.r]:9
;return ui.sel[a.side][a.r]=Math.max(0,Math.min(e,ui.sel[a.side][a.r]+ +a.d)),void render()}case"discard":return void doAct(viewSeat(),{k:"discard",cards:ui.sel.give});case"offer":
return void doAct(n,{k:"offer",give:ui.sel.give,get:ui.sel.get});case"ans":return void doAct(+a.s,{k:"answer",yes:"1"===a.y});case"accept":return void doAct(n,{k:"accept",with:+a.s});case"bankGive":
return ui.sel.bg=a.r,void render();case"bankGet":return void doAct(n,{k:"bank",give:ui.sel.bg,get:a.r});case"play":return void("P"===a.x?(ui.panel="plenty",ui.sel=newSel(),ui.build=null,
render()):"M"===a.x?(ui.panel="mono",ui.build=null,render()):doAct(n,{k:"playDev",card:a.x}));case"pickP":return ui.sel.pick.push(a.r),void(2===ui.sel.pick.length?doAct(n,{k:"playDev",card:"P",
res:ui.sel.pick}):render());case"pickM":return void doAct(n,{k:"playDev",card:"M",res:a.r})}}),render(),setInterval(tick,500);const hashRoom=()=>{
const e=/^#room-([A-Za-z]{4})$/.exec(location.hash||"");return e?e[1].toUpperCase():null};window.addEventListener("hashchange",()=>{const e=hashRoom();e&&Net&&e!==code&&joinRoom(e)}),function(){
pid=lsGet("hexhold-pid"),pid||(pid="g_"+Math.random().toString(36).slice(2,12)+Date.now().toString(36),lsSet("hexhold-pid",pid));let e=0;!function t(){if(window.HexNet){Net=window.HexNet,
onlineState="ready",paintOnline();const e=hashRoom();e&&!mode&&joinRoom(e)}else e++<150?setTimeout(t,100):(onlineState="off",paintOnline())}()}();
/* Hexhold extras: one-screen layout, map zoom, card pickup animation, sound effects */
(function () {
  var css = '@media (min-width:941px){body.ingame{height:100dvh;overflow:hidden;padding-block:10px}body.ingame .hxroot,body.ingame .wrap{height:100%}body.ingame #view{flex:1;min-height:0}body.ingame .layout{height:100%;align-items:stretch;grid-template-rows:minmax(0,1fr)}body.ingame .layout>.col{min-height:0}body.ingame .layout>.col:first-child>.sea{flex:1;min-height:0}body.ingame .layout .sea svg{max-height:none;height:100%}body.ingame .layout>.col:last-child{overflow-y:auto;padding-right:6px;scrollbar-width:thin}body.ingame .layout>.col:last-child>*{flex:none}body.ingame .turnbar{position:relative;top:0}}'
    + '.layout .sea{position:relative}.zoomc{position:absolute;right:8px;top:8px;display:flex;gap:6px;z-index:3}.zoomc button{min-width:38px;height:38px;border-radius:10px;border:1px solid var(--line);background:rgba(16,39,60,.92);color:var(--ink);font-weight:800;font-size:18px;cursor:pointer;padding:0 10px}.zoomc button:hover{border-color:var(--accent)}.zoomc .zr{font-size:13px}.sea.zoomed svg{cursor:grab;touch-action:none}'
    + '.fly{position:fixed;left:0;top:0;width:24px;height:32px;margin:-16px 0 0 -12px;border-radius:5px;border:2px solid rgba(255,255,255,.75);box-shadow:0 4px 10px rgba(0,0,0,.5);opacity:0;z-index:55;pointer-events:none}.rc{position:relative}.gainb{position:absolute;top:-9px;right:-5px;background:var(--accent);color:var(--on-accent);font-weight:800;font-size:13px;border-radius:999px;padding:1px 7px;box-shadow:0 2px 6px rgba(0,0,0,.5)}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* ----- sound ----- */
  var AC = null, muted = lsGet('hexhold-mute') === '1';
  function ac() { if (muted) return null; try { if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); return AC; } catch (e) { return null; } }
  function tone(f, at, dur, type, vol, f2) {
    var a = ac(); if (!a) return;
    var o = a.createOscillator(), g = a.createGain(), t = a.currentTime + at;
    o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + dur + 0.05);
  }
  function noise(at, dur, vol, type, freq) {
    var a = ac(); if (!a) return;
    var n = Math.floor(a.sampleRate * dur), b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    var s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
    s.buffer = b; f.type = type; f.frequency.value = freq; g.gain.value = vol; s.connect(f); f.connect(g); g.connect(a.destination); s.start(a.currentTime + at);
  }
  var snd = window.HXSND = {
    turn: function () { tone(988, 0, .5, 'sine', .16); tone(1319, .14, .75, 'sine', .16); tone(1976, .14, .5, 'sine', .05); },
    dice: function () { for (var i = 0; i < 7; i++) noise(i * .06 + Math.random() * .03, .035, .24, 'bandpass', 1800 + Math.random() * 1800); },
    cards: function (n, at) { for (var i = 0; i < Math.min(n, 5); i++) { noise(at + i * .09, .05, .2, 'highpass', 3500); tone(700 + i * 120, at + i * .09, .09, 'triangle', .07); } },
    discard: function (at) { noise(at, .35, .16, 'lowpass', 900); tone(392, at, .18, 'triangle', .11, 330); tone(294, at + .2, .34, 'triangle', .11, 196); },
    robber: function () { tone(98, 0, .34, 'sawtooth', .13, 92); tone(73, .36, .6, 'sawtooth', .15, 65); noise(0, .5, .07, 'lowpass', 300); },
    build: function () { tone(190, 0, .12, 'square', .07, 95); noise(0, .06, .16, 'lowpass', 700); },
    win: function () { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, i * .13, .5, 'triangle', .14); }); }
  };
  beep = function () { snd.turn(); }; window.HXT = tone; window.HXN = noise;
  document.addEventListener('pointerdown', function () { ac(); }, true);

  /* ----- map zoom ----- */
  var Z = { k: 1, x: 0, y: 0, shape: null }, drag = null, sup = false;
  function inGame() { return !!(mode && S && S.meta && S.meta.status === 'play' && S.board); }
  function vbNow() {
    var b = G.vb, w = b[2] / Z.k, h = b[3] / Z.k, mx = (b[2] - w) / 2, my = (b[3] - h) / 2;
    Z.x = Math.max(-mx, Math.min(mx, Z.x)); Z.y = Math.max(-my, Math.min(my, Z.y));
    return [b[0] + b[2] / 2 + Z.x - w / 2, b[1] + b[3] / 2 + Z.y - h / 2, w, h].map(function (n) { return Math.round(n * 10) / 10; }).join(' ');
  }
  function seaSvg() { return document.querySelector('.layout .sea svg'); }
  function applyZoom() { var s = seaSvg(); if (!s) return; s.setAttribute('viewBox', vbNow()); s.parentNode.classList.toggle('zoomed', Z.k > 1); }
  function svgPt(s, cx, cy) { var m = s.getScreenCTM(); if (!m) return null; var p = s.createSVGPoint(); p.x = cx; p.y = cy; return p.matrixTransform(m.inverse()); }
  function zoomTo(k, cx, cy) {
    var s = seaSvg(); if (!s) return;
    k = Math.max(1, Math.min(4, k));
    var b = G.vb, p = cx == null ? null : svgPt(s, cx, cy), c = [b[0] + b[2] / 2 + Z.x, b[1] + b[3] / 2 + Z.y];
    if (p) { c[0] = p.x + (c[0] - p.x) * (Z.k / k); c[1] = p.y + (c[1] - p.y) * (Z.k / k); }
    Z.k = k; Z.x = c[0] - (b[0] + b[2] / 2); Z.y = c[1] - (b[1] + b[3] / 2); if (k === 1) { Z.x = 0; Z.y = 0; }
    applyZoom();
  }
  var _board = boardSVG;
  boardSVG = function (st, hot, lit) {
    var h = _board(st, hot, lit);
    if (st === S && inGame() && Z.k > 1) h = h.replace(/viewBox="[^"]*"/, 'viewBox="' + vbNow() + '"');
    return h;
  };
  document.addEventListener('wheel', function (e) {
    if (!inGame() || !e.target.closest || !e.target.closest('.layout .sea')) return;
    e.preventDefault(); zoomTo(Z.k * (e.deltaY < 0 ? 1.2 : 1 / 1.2), e.clientX, e.clientY);
  }, { passive: false });
  document.addEventListener('pointerdown', function (e) {
    if (Z.k > 1 && inGame() && e.target.closest && e.target.closest('.layout .sea svg')) drag = { x: e.clientX, y: e.clientY, moved: false };
  });
  document.addEventListener('pointermove', function (e) {
    if (!drag) return;
    var s = seaSvg(), m = s && s.getScreenCTM(); if (!m) return;
    var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.moved && Math.abs(dx) + Math.abs(dy) < 6) return;
    drag.moved = true; drag.x = e.clientX; drag.y = e.clientY; Z.x -= dx / m.a; Z.y -= dy / m.d; applyZoom();
  });
  document.addEventListener('pointerup', function () { if (drag && drag.moved) { sup = true; setTimeout(function () { sup = false; }, 0); } drag = null; });
  document.addEventListener('click', function (e) {
    if (sup) { sup = false; e.stopPropagation(); e.preventDefault(); return; }
    var t = e.target.closest ? e.target.closest('[data-z],[data-mute]') : null; if (!t) return;
    if (t.dataset.mute != null) { muted = !muted; lsSet('hexhold-mute', muted ? '1' : '0'); if (!muted) snd.turn(); render(); return; }
    if (t.dataset.z === 'in') zoomTo(Z.k * 1.4); else if (t.dataset.z === 'out') zoomTo(Z.k / 1.4); else zoomTo(1);
  }, true);

  /* ----- card pickup animation ----- */
  function fly(gains, rolled) {
    var sea = document.querySelector('.layout .sea'), rows = document.querySelectorAll('.players .pl');
    if (!sea || !rows.length || !document.body.animate || !sea.getBoundingClientRect) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!FX.isConnected) document.body.appendChild(FX);
    var lit = Array.prototype.slice.call(document.querySelectorAll('.tk.lit')), sr = sea.getBoundingClientRect(), side = rows[0].parentNode.parentNode.parentNode.getBoundingClientRect(), j = 0;
    gains.forEach(function (g) {
      var row = rows[g.i]; if (!row) return;
      var rr = row.getBoundingClientRect(), ty = Math.max(side.top + 12, Math.min(Math.min(side.bottom, window.innerHeight) - 12, rr.top + rr.height / 2)), tx = rr.left + 34;
      var show = rolled || S.meta.openHands || (mode === 'online' && g.i === mySeat);
      for (var c = 0; c < Math.min(g.d, 4); c++, j++) {
        if (j > 17) return;
        var src = rolled && lit.length ? lit[Math.floor(Math.random() * lit.length)].getBoundingClientRect() : sr;
        var sx = src.left + src.width / 2, sy = src.top + src.height / 2, el = document.createElement('div');
        el.className = 'fly'; el.style.background = show ? 'var(--' + g.r + ')' : '#b9a877'; FX.appendChild(el);
        var an = el.animate([
          { transform: 'translate(' + sx + 'px,' + sy + 'px) scale(.5) rotate(-25deg)', opacity: 0 },
          { transform: 'translate(' + sx + 'px,' + (sy - 26) + 'px) scale(1.15) rotate(0deg)', opacity: 1, offset: .2 },
          { transform: 'translate(' + tx + 'px,' + ty + 'px) scale(1) rotate(12deg)', opacity: 1, offset: .88 },
          { transform: 'translate(' + tx + 'px,' + ty + 'px) scale(.6) rotate(12deg)', opacity: 0 }
        ], { duration: 900, delay: j * 80, easing: 'cubic-bezier(.3,.6,.2,1)' });
        an.onfinish = (function (x) { return function () { x.remove(); }; })(el);
      }
    });
  }
  function badge(seat, gains) {
    var card = Array.prototype.slice.call(document.querySelectorAll('.layout .card')).filter(function (c) { var h = c.querySelector('h3'); return h && h.textContent.indexOf(' points') > 0; })[0];
    if (!card) return; var cells = card.querySelectorAll('.hand .rc');
    gains.forEach(function (g) {
      if (g.i !== seat) return; var cell = cells[RES.indexOf(g.r)]; if (!cell) return;
      var b = document.createElement('span'); b.className = 'gainb'; b.textContent = '+' + g.d; cell.appendChild(b);
      if (cell.animate) cell.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.22)' }, { transform: 'scale(1)' }], { duration: 520, delay: 650 });
      setTimeout(function () { b.remove(); }, 2600);
    });
  }

  /* ----- hooks ----- */
  var prev = null;
  function snap() {
    var t = S.t, h = []; for (var i = 0; i < S.meta.n; i++) h.push({ hand: Object.assign({}, P(S, i).hand), disc: P(S, i).disc });
    return { room: code + ':' + mode, n: S.meta.n, turnN: t.turnN, rollN: t.rollN, robber: t.robber, phase: t.phase, pieces: Object.keys(S.pc.v).length + Object.keys(S.pc.e).length + Object.keys(S.pc.v).filter(function (k) { return S.pc.v[k][1] === 2; }).length, setup: t.setup, h: h };
  }
  var _effects = effects;
  effects = function () {
    _effects();
    if (!inGame()) { prev = null; return; }
    var cur = snap(), p = prev; prev = cur;
    if (!p || p.room !== cur.room || p.n !== cur.n || cur.turnN < p.turnN) return;
    var t = S.t, rolled = cur.rollN !== p.rollN, me = mode === 'online' ? mySeat : -1, gains = [], mine = 0, all = 0;
    for (var i = 0; i < cur.n; i++) RES.forEach(function (r) { var d = cur.h[i].hand[r] - p.h[i].hand[r]; if (d > 0) { gains.push({ i: i, r: r, d: d }); all += d; if (i === me) mine += d; } });
    if (rolled) snd.dice();
    if (gains.length) { fly(gains, rolled); var seat = viewSeat(); if (mode === 'online' || ui.revealed === seat) badge(seat, gains); }
    var got = mode === 'online' ? mine : all; if (got) snd.cards(got, rolled ? .5 : 0);
    var disc = false; for (var k = 0; k < cur.n; k++) if (cur.h[k].disc > 0 && !p.h[k].disc && (mode === 'local' || k === me)) disc = true;
    if (disc) snd.discard(rolled ? .55 : 0);
    if (cur.robber !== p.robber) snd.robber();
    else if (cur.pieces > p.pieces && cur.setup >= 0) snd.build();
    if (cur.phase === 'over' && p.phase !== 'over') snd.win();
  };
  var _render = render;
  render = function () {
    var side = document.querySelector('.layout>.col:last-child'), sc = side ? side.scrollTop : 0, on = inGame();
    if (!on || Z.shape !== S.board.shape) { Z.k = 1; Z.x = 0; Z.y = 0; Z.shape = on ? S.board.shape : null; }
    _render();
    if (document.body.classList) document.body.classList.toggle('ingame', on);
    var wrap = document.querySelector('.wrap'); if (wrap && wrap.parentNode && wrap.parentNode.classList) wrap.parentNode.classList.add('hxroot');
    var bar = document.querySelector('#roomBar');
    if (bar && bar.insertAdjacentHTML) bar.insertAdjacentHTML('beforeend', ' <button class="btn small" data-mute="1" aria-pressed="' + (muted ? 'true' : 'false') + '">' + (muted ? 'Sound off' : 'Sound on') + '</button>');
    if (!on) return;
    var s2 = document.querySelector('.layout>.col:last-child'); if (s2 && sc) s2.scrollTop = sc;
    var sea = document.querySelector('.layout .sea');
    if (sea && sea.insertAdjacentHTML) { sea.insertAdjacentHTML('beforeend', '<div class="zoomc"><button data-z="in" aria-label="Zoom in">+</button><button data-z="out" aria-label="Zoom out">−</button><button class="zr" data-z="reset">Reset</button></div>'); if (sea.classList) sea.classList.toggle('zoomed', Z.k > 1); }
  };
  render();
})();

/* Hexhold extras 2b: skins, black colour, home menu, Google sign-in, coins, store */
(function () {
  var css = '.bdt{fill:rgba(0,0,0,.38)}.bsp{fill:rgba(255,255,255,.85)}.bld.blk{stroke:#e8e2cf}.rbk{stroke:#e8e2cf}'
    + '.emb{width:30px;height:28px;flex:none;vertical-align:middle;margin-right:6px;overflow:visible}.emb.big{width:46px;height:46px;margin:0;background:rgba(255,255,255,.92);border-radius:50%;padding:5px;box-shadow:0 2px 8px rgba(0,0,0,.35)}'
    + '.skins{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}.skb{display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 2px;border-radius:10px;border:1px solid var(--line);background:rgba(0,0,0,.18);cursor:pointer;color:var(--ink);font-size:11px;font-weight:700;line-height:1.15;text-align:center}.skb svg{width:44px;height:40px;overflow:visible}.skb:hover{border-color:var(--accent)}.skb.sel{outline:2px solid var(--accent);background:var(--soft)}.skb.lock svg{opacity:.45}'
    + '.sw[title^="Black"]{border-color:#8a96a3}'
    + '.coin{display:inline-flex;align-items:center;gap:5px;font-weight:800;font-variant-numeric:tabular-nums}.coin i{width:14px;height:14px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ffe9a8,#f4b942 60%,#b97a0c);box-shadow:0 0 0 1px rgba(0,0,0,.4)}'
    + '#toast{z-index:80}#hxm{position:fixed;inset:0;z-index:70;background:rgba(3,10,18,.74);display:grid;place-items:center;padding:16px}.mbox{position:relative;background:linear-gradient(180deg,var(--panel2),var(--panel));border:1px solid var(--line);border-radius:18px;padding:20px;width:min(720px,100%);max-height:calc(100dvh - 32px);overflow:auto;display:flex;flex-direction:column;gap:12px;box-shadow:0 24px 70px rgba(0,0,0,.6)}.mbox.sm{width:min(420px,100%)}.mbox>h3{font-family:var(--display);font-size:24px;padding-right:70px}.mbox p{margin:0}.mx{position:absolute;right:12px;top:12px}'
    + '.shop{display:grid;grid-template-columns:repeat(auto-fill,minmax(128px,1fr));gap:8px}.item{display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 6px;border-radius:12px;border:1px solid var(--line);background:rgba(0,0,0,.2);text-align:center;font-size:13px}.pv{display:flex;gap:6px;align-items:flex-end}.pv svg{width:46px;height:42px;overflow:visible}'
    + 'body.home1 .top h1{display:none}body.home1 #roomBar{margin-left:0;width:100%}body.home1 #roomBar [data-mute]{margin-right:auto}body.home1 #roomBar .btn{background:transparent;border-color:transparent;font-size:15px;padding:8px 12px}body.home1 #roomBar .btn:hover{border-color:var(--line)}body.home1 .wrap{min-height:calc(100dvh - 42px)}body.home1 #view{flex:1;display:flex;flex-direction:column}'
    + '.hm{position:relative;z-index:1;flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding-bottom:7vh}.hm .logo{width:clamp(96px,15vh,150px);height:auto;filter:drop-shadow(0 12px 18px rgba(0,0,0,.5))}.wm{font-size:clamp(46px,9vw,96px);font-weight:800;letter-spacing:-.03em;line-height:.95;color:var(--ink)}.wm b{color:var(--accent);font-weight:800}.tgl{font-size:clamp(16px,2.2vw,22px);color:var(--muted);margin:0 0 14px}.item .tag{margin:0}'
    + '.nick{width:min(340px,86vw);padding:13px 16px;border-radius:12px;background:var(--panel2);border:1px solid var(--line);font-size:17px;color:var(--ink)}.btn.play{width:min(340px,86vw);justify-content:center;font-family:var(--display);font-size:30px;font-weight:800;padding:20px;border-radius:14px;box-shadow:0 10px 26px rgba(244,185,66,.25),inset 0 -5px 0 rgba(0,0,0,.18)}.hmr{justify-content:center}.joinrow{justify-content:center}.joinrow input{width:120px;padding:9px 12px;border-radius:10px;background:var(--panel2);border:1px solid var(--line);color:var(--ink);text-transform:uppercase;letter-spacing:.2em;font-weight:800;text-align:center}'
    + '.hdeco{position:fixed;left:0;right:0;bottom:0;height:30vh;pointer-events:none;opacity:.34;z-index:0;-webkit-mask-image:linear-gradient(transparent,#000 70%);mask-image:linear-gradient(transparent,#000 70%)}.hdeco svg{width:100%;height:100%}@media (max-width:560px){.skins{grid-template-columns:repeat(3,minmax(0,1fr))}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  PAL.push('#202329'); PAL_NAME.push('Black'); PAL_DARK.push(0);
  var BLACK = PAL.length - 1;

  function circ(cx, cy, r) { return 'M' + (cx - r) + ' ' + cy + 'a' + r + ' ' + r + ' 0 1 0 ' + 2 * r + ' 0a' + r + ' ' + r + ' 0 1 0 ' + (-2 * r) + ' 0Z'; }
  var SK = {
    classic: { n: 'Settlers', s: ['M-9 8V-3L0-12L9-3V8Z'], sd: ['M-2.5 8V2H2.5V8Z'], c: ['M-13 9V-2H-2V-9L5-16L13-9V9Z'], cd: ['M2 9V3H7V9Z'] },
    keep: { n: 'Iron Keep', s: ['M-9 8V-9H-5V-5H-2V-9H2V-5H5V-9H9V8Z'], sd: ['M-2.5 8V3A2.5 2.5 0 0 1 2.5 3V8Z'], c: ['M-14 9V-14H-10V-11H-7V-14H-4V-4H4V-14H7V-11H10V-14H14V9Z'], cd: ['M-3 9V3A3 3 0 0 1 3 3V9Z'] },
    frost: { n: 'Frost Clan', s: ['M-11 8A11 11 0 0 1 11 8Z'], sd: ['M-4 8A4 4 0 0 1 4 8Z'], c: ['M2 9A7 7 0 0 1 16 9Z', 'M-15 9A10.5 10.5 0 0 1 6 9Z'], cd: ['M-8.5 9A4 4 0 0 1-0.5 9Z'] },
    mush: { n: 'Mushroom Folk', s: ['M-4 8V-1H4V8Z', 'M-12-1Q-12-14 0-14Q12-14 12-1Z'], sp: [circ(-5, -6, 1.8), circ(3, -9, 1.6), circ(6, -4, 1.4)], c: ['M-1 9V-2H7V9Z', 'M-10-2Q-10-18 3-18Q16-18 16-2Z', 'M-12 9V3H-7V9Z', 'M-16 3Q-16-5-9.5-5Q-3-5-3 3Z'], cp: [circ(-3, -8, 2), circ(5, -13, 1.8), circ(10, -6, 1.6), circ(-10, -1, 1.2)] },
    star: { n: 'Star Colony', s: ['M-1-5V-12H1V-5Z', 'M-10 8V3H-8A8 8 0 0 1 8 3H10V8Z'], sp: [circ(0, -13, 2)], c: ['M0-18Q7-10 6 2L11 9H-11L-6 2Q-7-10 0-18Z'], cd: ['M-6 2L-11 9H-6Z', 'M6 2L11 9H6Z'], cp: [circ(0, -6, 3)] },
    arcane: { n: 'Arcane Order', s: ['M-6 8V-3H-9L0-17L9-3H6V8Z'], sd: ['M-2 8V3H2V8Z'], sp: [circ(0, -9, 1.6)], c: ['M-13 9V-1H-15L-8-12L-1-1H-3V9Z', 'M-1 9V-6H-4L5-21L14-6H11V9Z'], cd: ['M3 9V3H7V9Z'], cp: [circ(5, -12, 1.8)] },
    lantern: { n: 'Lantern Dynasty', s: ['M-7 8V1H7V8Z', 'M-12 1Q-7-1-6-4H6Q7-1 12 1Z', 'M-4-4V-8H4V-4Z', 'M-8-8Q-4-9-3-12H3Q4-9 8-8Z', 'M-1-12V-16H1V-12Z'], sd: ['M-2 8V4H2V8Z'] },
    nomad: { n: 'Desert Nomads', s: ['M-1-11V-16L5-14L-1-12Z', 'M-11 8L0-11L11 8Z'], sd: ['M-3 8L0 1L3 8Z'], c: ['M4.2-12V-18L10-16L5.5-14.5Z', 'M-15 9L-6-6L3 9Z', 'M-4 9L5-12L14 9Z'], cd: ['M2 9L5 3L8 9Z', 'M-9 9L-6 4L-3 9Z'] },
    pirate: { n: 'Pirate Cove', price: 100, s: ['M-1 2V-13H1V2Z', 'M-11 2H11L7 8H-7Z'], sp: ['M2-12L9 0H2Z'], c: ['M-6 3V-13H-4V3Z', 'M4 3V-17H6V3Z', 'M-15 3H15L10 9H-10Z'], cp: ['M-3-12L3 1H-3Z', 'M7-16L14 1H7Z'] },
    crown: { n: 'Royal Court', price: 150, s: ['M-10 8V-7L-5-1L0-11L5-1L10-7V8Z'], sd: ['M-10 8V4H10V8Z'], sp: [circ(0, -1, 1.6), circ(-6, 1, 1.2), circ(6, 1, 1.2)] },
    volcano: { n: 'Ember Forge', price: 150, s: ['M-12 8L-4-8H4L12 8Z'], sp: ['M-4-8H4L2.5-3L0-6L-2.5-2Z', circ(-2, -13, 1.6), circ(3, -15.5, 1.2)] },
    robot: { n: 'Gear Works', price: 200, s: ['M-1-6V-12H1V-6Z', 'M-8 8V-6H8V8Z'], sd: ['M-4 3H4V5H-4Z'], sp: [circ(-3.5, -1.5, 1.8), circ(3.5, -1.5, 1.8), circ(0, -13, 1.8)] },
    ghost: { n: 'Haunted Hollow', price: 200, s: ['M-9 8V-4A9 9 0 0 1 9-4V8L6 5L3 8L0 5L-3 8L-6 5Z'], sd: [circ(-3.5, -4, 1.9), circ(3.5, -4, 1.9)] },
    windmill: { n: 'Windmill Guild', price: 250, s: ['M-5 8L-3-6H3L5 8Z', 'M-1-18H1V-4H-1Z', 'M-8-12H8V-10H-8Z'], sd: ['M-1.5 8V3H1.5V8Z'], sp: [circ(0, -11, 1.5)] },
    candy: { n: 'Candy Kingdom', price: 300, s: ['M-1 8V-2H1V8Z', circ(0, -8, 7.5)], sp: [circ(-2.5, -10.5, 2)] },
    torii: { n: 'Shrine Gate', s: ['M-12-11Q0-7 12-11L11-7H-11Z', 'M-9-5H9V-3H-9Z', 'M-7-7H-4V8H-7Z', 'M4-7H7V8H4Z'], sd: ['M-1.5-6.5H1.5V-3.5H-1.5Z'], c: ['M-15-16Q0-11 15-16L14-11H-14Z', 'M-11-9H11V-6.5H-11Z', 'M-9-11H-5.5V9H-9Z', 'M5.5-11H9V9H5.5Z', 'M-4 9V2L0-1.5L4 2V9Z'], cd: ['M-1.5 9V4H1.5V9Z'] },
    neko: { n: 'Neko Cafe', s: ['M-9 8V-12L-4-6H4L9-12V8Z'], sd: ['M-2.5 8V3A2.5 2.5 0 0 1 2.5 3V8Z'], sp: [circ(-4, -2, 1.5), circ(4, -2, 1.5)], c: ['M-14 9V-18L-7-10H7L14-18V9Z'], cd: ['M-3 9V3A3 3 0 0 1 3 3V9Z'], cp: [circ(-5.5, -4, 2), circ(5.5, -4, 2)] },
    kitsune: { n: 'Spirit Fox', s: ['M-10-13L-4-6H4L10-13L9-1Q6 6 0 8Q-6 6-9-1Z'], sd: ['M-7-3L-2-1.5L-6.5-0.5Z', 'M7-3L2-1.5L6.5-0.5Z', 'M-1.5 4H1.5L0 6Z'], sp: ['M-1-9H1L0-5Z'], c: ['M-14-19L-6-9H6L14-19L13-3Q9 6 0 9Q-9 6-13-3Z'], cd: ['M-9.5-4L-3-2L-9-0.5Z', 'M9.5-4L3-2L9-0.5Z', 'M-2 4.5H2L0 7Z'], cp: ['M-1.5-13H1.5L0-7Z'] },
    samurai: { n: 'Samurai Clan', s: ['M-9 1A9 9 0 0 1 9 1Z', 'M-12 1H12L9 8H-9Z', 'M-1-7L-9-15Q-5-8-1-9ZM1-7L9-15Q5-8 1-9Z'], sd: ['M-6 3.5H6V5.5H-6Z'], c: ['M-13 0A13 13 0 0 1 13 0Z', 'M-16 0H16L12 9H-12Z', 'M-2-11L-13-21Q-7-11-2-13ZM2-11L13-21Q7-11 2-13Z'], cd: ['M-9 3H9V6H-9Z'], cp: [circ(0, -6, 2.2)] },
    academy: { n: 'Sakura Academy', s: ['M-11 8V-2H-4V-9L0-13L4-9V-2H11V8Z'], sd: ['M-2 8V3H2V8Z', 'M-9 1H-6V4H-9Z', 'M6 1H9V4H6Z'], sp: [circ(0, -6, 2)], c: ['M-15 9V-3H-5V-12L0-17L5-12V-3H15V9Z'], cd: ['M-2.5 9V3H2.5V9Z', 'M-12 0H-8V4H-12Z', 'M8 0H12V4H8Z'], cp: [circ(0, -8, 2.6)] },
    ramen: { n: 'Ramen House', s: ['M-11 0H11Q10 8 0 8Q-10 8-11 0Z', 'M2-2L9-13L10.5-12L4.5-1Z'], sd: ['M-7 3H7V4.5H-7Z'], sp: [circ(-4, -1.5, 2.5)], c: ['M-15 0H15Q14 9 0 9Q-14 9-15 0Z', 'M1-2L9-17L10.5-16L4-1Z', 'M5-2L14-15L15.5-14L8-1Z'], cd: ['M-10 4H10V5.5H-10Z'], cp: [circ(-6, -2, 3.2)] }
  };
  var SKN = Object.keys(SK);
  var mySkin = lsGet('hexhold-skin');
  if (!SK[mySkin]) mySkin = null;
  var auth = null, user = null, prof = null, autoSit = false, claimed = {}, hinted = false, modal = null, M = null, joinOpen = false;
  function owned(k) { return !!SK[k] && (!SK[k].price || !!(prof && prof.skins && prof.skins.indexOf(k) >= 0)); }
  function coin(n) { return '<span class="coin"><i></i>' + n + '</span>'; }

  function parts(k, city, mainAttr) {
    var d = SK[k] || SK.classic, scale = city && !d.c, main = city && d.c ? d.c : d.s, det = city && d.c ? d.cd : d.sd, spt = city && d.c ? d.cp : d.sp, o = '';
    main.forEach(function (p) { o += '<path ' + mainAttr + ' d="' + p + '"/>'; });
    (det || []).forEach(function (p) { o += '<path class="bdt" d="' + p + '"/>'; });
    (spt || []).forEach(function (p) { o += '<path class="bsp" d="' + p + '"/>'; });
    return { o: o, scale: scale };
  }
  function piece(k, city, x, y, seat, black) {
    var r = parts(k, city, 'class="bld p' + seat + (black ? ' blk' : '') + '"');
    return '<g transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')' + (r.scale ? ' scale(1.35)' : '') + '">' + r.o + '</g>';
  }
  function mini(k, color, cls, city) {
    var r = parts(k, !!city, 'class="bld' + (color === PAL[BLACK] ? ' blk' : '') + '" style="fill:' + color + '"');
    return '<svg class="' + (cls || 'emb') + '" viewBox="-17 -22 34 33" aria-hidden="true"><g' + (r.scale ? ' transform="scale(1.3)"' : '') + '>' + r.o + '</g></svg>';
  }
  function skinOf(st, seat) { var p = st && st['p' + seat]; return p && SK[p.skin] ? p.skin : 'classic'; }

  var _board2 = boardSVG;
  boardSVG = function (st, hot, lit) {
    var h = _board2(st, hot, lit);
    if (!st || !st.pc || !st.pc.v) return h;
    var keys = Object.keys(st.pc.v), i = 0;
    h = h.replace(new RegExp('<path class="bld p[0-9]" d="[^"]*"/>', 'g'), function (m) {
      var k = keys[i++], b = k != null && st.pc.v[k]; if (!b) return m;
      var v = G.V[k]; if (!v) return m;
      return piece(skinOf(st, b[0]), b[1] === 2, v.x, v.y, b[0], colIdx(st, b[0]) === BLACK);
    });
    for (var s = 0; s < 6; s++) if (st['p' + s] && colIdx(st, s) === BLACK) h = h.replace(new RegExp('<line class="roadbg" ([^>]*)/><line class="road s' + s + '"', 'g'), '<line class="roadbg rbk" $1/><line class="road s' + s + '"');
    return h;
  };

  /* ----- game hooks: game id, account link, auto seat, win coins ----- */
  var _sg = startGame;
  startGame = function (e) { var r = _sg(e); e.meta.gid = Math.random().toString(36).slice(2, 10) + Date.now().toString(36); return r; };
  var _np = newPlayer;
  newPlayer = function (u, n, c) { var p = _np(u, n, c); if (u === pid) { if (user) p.auth = user.id; if (mySkin && owned(mySkin)) p.skin = mySkin; } return p; };
  function account() {
    if (mode !== 'online' || !S || !S.meta || busyN > 0) return;
    if (autoSit) { autoSit = false; if (mySeat < 0 && S.meta.status === 'lobby') { sit(); return; } }
    if (mySeat < 0) return;
    var p = P(S, mySeat); if (!p) return;
    var before = ser(S);
    if (S.meta.status === 'lobby') {
      if (mySkin && owned(mySkin)) p.skin = mySkin;
      else if (SK[p.skin] && SK[p.skin].price && !owned(p.skin) && !(user && !prof)) p.skin = 'classic';
    }
    if (user && p.auth !== user.id) p.auth = user.id;
    sync(before);
    if (S.meta.status !== 'play' || S.t.phase !== 'over' || S.t.winner !== mySeat) return;
    if (!user) { if (!hinted) { hinted = true; toast('Sign in with Google from the main menu to earn coins for wins.'); } return; }
    var key = code + ':' + S.meta.gid;
    if (!auth || !prof || !S.meta.gid || claimed[key] || busyN > 0) return;
    claimed[key] = 1;
    auth.rpc('hex_claim_win', { p_code: code }).then(function (r) {
      if (!r) return; var gain = r.coins - prof.coins; prof = r;
      if (gain > 0) toast('You won ' + gain + ' coins!');
      redraw();
    }, function () { delete claimed[key]; });
  }
  var _effects2 = effects;
  effects = function () { _effects2(); try { account(); } catch (e) { } };

  /* ----- sign-in ----- */
  function refresh() {
    user = auth && auth.user ? auth.user() : null;
    if (!user) { prof = null; redraw(); return; }
    auth.rpc('hex_profile', {}).then(function (p) { prof = p; redraw(); }, function () { redraw(); });
  }
  function redraw() { render(); drawModal(); }
  (function wait(n) {
    if (window.HexAuth) { auth = window.HexAuth; Promise.resolve(auth.ready).then(function () { refresh(); auth.onChange(function () { refresh(); }); }, function () { }); }
    else if (n < 150) setTimeout(function () { wait(n + 1); }, 200);
  })(0);

  /* ----- modals: store, sign-in, account, pass and play, rules ----- */
  function storeHTML() {
    var col = S && mySeat >= 0 && mode === 'online' ? colOf(mySeat) : PAL[4];
    return '<h3>Store</h3><div class="row sb"><p class="note">Every online win earns 100 coins. Spend them on new characters.</p>' + (user ? coin(prof ? prof.coins : 0) : '') + '</div><div class="shop">' + SKN.map(function (k) {
      var d = SK[k], a;
      if (!d.price) a = '<span class="tag">Free</span>';
      else if (owned(k)) a = '<span class="tag">Owned</span>';
      else if (!user) a = '<button class="btn small" data-hx="login">' + coin(d.price) + '</button>';
      else a = '<button class="btn small primary" data-buy="' + k + '"' + (prof && prof.coins >= d.price ? '' : ' disabled') + '>Buy ' + coin(d.price) + '</button>';
      return '<div class="item"><div class="pv">' + mini(k, col, 'x', false) + mini(k, col, 'x', true) + '</div><b>' + d.n + '</b>' + a + '</div>';
    }).join('') + '</div>' + (user ? '' : '<div class="row"><button class="btn primary" data-hx="login">Sign in to buy</button></div>');
  }
  function loginHTML() {
    return '<h3>Sign in</h3><p>Connect your Google account to keep your coins and characters. Every online win earns 100 coins.</p><div class="row"><button class="btn primary big" data-hx="google"' + (auth ? '' : ' disabled') + '>Continue with Google</button></div><p class="note">' + (auth ? 'You can play without signing in. You just will not earn coins.' : 'Sign-in is not available right now. Try again in a minute.') + '</p>';
  }
  function accountHTML() {
    var n = prof && prof.skins ? prof.skins.length : 0;
    return '<h3>' + esc(user.name || 'Your account') + '</h3><p class="note">' + esc(user.email || '') + '</p><div class="devs"><div class="dev"><span>Coins</span><b>' + coin(prof ? prof.coins : 0) + '</b></div><div class="dev"><span>Wins</span><b>' + (prof ? prof.wins : 0) + '</b></div><div class="dev"><span>Characters bought</span><b>' + n + '</b></div></div><div class="row"><button class="btn primary" data-hx="store">Open store</button><button class="btn" data-hx="signout">Sign out</button></div>';
  }
  function localHTML() {
    var saved = lsGet('hexhold-local');
    return '<h3>Pass and play</h3><div class="grid2"><label class="field" for="np">Players<select id="np"><option>2</option><option selected>3</option><option>4</option><option>5</option><option>6</option></select></label><label class="field" for="lshape">Map<select id="lshape">' + shapeOptions('classic') + '</select></label></div>' + settingsHTML('l', { goal: 10, timer: 0, showBank: true, openHands: false }) + '<div class="grid2">' + SEATS.map(function (i) {
      return '<label class="field" for="n' + i + '" id="f' + i + '"' + (i > 2 ? ' hidden' : '') + '><span class="row"><i class="dot" style="background:' + PAL[i] + '"></i>Player ' + (i + 1) + '</span><input id="n' + i + '" maxlength="16" value="Player ' + (i + 1) + '"></label>';
    }).join('') + '</div><div class="row"><button class="btn primary" data-do="localStart">Start game</button>' + (saved ? '<button class="btn" data-do="resume">Resume saved game</button>' : '') + '</div>';
  }
  function drawModal() {
    if (!modal) { if (M) { M.hidden = true; M.dataset.k = ''; } return; }
    if (modal === 'account' && !user) modal = 'login';
    if (!M) { M = document.createElement('div'); M.id = 'hxm'; }
    if (!M.isConnected) document.body.appendChild(M);
    if ((modal === 'local' || modal === 'rules') && M.dataset.k === modal && !M.hidden) return;
    var b = modal === 'store' ? storeHTML() : modal === 'login' ? loginHTML() : modal === 'account' ? accountHTML() : modal === 'local' ? localHTML() : '<h3>How to play</h3>' + rulesHTML().replace('<details class="card">', '<details class="card" open>');
    M.hidden = false; M.dataset.k = modal;
    M.innerHTML = '<div class="mbox' + (modal === 'login' || modal === 'account' ? ' sm' : '') + '" role="dialog" aria-modal="true">' + b + '<button class="btn small mx" data-hx="close">Close</button></div>';
  }
  function openModal(k) { modal = k; drawModal(); }

  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modal) openModal(null); });
  document.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    if (M && e.target === M) { openModal(null); return; }
    var go = e.target.closest('[data-do]');
    if (go && !go.disabled) {
      var d = go.dataset.do;
      if (d === 'create' || d === 'join') { var nm = (ui.lname || '').trim(); autoSit = !!nm; if (nm) lsSet('hexhold-name', nm.slice(0, 16)); }
      if (d === 'localStart' || d === 'resume') setTimeout(function () { openModal(null); }, 0);
    }
    var b = e.target.closest('[data-buy]');
    if (b && !b.disabled && auth) {
      var k = b.dataset.buy; b.disabled = true;
      auth.rpc('hex_buy_skin', { p_skin: k }).then(function (p) { prof = p; mySkin = k; lsSet('hexhold-skin', k); toast('Unlocked ' + SK[k].n + '. It is now your character.'); redraw(); }, function (err) { toast(err && err.message ? err.message : 'Could not buy that.'); redraw(); });
      return;
    }
    var t = e.target.closest('[data-skin]');
    if (t) {
      e.stopPropagation();
      if (!owned(t.dataset.skin)) { openModal('store'); return; }
      mySkin = t.dataset.skin; lsSet('hexhold-skin', mySkin); render(); return;
    }
    var h = e.target.closest('[data-hx]'); if (!h) return;
    var a = h.dataset.hx;
    if (a === 'close') openModal(null);
    else if (a === 'store' || a === 'login' || a === 'account' || a === 'local' || a === 'rules') openModal(a);
    else if (a === 'joinbox') { joinOpen = !joinOpen; render(); var rc = document.getElementById('rc'); if (joinOpen && rc) rc.focus(); }
    else if (a === 'google' && auth) { h.disabled = true; Promise.resolve(auth.signIn()).then(function () { }, function (err) { h.disabled = false; toast(err && err.message ? err.message : 'Sign-in did not work. Try again.'); }); }
    else if (a === 'signout' && auth) { Promise.resolve(auth.signOut()).then(function () { openModal(null); refresh(); }, function () { }); }
  }, true);

  /* ----- home menu ----- */
  function hexPts(cx, cy, R) { var o = []; for (var k = 0; k < 6; k++) { var an = Math.PI / 180 * (60 * k - 90); o.push((cx + R * Math.cos(an)).toFixed(1) + ',' + (cy + R * Math.sin(an)).toFixed(1)); } return o.join(' '); }
  var LOGO = '<svg class="logo" viewBox="-62 -68 124 122" aria-hidden="true"><polygon class="rim" points="' + hexPts(0, -30, 30) + '"/><polygon class="rim" points="' + hexPts(-26, 15, 30) + '"/><polygon class="rim" points="' + hexPts(26, 15, 30) + '"/><polygon class="hx f-wheat" points="' + hexPts(0, -30, 30) + '"/><polygon class="hx f-wood" points="' + hexPts(-26, 15, 30) + '"/><polygon class="hx f-brick" points="' + hexPts(26, 15, 30) + '"/><g transform="scale(1.5)"><path class="bld" style="fill:#f3f1ea" d="M-9 8V-3L0-12L9-3V8Z"/><path class="bdt" d="M-2.5 8V2H2.5V8Z"/></g></svg>';
  var DECO = (function () {
    var f = ['wood', 'wheat', 'ore', 'sheep', 'brick', 'wheat', 'wood', 'sheep', 'ore', 'brick', 'sheep', 'wood'], o = '';
    for (var r = 0; r < 2; r++) for (var i = -1; i < 12; i++) o += '<polygon class="hx f-' + f[(i + 13 + r * 5) % 12] + '" points="' + hexPts(i * 104 + (r ? 52 : 0), 66 + r * 90, 58) + '"/>';
    return '<div class="hdeco"><svg viewBox="0 0 1144 214" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' + o + '</svg></div>';
  })();
  homeHTML = function () {
    var m = new RegExp('^#room-([A-Za-z]{4})$').exec(location.hash || ''), rc = m ? m[1].toUpperCase() : (lsGet('hexhold-room') || '');
    return '<div class="hm">' + LOGO + '<h2 class="wm">HEX<b>HOLD</b></h2><p class="tgl">Claim the island</p>'
      + '<input id="lname" class="nick" maxlength="16" placeholder="Your nickname..." autocomplete="off" aria-label="Your nickname" value="' + esc(ui.lname || '') + '">'
      + '<button class="btn primary play" id="btnCreate" data-do="create" disabled>Play</button>'
      + '<div class="row hmr"><button class="btn" data-hx="joinbox" aria-expanded="' + joinOpen + '">Join with a code</button><button class="btn" data-hx="local">Pass and play</button><button class="btn" data-hx="rules">How to play</button></div>'
      + '<div class="row joinrow"' + (joinOpen ? '' : ' hidden') + '><input id="rc" maxlength="4" value="' + esc(rc) + '" placeholder="ABCD" aria-label="Room code"><button class="btn primary" id="btnJoin" data-do="join" disabled>Join room</button></div>'
      + '<div class="note">Play opens a private room and gives you a link to send to friends.</div><div class="note" id="onlineNote"></div></div>' + DECO;
  };

  var _render2 = render;
  render = function () {
    if (mode === 'local' && S && S.meta && S.meta.status === 'play' && S.p0 && S.p0.skin == null) {
      for (var i = 0; i < S.meta.n; i++) P(S, i).skin = SKN[i % 8];
      lsSet('hexhold-local', JSON.stringify(S));
    }
    _render2();
    if (document.body.classList) document.body.classList.toggle('home1', !mode);
    var bar = document.querySelector('#roomBar'), playing = !!(mode && S && S.meta && S.meta.status === 'play');
    if (bar && bar.insertAdjacentHTML) bar.insertAdjacentHTML('beforeend', (playing ? '' : ' <button class="btn small" data-hx="store">Store</button>') + (user ? ' <button class="btn small" data-hx="account">' + coin(prof ? prof.coins : 0) + ' ' + esc((user.name || 'Account').split(' ')[0]) + '</button>' : (playing ? '' : ' <button class="btn small" data-hx="login">Login</button>')));
    if (!document.querySelectorAll || !S || !S.meta || !mode) return;
    var rows = document.querySelectorAll('.players .pl'), seats = S.meta.status === 'lobby' ? SEATS.filter(function (i) { return S['p' + i]; }) : SEATS.slice(0, S.meta.n || 0);
    for (var r = 0; r < rows.length && r < seats.length; r++) {
      var nm = rows[r].querySelector('.nm'), sk = skinOf(S, seats[r]);
      if (nm && nm.insertAdjacentHTML) { nm.insertAdjacentHTML('afterbegin', mini(sk, colOf(seats[r]))); rows[r].title = SK[sk].n; }
    }
    var tb = document.querySelector('.turnbar');
    if (tb && tb.insertAdjacentHTML && S.t) { var who = S.t.phase === 'over' ? S.t.winner : S.t.cur; tb.insertAdjacentHTML('afterbegin', mini(skinOf(S, who), colOf(who), 'emb big')); }
    var nameIn = document.getElementById('lname'), card = nameIn && nameIn.closest ? nameIn.closest('.card') : null;
    if (card && S.meta.status === 'lobby') {
      var swRow = card.querySelector('.sw'), field = swRow && swRow.closest ? swRow.closest('.field') : null;
      var selC = card.querySelector('.sw.sel'), col = selC ? PAL[+selC.dataset.i] : (mySeat >= 0 ? colOf(mySeat) : PAL[0]);
      var cur = mySkin && owned(mySkin) ? mySkin : (mySeat >= 0 && SK[P(S, mySeat).skin] ? P(S, mySeat).skin : 'classic');
      var html = '<div class="field">Your character<div class="skins">' + SKN.map(function (k) {
        var lock = !owned(k);
        return '<button type="button" class="skb' + (k === cur ? ' sel' : '') + (lock ? ' lock' : '') + '" data-skin="' + k + '" aria-pressed="' + (k === cur) + '">' + mini(k, col, 'x', false) + SK[k].n + (lock ? coin(SK[k].price) : '') + '</button>';
      }).join('') + '</div></div>';
      if (field && field.insertAdjacentHTML) field.insertAdjacentHTML('afterend', html);
    }
  };
  render();
})();

/* Hexhold extras 3: redraw if the view is emptied */
(function () { setInterval(function () { var v = document.querySelector('#view'); if (v && !v.firstChild) render(); }, 250); var _l = leave; leave = function () { _l(); setTimeout(render, 0); setTimeout(render, 150); }; })();

/* Hexhold extras 4: three-column game layout, loading screens */
(function () {
  var css = '@media (min-width:1100px){body.ingame .layout.l3{grid-template-columns:290px minmax(0,1fr) 340px;gap:14px}body.ingame .l3>.col{min-height:0}body.ingame .l3>.colC>.sea{flex:1;min-height:0}body.ingame .l3>.colC>.event{display:none}body.ingame .l3>.colC>.card{flex:none}body.ingame .l3>.colL{overflow:hidden}body.ingame .l3>.colL>.card{flex:none}body.ingame .l3>.colL>.logc{flex:1;min-height:0}body.ingame .l3>.colL>.logc .log{max-height:none;flex:1;min-height:0;font-size:13.5px;gap:6px}body.ingame .l3>.colL>details{max-height:45%;overflow:auto}body.ingame .l3>.colR{overflow-y:auto;padding-right:6px;scrollbar-width:thin}body.ingame .wrap{max-width:1560px}body.ingame .l3 .dcards{grid-template-columns:repeat(2,minmax(0,1fr))}body.ingame .l3 .dcard{padding:8px 10px;border-top-width:7px;gap:2px}body.ingame .l3 .dcard b{font-size:15px}body.ingame .l3 .dcard small{font-size:11.5px}body.ingame .l3 .dcard .dg{font-size:15px}}'
    + '.sharec .linkrow input{flex:1 1 110px}.sharec .big{font-family:var(--display);font-weight:800;font-size:20px;letter-spacing:.14em}'
    + '#hxload{position:fixed;inset:0;z-index:65;display:grid;place-items:center;background:rgba(7,21,35,.92)}.ldr{display:flex;flex-direction:column;align-items:center;gap:14px;font-family:var(--display);font-size:24px;font-weight:700;color:var(--ink);text-align:center;padding:24px}.ldr small{font-family:var(--body);font-size:14px;color:var(--muted);font-weight:500}.hexspin{width:88px;height:88px;animation:hxrot 1.5s linear infinite}.hexspin polygon{fill:none;stroke:var(--accent);stroke-width:8;stroke-linejoin:round;stroke-linecap:round;stroke-dasharray:70 44}.inl{flex:1;display:grid;place-items:center;min-height:60vh}@keyframes hxrot{to{transform:rotate(360deg)}}'
    + '.btn.spin{position:relative;color:transparent}.btn.spin::after{content:"";position:absolute;left:50%;top:50%;width:30px;height:30px;margin:-15px 0 0 -15px;border-radius:50%;border:4px solid rgba(29,21,3,.25);border-top-color:#1d1503;animation:hxrot .8s linear infinite}@media (prefers-reduced-motion:reduce){.hexspin,.btn.spin::after{animation-duration:5s}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* ----- loading screens ----- */
  var SPIN = '<svg class="hexspin" viewBox="-50 -50 100 100" aria-hidden="true"><polygon points="0,-38 32.9,-19 32.9,19 0,38 -32.9,19 -32.9,-19"/></svg>';
  function ldr(msg, sub) { return '<div class="ldr" role="status">' + SPIN + '<span>' + msg + '</span>' + (sub ? '<small>' + sub + '</small>' : '') + '</div>'; }
  var L = null, pend = null, t0 = 0;
  function show(kind, msg, sub) {
    if (!L) { L = document.createElement('div'); L.id = 'hxload'; }
    if (!L.isConnected) document.body.appendChild(L);
    L.hidden = false; L.innerHTML = ldr(msg, sub); pend = kind; t0 = Date.now();
  }
  function hide() {
    if (!pend) return; pend = null;
    setTimeout(function () { if (!pend && L) L.hidden = true; }, Math.max(0, 450 - (Date.now() - t0)));
  }
  setInterval(function () {
    if (!pend) return;
    var el = Date.now() - t0, b = document.querySelector('#btnCreate');
    if ((S && S.meta) || el > 15000 || (pend !== 'google' && el > 700 && !mode && b && !b.disabled)) hide();
  }, 250);
  document.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    var go = e.target.closest('[data-do]');
    if (go && !go.disabled) {
      if (go.dataset.do === 'create') show('room', 'Creating your room', 'Setting up the island');
      else if (go.dataset.do === 'join') { var rc = document.getElementById('rc'), v = rc ? (rc.value || '').trim() : ''; if (v.length === 4) show('room', 'Joining room ' + esc(v.toUpperCase()), 'Finding your friends'); }
    }
    var g = e.target.closest('[data-hx="google"]');
    if (g && !g.disabled) show('google', 'Opening Google sign-in', 'You will come straight back here');
  }, true);
  var _po = paintOnline;
  paintOnline = function () { _po(); var b = document.querySelector('#btnCreate'); if (b && b.classList) b.classList.toggle('spin', onlineState === 'checking'); };

  /* ----- three-column game layout ----- */
  function layout3() {
    var lay = document.querySelector('.layout');
    if (!lay || !lay.children || lay.children.length !== 2 || !(window.innerWidth >= 1100) || !S || !S.meta || S.meta.status !== 'play') return;
    var c = lay.children[0], r = lay.children[1], cards = Array.prototype.slice.call(r.children), act = cards[0], logc = null, rules = null, pl = null;
    cards.forEach(function (x) { if (x.tagName === 'DETAILS') rules = x; else if (x.querySelector('.log')) logc = x; else if (x.querySelector('.players')) pl = x; });
    var l = document.createElement('div'), m = S.meta, info = 'First to ' + m.goal + ' points · ' + timerName(m.timer || 0) + ' · ' + (SHAPES[S.board.shape] || SHAPES.classic).name;
    l.className = 'col colL'; c.classList.add('colC'); r.classList.add('colR'); lay.classList.add('l3');
    l.innerHTML = mode === 'online'
      ? '<div class="card sharec"><h3>Share this game</h3><div class="row linkrow"><input id="invite" readonly aria-label="Invite link" value="' + esc(location.origin + location.pathname + '#room-' + m.code) + '"><button class="btn small primary" data-do="copy">Copy</button></div><div class="note">' + info + '</div></div>'
      : '<div class="card sharec"><h3>Pass and play</h3><div class="note">' + info + '</div></div>';
    if (logc) { logc.classList.add('logc'); l.appendChild(logc); }
    if (rules) l.appendChild(rules);
    lay.insertBefore(l, c);
    if (act) c.appendChild(act);
    if (pl) r.insertBefore(pl, r.firstChild);
  }
  var _r4 = render;
  render = function () {
    var old = document.querySelector('.l3>.colR'), sc = old ? old.scrollTop : 0;
    _r4();
    var view = document.querySelector('#view'); if (!view || !view.querySelector) return;
    if (mode && (!S || !S.meta)) { view.innerHTML = '<div class="inl">' + ldr('Joining room ' + esc(code || ''), esc(netNote || 'Getting the table ready')) + '</div>'; return; }
    if (S && S.meta) hide();
    layout3();
    var now = document.querySelector('.l3>.colR'); if (now && sc) now.scrollTop = sc;
  };
  var rz = null;
  window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { if (mode && S && S.meta && S.meta.status === 'play') render(); }, 200); });
  render();
})();

/* Hexhold extras 5: visual polish and longer, smoother animations */
(function () {
  var css = '.card{background:linear-gradient(180deg,rgba(27,60,89,.9),rgba(14,36,56,.92));box-shadow:0 12px 32px rgba(0,0,0,.34),inset 0 1px 0 rgba(255,255,255,.08)}*{scrollbar-color:#2a4a66 transparent}'
    + '.btn{transition:transform .28s cubic-bezier(.2,.8,.2,1),box-shadow .3s ease,border-color .3s ease,background-color .3s ease,opacity .3s ease}.btn:hover:not(:disabled){transform:translateY(-2px);box-shadow:0 8px 18px rgba(0,0,0,.32)}.btn:active:not(:disabled){transform:translateY(1px) scale(.98)}'
    + '.rc,.skb,.sw,.item,.dcard,.stk{transition:transform .3s cubic-bezier(.2,.8,.2,1),box-shadow .3s ease,border-color .3s ease,opacity .3s ease}.rc.pick:hover:not(:disabled),.skb:hover,.item:hover,.dcard:hover{transform:translateY(-3px)}.sw:hover:not(:disabled){transform:scale(1.12)}.field input,.field select,.nick,.joinrow input{transition:border-color .3s ease,box-shadow .3s ease}.field input:focus,.field select:focus,.nick:focus,.joinrow input:focus{outline:none;border-color:var(--accent);box-shadow:0 0 0 4px rgba(244,185,66,.2)}'
    + '.hotv,.hote,.hoth{transition:fill .3s ease,stroke .3s ease,fill-opacity .3s ease}.wm b{background:linear-gradient(100deg,#f4b942 25%,#fff3c9 45%,#f4b942 65%);background-size:240% 100%;-webkit-background-clip:text;background-clip:text;color:transparent}.layout .sea svg{position:relative}.layout .sea::before{content:"";position:absolute;inset:4%;border-radius:50%;background:radial-gradient(closest-side,rgba(130,215,245,.24),transparent);pointer-events:none}'
    + '.pop2{display:inline-block}.lognew{border-radius:6px}.cf{position:fixed;top:-24px;width:10px;height:16px;border-radius:2px;z-index:58;pointer-events:none}'
    + '@media (prefers-reduced-motion:no-preference){body::before{inset:0 -160px 0 0;animation:hxwav 18s linear infinite}.layout .sea::before{animation:hxhalo 7s ease-in-out infinite}.wm b{animation:hxshim 6s ease-in-out infinite}.hm .logo{animation:hxfloat 6s ease-in-out infinite}.btn.play:not(:disabled):not(.spin){animation:hxbreath 3.4s ease-in-out infinite}.hdeco{animation:hxdeco 1.8s cubic-bezier(.2,.8,.2,1) both}.hdeco svg{animation:hxdrift 26s ease-in-out infinite alternate}'
    + '#view.scr>.hm>*,#view.scr>.home>.col>*,#view.scr>.layout>.col>*,#view.scr>.inl,#view.scr>.card{animation:hxrise .8s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc((var(--i,0) + var(--c,0))*85ms - var(--el,0ms))}#view.scr .col:nth-child(2){--c:2}#view.scr .col:nth-child(3){--c:4}#view.scr>*>:nth-child(2),#view.scr .col>:nth-child(2){--i:1}#view.scr>*>:nth-child(3),#view.scr .col>:nth-child(3){--i:2}#view.scr>*>:nth-child(4),#view.scr .col>:nth-child(4){--i:3}#view.scr>*>:nth-child(5),#view.scr .col>:nth-child(5){--i:4}#view.scr>*>:nth-child(6),#view.scr .col>:nth-child(6){--i:5}#view.scr>*>:nth-child(7){--i:6}#view.scr>*>:nth-child(8){--i:7}'
    + '.drop>path{transform-box:fill-box;transform-origin:50% 100%;animation:hxdrop .9s cubic-bezier(.2,.9,.3,1) var(--ad,0ms) both}.draw{stroke-dasharray:60;animation:hxdraw .85s ease-out var(--ad,0ms) both}.turnbar.tbin{animation:hxtb .8s cubic-bezier(.2,.8,.2,1) var(--ad,0ms) both}.turnbar.me.tbin{animation:hxtb .8s cubic-bezier(.2,.8,.2,1) var(--ad,0ms) both,glow 1.5s ease-in-out .8s infinite}.roll2{animation:tumble .95s cubic-bezier(.2,.9,.3,1) var(--ad,0ms) both}.pop2{animation:hxpop .85s cubic-bezier(.2,.8,.2,1) var(--ad,0ms) both}.lognew{animation:hxlog 1.6s ease-out var(--ad,0ms) both}.rowin{animation:hxrow .8s cubic-bezier(.2,.8,.2,1) var(--ad,0ms) both}.mpop{animation:hxmpop .5s cubic-bezier(.2,.9,.3,1.1) var(--ad,0ms) both}#hxm:not([hidden]),#hxload:not([hidden]){animation:hxfade .4s ease both}#toast:not([hidden]){animation:hxtoast .5s cubic-bezier(.2,.9,.3,1.15) both}}'
    + '@keyframes hxwav{to{transform:translateX(-160px)}}@keyframes hxhalo{50%{transform:scale(1.09);opacity:.55}}@keyframes hxshim{0%,100%{background-position:100% 0}50%{background-position:0 0}}@keyframes hxfloat{50%{transform:translateY(-9px)}}@keyframes hxbreath{50%{box-shadow:0 14px 44px rgba(244,185,66,.5),inset 0 -5px 0 rgba(0,0,0,.18)}}@keyframes hxdeco{from{opacity:0;transform:translateY(60px)}to{opacity:.34;transform:none}}@keyframes hxdrift{from{transform:translateX(-22px)}to{transform:translateX(22px)}}@keyframes hxrise{from{opacity:0;transform:translateY(24px) scale(.985)}to{opacity:1;transform:none}}@keyframes hxdrop{0%{opacity:0;transform:translateY(-28px) scale(.55)}60%{opacity:1;transform:translateY(2px) scale(1.14)}100%{opacity:1;transform:none}}@keyframes hxdraw{from{stroke-dashoffset:60}to{stroke-dashoffset:0}}@keyframes hxtb{from{opacity:0;transform:translateY(-16px) scale(.98)}to{opacity:1;transform:none}}@keyframes hxpop{0%{transform:scale(1)}35%{transform:scale(1.5)}100%{transform:scale(1)}}@keyframes hxlog{from{background:rgba(244,185,66,.4)}to{background:rgba(244,185,66,0)}}@keyframes hxrow{from{opacity:0;transform:translateX(26px)}to{opacity:1;transform:none}}@keyframes hxmpop{from{opacity:0;transform:translateY(20px) scale(.95)}to{opacity:1;transform:none}}@keyframes hxfade{from{opacity:0}to{opacity:1}}@keyframes hxtoast{from{opacity:0;transform:translate(-50%,18px)}to{opacity:1;transform:translate(-50%,0)}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var RM = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* card flights last longer */
  var _an = window.Element && Element.prototype.animate;
  if (_an) Element.prototype.animate = function (k, o) { if (this.className === 'fly' && o && o.duration) { o.duration = Math.round(o.duration * 1.5); o.delay = Math.round((o.delay || 0) * 1.4); } return _an.call(this, k, o); };

  var an = {}, prev = null, scrT = 0, robFrom = -1;
  function A(el, cls, key, dur) {
    var t = an[key]; if (!t || !el || !el.classList) return;
    var e = Date.now() - t; if (e >= dur) { delete an[key]; return; }
    el.classList.add(cls); el.style.setProperty('--ad', (-e) + 'ms');
  }
  function kindOf() { return !mode ? 'home' : (!S || !S.meta) ? 'join' : S.meta.status; }
  function snap() {
    var o = { kind: kindOf(), room: code + ':' + mode }, i;
    if (o.kind === 'play' && S.t && S.pc) {
      o.v = {}; for (var k in S.pc.v) o.v[k] = S.pc.v[k][1];
      o.e = {}; for (var j in S.pc.e) o.e[j] = 1;
      o.rob = S.t.robber; o.turn = S.t.turnN + ':' + S.t.cur; o.roll = S.t.rollN; o.over = S.t.phase === 'over';
      o.log = S.lg[S.lg.length - 1] + '|' + S.lg.length + '|' + S.t.rollN + '|' + S.t.turnN;
      o.vp = []; for (i = 0; i < S.meta.n; i++) o.vp.push(vp(S, i, false));
      o.vs = viewSeat(); o.hand = o.vs >= 0 && P(S, o.vs) ? Object.assign({}, P(S, o.vs).hand) : null;
    }
    if (o.kind === 'lobby') { o.u = {}; SEATS.forEach(function (s) { if (S['p' + s]) o.u[S['p' + s].uid] = 1; }); }
    return o;
  }
  function confetti() {
    if (RM || !_an) return;
    for (var i = 0; i < 80; i++) {
      var d = document.createElement('div'); d.className = 'cf'; d.style.left = (Math.random() * 100) + 'vw'; d.style.background = PAL[i % 8];
      document.body.appendChild(d);
      var a = _an.call(d, [{ transform: 'translateY(0) rotate(0deg)', opacity: 1 }, { transform: 'translate(' + (Math.random() * 160 - 80) + 'px,' + (window.innerHeight + 60) + 'px) rotate(' + (Math.random() * 900 - 450) + 'deg)', opacity: .9 }], { duration: 2600 + Math.random() * 2200, delay: Math.random() * 900, easing: 'cubic-bezier(.3,.2,.6,1)' });
      a.onfinish = (function (x) { return function () { x.remove(); }; })(d);
    }
  }
  function diff(p, c) {
    var now = Date.now(), k;
    if (!p || p.kind !== c.kind) scrT = now;
    if (!p || p.room !== c.room) return;
    if (c.kind === 'play' && p.kind === 'play' && p.v && c.v) {
      for (k in c.v) if (p.v[k] !== c.v[k]) an['v' + k] = now;
      for (k in c.e) if (!p.e[k]) an['e' + k] = now;
      if (p.rob !== c.rob) { an.rob = now; robFrom = p.rob; }
      if (p.turn !== c.turn) an.tb = now;
      if (p.roll !== c.roll) an.dice = now;
      if (p.log !== c.log) an.log = now;
      for (var i = 0; i < c.vp.length; i++) if (p.vp[i] !== c.vp[i]) an['vp' + i] = now;
      if (p.hand && c.hand && p.vs === c.vs) RES.forEach(function (r) { if (p.hand[r] !== c.hand[r]) an['h' + r] = now; });
      if (c.over && !p.over) confetti();
    }
    if (c.kind === 'lobby' && p.kind === 'lobby' && p.u) for (k in c.u) if (!p.u[k]) an['lr' + k] = now;
  }
  function apply(c) {
    var view = document.querySelector('#view'); if (!view || !view.querySelectorAll || !view.classList) return;
    var now = Date.now(), i;
    if (scrT) {
      var el = now - scrT;
      if (el < 1900) { view.classList.add('scr'); view.style.setProperty('--el', el + 'ms'); } else { view.classList.remove('scr'); scrT = 0; }
    }
    if (c.kind === 'play' && c.v) {
      var gs = view.querySelectorAll('.sea svg>g:not([class])'), vk = Object.keys(S.pc.v);
      for (i = 0; i < gs.length && i < vk.length; i++) A(gs[i], 'drop', 'v' + vk[i], 900);
      var rs = view.querySelectorAll('.sea svg>line.road'), bs = view.querySelectorAll('.sea svg>line.roadbg'), ek = Object.keys(S.pc.e);
      for (i = 0; i < rs.length && i < ek.length; i++) { A(rs[i], 'draw', 'e' + ek[i], 850); A(bs[i], 'draw', 'e' + ek[i], 850); }
      if (an.rob) {
        var e = now - an.rob, rb = view.querySelector('.sea svg g.robber'), h0 = G.hex[robFrom], h1 = G.hex[S.t.robber];
        if (e >= 1100 || RM) delete an.rob;
        else if (rb && _an && h0 && h1) { var ra = _an.call(rb, [{ transform: 'translate(' + (h0.x - h1.x).toFixed(1) + 'px,' + (h0.y - h1.y).toFixed(1) + 'px)' }, { transform: 'translate(0px,-16px)', offset: .78 }, { transform: 'translate(0px,0px)' }], { duration: 1100, easing: 'cubic-bezier(.4,0,.2,1)' }); ra.currentTime = e; }
      }
      A(view.querySelector('.turnbar'), 'tbin', 'tb', 800);
      var dc = view.querySelectorAll('.dicebox .die'); for (i = 0; i < dc.length; i++) A(dc[i], 'roll2', 'dice', 950);
      A(view.querySelector('.dicebox .sum'), 'pop2', 'dice', 950);
      var rows = view.querySelectorAll('.players .pl');
      for (i = 0; i < rows.length; i++) A(rows[i].querySelector('.vp'), 'pop2', 'vp' + i, 850);
      A(view.querySelector('.log>div'), 'lognew', 'log', 1600);
      var hc = Array.prototype.slice.call(view.querySelectorAll('.layout .card')).filter(function (x) { var h = x.querySelector('h3'); return h && h.textContent.indexOf(' points') > 0; })[0];
      if (hc) { var cells = hc.querySelectorAll('.hand .rc'); RES.forEach(function (r, n) { if (cells[n]) A(cells[n].querySelector('b'), 'pop2', 'h' + r, 850); }); }
    }
    if (c.kind === 'lobby' && c.u) {
      var lr = view.querySelectorAll('.players .pl'), seats = SEATS.filter(function (s) { return S['p' + s]; });
      for (i = 0; i < lr.length && i < seats.length; i++) A(lr[i], 'rowin', 'lr' + S['p' + seats[i]].uid, 800);
    }
  }
  var _r5 = render;
  render = function () {
    _r5();
    try {
      var c = snap(); diff(prev, c); prev = c; apply(c);
      if (scrT) setTimeout(function () { var v = document.querySelector('#view'); if (v && v.classList && scrT && Date.now() - scrT >= 1900) { v.classList.remove('scr'); scrT = 0; } }, 1950);
    } catch (e) { }
  };

  /* modal pop only when it opens, not when its contents refresh */
  if (window.MutationObserver && document.body && document.body.nodeType === 1) {
    var wasOpen = false;
    new MutationObserver(function () {
      var m = document.getElementById('hxm'), open = !!(m && !m.hidden);
      if (open && !wasOpen) an.modal = Date.now();
      wasOpen = open;
      if (open) A(m.querySelector('.mbox'), 'mpop', 'modal', 500);
    }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });
  }
  render();
})();

/* Hexhold extras 6: one-screen room page, map change animation */
(function () {
  var css = '@media (min-width:1100px){body.inlobby{height:100dvh;overflow:hidden;padding-block:10px}body.inlobby .hxroot,body.inlobby .wrap{height:100%}body.inlobby .wrap{max-width:1560px}body.inlobby #view{flex:1;min-height:0}body.inlobby .home.l3{height:100%;grid-template-columns:340px minmax(0,1fr) 340px;grid-template-rows:minmax(0,1fr);align-items:stretch;gap:14px}body.inlobby .l3>.col{min-height:0}body.inlobby .l3>.colA,body.inlobby .l3>.colC{overflow-y:auto;scrollbar-width:thin;padding-right:4px}body.inlobby .l3>.colA>*,body.inlobby .l3>.colC>*{flex:none}body.inlobby .l3>.colB>.sea{flex:1;min-height:0}body.inlobby .l3>.colB>.sea svg{max-height:none;height:100%}body.inlobby .l3>.colB>*{flex:none}body.inlobby .l3>.colB>.sea{flex:1 1 0}body.inlobby .hero h2{font-size:clamp(26px,3vw,36px)}body.inlobby .hero p{margin-top:4px}body.inlobby .mapc{flex-direction:row;flex-wrap:wrap;align-items:flex-end;gap:10px 14px;padding:12px 14px}body.inlobby .mapc .field{flex:1 1 180px}body.inlobby .mapc .note{flex:1 1 100%;order:3}body.inlobby .l3 .card{gap:8px}body.inlobby .l3 .skb{padding:5px 2px}body.inlobby .l3 .skb svg{width:38px;height:34px}}'
    + '@media (prefers-reduced-motion:no-preference){.mapin>*:not(defs){transform-box:fill-box;transform-origin:center;animation:hxmap .75s cubic-bezier(.2,.9,.3,1.1) both;animation-delay:calc(var(--d,0ms) + var(--ad,0ms))}}@keyframes hxmap{from{opacity:0;transform:scale(.25) rotate(-30deg)}60%{opacity:1}to{opacity:1;transform:none}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var RM = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var sig = null, sigRoom = null, mapT = 0;

  function lobby3() {
    var home = document.querySelector('.home');
    if (!home || !home.children || home.children.length !== 2 || !(window.innerWidth >= 1100)) return false;
    var b = home.children[0], c = home.children[1], cards = Array.prototype.slice.call(c.children), seat = null, set = null;
    cards.forEach(function (x) { if (x.querySelector && x.querySelector('#lname')) seat = x; else if (x.querySelector && x.querySelector('#shape')) set = x; });
    var a = document.createElement('div'); a.className = 'col colA'; b.classList.add('colB'); c.classList.add('colC'); home.classList.add('l3');
    if (seat) a.appendChild(seat);
    home.insertBefore(a, b);
    if (set) {
      var sh = set.querySelector('label[for="shape"]'), rr = set.querySelector('[data-do="reroll"]'), note = sh ? sh.nextElementSibling : null;
      if (sh && rr) {
        var m = document.createElement('div'); m.className = 'card mapc';
        m.appendChild(sh); m.appendChild(rr.parentNode); if (note && note.classList && note.classList.contains('note')) m.appendChild(note);
        b.appendChild(m);
      }
    }
    return true;
  }
  function mapAnim() {
    var e = Date.now() - mapT; if (!mapT || e > 1700 || RM) { mapT = 0; return; }
    var svg = document.querySelector('.home .sea svg'); if (!svg || !svg.getBBox || !svg.classList) return;
    var vb = (svg.getAttribute('viewBox') || '0 0 0 0').split(' '), cx = +vb[0] + vb[2] / 2, cy = +vb[1] + vb[3] / 2, kids = svg.children;
    for (var i = 0; i < kids.length; i++) {
      var k = kids[i]; if (k.tagName === 'defs') continue;
      var bb; try { bb = k.getBBox(); } catch (err) { continue; }
      var d = Math.hypot(bb.x + bb.width / 2 - cx, bb.y + bb.height / 2 - cy) * 1.7, late = k.tagName === 'circle' || k.tagName === 'text' || k.tagName === 'g';
      k.style.setProperty('--d', Math.round(d + (late ? 220 : 0)) + 'ms');
    }
    svg.style.setProperty('--ad', (-e) + 'ms'); svg.classList.add('mapin');
  }
  var _r6 = render;
  render = function () {
    var oa = document.querySelector('.l3>.colA'), oc = document.querySelector('.l3>.colC'), sa = oa ? oa.scrollTop : 0, sc = oc ? oc.scrollTop : 0;
    _r6();
    var inL = !!(mode && S && S.meta && S.meta.status === 'lobby' && S.board), wide = false;
    try {
      if (inL) {
        var s = S.board.shape + '|' + S.board.hex.map(function (h) { return h.res.charAt(0) + h.num; }).join(''), room = code + ':' + mode;
        if (sig && sigRoom === room && sig !== s) mapT = Date.now();
        sig = s; sigRoom = room;
        wide = lobby3(); mapAnim();
        var na = document.querySelector('.l3>.colA'), nc = document.querySelector('.l3>.colC'); if (na && sa) na.scrollTop = sa; if (nc && sc) nc.scrollTop = sc;
      } else { sig = null; mapT = 0; }
    } catch (e) { }
    if (document.body.classList) document.body.classList.toggle('inlobby', inL && wide);
  };
  var rz = null;
  window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { if (mode && S && S.meta && S.meta.status === 'lobby') render(); }, 200); });
  render();
})();

/* Hexhold extras 7: bots, friends, wins board, hidden point display */
(function () {
  var css = '.pl .note{display:flex;align-items:center;gap:6px;justify-content:flex-end;white-space:nowrap}.pl .note .btn{padding:3px 9px;font-size:12px}.botrow{align-items:center;flex-wrap:nowrap}.botrow select{flex:1 1 0;min-width:0;width:auto;border:1px solid var(--line);background:var(--bg);border-radius:9px;padding:8px 10px;color:var(--ink);font:inherit}.botrow .btn{flex:none}.hv{font-style:normal;color:var(--accent);font-size:16px;margin-left:4px}'
    + '#hxf{position:fixed;inset:0;z-index:70;background:rgba(3,10,18,.74);display:grid;place-items:center;padding:16px}#hxf .mbox{animation:hxfin .5s cubic-bezier(.2,.8,.3,1) both}@keyframes hxfin{from{opacity:0;transform:translateY(14px) scale(.97)}to{opacity:1;transform:none}}.frbody{display:flex;flex-direction:column;gap:10px}#hxf h3{font-family:var(--display);font-size:24px;padding-right:70px;margin:0}#hxf h4{margin:6px 0 0;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}.frl{display:flex;flex-direction:column;gap:6px}.frr{display:grid;grid-template-columns:26px minmax(0,1fr) auto auto;gap:8px;align-items:center;padding:8px 10px;border-radius:10px;background:rgba(0,0,0,.2);border:1px solid var(--line)}.frr.me{border-color:var(--accent)}.frr .rk{font-family:var(--display);font-weight:800;color:var(--muted);text-align:center}.frr .fn{font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.frr .fw{font-variant-numeric:tabular-nums;font-weight:700;white-space:nowrap}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var NAMES = ['Ada', 'Bram', 'Cleo', 'Dax', 'Edda', 'Finn', 'Gus', 'Hilde', 'Ivo', 'Juno', 'Kip', 'Lena'];
  var BSK = ['keep', 'frost', 'mush', 'star', 'arcane', 'lantern', 'nomad', 'classic'];
  var LV = { easy: 'Easy', normal: 'Normal', hard: 'Hard' };
  var botLv = lsGet('hexhold-botlv'); if (!LV[botLv]) botLv = 'normal';
  function isBot(p) { return !!(p && p.bot); }
  function host() { return !!(mode === 'online' && S && S.meta && S.meta.host === pid); }
  function rnd(a) { return a[Math.floor(Math.random() * a.length)]; }
  function au() { try { return window.HexAuth && window.HexAuth.user ? window.HexAuth.user() : null; } catch (e) { return null; } }
  function okId(x) { return typeof x === 'string' && /^[0-9a-fA-F-]{36}$/.test(x); }

  /* ----- bots: lobby ----- */
  function addBot() {
    if (!host() || S.meta.status !== 'lobby') return;
    var free = SEATS.filter(function (i) { return !S['p' + i]; });
    if (!free.length) { toast('All six seats are taken.'); return; }
    var all = SEATS.map(function (i) { return S['p' + i]; }).filter(Boolean);
    var color = PAL.findIndex(function (c, i) { return !all.some(function (p) { return p.color === i; }); });
    var nm = NAMES.filter(function (x) { return !all.some(function (p) { return p.name === 'Bot ' + x; }); });
    var sk = BSK.filter(function (x) { return !all.some(function (p) { return p.skin === x; }); });
    var before = ser(S), p = newPlayer('bot_' + Math.random().toString(36).slice(2, 10), 'Bot ' + rnd(nm.length ? nm : NAMES), color);
    p.bot = botLv; p.skin = rnd(sk.length ? sk : BSK);
    S['p' + free[0]] = p; sync(before); render();
  }
  function rmBot(i) {
    if (!host() || S.meta.status !== 'lobby' || !isBot(S['p' + i])) return;
    var before = ser(S); S['p' + i] = null; sync(before); render();
  }

  /* ----- bots: brain ----- */
  function pip(n) { return n ? 6 - Math.abs(7 - n) : 0; }
  function allV() { return G.V.map(function (_, i) { return i; }); }
  function allE() { return G.E.map(function (_, i) { return i; }); }
  function prodOf(seat) {
    var o = hand0(), k;
    for (k in S.pc.v) { var b = S.pc.v[k]; if (b[0] !== seat) continue; G.V[k].hex.forEach(function (h) { var x = S.board.hex[h]; if (x.res !== 'desert') o[x.res] += pip(x.num) * b[1]; }); }
    return o;
  }
  function portAt(v) { return S.board.ports.some(function (p) { var e = G.E[p.e]; return e.a === v || e.b === v; }); }
  function vScore(v, lv, pr) {
    var sc = 0, kinds = {};
    G.V[v].hex.forEach(function (h) { var x = S.board.hex[h]; if (x.res === 'desert') return; sc += pip(x.num); kinds[x.res] = 1; if (lv === 'hard' && pr && !pr[x.res]) sc += 1.2; });
    if (lv !== 'easy') sc += Object.keys(kinds).length * 0.8;
    if (lv === 'hard' && portAt(+v)) sc += 1;
    return sc;
  }
  function choose(list, fn, lv) {
    if (!list.length) return null;
    var arr = list.map(function (x) { return { x: x, s: fn(x) }; }).sort(function (a, b) { return b.s - a.s; });
    var k = lv === 'hard' ? 1 : lv === 'normal' ? Math.min(2, arr.length) : Math.max(1, Math.ceil(arr.length * 0.6));
    return arr[Math.floor(Math.random() * k)].x;
  }
  function roadScore(seat, e, lv, pr) {
    var ed = G.E[e], best = 0;
    [ed.a, ed.b].forEach(function (x) {
      if (S.pc.v[x]) return;
      if (G.V[x].edges.some(function (f) { return f !== e && S.pc.e[f] === seat; })) return;
      if (canSettle(S, seat, x, true)) { best = Math.max(best, 10 + vScore(x, lv, pr)); return; }
      G.V[x].edges.forEach(function (f) {
        if (f === e || S.pc.e[f] != null) return;
        var w = G.E[f].a === x ? G.E[f].b : G.E[f].a;
        if (canSettle(S, seat, w, true)) best = Math.max(best, vScore(w, lv, pr));
      });
    });
    return best + Math.random() * 0.5;
  }
  function discardPick(me, easy) {
    var cards = hand0(), h = Object.assign({}, me.hand), d;
    for (d = me.disc; d > 0; d--) {
      var pool = RES.filter(function (r) { return h[r] > 0; }), r;
      if (easy) r = rnd(pool);
      else { pool.sort(function (a, b) { return (h[b] - h[a]) || (Math.random() - 0.5); }); r = pool[0]; }
      h[r]--; cards[r]++;
    }
    return cards;
  }
  function miss(h, c) { return RES.reduce(function (a, r) { return a + Math.max(0, (c[r] || 0) - h[r]); }, 0); }
  function spare(h, c, tc) { return RES.every(function (r) { return !(c[r] || 0) || h[r] - c[r] >= (tc[r] || 0); }); }
  function goals(seat) {
    var me = P(S, seat), g = [], cityV = [], k;
    for (k in S.pc.v) if (S.pc.v[k][0] === seat && S.pc.v[k][1] === 1) cityV.push(+k);
    var spots = countV(S, seat, 1) < 5 ? allV().filter(function (v) { return canSettle(S, seat, v, false); }) : [];
    var roads = countE(S, seat) < 15 ? allE().filter(function (e) { return roadOK(S, seat, e); }) : [];
    if (cityV.length && countV(S, seat, 2) < 4) g.push({ k: 'city', c: COST.city, w: 0, list: cityV });
    if (spots.length) g.push({ k: 'settle', c: COST.settle, w: 0.1, list: spots });
    else if (roads.length && countV(S, seat, 1) < 5) g.push({ k: 'road', c: COST.road, w: 0.6, list: roads });
    if (S.dk.length) g.push({ k: 'dev', c: COST.dev, w: 1.2 });
    g.forEach(function (x) { x.m = miss(me.hand, x.c); });
    return g.sort(function (a, b) { return (a.m + a.w) - (b.m + b.w); });
  }
  function onMine(seat) { return G.hex[S.t.robber].v.some(function (v) { var b = S.pc.v[v]; return b && b[0] === seat; }); }
  function devMove(seat, lv, target) {
    var me = P(S, seat); if (me.playedDev || !me.dev.length) return null;
    if (lv === 'easy' && Math.random() < 0.6) return null;
    var hasC = function (c) { return me.dev.indexOf(c) >= 0; }, tc = target ? target.c : {};
    if (hasC('K') && (lv === 'hard' || onMine(seat) || Math.random() < 0.4)) return { k: 'playDev', card: 'K' };
    if (hasC('R') && countE(S, seat) < 14 && allE().some(function (e) { return roadOK(S, seat, e); })) return { k: 'playDev', card: 'R' };
    if (hasC('P')) {
      var bk = bank(S), want = [], h = Object.assign({}, me.hand), i;
      for (i = 0; i < 2; i++) {
        var r = RES.filter(function (x) { return bk[x] > 0; }).sort(function (a, b) { return ((tc[b] || 0) - h[b]) - ((tc[a] || 0) - h[a]); })[0];
        if (!r) break; want.push(r); h[r]++; bk[r]--;
      }
      if (want.length === 2) return { k: 'playDev', card: 'P', res: want };
    }
    if (hasC('M')) {
      var tot = function (r) { var s = 0, j; for (j = 0; j < S.meta.n; j++) if (j !== seat) s += P(S, j).hand[r]; return s; };
      var best = RES.slice().sort(function (a, b) { return tot(b) - tot(a); })[0];
      if (lv === 'easy') return { k: 'playDev', card: 'M', res: rnd(RES) };
      if (tot(best) >= (lv === 'hard' ? 3 : 2)) return { k: 'playDev', card: 'M', res: best };
    }
    return null;
  }
  var turnKey = '', turnActs = 0;
  function mainMove(seat, lv) {
    var me = P(S, seat), key = S.t.turnN + ':' + seat, pr = prodOf(seat), i;
    if (key !== turnKey) { turnKey = key; turnActs = 0; }
    if (++turnActs > 30) return { k: 'end' };
    if (lv === 'easy' && Math.random() < 0.25) return { k: 'end' };
    var gs = goals(seat), target = gs[0], dv = devMove(seat, lv, target); if (dv) return dv;
    for (i = 0; i < gs.length; i++) {
      var g = gs[i]; if (g.m) continue;
      if (lv === 'hard' && g !== target && target.m <= 2 && !spare(me.hand, g.c, target.c)) continue;
      if (g.k === 'city') return { k: 'city', v: choose(g.list, function (v) { return vScore(v, lv, null); }, lv) };
      if (g.k === 'settle') return { k: 'settle', v: choose(g.list, function (v) { return vScore(v, lv, pr); }, lv) };
      if (g.k === 'road') return { k: 'road', e: choose(g.list, function (e) { return roadScore(seat, e, lv, pr); }, lv) };
      if (g.k === 'dev') return { k: 'buyDev' };
    }
    if (target && target.m && !(lv === 'easy' && Math.random() < 0.6)) {
      var bk = bank(S), tc = target.c;
      var need = RES.filter(function (r) { return (tc[r] || 0) > me.hand[r] && bk[r] > 0; });
      var give = RES.filter(function (r) { return me.hand[r] - (tc[r] || 0) >= ratio(S, seat, r) + (lv === 'easy' ? 1 : 0); }).sort(function (a, b) { return (me.hand[b] - (tc[b] || 0)) - (me.hand[a] - (tc[a] || 0)); });
      if (need.length && give.length) return { k: 'bank', give: give[0], get: need[0] };
    }
    return { k: 'end' };
  }
  function robberMove(seat, lv) {
    var t = S.t, hs = G.hex.map(function (_, i) { return i; }).filter(function (i) { return i !== t.robber; });
    var safe = hs.filter(function (i) { return !G.hex[i].v.some(function (v) { var b = S.pc.v[v]; return b && b[0] === seat; }); });
    if (safe.length) hs = safe;
    if (lv === 'easy') return { k: 'robber', h: rnd(hs) };
    return { k: 'robber', h: choose(hs, function (i) {
      var x = S.board.hex[i], s = 0;
      G.hex[i].v.forEach(function (v) { var b = S.pc.v[v]; if (!b) return; s += pip(x.num) * b[1] * (lv === 'hard' ? 1 + vp(S, b[0], false) / 4 : 1) + (total(P(S, b[0]).hand) ? 1 : 0); });
      return s + Math.random() * 0.3;
    }, 'hard') };
  }
  function wantTrade(seat, lv) {
    var me = P(S, seat), tr = S.tr;
    if (!has(me.hand, tr.get)) return false;
    if (lv === 'easy') return Math.random() < (total(tr.give) >= total(tr.get) ? 0.65 : 0.25);
    if (lv === 'hard' && vp(S, S.t.cur, false) >= (S.meta.goal || 10) - 2) return false;
    var target = goals(seat)[0], c = target ? target.c : {}, gain = 0, loss = 0;
    RES.forEach(function (r) {
      if (tr.give[r]) gain += tr.give[r] * ((c[r] || 0) > me.hand[r] ? 2 : me.hand[r] === 0 ? 1 : 0.6);
      if (tr.get[r]) loss += tr.get[r] * (me.hand[r] - tr.get[r] < (c[r] || 0) ? 2 : 0.6);
    });
    return gain >= loss * (lv === 'hard' ? 1.2 : 1);
  }
  function decide(pd) {
    var seat = pd.s, me = P(S, seat), lv = LV[me.bot] ? me.bot : 'normal', t = S.t, pr;
    if (pd.k === 'discard') return { k: 'discard', cards: discardPick(me, lv === 'easy') };
    if (pd.k === 'discDone') return { k: 'discDone' };
    if (pd.k === 'answer') return { k: 'answer', yes: wantTrade(seat, lv) };
    pr = prodOf(seat);
    if (t.phase === 'setupS') return { k: 'settle', v: choose(allV().filter(function (v) { return canSettle(S, seat, v, true); }), function (v) { return vScore(v, lv, pr); }, lv) };
    if (t.phase === 'setupR') return { k: 'road', e: choose(G.V[t.lastSet].edges.filter(function (e) { return S.pc.e[e] == null; }), function (e) { return roadScore(seat, e, lv, pr); }, lv) };
    if (t.phase === 'roll') return lv !== 'easy' && !me.playedDev && me.dev.indexOf('K') >= 0 && onMine(seat) ? { k: 'playDev', card: 'K' } : { k: 'roll' };
    if (t.phase === 'robber') return robberMove(seat, lv);
    if (t.phase === 'steal') return { k: 'steal', from: lv === 'easy' ? rnd(t.cands) : t.cands.slice().sort(function (a, b) { return lv === 'hard' ? vp(S, b, false) - vp(S, a, false) : total(P(S, b).hand) - total(P(S, a).hand); })[0] };
    if (t.phase === 'freeRoad') { var es = allE().filter(function (e) { return roadOK(S, seat, e); }); return es.length ? { k: 'road', e: choose(es, function (e) { return roadScore(seat, e, lv, pr); }, lv) } : { k: 'skipFree' }; }
    if (t.phase === 'main') return mainMove(seat, lv);
    return null;
  }

  /* ----- bots: driver (the host's browser plays them; another player takes over if the host is gone) ----- */
  function pending() {
    var t = S.t, n = S.meta.n, i, left = 0;
    if (!t || t.phase === 'over') return null;
    if (t.phase === 'discard') {
      for (i = 0; i < n; i++) { if (P(S, i).disc) { left++; if (isBot(P(S, i))) return { s: i, k: 'discard' }; } }
      return !left && isBot(P(S, t.cur)) ? { s: t.cur, k: 'discDone' } : null;
    }
    if (S.tr && !isBot(P(S, t.cur))) { for (i = 0; i < n; i++) if (i !== t.cur && isBot(P(S, i)) && P(S, i).ans == null) return { s: i, k: 'answer' }; }
    return isBot(P(S, t.cur)) ? { s: t.cur, k: 'turn' } : null;
  }
  var lastSig = '', lastT = Date.now(), took = false;
  function sigNow() { return JSON.stringify([S.t, S.tr, S.pc, SEATS.map(function (i) { var p = S['p' + i]; return p ? [p.hand, p.ans, p.disc, p.dev ? p.dev.length : 0] : 0; })]); }
  function botTick() {
    if (mode !== 'online' || !S || !S.meta || S.meta.status !== 'play' || !S.t || !S.pc || busyN > 0) return;
    var h = host(); if (!h && mySeat < 0) return;
    var sig = sigNow(); if (sig !== lastSig) { lastSig = sig; lastT = Date.now(); }
    var pd = pending(); if (!pd) return;
    var need = h ? (pd.k === 'turn' ? 1500 : 900) : (took ? 4000 : 9000) + mySeat * 1500;
    if (Date.now() - lastT < need) return;
    if (!h) took = true;
    useShape(S.board.shape);
    var before = ser(S), a = null, err = 'x';
    try { a = decide(pd); } catch (e) { a = null; }
    if (a) err = act(S, pd.s, a);
    if (err && pd.k === 'turn') forceStep(S);
    else if (err && pd.k === 'answer') act(S, pd.s, { k: 'answer', yes: false });
    else if (err && pd.k === 'discard') act(S, pd.s, { k: 'discard', cards: discardPick(P(S, pd.s), true) });
    lastSig = sigNow(); lastT = Date.now();
    sync(before); render();
  }
  setInterval(botTick, 400);

  /* ----- friends and wins ----- */
  var fr = null, frOpen = false, F = null, lastUid = null, sentName = '', frBusy = false, wins = {}, winKey = '';
  function isFriend(id) { return !!(fr && fr.friends && fr.friends.some(function (f) { return f.id === id; })); }
  function loadFr(name) {
    if (!au()) { fr = null; return; }
    window.HexAuth.rpc('hex_friends', { p_name: name || null }).then(function (d) { if (d && d.me) { fr = d; render(); drawF(); } }, function () { });
  }
  function frCall(fn, id) {
    if (frBusy || !au()) return; frBusy = true;
    window.HexAuth.rpc(fn, { p_id: id }).then(function (d) { frBusy = false; if (d && d.me) fr = d; toast(fn === 'hex_add_friend' ? 'Friend added.' : 'Friend removed.'); render(); drawF(); }, function (err) { frBusy = false; toast(err && err.message ? err.message : 'That did not work. Try again.'); });
  }
  function syncMe() {
    var u = au(), uid = u ? u.id : null, nm = (S && mode === 'online' && mySeat >= 0 && P(S, mySeat) ? P(S, mySeat).name : '') || '';
    if (uid !== lastUid) { lastUid = uid; fr = null; sentName = nm; if (uid) loadFr(nm || lsGet('hexhold-name')); }
    else if (uid && fr && nm && nm !== sentName) { sentName = nm; loadFr(nm); }
  }
  function loadWins() {
    var ids = SEATS.map(function (i) { return S['p' + i] && S['p' + i].auth; }).filter(okId), key = ids.slice().sort().join(',');
    if (!ids.length || key === winKey || !window.HexAuth) return; winKey = key;
    window.HexAuth.rpc('hex_wins', { p_ids: ids }).then(function (d) { if (d && d.forEach) { d.forEach(function (x) { wins[x.id] = x.wins; }); render(); } }, function () { });
  }
  function winTxt(n) { return n + (n === 1 ? ' win' : ' wins'); }
  function frRow(x, i, btn) { return '<div class="frr' + (x.me ? ' me' : '') + '"><span class="rk">' + (i == null ? '' : i + 1) + '</span><span class="fn">' + esc(x.name) + (x.me ? ' (you)' : '') + '</span><span class="fw">' + (x.wins == null ? '' : winTxt(x.wins)) + '</span>' + (btn || '<span></span>') + '</div>'; }
  function frHTML() {
    var u = au();
    if (!u) return '<h3>Friends</h3><p>Sign in with Google to add friends and see who has the most wins.</p><div class="row"><button class="btn primary" data-hx="login">Sign in</button></div>';
    if (!fr) return '<h3>Friends</h3><p class="note">Loading your friends...</p>';
    var board = [{ id: fr.me.id, name: fr.me.name, wins: fr.me.wins, me: 1 }].concat(fr.friends).sort(function (a, b) { return b.wins - a.wins; });
    var h = '<h3>Friends</h3><h4>Wins board</h4><div class="frl">' + board.map(function (x, i) { return frRow(x, i, x.me ? '' : '<button class="btn small" data-fr="rm" data-id="' + esc(x.id) + '">Remove</button>'); }).join('') + '</div>';
    var here = S && mode === 'online' ? SEATS.map(function (i) { return S['p' + i]; }).filter(function (p) { return p && okId(p.auth) && p.auth !== u.id && !isFriend(p.auth); }) : [];
    if (here.length) h += '<h4>In this room</h4><div class="frl">' + here.map(function (p) { return frRow({ name: p.name, wins: wins[p.auth] }, null, '<button class="btn small primary" data-fr="add" data-id="' + esc(p.auth) + '">Add friend</button>'); }).join('') + '</div>';
    if (fr.incoming && fr.incoming.length) h += '<h4>Added you</h4><div class="frl">' + fr.incoming.map(function (x) { return frRow(x, null, '<button class="btn small primary" data-fr="add" data-id="' + esc(x.id) + '">Add back</button>'); }).join('') + '</div>';
    return h + '<p class="note">To add someone, join the same room while you are both signed in. Wins count in online games with at least two human players.</p>';
  }
  function drawF() {
    if (!frOpen) { if (F) F.hidden = true; return; }
    if (!F) { F = document.createElement('div'); F.id = 'hxf'; F.innerHTML = '<div class="mbox sm" role="dialog" aria-modal="true" aria-label="Friends"><div class="frbody"></div><button class="btn small mx" data-fr="close">Close</button></div>'; }
    if (!F.isConnected) document.body.appendChild(F);
    F.hidden = false; F.querySelector('.frbody').innerHTML = frHTML();
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && frOpen) { frOpen = false; drawF(); } });
  document.addEventListener('change', function (e) { if (e.target && e.target.id === 'botlv' && LV[e.target.value]) { botLv = e.target.value; lsSet('hexhold-botlv', botLv); } });
  document.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    if (F && e.target === F) { frOpen = false; drawF(); return; }
    var b = e.target.closest('[data-bot]');
    if (b && !b.disabled) { if (b.dataset.bot === 'add') addBot(); else rmBot(+b.dataset.s); return; }
    var f = e.target.closest('[data-fr]');
    if (f && !f.disabled) {
      var a = f.dataset.fr, id = f.dataset.id;
      if (a === 'open') { frOpen = true; if (au()) loadFr(); drawF(); }
      else if (a === 'close') { frOpen = false; drawF(); }
      else if (a === 'add' && okId(id)) frCall('hex_add_friend', id);
      else if (a === 'rm' && okId(id)) frCall('hex_remove_friend', id);
      return;
    }
    if (frOpen && e.target.closest('[data-hx]')) { frOpen = false; drawF(); }
  });

  /* ----- page hooks ----- */
  function lobbyRows() {
    var rows = document.querySelectorAll('.players .pl'), seats = SEATS.filter(function (i) { return S['p' + i]; }), h = host(), u = au(), r;
    for (r = 0; r < rows.length && r < seats.length; r++) {
      var p = S['p' + seats[r]], note = rows[r].querySelector('.note'), html; if (!note) continue;
      if (p.bot) html = '<span>' + (LV[p.bot] || 'Normal') + ' bot</span>' + (h ? '<button class="btn small" data-bot="rm" data-s="' + seats[r] + '">Remove</button>' : '');
      else {
        html = note.textContent ? '<span>' + esc(note.textContent) + '</span>' : '';
        if (okId(p.auth) && wins[p.auth] != null) html += '<span title="Online wins">' + winTxt(wins[p.auth]) + '</span>';
        if (u && okId(p.auth) && p.auth !== u.id) html += isFriend(p.auth) ? '<span class="tag">Friend</span>' : '<button class="btn small" data-fr="add" data-id="' + esc(p.auth) + '">Add friend</button>';
      }
      note.innerHTML = html;
    }
    var pl = document.querySelector('.players');
    if (h && seats.length < 6 && pl && pl.insertAdjacentHTML) pl.insertAdjacentHTML('afterend', '<div class="row botrow"><select id="botlv" aria-label="Bot difficulty">' + Object.keys(LV).map(function (k) { return '<option value="' + k + '"' + (k === botLv ? ' selected' : '') + '>' + LV[k] + ' bot</option>'; }).join('') + '</select><button class="btn" data-bot="add">Add bot</button></div>');
  }
  function hiddenPoints() {
    if (mode !== 'online' || mySeat < 0 || !S.t || S.t.phase === 'over') return;
    var me = P(S, mySeat), n = me.dev.concat(me.newDev).filter(function (c) { return c === 'V'; }).length; if (!n) return;
    var rows = document.querySelectorAll('.players .pl'), el = rows[mySeat] && rows[mySeat].querySelector('.vp'), sm = el && el.querySelector('small');
    if (sm && sm.insertAdjacentHTML) sm.insertAdjacentHTML('beforebegin', '<em class="hv" title="Your real total with your hidden victory point cards. Only you can see this.">(' + vp(S, mySeat, true) + ')</em>');
  }
  var _r7 = render;
  render = function () {
    _r7();
    try {
      syncMe();
      var bar = document.querySelector('#roomBar');
      if (bar && bar.insertAdjacentHTML) bar.insertAdjacentHTML('beforeend', ' <button class="btn small" data-fr="open">Friends' + (fr && fr.incoming && fr.incoming.length ? ' (' + fr.incoming.length + ')' : '') + '</button>');
      if (mode === 'online' && S && S.meta) {
        if (S.meta.status === 'lobby') { loadWins(); lobbyRows(); }
        else if (S.meta.status === 'play') hiddenPoints();
      }
    } catch (e) { }
  };
  render();
})();

/* Hexhold extras 8: card pictures, tap-to-pick trades, map looks, knight sounds, road-cut log */
(function () {
  var css = '.ri{width:30px;height:30px;flex:none;fill:rgba(255,255,255,.95);filter:drop-shadow(0 1px 0 rgba(0,0,0,.3))}.ri .d{fill:rgba(0,0,0,.34)}'
    + '.rc.tc{cursor:pointer;border:0;font:inherit;padding:8px 2px 6px;color:#fff}.rc.tc:disabled{opacity:.3;cursor:not-allowed}.rc.tc:hover:not(:disabled){transform:translateY(-3px)}.rc.tc b{font-size:19px}.rc.tc .ri{width:34px;height:34px}.rc.tc.want b{font-size:12px;opacity:.85}'
    + '.tsum{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:8px;align-items:stretch}.tside{display:flex;flex-direction:column;gap:6px;padding:8px;border-radius:12px;background:rgba(0,0,0,.22);border:1px solid var(--line);min-width:0}'
    + '.who{display:flex;align-items:center;gap:6px;font-size:13px;min-width:0}.who b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.who .emb,.trow .emb{width:28px;height:26px;margin:0;flex:none}.anyav{width:28px;height:26px;flex:none;display:inline-grid;place-items:center}.anyav svg{width:26px;height:24px;fill:var(--accent)}'
    + '.tarr{align-self:center;font-size:24px;font-weight:800;color:var(--accent)}.tsel{display:flex;flex-wrap:wrap;gap:5px;min-height:34px;align-items:center}.tsel .note{font-size:12px}'
    + '.tchip{display:inline-flex;align-items:center;gap:3px;border:0;border-radius:8px;padding:3px 8px 3px 3px;color:#fff;font:inherit;font-size:14px;font-weight:800;cursor:pointer;text-shadow:0 1px 1px rgba(0,0,0,.45);box-shadow:inset 0 -3px 0 rgba(0,0,0,.2)}.tchip .ri{width:24px;height:24px}span.tchip{cursor:default}button.tchip:hover{filter:brightness(1.1)}'
    + '.trs{display:flex;flex-direction:column;gap:6px}.trow{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:8px;align-items:center;padding:6px 8px;border-radius:10px;background:rgba(0,0,0,.16)}.trow>b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.trow .tst{display:flex;gap:6px;align-items:center}'
    + '.mts{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}.mtb{display:flex;flex-direction:column;align-items:center;gap:3px;padding:6px 2px;border-radius:10px;border:1px solid var(--line);background:rgba(0,0,0,.18);cursor:pointer;color:var(--ink);font:inherit;font-size:11px;font-weight:700}.mtb svg{width:44px;height:30px}.mtb:hover{border-color:var(--accent)}.mtb.sel{outline:2px solid var(--accent);background:var(--soft)}'
    + '.sharec .field select{margin-top:4px}';

  /* ----- resource pictures ----- */
  var IC = {
    wood: '<path d="M20 4L28.5 15H24L31 25.5H9L16 15H11.5Z"/><path class="d" d="M17.5 25.5H22.5V34H17.5Z"/>',
    brick: '<path d="M4 8H19V15H4ZM21 8H36V15H21ZM4 17H11V24H4ZM13 17H27V24H13ZM29 17H36V24H29ZM4 26H19V33H4ZM21 26H36V33H21Z"/>',
    sheep: '<path class="d" d="M12 26H15.5V34H12ZM23 26H26.5V34H23Z"/><circle cx="12" cy="20" r="6.5"/><circle cx="19" cy="15.5" r="7.5"/><circle cx="26" cy="19" r="6.5"/><circle cx="19" cy="23" r="7.5"/><circle cx="12" cy="24" r="5"/><circle cx="26" cy="24" r="5"/><ellipse class="d" cx="32.5" cy="17" rx="4.5" ry="5.5"/>',
    wheat: '<path d="M19 13H21V36H19Z"/><ellipse cx="20" cy="7" rx="2.8" ry="5"/><ellipse cx="15.5" cy="13" rx="2.8" ry="5.2" transform="rotate(-32 15.5 13)"/><ellipse cx="24.5" cy="13" rx="2.8" ry="5.2" transform="rotate(32 24.5 13)"/><ellipse cx="15.5" cy="20" rx="2.8" ry="5.2" transform="rotate(-32 15.5 20)"/><ellipse cx="24.5" cy="20" rx="2.8" ry="5.2" transform="rotate(32 24.5 20)"/><ellipse cx="15.5" cy="27" rx="2.8" ry="5.2" transform="rotate(-32 15.5 27)"/><ellipse cx="24.5" cy="27" rx="2.8" ry="5.2" transform="rotate(32 24.5 27)"/>',
    ore: '<path d="M4 33L11 19L16 22L23 8L36 33Z"/><path class="d" d="M23 8L20.5 19L26 23L36 33L29.5 20Z"/><path class="d" d="M11 19L9 27L16 22Z"/>'
  };
  var GROUP = '<svg viewBox="0 0 26 24" aria-hidden="true"><circle cx="9" cy="8" r="4"/><path d="M2 21Q2 13.5 9 13.5Q16 13.5 16 21Z"/><circle cx="18.5" cy="7" r="3.4"/><path d="M15.5 12.6Q17 11.6 18.5 11.6Q24.5 11.6 24.5 19H17.6Q17.4 15 15.5 12.6Z"/></svg>';
  var BANK = '<svg viewBox="0 0 26 24" aria-hidden="true"><path d="M13 1.5L24.5 8H1.5Z"/><path d="M3.5 9.5H7V18H3.5ZM11.25 9.5H14.75V18H11.25ZM19 9.5H22.5V18H19Z"/><path d="M1.5 19.5H24.5V22.5H1.5Z"/></svg>';
  function ico(r) { return '<svg class="ri" viewBox="0 0 40 40" aria-hidden="true">' + (IC[r] || '') + '</svg>'; }
  function chip(r, n, act) {
    return act ? '<button class="tchip bg-' + r + '" data-do="step" data-side="' + act + '" data-r="' + r + '" data-d="-1" title="Take one ' + r + ' back">' + ico(r) + 'x' + n + '</button>'
      : '<span class="tchip bg-' + r + '" title="' + n + ' ' + r + '">' + ico(r) + 'x' + n + '</span>';
  }
  function chips(c, act, empty) {
    var o = RES.filter(function (r) { return c[r] > 0; }).map(function (r) { return chip(r, c[r], act); }).join('');
    return o || '<span class="note">' + (empty || 'Nothing yet') + '</span>';
  }
  function giveSeat() { return S.t.phase === 'discard' ? viewSeat() : S.t.cur; }
  function pickCards(side) {
    var h = P(S, giveSeat()).hand, sel = ui.sel[side];
    return '<div class="hand">' + RES.map(function (r) {
      if (side === 'give') { var left = h[r] - sel[r]; return '<button class="rc tc bg-' + r + ' ' + r + '" data-do="step" data-side="give" data-r="' + r + '" data-d="1" title="Give one ' + r + '"' + (left > 0 ? '' : ' disabled') + '>' + ico(r) + '<b>' + left + '</b><span>' + r + '</span></button>'; }
      return '<button class="rc tc want bg-' + r + ' ' + r + '" data-do="step" data-side="get" data-r="' + r + '" data-d="1" title="Ask for one ' + r + '"' + (sel[r] >= 9 ? ' disabled' : '') + '>' + ico(r) + '<b>ask</b><span>' + r + '</span></button>';
    }).join('') + '</div>';
  }
  stepRow = function (side) { return pickCards(side) + '<div class="note">Picked (tap one to put it back)</div><div class="tsel">' + chips(ui.sel[side], side) + '</div>'; };
  pickRow = function (doName, sub, dis, sel) {
    return '<div class="hand">' + RES.map(function (r) {
      return '<button class="rc pick tc bg-' + r + ' ' + r + (sel === r ? ' sel' : '') + '" data-do="' + doName + '" data-r="' + r + '"' + (dis && dis(r) ? ' disabled' : '') + '>' + ico(r) + '<b>' + (sub ? sub(r) : '1') + '</b><span>' + r + '</span></button>';
    }).join('') + '</div>';
  };
  function avOf(seat) {
    var rows = document.querySelectorAll('.players .pl'), sv = rows[seat] && rows[seat].querySelector('svg.emb');
    return sv ? sv.outerHTML : '<i class="dot" style="background:' + colOf(seat) + '"></i>';
  }
  function youOr(seat) { return mode === 'online' && seat === mySeat ? 'You' : esc(P(S, seat).name); }
  function side(head, body) { return '<div class="tside"><div class="who">' + head + '</div><div class="tsel">' + body + '</div></div>'; }
  function tsum(a, b) { return '<div class="tsum">' + a + '<div class="tarr" aria-hidden="true">&#8644;</div>' + b + '</div>'; }

  function tradeViews() {
    if (!S || !S.meta || S.meta.status !== 'play' || !S.t || S.t.phase === 'over') return;
    var c = S.t.cur, ob = document.querySelector('[data-do="offer"]'), card = ob && ob.closest ? ob.closest('.card') : null;
    if (card) {
      var g = ui.sel.give, w = ui.sel.get, ok = total(g) > 0 && total(w) > 0;
      card.innerHTML = '<h3>Offer a trade</h3>'
        + tsum(side(avOf(c) + '<b>' + youOr(c) + ' give' + (youOr(c) === 'You' ? '' : 's') + '</b>', chips(g, 'give', 'Tap your cards below')), side('<span class="anyav">' + GROUP + '</span><b>They give</b>', chips(w, 'get', 'Tap what you want')))
        + '<div class="note">Your cards. Tap one to add it to what you give.</div>' + pickCards('give')
        + '<div class="note">What you want back. Tap to ask for it.</div>' + pickCards('get')
        + '<div class="row"><button class="btn primary" data-do="offer"' + (ok ? '' : ' disabled') + '>Send offer</button><button class="btn" data-tx="clear">Clear</button></div>';
    }
    var bg = document.querySelector('[data-do="bankGive"]'), bc = bg && bg.closest ? bg.closest('.card') : null, h3 = bc && bc.querySelector('h3');
    if (h3 && ui.sel.bg) {
      var give = hand0(); give[ui.sel.bg] = ratio(S, c, ui.sel.bg);
      h3.insertAdjacentHTML('afterend', tsum(side(avOf(c) + '<b>' + youOr(c) + ' give' + (youOr(c) === 'You' ? '' : 's') + '</b>', chips(give)), side('<span class="anyav">' + BANK + '</span><b>Bank gives</b>', '<span class="note">1 card. Pick it below.</span>')));
    }
    if (!S.tr) return;
    var tc = null, hs = document.querySelectorAll('.card h3');
    for (var k = 0; k < hs.length; k++) if (hs[k].textContent === 'Trade offer') { tc = hs[k].parentNode; break; }
    if (!tc) return;
    var me = mode === 'online' ? mySeat : -1, n = S.meta.n, can = ctl(c), rows = '', i;
    for (i = 0; i < n; i++) if (i !== c) {
      var p = P(S, i), r;
      if (p.ans === 'yes') r = '<span class="tag">accepts</span>' + (can ? '<button class="btn small primary" data-do="accept" data-s="' + i + '">Trade</button>' : '');
      else if (p.ans === 'no') r = '<span class="tag">declines</span>';
      else if (ctl(i)) r = '<button class="btn small primary" data-do="ans" data-s="' + i + '" data-y="1"' + (has(p.hand, S.tr.get) ? '' : ' disabled') + '>Accept</button><button class="btn small" data-do="ans" data-s="' + i + '" data-y="0">Decline</button>';
      else r = '<span class="note">thinking</span>';
      rows += '<div class="trow">' + avOf(i) + '<b>' + esc(p.name) + (i === me ? ' (you)' : '') + '</b><span class="tst">' + r + '</span></div>';
    }
    var rt = me >= 0 && me !== c ? avOf(me) + '<b>You give</b>' : '<span class="anyav">' + GROUP + '</span><b>Whoever accepts gives</b>';
    tc.innerHTML = '<h3>Trade offer</h3>' + tsum(side(avOf(c) + '<b>' + youOr(c) + ' give' + (youOr(c) === 'You' ? '' : 's') + '</b>', chips(S.tr.give)), side(rt, chips(S.tr.get)))
      + '<div class="trs">' + rows + '</div>' + (can ? '<div class="row"><button class="btn small" data-do="cancelTrade">Withdraw offer</button></div>' : '');
  }

  /* ----- breaking a long road with a settlement ----- */
  var _ura = updateRoadAward;
  updateRoadAward = function (st) {
    var old = st.aw ? st.aw.road : null; _ura(st);
    if (old != null && st.aw.road !== old && st.lg) {
      var m = P(st, old).name + ' loses Longest Road.';
      if (st.aw.road != null) st.lg.splice(st.lg.length - 1, 0, m); else log(st, m);
    }
  };
  var _act8 = act;
  act = function (st, seat, a) {
    var cut = [];
    try {
      if (a && a.k === 'settle' && st.t && st.t.phase === 'main' && G.V[a.v]) {
        var cnt = {}; G.V[a.v].edges.forEach(function (e) { var o = st.pc.e[e]; if (o != null && o !== seat) cnt[o] = (cnt[o] || 0) + 1; });
        for (var s in cnt) if (cnt[s] >= 2) cut.push(+s);
      }
    } catch (e) { cut = []; }
    var err = _act8(st, seat, a);
    if (!err && cut.length) {
      var nm = P(st, seat).name, at = st.lg.lastIndexOf(nm + ' builds a settlement.');
      var msg = nm + ' cuts ' + cut.map(function (s) { return P(st, s).name; }).join(' and ') + (cut.length > 1 ? "'s roads." : "'s road.");
      if (at >= 0) st.lg.splice(at + 1, 0, msg); else log(st, msg);
      if (st.lg.length > 40) st.lg.shift();
    }
    return err;
  };

  /* ----- knight sounds ----- */
  var kPrev = null, kRob = false;
  function quiet() { return !(window.HXT && window.HXN); }
  function shing() {
    if (quiet()) return; var T = window.HXT, N = window.HXN;
    N(0, .42, .2, 'highpass', 5200); T(900, 0, .3, 'sawtooth', .035, 3800); T(2637, .05, .9, 'sine', .06); T(3951, .08, .7, 'triangle', .025); T(1319, .06, .6, 'sine', .04);
  }
  function gallop() {
    if (quiet()) return; var T = window.HXT, N = window.HXN, i, at;
    for (i = 0; i < 8; i++) { at = Math.floor(i / 2) * .24 + (i % 2) * .085; T(150, at, .09, 'triangle', .16, 70); N(at, .05, .22, 'bandpass', 1100); }
    T(659, 1.0, .35, 'square', .05); T(880, 1.12, .5, 'square', .05);
  }
  if (window.HXSND && window.HXSND.robber) {
    var _rob = window.HXSND.robber;
    window.HXSND.robber = function () { if (kRob) { kRob = false; gallop(); } else _rob(); };
  }
  function knightCheck() {
    if (!(mode && S && S.meta && S.meta.status === 'play' && S.t)) { kPrev = null; kRob = false; return; }
    var tot = 0, i; for (i = 0; i < S.meta.n; i++) tot += P(S, i).knights || 0;
    var key = code + ':' + mode + ':' + (S.meta.gid || '');
    if (kPrev && kPrev.key === key && tot > kPrev.tot && S.t.turnN >= kPrev.turnN) { shing(); kRob = true; }
    kPrev = { key: key, tot: tot, turnN: S.t.turnN || 0, robber: S.t.robber };
  }
  var _fx8 = effects;
  effects = function () { try { knightCheck(); } catch (e) { } _fx8(); };

  /* ----- map looks (each player picks their own) ----- */
  var MT = {
    classic: { n: 'Classic' },
    winter: { n: 'Winter', c: ['#2f6b5f', '#b0645a', '#e8eef2', '#ede3c4', '#93a3b4', '#f6f8fb'], rim: '#ffffff', halo: 'rgba(200,232,255,.38)' },
    autumn: { n: 'Autumn', c: ['#c0612f', '#8f3b2b', '#b9a24a', '#e3a33b', '#6f6a63', '#dcc59b'], rim: '#ead3a4', halo: 'rgba(245,165,80,.28)' },
    sakura: { n: 'Sakura', c: ['#e58aab', '#c45c5c', '#a6dbb0', '#f4d67a', '#a4a9cc', '#fbe8ef'], rim: '#fff1f6', halo: 'rgba(255,175,205,.34)' },
    night: { n: 'Night', c: ['#1f4d3d', '#6f3028', '#3d6a3a', '#7d6c2b', '#3c4656', '#4b4536'], rim: '#28344a', halo: 'rgba(140,120,255,.28)' },
    volcano: { n: 'Volcano', c: ['#3c4a2e', '#d24b28', '#68773a', '#c88f2d', '#4b4249', '#302828'], rim: '#3b302f', halo: 'rgba(255,95,40,.32)' },
    candy: { n: 'Candy', c: ['#79d1c3', '#ff8fa3', '#c6efa0', '#ffe08a', '#b8b2f0', '#fff3e2'], rim: '#ffffff', halo: 'rgba(255,190,230,.34)' },
    neon: { n: 'Neon', c: ['#0d3326', '#3a1420', '#1e3312', '#3a3010', '#1d2236', '#16161c'], g: ['#39ff9e', '#ff4f7b', '#b6ff3c', '#ffd23c', '#7d8cff', '#9aa0b4'], rim: '#0b0d14', halo: 'rgba(80,255,220,.24)' }
  };
  var TILE = ['wood', 'brick', 'sheep', 'wheat', 'ore', 'desert'];
  Object.keys(MT).forEach(function (k) {
    var t = MT[k]; if (!t.c) return;
    var b = '.mt-' + k + ' .sea';
    css += b + '{--sand:' + t.rim + '}' + b + '::before{background:radial-gradient(closest-side,' + t.halo + ',transparent)}' + b + ' .hl{fill:#fff;stroke:rgba(0,0,0,.55);stroke-width:2.6px;paint-order:stroke}';
    TILE.forEach(function (r, i) { css += b + ' .f-' + r + '{fill:' + t.c[i] + '}'; if (t.g) css += b + ' .hx.f-' + r + '{stroke:' + t.g[i] + ';stroke-width:2.5;filter:drop-shadow(0 0 3px ' + t.g[i] + ')}'; });
  });
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var myMT = lsGet('hexhold-maptheme'); if (!MT[myMT]) myMT = 'classic';
  function applyMT() { if (!document.body || !document.body.classList) return; Object.keys(MT).forEach(function (k) { document.body.classList.toggle('mt-' + k, k === myMT); }); }
  function setMT(k) { if (!MT[k]) return; myMT = k; lsSet('hexhold-maptheme', k); applyMT(); render(); }
  function hexAt(x, y, f) { var p = [], a, i; for (i = 0; i < 6; i++) { a = Math.PI / 180 * (60 * i - 90); p.push((x + 8 * Math.cos(a)).toFixed(1) + ',' + (y + 8 * Math.sin(a)).toFixed(1)); } return '<polygon points="' + p.join(' ') + '" style="fill:' + f + ';stroke:' + rimOf() + ';stroke-width:1.4"/>'; }
  var rimOf = function () { return '#ecdcae'; };
  function prev(k) {
    var t = MT[k], col = function (i) { return t.c ? t.c[i] : 'var(--' + TILE[i] + ')'; };
    rimOf = function () { return t.rim || '#ecdcae'; };
    return '<svg viewBox="0 0 44 30" aria-hidden="true">' + hexAt(15, 9, col(0)) + hexAt(29, 9, col(3)) + hexAt(8, 21, col(1)) + hexAt(22, 21, col(2)) + hexAt(36, 21, col(4)) + '</svg>';
  }
  function mtField() {
    return '<div class="field">Map look<div class="mts">' + Object.keys(MT).map(function (k) {
      return '<button type="button" class="mtb' + (k === myMT ? ' sel' : '') + '" data-mt="' + k + '" aria-pressed="' + (k === myMT) + '">' + prev(k) + MT[k].n + '</button>';
    }).join('') + '</div><div class="note">Free. Only changes how the map looks on your screen.</div></div>';
  }
  function mtSelect() {
    return '<label class="field" for="mtSel">Map look<select id="mtSel">' + Object.keys(MT).map(function (k) { return '<option value="' + k + '"' + (k === myMT ? ' selected' : '') + '>' + MT[k].n + '</option>'; }).join('') + '</select></label>';
  }
  document.addEventListener('change', function (e) { if (e.target && e.target.id === 'mtSel') setMT(e.target.value); });
  document.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    var m = e.target.closest('[data-mt]'); if (m) { setMT(m.dataset.mt); return; }
    var x = e.target.closest('[data-tx]'); if (x && x.dataset.tx === 'clear') { ui.sel = newSel(); render(); }
  });

  var _r8 = render;
  render = function () {
    _r8();
    try {
      applyMT();
      if (!mode || !S || !S.meta) return;
      if (S.meta.status === 'lobby') {
        var sk = document.querySelector('.skins'), f = sk && sk.closest ? sk.closest('.field') : null;
        if (f && f.insertAdjacentHTML) f.insertAdjacentHTML('afterend', mtField());
      } else if (S.meta.status === 'play') {
        tradeViews();
        if (!document.getElementById('mtSel')) {
          var sc = document.querySelector('.sharec'), pc = document.querySelector('.players'), tgt = sc || (pc && pc.closest ? pc.closest('.card') : null);
          if (tgt && tgt.insertAdjacentHTML) tgt.insertAdjacentHTML('beforeend', mtSelect());
        }
      }
    } catch (e) { }
  };
  render();
})();

/* Hexhold extras 9: pictures on build buttons and costs */
(function () {
  var css = '.cost{display:inline-flex;gap:3px;align-items:center;flex-wrap:nowrap}.ci{display:inline-flex;align-items:center;gap:1px;padding:1px 4px 1px 1px;border-radius:6px;font-style:normal;font-size:12px;font-weight:800;color:#fff;line-height:1;text-shadow:0 1px 1px rgba(0,0,0,.5);box-shadow:inset 0 -2px 0 rgba(0,0,0,.2)}.ci.one{padding-right:1px}.ci svg{width:18px;height:18px;fill:rgba(255,255,255,.95)}.ci svg .d{fill:rgba(0,0,0,.34)}'
    + '.pi{width:20px;height:20px;flex:none;fill:currentColor}.pi .h{fill-rule:evenodd}.btn:disabled .ci{filter:grayscale(.6)}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var IC = {
    wood: '<path d="M20 4L28.5 15H24L31 25.5H9L16 15H11.5Z"/><path class="d" d="M17.5 25.5H22.5V34H17.5Z"/>',
    brick: '<path d="M4 8H19V15H4ZM21 8H36V15H21ZM4 17H11V24H4ZM13 17H27V24H13ZM29 17H36V24H29ZM4 26H19V33H4ZM21 26H36V33H21Z"/>',
    sheep: '<path class="d" d="M12 26H15.5V34H12ZM23 26H26.5V34H23Z"/><circle cx="12" cy="20" r="6.5"/><circle cx="19" cy="15.5" r="7.5"/><circle cx="26" cy="19" r="6.5"/><circle cx="19" cy="23" r="7.5"/><circle cx="12" cy="24" r="5"/><circle cx="26" cy="24" r="5"/><ellipse class="d" cx="32.5" cy="17" rx="4.5" ry="5.5"/>',
    wheat: '<path d="M19 13H21V36H19Z"/><ellipse cx="20" cy="7" rx="2.8" ry="5"/><ellipse cx="15.5" cy="13" rx="2.8" ry="5.2" transform="rotate(-32 15.5 13)"/><ellipse cx="24.5" cy="13" rx="2.8" ry="5.2" transform="rotate(32 24.5 13)"/><ellipse cx="15.5" cy="20" rx="2.8" ry="5.2" transform="rotate(-32 15.5 20)"/><ellipse cx="24.5" cy="20" rx="2.8" ry="5.2" transform="rotate(32 24.5 20)"/><ellipse cx="15.5" cy="27" rx="2.8" ry="5.2" transform="rotate(-32 15.5 27)"/><ellipse cx="24.5" cy="27" rx="2.8" ry="5.2" transform="rotate(32 24.5 27)"/>',
    ore: '<path d="M4 33L11 19L16 22L23 8L36 33Z"/><path class="d" d="M23 8L20.5 19L26 23L36 33L29.5 20Z"/><path class="d" d="M11 19L9 27L16 22Z"/>'
  };
  var PI = {
    road: '<path d="M3 17.5L17.5 3L21 6.5L6.5 21Z"/>',
    settle: '<path d="M4 21V11L12 4L20 11V21Z"/>',
    city: '<path d="M2 21V11H9V6.5L14.5 2.5L20 6.5V21Z"/>',
    dev: '<path class="h" d="M5 2H19V22H5ZM7 4V20H17V4Z"/><path d="M12 7L13.4 10.4L17 10.8L14.3 13.2L15.1 16.8L12 14.9L8.9 16.8L9.7 13.2L7 10.8L10.6 10.4Z"/>'
  };
  function pic(k) { return '<svg class="pi" viewBox="0 0 24 24" aria-hidden="true">' + PI[k] + '</svg>'; }
  function costPics() {
    var cs = document.querySelectorAll('.cost'), i;
    for (i = 0; i < cs.length; i++) {
      var c = cs[i], n = {};
      if (c.getAttribute('data-pic')) continue;
      RES.forEach(function (r) { n[r] = c.querySelectorAll('.bg-' + r).length; });
      c.innerHTML = RES.filter(function (r) { return n[r] > 0; }).map(function (r) {
        return '<i class="ci bg-' + r + (n[r] > 1 ? '' : ' one') + '" title="' + n[r] + ' ' + r + '"><svg viewBox="0 0 40 40" aria-hidden="true">' + IC[r] + '</svg>' + (n[r] > 1 ? n[r] : '') + '</i>';
      }).join('');
      c.setAttribute('data-pic', '1');
      c.setAttribute('aria-label', RES.filter(function (r) { return n[r] > 0; }).map(function (r) { return n[r] + ' ' + r; }).join(', '));
    }
    var bs = document.querySelectorAll('[data-do="build"], [data-do="buyDev"]');
    for (i = 0; i < bs.length; i++) {
      var b = bs[i], k = b.getAttribute('data-do') === 'buyDev' ? 'dev' : b.getAttribute('data-x');
      if (PI[k] && !b.querySelector('.pi') && b.insertAdjacentHTML) b.insertAdjacentHTML('afterbegin', pic(k));
    }
  }
  var _r9 = render;
  render = function () { _r9(); try { costPics(); } catch (e) { } };
  document.addEventListener('toggle', function () { try { costPics(); } catch (e) { } }, true);
  render();
})();
