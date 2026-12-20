/**
 * MR Techworks editorial cover library. Run with node tools/render-editorial-covers.mjs.
 * The viewBox is 640 by 360. Draw one recognizable subject around (0,0) inside a
 * 280 by 260 area. Category colors and the two short lines of type are shared.
 * The output SVG files remain self-contained so pages need no runtime renderer.
 */
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { writeFileSync, existsSync } from 'node:fs';
const base = join(dirname(fileURLToPath(import.meta.url)), '../assets/images/article-library/editorial-posters');
const white='#f4faff', ink='#0a1832', frost='#c8e9ff', ice='#79dfff', mint='#52efd4', gold='#ffca70', orange='#ff9359', pink='#ff8fc4', blue='#4386ff', lilac='#c9a8ff', purple='#9261ec', navy='#152b4c';
const face='url(#surface)', hot='url(#bright)', lite='url(#light)', glass='url(#glass)', accent='url(#accent)';
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
// Separate opacity keeps the same colors on older SVG renderers and in print.
const paint=(prop,color)=> /^#[a-f0-9]{8}$/i.test(color)
  ? ' '+prop+'="'+color.slice(0,7)+'" '+prop+'-opacity="'+(parseInt(color.slice(7),16)/255).toFixed(3)+'"'
  : ' '+prop+'="'+color+'"';
