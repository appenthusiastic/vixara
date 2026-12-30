// The home page journey: factory, road, port, ship, destination port, warehouse.
// This file draws the scene. src/assets/journey.js moves it.
const R='#a30b4b',D='#7d0538',P='#0a4f59',H='#ffc53a',K='#ff9cc0',T='#9fe0e6',W='#fff',M='#c62f6d';
export const SCENE_W=4200, SCENE_H=400;
const rect=(x,y,w,h,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e}/>`;
const crate=(f,x=0,y=0,w=130,h=56)=>`<g transform="translate(${x} ${y})">${rect(0,0,w,h,f)}<path d="${Array.from({length:Math.ceil(w/13)-1},(_,i)=>`M${13*(i+1)} 6V${h-6}`).join('')}" stroke="#22141b" stroke-opacity=".16" stroke-width="3"/>${rect(0,0,w,4,'#22141b','opacity=".14"')}</g>`;
const wheel=x=>`<g class="wheel" data-x="${x}" transform="translate(${x} 78)"><circle r="11" fill="#22141b"/><circle r="4.500" fill="${W}"/><path d="M0-9V9M-9 0H9" stroke="${W}" stroke-width="1.500"/></g>`;
const truck=id=>`<g id="${id}">${rect(-4,57,150,8,W)}<path d="M146 65V22h24c12 0 20 14 22 24v19z" fill="${W}"/><path d="M160 28h11c7 0 11 8 13 15h-24z" fill="${P}"/>${rect(184,54,10,6,H)}${[14,40,112,172].map(wheel).join('')}</g>`;
const box=(cls,i)=>`<g class="${cls}" data-i="${i}">${rect(0,0,30,24,'#e9b27c')}${rect(12,0,6,24,'#c98a4f')}<path class="ok" d="M5 13l5 5 10-11" fill="none" stroke="${P}" stroke-width="4" opacity="0"/></g>`;
const crane=(l,r,b0,b1)=>`<g>${rect(l,96,14,234,T)}${rect(r,96,14,234,T)}<path d="M${l+14} 240L${r} 150M${l+14} 150L${r} 240" stroke="${T}" stroke-width="5"/>${rect(b0,86,b1-b0,13,T)}<path d="M${(l+r)/2} 40L${b0+8} 88M${(l+r)/2} 40L${b1-8} 88" stroke="${T}" stroke-width="4"/>${rect((l+r)/2-6,38,14,52,T)}</g>`;
const city=(x,list,f)=>list.map(([dx,h,w])=>rect(x+dx,330-h,w,h,f)).join('');
const windows=(x,y,c,r,f,dx=22,dy=22)=>Array.from({length:c*r},(_,i)=>rect(x+(i%c)*dx,y+(i/c|0)*dy,10,12,f)).join('');
const sign=(x,y,w,t,id='')=>`<g>${rect(x,y,w,34,W,'rx="3"')}<text ${id?`id="${id}"`:''} x="${x+w/2}" y="${y+24}" text-anchor="middle" fill="${R}">${t}</text></g>`;
const saw=(x,n,w,y)=>`<path d="M${x} ${y}${`l0 -46l${w} 46`.repeat(n)}z" fill="${T}"/>`;

export function scene(){
  const far=`${city(40,[[0,70,60],[70,120,34],[114,90,50],[250,150,26],[290,84,60],[620,100,44],[676,60,80]],M)}${city(2050,[[0,80,60],[70,150,40],[120,110,56],[190,200,34],[236,130,60],[310,90,70],[400,170,40],[452,120,60],[560,90,60],[640,150,44],[700,100,70],[800,190,36],[850,120,60],[960,80,70],[1050,140,50],[1120,100,80]],M)}`;
  const ship=`<g id="j-ship">
    <path d="M-14 0H470L440 62H26z" fill="${W}"/><path d="M8 34H454L440 62H26z" fill="${K}"/>
    ${rect(8,-92,62,92,W)}${rect(16,-80,46,12,P)}${rect(16,-58,46,8,T)}${rect(16,-40,46,8,T)}${rect(28,-116,18,24,H)}
    ${crate(K,78,-56,104)}${crate(T,78,-112,104)}${crate(W,322,-56,112)}${crate(K,322,-112,112)}${crate(T,190,-22,130,22)}
    ${[0,1,2,3,4,5].map(i=>`<circle cx="${150+i*42}" cy="17" r="5" fill="${P}"/>`).join('')}</g>`;
  return `<svg id="j-svg" viewBox="0 0 ${SCENE_W} ${SCENE_H}" preserveAspectRatio="xMinYMin meet" aria-hidden="true">
  <g id="j-far">${far}</g>
  ${rect(0,330,1560,70,D)}${rect(3120,330,1080,70,D)}
  <path d="M0 366H1540M3140 366H4200" stroke="${H}" stroke-width="4" stroke-dasharray="34 26" opacity=".75"/>
  <!-- factory -->
  ${saw(60,4,125,148)}${rect(60,146,500,8,W)}${rect(60,150,500,180,W)}${rect(96,178,464,152,P)}${sign(110,108,220,'Factory in Surat')}
  ${[0,1,2,3].map(i=>`${rect(108,308-i*24,66,22,[K,W,T,K][i],'rx="3"')}<circle cx="174" cy="${319-i*24}" r="11" fill="${[M,K,P,M][i]}" stroke="${W}" stroke-width="2"/>`).join('')}
  ${rect(190,300,410,8,W)}<path d="M206 308v22M330 308v22M460 308v22M540 308v22" stroke="${W}" stroke-width="6"/>
  <g id="j-packs">${[0,1,2,3,4,5].map(i=>box('pack',i)).join('')}</g>
  <path d="M322 330V212h64v118" fill="none" stroke="${H}" stroke-width="10"/>${rect(312,200,84,26,H,'rx="3"')}<text x="354" y="219" text-anchor="middle" fill="#22141b" class="small">Inspection</text>
  <!-- road side -->
  ${[820,920].map(x=>`${rect(x-3,270,6,60,W)}<circle cx="${x}" cy="256" r="26" fill="${P}"/><circle cx="${x+16}" cy="272" r="18" fill="${P}"/>`).join('')}
  ${sign(1040,176,200,'Port in India')}${rect(1060,210,8,120,W)}${rect(1212,210,8,120,W)}
  ${crane(1330,1530,1300,1960)}
  <!-- sea -->
  <g id="j-gulls" fill="none" stroke="${W}" stroke-width="3"><path d="M2060 120q10-10 18 0q8-10 18 0M2130 150q8-8 14 0q6-8 14 0M2420 96q10-10 18 0q8-10 18 0"/></g>
  ${ship}
  ${rect(1560,312,1560,88,P)}
  <clipPath id="j-sea"><rect x="1560" y="312" width="1560" height="88"/></clipPath><g clip-path="url(#j-sea)"><g id="j-waves" fill="none" stroke="${T}" stroke-width="4" opacity=".8"><path d="M1500 334${'q15-10 30 0t30 0'.repeat(28)}"/><path d="M1470 362${'q20-10 40 0t40 0'.repeat(21)}" opacity=".6"/></g></g>
  <g id="j-buoy"><path d="M2300 372l14-38 14 38z" fill="${K}"/>${rect(2311,322,6,14,W)}</g>
  ${rect(1520,306,44,94,'#5c0329')}${rect(3116,306,44,94,'#5c0329')}
  ${crane(3150,3350,2740,3390)}
  ${sign(3010,34,330,'Destination port','j-port')}
  <!-- warehouse -->
  ${rect(3500,150,370,180,W)}<path d="M3484 154L3685 92L3886 154z" fill="${T}"/>${rect(3528,178,342,152,P)}${sign(3572,118,226,'Your warehouse')}
  ${rect(3690,300,196,8,W)}<path d="M3706 308v22M3790 308v22M3862 308v22" stroke="${W}" stroke-width="6"/>
  <g id="j-drops">${[0,1,2,3,4,5].map(i=>box('drop',i)).join('')}</g>
  ${truck('j-truck1')}${truck('j-truck2')}
  <g id="j-hook"><path id="j-rope" stroke="${W}" stroke-width="3"/><g id="j-spread">${rect(0,0,130,8,W)}</g>${''}</g>
  <g id="j-box">${crate(H)}<text x="65" y="38" text-anchor="middle" fill="${R}" class="mark">VIXARA</text><path id="j-door" d="M0 0V56" stroke="${W}" stroke-width="6"/></g>
  <g id="j-done"><circle r="44" fill="${W}"/><path d="M-19 1l13 14 26-29" fill="none" stroke="${P}" stroke-width="11"/></g>
  </svg>`;
}
export const steps=[
 ['Pack','Packed and inspected','The packed lot is checked against your approved sample before the container is sealed.','Inspection report and photographs'],
 ['Road','By road to the port','The sealed container travels from the factory to an Indian port.','Container and seal number'],
 ['Load','Loaded on the vessel','Indian customs clears the export, then the container goes on board.','Bill of lading'],
 ['Sail','At sea','You can follow the container number with the shipping line while your broker prepares the import entry.','Invoice, packing list and origin proof'],
 ['Clear','Cleared at your port','Your broker files the import entry and claims any lower duty that applies.','One complete set of documents for your broker'],
 ['Deliver','Delivered to your warehouse','Check the seal and count the cartons before you sign. Report any problem with photographs.','The full document file for your records']
];
export const ports={UK:'Felixstowe',EU:'Rotterdam',CH:'Rotterdam or Oslo',US:'New York',CA:'Montreal',AE:'Jebel Ali',OM:'Sohar',AU:'Melbourne',NZ:'Auckland',JP:'Yokohama'};
// Words a buyer may type, for the one-line request box
export const placeWords={UK:'uk,united kingdom,england,britain,scotland,wales,london,manchester,birmingham,leicester,felixstowe,southampton',EU:'eu,europe,european union,germany,france,italy,spain,netherlands,holland,belgium,poland,portugal,austria,ireland,sweden,denmark,finland,greece,czech,hungary,romania,berlin,hamburg,paris,milan,madrid,amsterdam,rotterdam,antwerp,dublin,warsaw',CH:'switzerland,norway,zurich,geneva,basel,oslo',US:'us,usa,u.s.,united states,america,new york,los angeles,chicago,houston,texas,california,new jersey,miami',CA:'canada,toronto,montreal,vancouver',AE:'uae,emirates,dubai,abu dhabi,sharjah,jebel ali',OM:'oman,muscat,sohar',AU:'australia,sydney,melbourne,brisbane,perth',NZ:'new zealand,auckland,wellington',JP:'japan,tokyo,osaka,yokohama'};
export const productWords={'synthetic-fabrics':'fabric,fabrics,polyester,georgette,crepe,chiffon,satin,jacquard,cloth,velvet','garments-ethnic-wear':'garment,garments,dress,dresses,saree,sarees,sari,kurti,kurtis,kurta,lehenga,dupatta,clothing,clothes,apparel,ethnic wear','home-textiles':'home textile,home textiles,bed sheet,bed sheets,bedsheet,bedsheets,bed linen,towel,towels,curtain,curtains,cushion,blanket,table linen','lab-grown-diamonds-jewellery':'diamond,diamonds,lab grown,lab-grown,jewellery,jewelry,ring,rings,necklace','spices':'spice,spices,cumin,turmeric,chilli,chili,coriander,fennel,fenugreek,cardamom,pepper','basmati-non-basmati-rice':'rice,basmati,1121,1509,sella,ir64','castor-oil-sesame-groundnut-psyllium':'castor,sesame,groundnut,groundnuts,peanut,peanuts,psyllium,oilseed,oilseeds','ceramic-tiles-sanitaryware':'tile,tiles,porcelain,ceramic,sanitaryware,basin,basins','brass-engineering-components':'brass,fitting,fittings,fastener,fasteners,bolt,bolts,valve,valves,pump,pumps,casting,castings,machined','dyes-pigments-chemicals':'dye,dyes,pigment,pigments,chemical,chemicals','frozen-shrimp-seafood':'shrimp,prawn,prawns,seafood,squid,fish,cuttlefish','handicrafts-home-decor':'handicraft,handicrafts,decor,décor,brassware,wooden,block print'};