const attrs=(f,s,w)=>paint('fill',f)+(s?paint('stroke',s)+' stroke-width="'+w+'"':'');
const p=(d,f='none',s=null,w=4)=>'<path d="'+d+'"'+attrs(f,s,w)+'/>';
const line=(d,s=white,w=5)=>p(d,'none',s,w);
const circle=(x,y,r,f,s,w=4)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'"'+attrs(f,s,w)+'/>';
const rect=(x,y,w,h,r,f,s,sw=4)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'"'+attrs(f,s,sw)+'/>';
const g=(transform,inside,opacity=1)=>'<g transform="'+transform+'" opacity="'+opacity+'">'+inside+'</g>';
const at=(x,y,body,z=1,angle=0)=>g('translate('+x+' '+y+') rotate('+angle+') scale('+z+')',body);
const txt=(x,y,t,size,color=white,anchor='middle')=>'<text x="'+x+'" y="'+y+'" fill="'+color+'" text-anchor="'+anchor+'" font-family="Arial,Helvetica,sans-serif" font-size="'+size+'" font-weight="700" letter-spacing="-0.033em">'+esc(t)+'</text>';
const star=(x,y,z,c=white)=>at(x,y,p('M0-12Q1-1 12 0Q1 1 0 12Q-1 1-12 0Q-1-1 0-12',c),z);
const check=(color=ink)=>line('M-19 0l13 13 26-29',color,8);
const shield=(c=mint,mark=check())=>p('M0-52Q21-39 45-35L42 0Q39 34 0 53Q-39 34-42 0L-45-35Q-22-39 0-52Z',c,ink,5)+p('M0-43Q18-33 35-30L33-2Q31 26 0 43Z','#ffffff24')+mark;
const exclaim=line('M0-17V4',ink,8)+circle(0,18,4.5,ink);
const warning=p('M-8-39Q0-52 8-39L47 27Q53 39 38 39H-38Q-53 39-47 27Z',gold,ink,5)+at(0,5,exclaim);
const lock=line('M-23-12v-14a23 23 0 0 1 46 0v14',white,11)+rect(-37,-17,74,60,12,gold,ink,4)+circle(0,7,7,ink)+rect(-3,7,6,18,3,ink);
const rotate=(color=white)=>line('M-35-6A36 36 0 0 1 24-26L35-15M35 6A36 36 0 0 1-24 26L-35 15',color,7)+line('M35-37v22H13M-35 37V15h22',color,7);
const windows=()=>[-28,3].flatMap(x=>[-28,3].map(y=>rect(x,y,25,25,2,white))).join('');
const mail=(color=ice)=>rect(-59,-40,118,80,11,color,ink,4)+p('M-56 35l50-38q6-4 12 0l50 38',lite)+p('M-55-33l48 37q7 6 14 0l48-37',white,ink,3);
const drive=rect(-72,-27,144,58,14,face,ice,4)+rect(-55,-8,40,16,4,ink)+line('M-47 0h24',ice,3)+circle(48,0,6,mint);
const folder=(color=gold)=>p('M-97 54V-53q0-13 14-13h51l22 20h93q14 0 14 14v86q0 12-14 12H-83q-14 0-14-12Z',orange,ink,4)+rect(-78,-37,155,86,7,white)+p('M-96 51l10-63q2-12 15-12H94q12 0 9 12L93 53q-2 14-16 14H-84q-14 0-12-16Z',color,ink,4)+line('M-68-14H88','#ffffff88',3);
const phone=(screen=glass)=>rect(-54,-104,108,208,20,ink,frost,5)+rect(-47,-97,94,194,14,screen)+rect(-17,-92,34,8,4,ink)+line('M-15 88h30',white,3);
const monitor=(screen=glass)=>p('M-18 47H18L25 86H-25Z',lite)+rect(-57,83,114,9,4,frost)+rect(-117,-83,234,148,13,ink,frost,5)+rect(-107,-73,214,126,6,screen);
const laptop=(screen=glass)=>rect(-100,-76,200,143,12,ink,frost,5)+rect(-91,-67,182,123,5,screen)+p('M-124 66H124Q123 81 107 81H-107Q-123 81-124 66Z',lite,ink,3)+rect(-20,67,40,5,2,'#7895b0');
const browser=rect(-116,-83,232,166,13,face,ice,4)+line('M-114-52H114',ice,3)+[pink,gold,mint].map((c,i)=>circle(-96+i*15,-67,4,c)).join('')+rect(-43,-73,129,12,6,'#ffffff30');
const user=c=>circle(0,-17,18,c)+p('M-32 31Q-31 8 0 8T32 31Z',c);
const snow=(x,y,z)=>at(x,y,[0,60,120,180,240,300].map(a=>at(0,0,line('M0 0V-25M-7-18l7 6 7-6',frost,3.4),1,a)).join(''),z);
const pad=(shell=lite,trim=purple)=>p('M-91-35Q-78-71-43-56Q-27-51 0-51T43-56Q78-71 91-35C100-9 114 42 107 60Q101 78 83 70Q72 65 50 35H-50Q-72 65-83 70Q-101 78-107 60C-114 42-100-9-91-35Z',shell,ink,5)+p('M-36-45H36L28-20H-28Z',trim)+line('M-74-11h32m-16-16v32',ink,10)+[pink,blue,mint,gold].map((c,i)=>circle(59+[0,-14,0,14][i],-10+[-14,0,14,0][i],6,c,ink,2.8)).join('')+[-28,28].map(x=>circle(x,15,13,ink)+circle(x,14,7,'#47567a')).join('');
const calendar=(label,shade=blue)=>rect(-103,-81,206,168,18,lite,ink,5)+p('M-102-32V-65Q-102-80-85-80H85Q102-80 102-65V-32Z',shade)+[-62,62].map(x=>line('M'+x+'-93v27',ink,14)+line('M'+x+'-93v24',white,7)).join('')+txt(0,36,label,53,ink);
const covers=[];
function cover(slug,group,first,second,desc,art,scenery=''){
  covers.push({slug,group,first,second,desc,art,scenery});
}
const swatches={
 tech:['#071932','#19396b','#3575ef','#63daff'],
 help:['#051d2a','#103f4a','#1da49b','#58edd0'],
 gaming:['#150f33','#352563','#8750eb','#c8adff']
};
const tones=(id,a,b)=>'<linearGradient id="'+id+'" x1="0" x2=".9" y1="0" y2="1"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>';
function fontSize(t) {
 const w=Array.from(t).reduce((a,l)=>a+(/[ .iIl1]/.test(l)?.27:/[ftrj]/.test(l)?.37:/[WwMm]/.test(l)?.88:/[A-Z]/.test(l)?.71:.56),0);
 return Math.min(54,Math.floor(278/w));
}
function render({group,first,second,desc,art,scenery}){
 const [dark,mid,tint,high]=swatches[group];
 const gradient=tones('base',dark,mid)+tones('surface','#244769','#0c1a36')+
  tones('bright','#ffda83','#ff844d')+tones('light','#ffffff','#b5d0f0')+
  tones('glass',tint,'#192755')+tones('accent',high,tint)+
  '<radialGradient id="halo"><stop stop-color="'+tint+'" stop-opacity=".52"/><stop offset="1" stop-color="'+tint+'" stop-opacity="0"/></radialGradient>';
 const ticks=Array.from({length:12},(_,i)=>circle(39+(i%6)*11,41+Math.floor(i/6)*11,1.65,high)).join('');
 const normal=group==='gaming' ? star(354,56,.63)+star(585,289,.7)+circle(310,285,2,high)+circle(559,46,2,white)+star(608,96,.5)+star(226,53,.45,high)
 : group==='tech' ? line('M0 302H102L134 270H185M206 0v19l27 27h53M562 0v29l46 46h32',high,2.6)+circle(185,270,5,high)+circle(286,46,5,high)
 :line('M0 337Q70 275 157 290T322 290T488 283T687 263M0 358Q70 296 157 311T322 311T488 304T687 284',high,3);
 const firstSize=fontSize(first),lastSize=fontSize(second);
 return '<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 640 360" role="img" aria-labelledby="title desc">\n'+
  '<title id="title">'+esc(first+' '+second)+'</title><desc id="desc">'+esc(desc)+'</desc>\n<defs>'+gradient+'</defs>\n'+
  '<g stroke-linecap="round" stroke-linejoin="round">'+rect(0,0,640,360,0,'url(#base)')+circle(491,164,254,'url(#halo)')+
  g('',normal,group==='gaming'?.75:.19)+g('',ticks,.42)+scenery+
  '\n<g transform="translate(476 178)">'+art+'</g>\n'+
  txt(37,firstSize>47?173:169,first,firstSize,white,'start')+txt(37,175+lastSize,second,lastSize,high,'start')+
  '</g>\n</svg>\n';
}

// Software and device support
cover('apple-27-3-december-2026-security-updates','tech','Apple 27.3','Security','A laptop and phone with a gold security lock',
 at(-21,-16,laptop()+at(0,-6,rotate(),1.04),.92,-4)+at(70,23,phone()+at(0,0,lock,.86),.79,7)+star(63,-92,.8,gold));
const chrome=['#ff6960','#ffc54b','#36c888'].map((c,i)=>at(0,0,p('M-93-54A108 108 0 0 1 93-54H0A54 54 0 0 0-47 27Z',c),1,120*i)).join('')+circle(0,0,56,white)+circle(0,0,46,'#3384f6');
cover('chrome-159-december-2026-update','tech','Chrome 159','Relaunch','The three-color Chrome wheel and a restart symbol',
 at(-4,-3,chrome,.95)+at(64,66,circle(0,0,49,ink,ice,4)+at(0,0,rotate(),.74),1.04)+star(-95,-91,.72));
cover('windows-file-path-too-long','help','Windows','Long paths','Nested folders with a linked path and scissors trimming the route',
 line('M-98-36v62h45v64h93',mint,4)+circle(-98,27,6,mint)+circle(-53,90,6,mint)+at(-68,-69,folder(),.64)+at(12,-1,folder(),.73)+at(74,73,line('M-24-11L37 25M-24 11L37-25',white,8)+circle(-32,-17,13,ink,mint,7)+circle(-32,17,13,ink,mint,7)+circle(0,0,4,ink),1.04,-20));
const channels=[ice,gold,mint].map((c,i)=>at(-57,48*i-52,circle(-34,0,9,c)+line('M-20 0H15',c,6)+line(i===0?'M15 0c40 0 21 48 74 48':i===2?'M15 0c40 0 21-48 74-48':'M15 0H89',c,6))).join('');
cover('microsoft-365-apps-update-channel-stuck-december-2026','tech','Microsoft','365 updates','Three update channels meeting at a paused Office update',
 at(-4,-9,rect(-118,-89,236,176,18,face,ice,4)+channels+circle(58,-4,36,hot,ink,4)+line('M48-18V10M68-18V10',ink,9),1,-4)+at(58,78,rotate(mint),.68));
cover('new-outlook-shared-mailbox-not-syncing','help','Outlook','Shared mail','A shared envelope between two user profiles with sync arrows',
 at(-76,-70,circle(0,0,42,navy,mint,4)+at(0,0,user(mint),.8))+at(76,-70,circle(0,0,42,navy,ice,4)+at(0,0,user(ice),.8))+
 line('M-76-26V2M76-26V2M-34-70H34',frost,4)+at(-3,42,mail(ice),1.55)+at(78,77,circle(0,0,45,ink,mint,4)+at(0,0,rotate(mint),.7)));
const psTiles=[[-80,2,-16,blue],[-4,-22,0,purple],[75,1,15,orange]].map(([x,y,a,c],i)=>at(x,y,rect(-45,-76,90,138,11,c,frost,3)+
 [line('M-18-12l18-29 18 29Z',white,5),circle(0,-24,17,'none',white,5),line('M-13-37l26 26m0-26-26 26',white,5)][i],1,a)).join('');
cover('playstation-plus-game-catalog-december-2026-picks','gaming','PlayStation','Plus picks','Three game tiles and a white controller for the December catalog',
 psTiles+at(0,54,pad(lite,'#5667ed'),.9,4)+star(127,-60,.6,gold));
const winterland=p('M0 321L62 306 137 312 223 276 255 292 339 237 384 261 468 205 523 262 580 237 640 255V360H0Z','#7369bb55')+
 p('M305 259L339 237 375 256 350 252 343 255 334 250Z M198 287L223 276 243 286 226 284 219 287 214 284Z','#c9d5ff')+
 p('M0 340Q77 301 162 322T345 306T509 292T640 286V360H0Z','#181939aa')+
 [0,1,2,3,4].map(i=>at(296+i*25,[320,326,314,330,315][i],p('M0-44L-13-20h7l-14 20h40L6-20h7Z','#151a3d'),[.76,1,1.5,.84,.9][i])).join('')+
 snow(295,73,.55)+snow(590,280,.7);
const tag=p('M0-83L47-52V50H-47V-52Z',hot,ink,5)+circle(0,-58,7,ink)+txt(0,19,'%',54,ink);
cover('steam-winter-sale-december-2026','gaming','Steam','Winter Sale','A game controller and discount tag over a snowy winter landscape',
 snow(-67,-79,1.11)+snow(-9,-108,.57)+at(-14,28,pad(lite,purple),1.08,-10)+at(82,-37,tag,.84,18)+line('M66-91C60-123 124-130 97-84',gold,4),winterland);
cover('windows-file-history-test-restore','help','File History','Test restore','A file folder, backup drive and a clock with a restore arrow',
 at(-23,-23,folder(),1.07,-5)+at(-27,79,drive,1.15)+at(66,18,circle(0,0,60,ink,mint,5)+line('M-36-12A39 39 0 1 1-33 21M-36-30v20h19',white,5)+line('M0-22V2l16 10',mint,6)));
const bowlingPin=p('M0-27Q12-27 7-12Q5-5 11 7Q15 19 7 26H-7Q-15 19-11 7Q-5-5-7-12Q-12-27 0-27Z',white,ink,2)+line('M-6-6H6','#f04b5f',5);
cover('xbox-december-14-18-release-picks-2026','gaming','Xbox picks','Dec 14–18','A December release calendar with a gamepad and bowling pins',
 at(-9,-21,calendar('14–18','#2ba987'),1,-5)+at(-49,73,pad(lite,'#31b77b'),.73,6)+at(81,65,bowlingPin,1.52,10)+at(110,68,bowlingPin,1.25,20));
const checks=[-32,0,32].map(y=>at(3,y,at(-26,0,check(mint),.36)+line('M-4 0H25',frost,5))).join('');
cover('windows-december-2026-patch-checklist','tech','Windows 11','Patch checks','A Windows display and a three-step update checklist',
 at(-22,-10,monitor()+at(-14,-9,windows(),1.08),.91)+at(77,21,rect(-52,-72,104,144,13,face,ice,4)+rect(-26,-81,52,21,7,mint,ink,3)+checks,1,7));
const addressbook=rect(-83,-96,166,192,18,face,mint,5)+rect(-66,-80,132,160,8,glass)+[-56,-18,18,56].map(y=>line('M-95 '+y+'H-69',white,8)).join('')+at(3,-22,user(white),1)+line('M-28 30H33M-16 47H22',ice,6);
cover('new-outlook-contacts-not-loading','help','Outlook','Contacts','An address book and magnifying glass for finding Outlook contacts',
 at(-10,-6,addressbook,1,-9)+at(69,46,line('M24 28L58 64',ink,23)+line('M24 28L58 64',gold,14)+circle(0,0,44,'#124161ee',frost,7)+at(0,0,user(mint),.74)));
const land=p('M0 316C150 277 238 341 350 290S561 349 640 303V360H0Z','#443888')+
 p('M0 335Q127 303 267 337T640 321V360H0Z','#241957');
const island=p('M-65 0L-39 41 -12 45 6 78 40 35 58 28 68 0Z','#764aab')+
 p('M-65 0L-39 41 -12 45 -20 9ZM23 5L6 78 40 35Z','#492e82')+
 p('M-65 0L-40-16 24-17 68 0 41 14 -20 17Z',mint)+p('M-30-2L-16-51 -3-2M4-5L19-34 31-5Z','#158c8f');
cover('spyro-a-realm-beyond-april-2027','gaming','Spyro','April 2027','A golden flight path winding through lilac floating islands',
 circle(30,-45,65,'#ffb37b')+circle(33,-47,58,'#ffd993')+
 '<path d="M-137 74Q-172-14-4 12T82-57Q51-81-19-83" stroke="#fff6c9" stroke-width="4" stroke-dasharray="7 11" fill="none"/>'+
 at(-59,32,island,1.06)+at(83,-21,island,.7)+at(-76,-74,island,.56)+star(16,-101,.9)+star(91,76,1.1,gold),land);
cover('teamviewer-security-update-december-2026','tech','TeamViewer','Security fix','Two remote displays connected through a security shield',
 at(-52,-54,monitor()+line('M-61-9H61M-40-29l-21 20 21 20M40-29L61-9 40 11',white,9),.67)+at(46,32,laptop(),.75)+at(-14,28,shield(),1.07));
const recycling=[0,120,240].map(a=>at(0,0,line('M-36-11L-14-48Q-4-65 6-47L21-20M-1-24l23 5 5-24',mint,10),1,a)).join('');
cover('recycle-old-computer-corning','help','Corning','PC recycling','Recycling arrows above an old laptop and external drive',
 at(-9,-20,laptop()+at(0,-8,recycling,.82),1.05,-4)+at(42,85,drive,.95,5));

const chip=rect(-74,-74,148,148,15,face,ice,4)+[-53,-27,0,27,53].map(x=>[0,90,180,270].map(a=>at(0,0,line('M'+x+'-76v-19',ice,6),1,a)).join('')).join('')+rect(-51,-51,102,102,9,glass)+txt(0,17,'AI',50);
cover('ai-cryptography-disclosure-december-2026','tech','AI and','encryption','A processor paired with a closed padlock',
 at(-15,-14,chip,.98,-7)+at(70,57,lock,1.29,6));
const android=p('M-40 0Q-39-36 0-36T40 0Z',mint)+line('M-21-26l-9-14M21-26l9-14',mint,4)+circle(-18,-14,3,ink)+circle(18,-14,3,ink);
cover('android-17-qpr2-security-december-2026','tech','Android 17','QPR2 fixes','An Android phone with the 17 release number and a security check',
 at(-11,-3,phone()+at(0,-8,android)+txt(0,45,'17',43),1.16,-8)+at(65,47,shield(),1.1,10)+star(-110,-45,.8));
const cloud=p('M-72 49A42 42 0 0 1-67-35A62 62 0 0 1 48-48A42 42 0 0 1 89-19A36 36 0 1 1 91 49Z',glass,frost,5);
cover('azure-api-management-kev-december-2026','tech','Azure API','Security alert','An API cloud with network connections and a warning sign',
 line('M-64 0V78M-20 0V63L20 98H62M33 0V46H53',ice,5)+[[-64,78],[62,98],[53,46]].map(([x,y])=>circle(x,y,7,ice)).join('')+at(-5,-15,cloud+txt(-10,17,'API',44),1)+at(71,46,warning,1.16));
cover('m365-device-code-phishing-december-2026','tech','Device code','Phishing','A sign-in code in a browser window caught on a phishing hook',
 at(-18,9,browser+rect(-94,-22,188,53,10,lite)+[-68,-42,-16,10,36,62].map(x=>circle(x,5,7,ink)).join(''),.92,-6)+line('M88-132V-46Q88 23 42 19Q11 17 9-20L29-9',gold,9)+circle(88,-79,10,navy,gold,5));
const bag=rect(-91,-53,182,153,16,glass,ice,5)+line('M-44-39V-62A44 44 0 0 1 44-62V-39',white,10)+at(0,24,windows(),1.19);
cover('store-authenticator-malware-december-2026','tech','Fake sign-in','apps','A Windows app store bag with a red warning shield',
 at(-19,-8,bag,1,-6)+at(69,47,shield('#ff847d',exclaim),1.13,7));
const key=circle(-45,0,41,gold,ink,5)+p('M-17-13H90V13H76V35H51V13H29V26H8V13H-17Z',gold,ink,5)+line('M-19-5H80','#fff4c5',4)+circle(-53,0,14,ink);
cover('entra-passkey-transition-december-2026','tech','Entra','Passkeys','A passkey appears in front of a phone with a text message',
 at(-42,-10,phone()+rect(-35,-55,70,43,9,lite)+p('M-24-15V-3L-8-15Z',frost)+txt(0,-26,'SMS',19,ink),.97,-8)+at(31,24,key,1.15,-32)+star(82,-57,.85));
const bot=line('M0-47V-80',frost,6)+circle(0,-87,11,hot)+rect(-108,-33,216,69,22,accent,ink,4)+rect(-84,-62,168,125,27,lite,ink,5)+rect(-69,-44,138,85,24,ink)+circle(-34,-8,10,mint)+circle(34,-8,10,mint)+line('M-10 10Q0 21 10 10',white,4)+line('M-14-111Q0-120 14-111M-26-125Q0-144 26-125',ice,5);
cover('ny-holiday-smart-toy-privacy-december-2026','tech','Smart toys','NY privacy','A connected toy robot and a padlock',
 at(-7,9,bot,.98,-5)+at(71,69,lock,1,9)+star(-112,64,.85,gold));
cover('recover-after-fake-authenticator','help','Account','recovery','A recovery shield, check marks and a new login key',
 at(-30,-26,shield(lite,check('#128779')),1.64,-9)+at(37,60,key,1.08,-19)+star(83,-69,.85,mint));
const disc=circle(0,0,64,lite,ink,5)+p('M0 0L-42-43A60 60 0 0 1-14-58ZM0 0L42 43A60 60 0 0 1 14 58Z',ice)+circle(0,0,27,'none','#44799c',4)+circle(0,0,15,ink);
cover('windows-legacy-driver-boot-issues-december-2026','tech','Windows','Boot loop','Restart arrows on a computer display with an optical disc beside it',
 at(-14,-12,monitor()+at(-14,-15,rotate(),1),.93)+at(68,49,disc,.98)+star(103,-110,.72,gold));
const mountains=p('M0 313L72 295 158 312 259 253 299 264 378 208 439 235 533 200 587 234 640 198V360H0V313Z','#3e3d85')+p('M0 319L120 296 224 335 349 292 475 314 640 249V360H0Z','#1a1640');
cover('xbox-december-7-11-release-preview-2026','gaming','Xbox picks','Dec 7–11','A controller in front of a mountain range and rising sun',
 circle(10,-26,90,hot)+p('M-108 21L-43-64 -10-22 8-42 49 0 80-23 127 28Z','#444384')+p('M-64-38L-43-64 -13-26 -41-37 -50-29Z',white)+at(0,45,pad(lite,'#39bd85'),1.02,-7),mountains);

// Info & Help. Vector outlines traced from the five spot illustrations,
// using the same palette and label layout as the account recovery cover.
const mediaTower = rect(-83,-111,166,222,30,ice,ink,6)
 + rect(-72,-100,144,200,21,ink)
 + [-68,-23,22].map(y=>rect(-59,y-17,118,34,10,'#2e5277')+circle(41,y,8.5,mint)).join('')
 + line('M-43 72h37',ice,9);
const videoTile = rect(-62,-42,124,84,15,gold,ink,7)
 + line('M-47-33H47','#fff1c6',4)
 + p('M-12-18L18 0-12 18Z',ink,ink,6);
cover('project-home-media-server','help','Media','server','A home server with three lit drive bays and a video play button',
 at(-31,-3,mediaTower)+at(54,69,videoTile,1,-9)+star(83,-69,1.6,mint));

const house = roof=>p('M-54-14L0-57 54-14V49Q54 60 43 60H-43Q-54 60-54 49Z',lite,ink,6)
 + p('M5 57H43Q51 57 51 49V0Z','#b9dffc')
 + rect(-14,22,28,35,5,navy)
 + [-16,2].flatMap(x=>[-18,-1].map(y=>rect(x,y,14,13,1.5,navy))).join('')
 + line('M-60-14L0-61 60-14',ink,26)+line('M-60-14L0-61 60-14',roof,14);
const airwaves=['M-82-80Q0-148 82-80','M-51-49Q0-91 51-49','M-18-25Q0-39 18-25']
 .map(d=>line(d,ink,27)+line(d,mint,15)).join('');
cover('project-home-network-mesh','help','Mesh','Wi-Fi','Two homes with mint and gold roofs beneath a shared Wi-Fi signal',
 at(0,1,airwaves+at(-54,55,house(mint))+at(54,55,house(gold)),1.02));

const platter = rect(-89,-108,178,216,22,lite,ink,7)
 + [-69,69].flatMap(x=>[-88,88].map(y=>circle(x,y,7,navy))).join('')
 + rect(-52,61,104,31,4,navy)
 + circle(0,-19,69,ice,ink,6)+circle(0,-19,21,white,ink,5)+circle(0,-19,6,ink)
 + p('M-53 32L-4 10Q5 6 1 15L-34 65A19 19 0 1 1-53 32Z',gold,ink,6)+circle(-49,51,7,ink);
const driveLock=line('M-29-5V-22a29 29 0 0 1 58 0V-5',ink,27)+line('M-29-5V-22a29 29 0 0 1 58 0V-5',white,13)
 + rect(-55,-9,110,79,15,gold,ink,7)+line('M-39 1H39','#fff1c6',4)
 + circle(0,22,12,ink)+p('M-6 25H6L8 52H-8Z',ink);
cover('bitlocker-recovery-key-guide','help','BitLocker','recovery key','A silver hard drive secured by a gold padlock',
 at(-26,-6,platter,1,-9)+at(62,48,driveLock)+star(97,-71,1.65,mint));

const board=p('M-120-47H94V-41H120V17H104a4 4 0 0 0 0 8H120V41H94V47H-120V13a13 13 0 0 0 0-26Z','#078f80',ink,6)
 + [-37,-23,-9,5,28].map(y=>rect(98,y,19,10,1,gold)).join('')
 + [-86,-11].map(x=>rect(x,-33,68,66,5,navy)).join('')
 + [-31,31].map(y=>circle(-101,y,5.5,mint)).join('')
 + [-86,-74,41,53].map(x=>rect(x,-42,7,5,1,mint)).join('')
 + [-31,13,27].map(y=>rect(68,y,10,10,2,mint)).join('');
const fault=p('M-12-47Q0-66 12-47L58 31Q68 50 47 50H-47Q-68 50-58 31Z',orange,ink,6)
 + p('M-3-40Q0-45 3-40L48 34Q51 40 44 40H-44Q-51 40-48 34Z',gold)
 + line('M0-20V10',ink,13)+circle(0,30,7,ink);
cover('nvme-ssd-failure-signs','help','SSD','diagnostics','An M.2 solid-state drive with a warning triangle',
 at(-3,-9,board,1.06,-17)+at(48,56,fault,1.06));

const dial=circle(0,0,112,frost,ink,6)+circle(0,0,99,ink)
 + [0,1,2,3,4].map(i=>at(0,0,p('M-76 40A86 86 0 0 1-85-8L-61-6A62 62 0 0 0-55 29Z',i<3?mint:gold),1,40*i)).join('')
 + p('M-5-10L72-49Q82-53 77-41L5 10Z',orange,ink,4)+circle(0,0,17,white);
const wifiBadge=circle(0,0,63,ink)+circle(0,0,55,'none',mint,7)
 + line('M-36-12Q0-44 36-12M-21 4Q0-14 21 4',mint,9)+circle(0,22,9,mint);
cover('internet-speed-vs-wifi-speed','help','Internet','vs. Wi-Fi','A speedometer with an orange needle and a Wi-Fi symbol',
 at(-13,-9,dial)+at(54,63,wifiBadge));

for (const spec of covers) {
  const dest=join(base, spec.slug+'.svg');
  if (!existsSync(dest)) throw new Error('Missing registered cover '+spec.slug);
  writeFileSync(dest, render(spec));
}
console.log('Rendered '+covers.length+' editorial covers.');
