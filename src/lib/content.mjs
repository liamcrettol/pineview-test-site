export const ctx={variant:'A'};
/* ======================= CONTENT (copied from pineviewwater.com, 2026-12-08) ======================= */
export const LIVE='https://pineviewwater.com';
export const BASE=(import.meta.env.BASE_URL||'/').replace(/\/$/,'');
export const fix=h=>BASE?String(h).replace(/((?:href|src|action)=["'])\/(?!\/)/g,'$1'+BASE+'/'):h;
export const B=u=>BASE&&typeof u==='string'&&/^\/(?!\/)/.test(u)?BASE+u:u;
export const U=p=>LIVE+'/wp-content/uploads/'+p+(/.(png|jpe?g)$/i.test(p)?'?v=3':'');

export const ENT={
  orwua:{name:"Ogden River Water Users’ Association",short:"ORWUA",kind:"Board of Directors",
    about:"A non-profit organization incorporated according to the Business Corporation Act of Utah.",
    officers:[["President","Mark G. Hodson"],["1st Vice President","David S. Humphreys"],["2nd Vice President","William G. Holt"],["Secretary/Treasurer","Tamera Martinson"]],
    board:["Mark G. Hodson","David S. Humphreys","William G. Holt","Paul Nelson","James Hill","Joseph Bauman","Brady Herd","Mike Humphreys","Marvin Farrell"],
    rules:null, map:null, mapNote:"The current site shows an “Ogden River Water Users’ Association, click to download PDF” box, but it is not linked to a file.",
    schedule:["ORWU 2026 Schedule",U("2025/12/ORWU-2026-Schedule.pdf")],
    agenda:["ORWUA Agenda – Dec",U("2026/12/ORWUA-Agenda-Dec.pdf")],
    minutes:[["Jan 2026","2026/02/ORWUA-Minutes-Jan-2026.pdf"],["Feb 2026","2026/04/ORWUA-Minutes-Feb-2026.pdf"],["March 2026","2026/04/ORWUA-Minutes-March-2026.pdf"],["April 2026","2026/06/ORWUA-Minutes-April-2026.pdf"],["May 2026","2026/06/ORWUA-Minutes-May-2026.pdf"],["June 2026","2026/08/ORWUA-Minutes-June-2026.pdf"],["July 2026","2026/08/ORWUA-Minutes-July-2026.pdf"],["Aug 2026","2026/10/ORWUA-Minutes-August-2026.pdf"],["Sept 2026","2026/10/ORWUA-Minutes-September-2026.pdf"],["Oct 2026","2026/11/ORWUA-Minutes-Oct-2026.pdf"]],
    hearing:null},
  socd:{name:"South Ogden Conservation District",short:"SOCD",kind:"Board of Trustees",
    about:"A Special Irrigation District organized under Title 73, Chapter 7 of the Utah Code Annotated 1953.",
    officers:[["Chairman","Joseph Bauman"],["Secretary/Clerk","Tamera Martinson"],["Treasurer","Jeff Humphrey"]],
    board:["Joseph Bauman","Brad Wheeler","Samuel A. Hood"],
    rules:"https://pineviewwater.com/wp-content/uploads/2018/05/RULES-AND-REGULATIONS-FOR-THE-USE-OF-PINEVIEW-WATER.pdf",
    map:[U("2026/03/SOCD.png"),U("2026/03/SOCD.pdf")],
    schedule:["2026 SOCD Board Meeting Schedule",U("2025/12/2026-SOCD-Board-Meeting-Schedule.pdf")],
    agenda:["SOCD Agenda – Dec",U("2026/12/SOCD-Agenda-Dec.pdf")],
    minutes:[["Jan 2026","2026/02/SOCD-Minutes-Jan-2026.pdf"],["Feb 2026","2026/04/SOCD-Minutes-Feb-2026.pdf"],["March 2026","2026/04/SOCD-Minutes-March-2026.pdf"],["April 2026","2026/06/SOCD-Minutes-April-2026.pdf"],["May 2026","2026/06/SOCD-Minutes-May-2026.pdf"],["June 2026","2026/08/SOCD-Minutes-June-2026.pdf"],["July 2026","2026/08/SOCD-Minutes-July-2026.pdf"],["Aug 2026","2026/10/SOCD-Minutes-August-2026.pdf"],["Sept 2026","2026/10/SOCD-Minutes-September-2026.pdf"],["Oct 2026","2026/11/SOCD-Minutes-Oct-2026.pdf"]],
    hearing:"socd-hearing"},
  wbecd:{name:"Weber-Box Elder Conservation District",short:"WBECD",kind:"Board of Trustees",
    about:"A Special Irrigation District organized under Title 73, Chapter 7 of the Utah Code Annotated 1953.",
    officers:[["Chairman","David S. Humphreys"],["Secretary/Clerk","Tamera Martinson"],["Treasurer","Jeff Humphrey"]],
    board:["David S. Humphreys","Paul Nelson","James Hill","David Hall","Randy Weston"],
    boardNote:"The combined Board of Directors page on the current site lists Marci Doolan instead of Randy Weston. Shown here as on the district’s own page.",
    rules:"https://pineviewwater.com/wp-content/uploads/2018/05/RULES-AND-REGULATIONS-FOR-THE-USE-OF-PINEVIEW-WATER.pdf",
    map:[U("2026/03/Weber-Box-Elder-Conservation-District.png"),U("2026/03/Weber-Box-Elder-Conservation-District.pdf")],
    schedule:["WBECD Board Meeting Schedule – 2026",U("2025/12/WBECD-Board-Meeting-Schedule-2026.pdf")],
    agenda:["WBECD Agenda – Dec",U("2026/12/WBECD-Agenda-Dec.pdf")],
    minutes:[["Jan 2026","2026/02/WBECD-Minutes-Jan-2026.pdf"],["Feb 2026","2026/04/WBECD-Minutes-Feb-2026.pdf"],["March 2026","2026/04/WBECD-Minutes-March-2026.pdf"],["April 2026 (agenda)","2026/06/WBECD-Agenda-April.pdf"],["May 2026 (agenda)","2026/06/WBECD-Agenda-May.pdf"],["June 2026","2026/08/WBECD-Minutes-June-2026.pdf"],["July 2026","2026/08/WBECD-Minutes-July-2026.pdf"],["Aug 2026","2026/10/WBECD-Minutes-August-2026.pdf"],["Sept 2026","2026/10/WBECD-Minutes-September-2026.pdf"],["Oct 2026","2026/11/WBECD-Minutes-Oct-2026.pdf"]],
    hearing:"wbecd-hearing"}
};
export const GM="Jeff Humphrey";

const hearingText=(e,time)=>`<p><b>NOTICE OF PUBLIC HEARING FOR THE 2027 BUDGET AND PROPOSED FEE INCREASES FOR ${e.name.toUpperCase()}</b></p>
<p>NOTICE IS HEREBY GIVEN that pursuant to the Utah Code Section 17B-1-643, the Board of Trustees of ${e.name} “the district”, part of the Pineview Water Systems, will hold a public hearing on the proposed 2027 Budget and fee increases. The tentative budget is available for public inspection and may be examined during the regular business hours at the office of the district. The district is proposing an increase in the annual irrigation service and use fees for those lands within the district’s service area. The purpose of the Public Hearing is to allow public comments regarding the proposed budget and fee increases. All interested people shall be given the opportunity to be heard.</p>
<p>In compliance with the Americans with Disabilities Act, persons needing auxiliary communicative aids and services for this meeting should call Tamera Martinson at <a href="tel:18016224348">(801) 622-4348</a> giving at least three (3) working days’ notice.</p>
<p>The Public Hearing will be held at the district’s office, 471 West 2nd Street, Ogden, Utah, on <b>Tuesday, December 15, 2026, at ${time}</b>.</p>`;

export const NOTICES=[
 {id:"wbecd-hearing",date:"2026-11-16",cats:["Notice","Meeting"],title:"Weber-Box Elder Conservation District – Public Hearing",sum:"2027 budget and proposed fee increases. Tuesday, Dec 15, 2026, 7:00 p.m.",
  body:()=>hearingText(ENT.wbecd,"7:00 p.m.")+docs([["2027 – WBECD Tentative Budget",U("2026/11/2027-WBECD-Tentative-Budget.xlsx"),"XLSX"]]),img:U("2017/04/public-hearing.jpg")},
 {id:"socd-hearing",date:"2026-11-16",cats:["Notice","Meeting"],title:"South Ogden Conservation District – Public Hearing",sum:"2027 budget and proposed fee increases. Tuesday, Dec 15, 2026, 6:00 p.m.",
  body:()=>hearingText(ENT.socd,"6:00 p.m.")+docs([["2027 – SOCD Tentative Budget",U("2026/11/2027-SOCD-Tentative-Budget.xlsx"),"XLSX"]]),img:U("2025/11/Notice-of-Public-Hearing.jpg")},
 {id:"outage-map",date:"2026-09-14",cats:["Notice","Project"],title:"Water Outage Map",sum:"Check whether an outage is affecting your address.",body:()=>OUTAGE_BODY},
 {id:"end-of-season",date:"2026-08-27",cats:["Notice"],title:"End of Water Season",sum:"Secondary water season ends September 15.",body:()=>`<p><a href="${U("2026/08/Sept-15th.png")}" target="_blank" rel="noopener"><img src="${U("2026/08/Sept-15th.png")}" alt="End of water season notice, September 15"></a></p>`},
 {id:"current-projects",date:"2026-08-24",cats:["Project"],title:"Current Projects",sum:"Harrop & Douglas (Ogden City) project sheets.",body:()=>docs([["Harrop & Douglas South – Ogden City",U("2025/04/Harrop-Douglas-South-Ogden-City.pdf")],["Harrop and Douglas North – Ogden City",U("2025/04/Harrop-and-Douglas-North-Ogden-City.pdf")]])},
 {id:"meter-information",date:"2026-06-04",cats:["Notice"],title:"Meter Information",sum:"How to get your meter portal login.",body:()=>METER_BODY},
 {id:"watering-restrictions",date:"2026-04-16",cats:["Notice"],title:"2026 Watering Restrictions",sum:"This season’s watering schedule.",body:()=>`<p><a href="${U("2026/04/2026_watering_restrictions_web_optimized.jpg")}" target="_blank" rel="noopener"><img src="${U("2026/04/2026_watering_restrictions_web_optimized.jpg")}" alt="2026 watering restrictions"></a></p>`},
 {id:"meter-project",date:"2025-12-04",cats:["Notice","Project"],title:"Meter Project",sum:"Secondary water metering: frequently asked questions.",body:()=>`<p><a href="${U("2025/12/Pineview_FAQ_Web_Optimized.jpg")}" target="_blank" rel="noopener"><img src="${U("2025/12/Pineview_FAQ_Web_Optimized.jpg")}" alt="Secondary meter project FAQ"></a></p><p><a href="${U("2025/05/Meter-Pic.png")}" target="_blank" rel="noopener"><img src="${U("2025/05/Meter-Pic.png")}" alt="Photo of a secondary water meter"></a></p>`},
 {id:"untreated",date:"2025-02-04",cats:["Notice"],title:"Secondary water is untreated and should not be used for outdoor recreation",sum:"Secondary water can make you sick. Do not drink it.",body:()=>SAFETY_BODY},
 {id:"conservation-post",date:"2021-06-15",cats:["Notice"],title:"Conservation Tips",sum:"Weekly lawn watering guide.",body:()=>`<p><a href="https://conservewater.utah.gov/weekly-lawn-watering-guide/" target="_blank" rel="noopener">conservewater.utah.gov/weekly-lawn-watering-guide</a></p>`}
];

const OUTAGE_URL="https://experience.arcgis.com/experience/eaab9c03e0c04808ad608fcd61bf18df";
const OUTAGE_BODY=`<p>To find out whether you are being affected by an outage, type your address in the search bar, then zoom out again to see if there is an outage affecting your area. Outage icons show the area affected (Example: “35th – 37th St / Brinker – Harrison”). Click an outage for the issue type and projected finish date.</p>
<p class="pv-note"><b>Please note:</b> When you type in your address, you may not see an outage directly over your property, but this does not mean you are not affected. Outages typically affect a large area. Zoom out to check if a nearby outage encompasses your property.</p>
<p><a class="btn green" href="${OUTAGE_URL}" target="_blank" rel="noopener">Open the Water Outage Map</a></p>`;
const METER_BODY=`<p>To access your meter portal account, please email <a href="mailto:meters@pineviewwater.com">meters@pineviewwater.com</a>. We will send you login instructions to access your account. Please allow 1–2 weeks for your login information.</p>
<p>You will be able to monitor your usage, detect leaks and set up notifications. Also, view our helpful tips for setting up your account, and what to look at once logged in.</p>`+
 docs([["Waterscope Registration",U("2026/06/Waterscope-Registration.pdf")],["Once You’ve Registered",U("2026/06/Once-Youve-Registered.pdf")]])+
 `<p>If you have any questions, please feel free to email <a href="mailto:meters@pineviewwater.com">meters@pineviewwater.com</a>.</p>`;
const SAFETY_BODY=`<div class="pv-warning"><p class="pv-warning__h">Secondary water can make you sick.</p></div>
<p>Secondary water is non-potable (not suitable for human consumption) and should only be used for outdoor irrigation like watering lawns and landscapes.</p>
<ul><li><b>DO NOT DRINK</b> the water</li><li><b>DO NOT USE FOR OUTDOOR RECREATION</b> (filling pools or playing in sprinklers)</li><li><b>DO NOT USE FOR AIR CONDITIONING UNITS</b></li></ul>`;

const XL=id=>`https://pineviewwater-my.sharepoint.com/:x:/p/jperrin/${id}`;
export const WATER=[
 {g:"North Canal",items:[
  {s:"north-canal-lvls",t:"North Canal Levels",d:287,x:[["Pump Station Meter",XL("IQCV1x40epboT7rAHtzIZfx5Ab0xIvxCPgMSDcmwG6ok8VM")],["Pump Station Flow","https://pineviewwater-my.sharepoint.com/:x:/r/personal/jperrin_pineviewwater_com/Documents/Scada%20Data/Pump%20Station%20Data/2026%20Pump%20Station%20Daily-Monthly%20Flow%20Report.xlsx?d=wdbf0c10945574a4ba04ae81106ced71d&csf=1&web=1&e=0zpulO"],["L Spring",XL("IQChSAfmWeBvR4uIrxQdJshPAR5mLZRSvLtreZi-PC2h_Rw")]]},
  {s:"surge-tank",t:"Surge Tank",d:256,x:[["Data workbook",XL("IQCEYN_q_8IyR6nzYyz5E6bQAcmcpioWFdNq3p4uPVNLnmw")]]},
  {s:"unit-a-reservoir",t:"Unit A Reservoir",d:246,x:[["Data workbook",XL("IQBrTlwcFOs9SpbYlBSeJNIwAcgZhdqOMNETOdZqmJnzslM")]]},
  {s:"1-reservoir",t:"1 Reservoir",d:263,x:[["Data workbook",XL("IQCvt-HgLuyWRoro_ceuPTHCASQFkhP1BOpA9XF5DKAM7Dw")]]},
  {s:"2-reservoir",t:"2 Reservoir",d:262,x:[["Data workbook 1",XL("IQAGVHnzQbwdT4sp2Cvjub1pAay2x9RIL9eFXyNM84DOel4")],["Data workbook 2",XL("IQAy4c-_OBMDQ5ERNIL6DscdAcqKequf_FeLSfvzxSPhHXI")]]},
  {s:"north-bench",t:"North Bench",d:284,x:[["Data workbook",XL("IQC_u2FSI7_jT7Iy3eR9OC5fAUJdWEoso2V4linihOMOAyo")]]},
  {s:"b-reservoir",t:"B Reservoir",d:271,x:[["Data workbook",XL("IQBI9ynhufPmRovJ4B2LIF8_ASRyKQvFM8_jFOhRwLfPnUA")]]},
  {s:"f-reservoir",t:"F Reservoir",d:282,x:[["Data workbook",XL("IQAFO9tZ7m-sQYaJVNFYclNEAV6iNRXogsbIr6b9C7YSWiw")]]},
  {s:"d-reservoir",t:"D Reservoir",d:251,x:[["Data workbook",XL("IQBB-B-VYdcOSoNJQgY03UyAAUNS9-tYZgY3OLHGELWDP-M")]]},
  {s:"south-willard-reservoir",t:"South Willard Reservoir",d:233,x:[["Data workbook",XL("IQCj0hF_FkSzS4ypb_Zvs6ZFATfU_ZbAFa1AM0NpXfZGjOM")]]},
  {s:"perry-reservoir",t:"Perry Reservoir",d:228,x:[["Data workbook",XL("IQD4CU1aU3gVTKlPJKaNQ-hhAWyl26zxd0NMnwa3hUQI7DY")]]},
  {s:"end-of-brigham-canal",t:"End of Brigham Canal",d:306,x:[["Data workbook",XL("IQCm31YcOfMEQ6DP20r4-bLXAXjMjqWp9zFjxGsyu4lcIpg")]]}]},
 {g:"Dam",items:[
  {s:"wheeler-creek",t:"Wheeler Creek",d:308,x:[]}]},
 {g:"South Canal",items:[
  {s:"south-canal-lvls",t:"South Canal Levels",d:290,x:[]},
  {s:"tunnel-7",t:"Tunnel 7",d:229,x:[["Data workbook",XL("IQCGBOSOJWxUR6yt6KHjW5J9AacagPl6fYSDytxj8FAn9uM")]]},
  {s:"p-reservoir",t:"P Reservoir",d:286,x:[["Data workbook",XL("IQDYFy3PcrikS5xI0IpTN_oQAZmxyK7SflqfwHgsym_Zjmg")]]},
  {s:"8-reservoir",t:"8 Reservoir",d:288,x:[["Data workbook",XL("IQBwuTwzK4x-Tas_Uw_CZE2-ATvawGgea15X2DRlvm0ekT0")]]},
  {s:"13-reservoir",t:"13 Reservoir",d:291,x:[["Data workbook",XL("IQD2eWGH-qWDRY_VUFik51zjAXmqGA83A-lrQwxxzYjb8NM")]]},
  {s:"17-reservoir",t:"17 Reservoir",d:292,x:[["Data workbook",XL("IQD3MwRGuG-ZSIY0WJ8KxS6JAe7ojfM6l_1g1WKr_WLetc4")]]},
  {s:"20-reservoir",t:"20 Reservoir",d:293,x:[["Data workbook",XL("IQD_e2WD-yjvTLvdpYp8WZBmATEaFTJSvs3AHTbtHJ0CnoQ")]]},
  {s:"25-reservoirs",t:"25 Reservoirs",d:285,x:[["Data workbook",XL("IQCHV_jS4Co2Qr4MdCv5ozwVAeZpqQUWif4_HjvDvb2wY4Y")]]}]},
 {g:"Trash Racks",items:[
  {s:"ob-canal-trash-racks",t:"OB Canal Trash Racks",d:326,x:[]},
  {s:"drop-shute-trash-rack",t:"Drop Shute Trash Rack",d:309,x:[],newlink:true},
  {s:"whites-trash-rack",t:"Whites Trash Rack",d:310,x:[],newlink:true}]}
];


/* season banner: edit these when the season changes */
export const SEASON={
  on:false,                                   // true during the irrigation season, false over winter
  status:"Off until about April 1",           // big line, e.g. "On until September 15"
  note:"Leave your master valve open over winter.",
  link:"/news/end-of-season", linkText:"Read the end-of-season notice",
  title:"The 2026 water season has ended",body:"Secondary water was turned off on September 15. Leave your master valve open over the winter, then close it before the season starts again, around April 1."};
const seasonLine=()=>`<p class="pv-seasonline"><b>Water season:</b> ${SEASON.status}. ${SEASON.note} <a href="${SEASON.link}">${SEASON.linkText}</a></p>`;
const seasonPanel=()=>`<aside class="pv-season${SEASON.on?' is-on':''}" aria-label="Water season"><p class="pv-season__label">Water season</p><p class="pv-season__status">${SEASON.status}</p><a class="pv-season__link" href="${SEASON.link}" aria-label="${SEASON.linkText}">Read the notice</a></aside>`;

/* urgent alert: set to an object to show a red banner on every page, or null to hide it.
   Example: {title:"Water outage in West Haven",body:"Crews expect water back by 4 pm today.",link:["/residents/outage","See the outage map"]} */
export const URGENT=null;
export const UPDATED="December 8, 2026";

export const NAV=[
 {t:"Residents",h:"/residents",kids:[["Get your meter portal login","/residents/meters"],["Check the watering schedule","/residents/watering"],["Check for a water outage","/residents/outage"],["Get water-saving tips","/residents/conservation"],["Read the secondary water safety notice","/residents/safety"],["Read the meter project questions and answers","/news/meter-project"],["See when the water season ends","/news/end-of-season"]]},
 {t:"Meetings and Boards",h:"/meetings",kids:[["Find agendas","/meetings?show=agendas"],["Read meeting minutes","/meetings?show=minutes"],["See meeting schedules","/meetings?show=schedules"],["Find public hearings","/meetings?show=hearings"],["See board members","/meetings?show=boards"],["Ogden River Water Users’ Association","/meetings/orwua"],["South Ogden Conservation District","/meetings/socd"],["Weber-Box Elder Conservation District","/meetings/wbecd"]]},
 {t:"Building and Development",h:"/development",kids:[["Apply for a service connection","/development/connections"],["Download the design standards","/development/design-standards"],["See construction projects","/development/projects"],["Find your district on a map","/development/maps"],["Get an inclusion or exclusion petition","/forms"]]},
 {t:"Water Data",h:"/water-data",kids:[["North Canal","/water-data?g=North%20Canal"],["South Canal","/water-data?g=South%20Canal"],["Dam","/water-data?g=Dam"],["Trash racks","/water-data?g=Trash%20Racks"]]},
 {t:"About",h:"/about",kids:[["About Pineview Water Systems","/about"],["Read news and notices","/news"],["Download forms and petitions","/forms"],["Apply for a job","/forms/employment"],["Contact us","/contact"]]}
];
export const FB="https://www.facebook.com/Pineview-Water-Systems-866995156741998/";
function icons(){return {
 drop:'<path d="M12 2.7S5 10.2 5 14.5a7 7 0 0 0 14 0C19 10.2 12 2.7 12 2.7z"/>',
 meter:'<circle cx="12" cy="13" r="8"/><path d="M12 13l4-4"/>',
 cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
 alert:'<path d="M12 3 2 20h20L12 3z"/><path d="M12 10v4M12 17v.5"/>',
 doc:'<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h8M9 17h8"/>',
 map:'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/>',
 build:'<path d="M3 21h18M5 21V10l7-5 7 5v11"/><path d="M10 21v-6h4v6"/>',
 chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
 leaf:'<path d="M20 4C9 4 4 9 4 16c0 2 1 4 1 4s2-8 10-10"/><path d="M20 4c0 9-5 15-12 15"/>',
 people:'<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M15 14.5c3 0 6 2 6 5.5"/>',
 phone:'<path d="M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A18 18 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 pin:'<path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
 valve:'<path d="M4 12h16M12 12V6M8 6h8M6 9v6M18 9v6"/>',
 brief:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V4h6v3M3 12h18"/>',
 arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
 news:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h10M7 16h6"/>'
}}
export function ic(n,c=''){return `<svg class="ic ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons()[n]}</svg>`}
const IMG={meter:U('2026/10/meter.png'),minutes:U('2021/04/minutes-2.jpg'),maps:LIVE+'/img/maps.png',conservation:LIVE+'/img/conservation.jpg',projects:LIVE+'/img/projects.jpg',design:U('2026/10/design-standards.jpg'),forms:LIVE+'/img/forms.jpg',service:LIVE+'/img/service.jpg',hearing:U('2025/11/Notice-of-Public-Hearing.jpg'),hearing2:U('2017/04/public-hearing.jpg'),slow:U('2026/05/Slow-the-Flow.png'),metering:U('2026/10/Pineview_Secondary_Metering_Web.jpg'),lake:U('2015/10/pineview-bg1.jpg')};
const NEWSIMG={'wbecd-hearing':IMG.hearing2,'socd-hearing':IMG.hearing,'outage-map':IMG.maps,'end-of-season':U('2026/08/Sept-15th.png'),'current-projects':IMG.projects,'meter-information':IMG.meter,'watering-restrictions':U('2026/04/2026_watering_restrictions_web_optimized.jpg'),'meter-project':IMG.metering,'untreated':IMG.service,'conservation-post':IMG.conservation};

export const FOOTER=`
<div class="grid-container">
 <div class="pv-fgrid">
  <div class="pv-fabout"><a class="flogo" href="/"><img src="https://pineviewwater.com/wp-content/uploads/2015/10/pineview-water-logo.png?v=3" alt="Pineview Water Systems home" width="279" height="67" referrerpolicy="no-referrer"></a>
   <p>Secondary irrigation water for the Ogden River Water Users’ Association, South Ogden Conservation District and Weber-Box Elder Conservation District.</p>
   <a class="pv-fb" href="${FB}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14 8h3V4h-3c-2.8 0-4 1.7-4 4.5V11H7v4h3v9h4v-9h3l1-4h-4V8.7c0-.5.3-.7 1-.7z"/></svg><span>Follow us on Facebook</span></a></div>
  <nav aria-label="Residents links"><h2>Residents</h2><a href="/residents/meters">Meter portal login</a><a href="/residents/outage">Water outage map</a><a href="/residents/watering">Watering restrictions</a><a href="/residents/conservation">Conservation tips</a><a href="/residents/safety">Secondary water safety</a></nav>
  <nav aria-label="District links"><h2>Districts and meetings</h2><a href="/meetings">Agendas and minutes</a><a href="/meetings/orwua">Ogden River Water Users’ Assn.</a><a href="/meetings/socd">South Ogden Conservation District</a><a href="/meetings/wbecd">Weber-Box Elder Conservation District</a><a href="/news">News and notices</a></nav>
  <nav aria-label="More links"><h2>Building and more</h2><a href="/development/connections">Service connections</a><a href="/development/design-standards">Design standards</a><a href="/water-data">Water data</a><a href="/forms">Forms and petitions</a><a href="/site-map">Site map</a></nav>
  <div class="pv-fcontact"><h2>Contact</h2>
   <p>471 West 2nd Street<br>Ogden, UT 84404</p>
   <p>Monday to Thursday<br>7 am to 5 pm</p>
   <p>Office <a href="tel:18016216555">(801) 621-6555</a><br>Emergency <a href="tel:18017918688">(801) 791-8688</a><br><a href="mailto:support@pineviewwater.com">support@pineviewwater.com</a></p>
   <p><a href="/contact">Report a problem</a></p></div>
 </div>
 <div class="legal"><span>© 2026 Pineview Water Systems</span><span>Test design for feedback. The official site is pineviewwater.com.</span></div>
</div>`;

export function docs(list){return `<ul class="files">${list.map(([t,u,ft,size])=>{const ext=ft||((u.match(/\.(pdf|xlsx|png|jpg)(\?|$)/i)||[])[1]||'').toUpperCase();const internal=u.startsWith('/')&&!u.startsWith('//');const meta=ext&&ext!='FORM'?`${ext}${size?', '+size:''}`:(internal?'':'link');return `<li><a href="${u}"${internal?'':' target="_blank" rel="noopener"'}>${internal?'':ic(ext=='XLSX'?'chart':'doc')}<span>${t}${meta?` <small>(${meta})</small>`:''}</span></a></li>`}).join('')}</ul>`}
const fmt=d=>new Date(d+'T12:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});
const noticeLi=n=>`<li class="usa-collection__item"><div class="usa-collection__body"><h3 class="usa-collection__heading"><a class="usa-link" href="/news/${n.id}">${n.title}</a></h3><p class="usa-collection__description">${n.sum}</p><ul class="usa-collection__meta"><li class="usa-collection__meta-item"><time datetime="${n.date}">${fmt(n.date)}</time></li></ul></div></li>`;
const notices=list=>`<ul class="usa-collection usa-collection--condensed">${list.map(noticeLi).join('')}</ul>`;
const newsCard=n=>`<a class="ncard" href="/news/${n.id}"><div class="nimg"><img src="${NEWSIMG[n.id]||IMG.lake}" alt="" loading="lazy"><span class="tag">${n.cats[n.cats.length-1]=='Meeting'?'Public hearing':n.cats.includes('Project')?'Project':'Notice'}</span></div><div class="nbody"><time datetime="${n.date}">${fmt(n.date)}</time><h3>${n.title}</h3><p>${n.sum}</p><span class="more">Read more ${ic('arrow')}</span></div></a>`;
const CONTACT=`<div class="pv-contact"><h2>Contact</h2><p>Office <a href="tel:18016216555">(801) 621-6555</a><br>Mon to Thu, 7 am to 5 pm</p><p>Emergency <a href="tel:18017918688">(801) 791-8688</a></p><p><a href="mailto:support@pineviewwater.com">support@pineviewwater.com</a></p></div>`;
const sc=t=>t.charAt(0)+t.slice(1).toLowerCase();
export function page(crumb,title,intro,body,sec,extra,opts={}){
 const n=sec&&NAV.find(x=>x.t==sec);
 const toc=opts.toc||(body.match(/<h2[ >]/g)||[]).length>=4;
 const side=n?`<nav aria-label="${n.t}"><ul class="usa-sidenav"><li class="usa-sidenav__item"><a href="${n.h}">${sc(n.t)} overview</a></li>${n.kids.map(k=>`<li class="usa-sidenav__item"><a href="${k[1]}">${k[0]}</a></li>`).join('')}</ul>${extra?`<div class="pv-extra">${extra}</div>`:''}</nav>`:'';
 const bc=`<nav class="usa-breadcrumb" aria-label="Breadcrumbs"><ol class="usa-breadcrumb__list"><li class="usa-breadcrumb__list-item"><a class="usa-breadcrumb__link" href="/"><span>Home</span></a></li>${crumb.map(c=>`<li class="usa-breadcrumb__list-item"><a class="usa-breadcrumb__link" href="${c[1]}"><span>${c[0]}</span></a></li>`).join('')}<li class="usa-breadcrumb__list-item usa-current" aria-current="page"><span>${title.replace(/<[^>]+>/g,'')}</span></li></ol></nav>`;
 const rel=RELATED[sec||'']||RELATED[''];
 const rail=`<aside class="pv-rail" aria-label="Related">${toc?`<div class="pv-toc"><aside class="usa-in-page-nav" data-title-text="On this page" data-title-heading-level="h2" data-scroll-offset="0" data-root-margin="0px 0px 0px 0px" data-threshold="1" data-heading-elements="h2" data-main-content-selector=".pv-prose"></aside></div>`:''}<div class="pv-related"><h2>Related</h2><ul>${rel.map(([t,h])=>`<li><a href="${h}">${t}</a></li>`).join('')}</ul></div>${CONTACT}</aside>`;
 return `<div class="pv-phead pv-phead--photo"><img class="pv-phead__img" src="${IMG.lake}" alt="" referrerpolicy="no-referrer"><div class="grid-container">${bc}<h1>${title}</h1>${intro?`<p class="usa-intro">${intro}</p>`:''}</div></div>
 <div class="grid-container pv-pbody"><div class="pv-layout${side?' has-side':''}">${side?`<aside class="pv-side">${side}</aside>`:''}<div class="usa-prose pv-prose">${body}</div>${rail}</div></div>`}
const RELATED={
 '':[["Check for a water outage","/residents/outage"],["Get your meter portal login","/residents/meters"],["Find agendas and minutes","/meetings"],["Read news and notices","/news"]],
 'Residents':[["Read news and notices","/news"],["Look up reservoir and canal levels","/water-data"],["Find agendas and minutes","/meetings"],["Apply for a service connection","/development/connections"]],
 'Meetings and Boards':[["Read the public hearing notices","/news?c=Meeting"],["Find your district on a map","/development/maps"],["Download forms and petitions","/forms"],["Request a meeting accommodation","/contact"]],
 'Building and Development':[["Ask about connection fees","/contact"],["Download forms and petitions","/forms"],["Find agendas and minutes","/meetings"],["Look up reservoir and canal levels","/water-data"]],
 'Water Data':[["Check for a water outage","/residents/outage"],["Check the watering schedule","/residents/watering"],["Read news and notices","/news"]],
 'About':[["Find agendas and minutes","/meetings"],["See board members","/meetings?show=boards"],["Contact us","/contact"],["See every page (site map)","/site-map"]]};

const linklist=list=>`<ul class="pv-links">${list.map(([t,s,h,i])=>`<li><a href="${h}"><span><b>${t}</b><small>${s}</small></span></a></li>`).join('')}</ul>`;
const REQUESTS=[
 ["Check for a water outage","Search your address on the outage map","/residents/outage","alert"],
 ["Get your meter portal login","Email the meter team, then follow the Waterscope guides","/residents/meters","meter"],
 ["See the watering schedule","2026 restrictions and season dates","/residents/watering","drop"],
 ["Find agendas and minutes","All three boards in one place","/meetings","cal"],
 ["Apply for a new connection","Permits, fees and master valve rules","/development/connections","valve"],
 ["Download a petition or form","Inclusion, exclusion and employment","/forms","doc"],
 ["Look up reservoir and canal levels","Live diagrams and data workbooks","/water-data","chart"],
 ["Find your district on a map","South Ogden and Weber-Box Elder maps","/development/maps","map"]];
const ABOUT=`<p>Pineview Water Systems consists of three entities: <a href="/meetings/orwua">Ogden River Water Users’ Association</a>, <a href="/meetings/socd">South Ogden Conservation District</a>, and <a href="/meetings/wbecd">Weber-Box Elder Conservation District</a>.</p>
<p>The Ogden River Water Users Association, a non-profit organization, was incorporated according to the Business Corporation Act of Utah, and the two Conservation Districts were organized according to Title 73, Chapter 7 of the Utah Code Annotated 1953 and are Special Irrigation Districts.</p>
<p>All three entities have a Board of Directors. A General Manager is directly responsible to each Board of Directors for the entire operation of the three organizations. An executive committee, composed of the President of each Board and two additional directors, is established each year to coordinate management of the Pineview Water Systems at the Board level between the three organizations.</p>`;
const SAFETY_SHORT=`<div class="pv-warning"><p class="pv-warning__h">Secondary water is untreated.</p><p>Don’t drink it, fill pools with it, play in the sprinklers, or use it in air conditioning units. <a href="/residents/safety">Read the safety notice</a></p></div>`;
const POPULAR=[
 ["Meter information","Residents","Request your meter portal login and read the Waterscope setup guides.","/residents/meters",IMG.meter,"meter"],
 ["Agendas and minutes","Meetings","Current agendas and 2026 minutes for all three boards in one place.","/meetings",IMG.minutes,"cal"],
 ["Service connections","Building","Connection permits, fees, master valve repairs and booster pumps.","/development/connections",IMG.service,"valve"],
 ["Conservation tips","Residents","Slow the Flow, watering times and rebates that pay you to save.","/residents/conservation",IMG.conservation,"leaf"],
 ["Design standards","Building","The October 2026 design criteria, specifications and standard drawings.","/development/design-standards",IMG.design,"doc"],
 ["Forms and petitions","Forms","Employment application and district inclusion and exclusion petitions.","/forms",IMG.forms,"brief"],
 ["District maps","Building","Service area maps for South Ogden and Weber-Box Elder.","/development/maps",IMG.maps,"map"],
 ["Construction projects","Projects","Current district projects, including Harrop and Douglas.","/development/projects",IMG.projects,"build"]];
const PANEL=[
 ["Ogden River Water Users’ Assn.","Board, agendas, minutes and meeting schedule.","/meetings/orwua","people"],
 ["South Ogden Conservation District","Board, rules, district map and public hearing.","/meetings/socd","people"],
 ["Weber-Box Elder Conservation District","Board, rules, district map and public hearing.","/meetings/wbecd","people"],
 ["Water data","Live reservoir, canal and trash rack levels.","/water-data","chart"],
 ["Outage map","See whether work is affecting your address.","/residents/outage","alert"],
 ["Watering restrictions","2026 schedule and the end of season.","/residents/watering","drop"]];
const FAQ=[
 ["How do I get access to my meter portal account?",`Email <a href="mailto:meters@pineviewwater.com">meters@pineviewwater.com</a> and we will send you login instructions. Please allow 1 to 2 weeks. Once you’re in, you can monitor your usage, detect leaks and set up notifications. <a href="/residents/meters">See the setup guides</a>.`],
 ["Can I drink secondary water or fill my pool with it?",`No. Secondary water is untreated and non-potable. Use it only for outdoor irrigation, never for drinking, pools, playing in sprinklers, evaporative coolers or air conditioning units. <a href="/residents/safety">Read the safety notice</a>.`],
 ["What should I do with my master valve over the winter?",`Master valves should be left open during the winter months and closed before the start of the water season each spring, around April 1. <a href="/development/connections">Master valve rules</a>.`],
 ["How do I get a new connection to the secondary system?",`A connection permit must be obtained from the district office before any connection is made, and connections are made by district personnel only. Call the Connections and Assessment Clerk at <a href="tel:18016224355">801-622-4355</a>. <a href="/development/connections">Connection rules and fees</a>.`],
 ["Who do I call for a water emergency?",`Call <a href="tel:18017918688">(801) 791-8688</a> for emergencies and after hours. During office hours, Monday to Thursday 7 am to 5 pm, call <a href="tel:18016216555">(801) 621-6555</a>.`],
 ["Where are agendas and minutes for board meetings?",`All three boards’ agendas, 2026 minutes, meeting schedules and board members are on the <a href="/meetings">Meetings and Boards</a> page, where you can filter by district.`]];

export const R={};
const MTASKS=[["Outage map","/residents/outage","alert"],["Meter portal","/residents/meters","meter"],["Watering schedule","/residents/watering","drop"],["Agendas and minutes","/meetings","cal"],["Call emergency","tel:18017918688","phone"],["Contact us","/contact","mail"]];
R['']=()=>`
<nav class="pv-mtasks" aria-label="Top tasks"><ul>${MTASKS.map(([t,h,i])=>`<li><a href="${h}"${h.startsWith('tel:')?' class="em"':''}>${ic(i)}<span>${t}</span></a></li>`).join('')}</ul></nav>
<section class="pv-hero pv-hero--photo"><img class="pv-hero__img" src="${IMG.lake}" alt="" referrerpolicy="no-referrer" fetchpriority="high"><div class="pv-hero__grid"><div class="pv-hero__box">
 <h1>What can we help you find?</h1>
 <form class="usa-search usa-search--big" role="search" action="/search/"><label class="usa-sr-only" for="homeq">Search the site</label><input class="usa-input" id="homeq" type="search" name="q" autocomplete="off" placeholder="Search for meters, minutes, outages…"><button class="usa-button" type="submit"><span class="usa-search__submit-text">Search</span></button></form>
 <dl class="pv-facts" aria-label="Quick facts"><div><dt>Office hours</dt><dd>Monday to Thursday, 7 am to 5 pm</dd></div><div><dt>Office phone</dt><dd><a href="tel:18016216555">(801) 621-6555</a></dd></div><div><dt>Office</dt><dd>471 West 2nd Street, Ogden</dd></div></dl>
</div>
</div></section>
<section class="grid-container pv-tasks" aria-labelledby="tasksh"><h2 id="tasksh">I want to…</h2>
 <ul>${REQUESTS.map(([t,s,h,i])=>`<li><a href="${h}"><span class="pv-task__ic">${ic(i)}</span><span class="pv-task__tx"><b>${t}</b><small>${s}</small></span></a></li>`).join('')}</ul></section>
<section class="pv-band"><div class="grid-container pv-home"><div class="pv-home__grid">
 <div class="pv-home__news"><div class="pv-sechead"><h2>News and notices</h2><a class="usa-link" href="/news">All news</a></div><ul class="pv-newslist">${NOTICES.slice(0,4).map(n=>`<li><a href="/news/${n.id}"><span class="pv-newslist__tx"><time datetime="${n.date}">${fmt(n.date)}</time><b>${n.title}</b><small>${n.sum}</small></span>${NEWSIMG[n.id]?`<img src="${NEWSIMG[n.id]}" alt="" loading="lazy" referrerpolicy="no-referrer">`:''}</a></li>`).join('')}</ul></div>
 <div class="pv-home__meet"><div class="pv-sechead"><h2>Upcoming meetings</h2><a class="usa-link" href="/meetings">All meetings</a></div>
  <ul class="pv-events"><li><a href="/news/socd-hearing"><span class="chip d-socd"><b>Dec</b>15</span><span><strong>South Ogden public hearing</strong><small>2027 budget hearing, 6:00 pm, district office</small></span></a></li><li><a href="/news/wbecd-hearing"><span class="chip d-wbecd"><b>Dec</b>15</span><span><strong>Weber-Box Elder public hearing</strong><small>2027 budget hearing, 7:00 pm, district office</small></span></a></li><li><a href="/meetings?show=agendas"><span class="chip"><b>All</b>3</span><span><strong>Find December agendas</strong><small>All three boards</small></span></a></li></ul></div>
 <div class="pv-home__help"><div class="pv-sechead"><h2>Contact us</h2></div><p><b>Office</b> <a href="tel:18016216555">(801) 621-6555</a><br>Monday to Thursday, 7 am to 5 pm<br>471 West 2nd Street, Ogden</p><p><b>Emergency, 24 hours</b> <a href="tel:18017918688">(801) 791-8688</a></p><p><a href="mailto:support@pineviewwater.com">support@pineviewwater.com</a></p>
  <div class="pv-warning"><p class="pv-warning__h">Secondary water is untreated.</p><p>Never drink it or use it in pools. <a href="/residents/safety">Read the safety notice</a></p></div></div>
</div></div></section>`;
/* Residents */
R['residents']=()=>page([],"Residents","Help for secondary water customers: meters, watering, outages and safety.",seasonLine()+linklist([
 ["Get your meter portal login","Request your login and read the Waterscope guides","/residents/meters","meter"],["Check the watering schedule","The 2026 schedule and when the season ends","/residents/watering","drop"],["Check for a water outage","Search your address on the outage map","/residents/outage","alert"],["Get water-saving tips","Slow the Flow, rebates and watering times","/residents/conservation","leaf"],["Read the safety notice","Why you should never drink secondary water","/residents/safety","alert"],["Read the meter project Q&A","Questions and answers about the new meters","/news/meter-project","valve"],["See when the season ends","Water was turned off September 15","/news/end-of-season","cal"],["Apply for a connection or fix a master valve","Permits, fees, repairs and pumps","/development/connections","valve"]]),"Residents");
R['meters']=()=>page([["Residents","/residents"]],"Meter information",null,METER_BODY+`<h2>About the meter project</h2><p>Read the <a href="/news/meter-project">meter project questions and answers</a>.</p>`,"Residents");
R['watering']=()=>page([["Residents","/residents"]],"Watering restrictions","Avoid evaporation: don’t water between 10 am and 6 pm.",`${seasonLine()}<h2>2026 watering restrictions</h2>${NOTICES.find(n=>n.id=='watering-restrictions').body()}<h2>End of water season</h2>${NOTICES.find(n=>n.id=='end-of-season').body()}<p>See also the state’s <a href="https://conservewater.utah.gov/weekly-lawn-watering-guide/" target="_blank" rel="noopener">weekly lawn watering guide</a>.</p>`,"Residents");
R['outage']=()=>page([["Residents","/residents"]],"Water outage map",null,OUTAGE_BODY+`<p>For a water emergency after hours, call <a href="tel:18017918688">(801) 791-8688</a>.</p>`,"Residents");
R['conservation']=()=>page([["Residents","/residents"]],"Conservation tips",null,`<p><a href="http://www.slowtheflow.org/" target="_blank" rel="noopener"><img src="${U("2026/05/Slow-the-Flow.png")}" alt="Slow the Flow" style="max-width:340px"></a></p>
<ul><li>Use a broom instead of a hose</li><li>Cover bare soil with a layer of mulch</li><li>Place a shut-off nozzle at the end of your hose</li><li>Adjust your watering schedule to the season</li></ul>
<p>These tips and more at <a href="http://www.slowtheflow.org/" target="_blank" rel="noopener">SlowTheFlow.org</a>.</p>
<p class="pv-note"><b>Avoid evaporation:</b> don’t water from 10 am to 6 pm.</p>
<p>Please help us conserve: <a href="http://conservewater.utah.gov" target="_blank" rel="noopener">conservewater.utah.gov</a>, including the <a href="https://conservewater.utah.gov/weekly-lawn-watering-guide/" target="_blank" rel="noopener">weekly lawn watering guide</a>.</p>
<p>It pays to save. Find programs and rebates at <a href="https://utahwatersavers.com/" target="_blank" rel="noopener">utahwatersavers.com</a>.</p>`,"Residents");
R['safety']=()=>page([["Residents","/residents"]],"Secondary water safety",null,SAFETY_BODY+`<p>Secondary water is for use on landscaping only. It should not be used in evaporative coolers, water features or swimming pools.</p>`,"Residents");

/* Meetings */
function boardBlock(k,e){return `<div class="board ${k}"><h3><a href="/meetings/${k}" style="text-decoration:none;color:inherit">${e.name}</a></h3><dl>
 <dt>Officers</dt>${e.officers.map(o=>`<dd>${o[0]}: ${o[1]}</dd>`).join('')}
 <dt>${e.kind}</dt>${e.board.map(b=>`<dd>${b}</dd>`).join('')}
 <dt>Officials</dt><dd>General Manager: ${GM}</dd></dl>${e.boardNote?`<p style="font-size:.85rem;color:var(--soft);margin-top:10px">${e.boardNote}</p>`:''}</div>`}
R['meetings']=q=>{
 const ent=q.get('e')||'all', show=q.get('show')||'all';
 const es=Object.entries(ENT).filter(([k])=>ent=='all'||k==ent);
 const sec=(id,title,html)=>((show=='all'&&['hearings','agendas','schedules'].includes(id))||show==id)?`<h2>${title}</h2>${html}`:'';
 const b=(key,k,l,cur)=>`<button type="button" aria-pressed="${cur==k}" onclick="window.setQ('${key}','${k=='all'?'':k}')">${l}</button>`;
 const body=`<p class="seglabel">District</p><div class="seg" role="group" aria-label="District">${b('e','all','All three',ent)}${b('e','orwua','Ogden River',ent)}${b('e','socd','South Ogden',ent)}${b('e','wbecd','Weber-Box Elder',ent)}</div>
 <p class="seglabel">Show</p><div class="seg" role="group" aria-label="Show">${b('show','all','Overview',show)}${b('show','hearings','Hearings',show)}${b('show','agendas','Agendas',show)}${b('show','minutes','Minutes',show)}${b('show','schedules','Schedules',show)}${b('show','boards','Board members',show)}</div>`
 +sec('hearings','Public hearings',(()=>{const l=es.filter(([k,e])=>e.hearing).map(([k,e])=>NOTICES.find(n=>n.id==e.hearing));return l.length?notices(l):'<p>No public hearings are posted for this district.</p>'})())
 +sec('agendas','Current agendas',docs(es.map(([k,e])=>[e.name+': December agenda',e.agenda[1]])))
 +sec('minutes','2026 minutes',`<div style="overflow-x:auto"><table class="t"><thead><tr><th>Month</th>${es.map(([k,e])=>`<th>${e.short}</th>`).join('')}</tr></thead><tbody>${ENT.orwua.minutes.map((m,i)=>`<tr><td>${m[0].replace(' 2026','')}</td>${es.map(([k,e])=>`<td><a href="${U(e.minutes[i][1])}" target="_blank" rel="noopener">${e.minutes[i][0].includes('agenda')?'Agenda (no minutes posted)':'Minutes'}</a></td>`).join('')}</tr>`).reverse().join('')}</tbody></table></div><p style="font-size:.88rem;color:var(--soft)">ORWUA is the Ogden River Water Users’ Association, SOCD is South Ogden Conservation District, and WBECD is Weber-Box Elder Conservation District.</p>`)
 +sec('schedules','2026 meeting schedules',docs(es.map(([k,e])=>[e.schedule[0],e.schedule[1]])))
 +sec('boards','Board members',`<div class="boards">${es.map(([k,e])=>boardBlock(k,e)).join('')}</div>`);
 return page([],"Meetings and boards","Agendas, minutes, meeting schedules and board members for all three districts.",`<div style="max-width:none">${body}</div>`,null)};
R['district']=(q,k)=>{const e=ENT[k];if(!e)return R['404']();
 const extra=`<h2 style="margin-top:18px">Districts</h2>${Object.entries(ENT).map(([kk,ee])=>`<a class="${kk==k?'on':''}" href="/meetings/${kk}">${ee.name}</a>`).join('')}`;
 return page([["Meetings and boards","/meetings"]],e.name,e.about,
 `${e.hearing?`<p class="pv-note"><b>Public hearing, Dec 15:</b> <a href="/news/${e.hearing}">2027 budget and proposed fee increases</a>.</p>`:''}
 <h2>Meetings</h2>${docs([[e.agenda[0],e.agenda[1]],[e.schedule[0],e.schedule[1]],["Latest minutes: "+e.minutes[e.minutes.length-1][0],U(e.minutes[e.minutes.length-1][1])]])}<p><a href="/meetings?e=${k}&show=minutes">All ${e.short} minutes for 2026</a></p>
 ${e.rules?`<h2>Rules and regulations</h2>${docs([["Rules and Regulations for the Use of Pineview Water",e.rules]])}`:''}
 <h2>Board</h2>${boardBlock(k,e).replace(/<h3>.*?<\/h3>/,'')}
 <h2>District map</h2>${e.map?`<a href="${e.map[0]}" target="_blank" rel="noopener"><img src="${e.map[0]}" alt="Map of ${e.name}" style="border:1px solid var(--rule)"></a>${docs([["Download the district map",e.map[1]]])}`:`<p style="color:var(--soft)">${e.mapNote}</p>`}`,"Meetings and Boards",extra)};

/* Development */
R['development']=()=>page([],"Building and development","For property owners, developers, engineers and contractors connecting to the secondary water system.",linklist([
 ["Apply for a service connection","Permits, fees, master valves and pumps","/development/connections","valve"],["Download the design standards","October 2026 edition, with standard drawings","/development/design-standards","doc"],["See construction projects","Current district projects","/development/projects","build"],["Find your district on a map","South Ogden and Weber-Box Elder service areas","/development/maps","map"],["Get an inclusion or exclusion petition","Bring land into a district or take it out","/forms","doc"]]),"Building and Development");
R['connections']=()=>page([["Building and development","/development"]],"Service connection information","How to connect to the secondary water system, and how to look after your master valve.",`
<h2>How to get a new connection</h2>
<ol class="usa-process-list">
 <li class="usa-process-list__item"><h3 class="usa-process-list__heading">Get a connection permit</h3><p>Get a permit from the district office before any connection is made. Call the Connections and Assessment Clerk at <a href="tel:18016224355">801-622-4355</a>.</p></li>
 <li class="usa-process-list__item"><h3 class="usa-process-list__heading">Pay the connection and impact fees</h3><p>The clerk will tell you which fees apply. Unpaid connections are disconnected.</p></li>
 <li class="usa-process-list__item"><h3 class="usa-process-list__heading">The district crew makes the connection</h3><p>Only district personnel connect to district lines. One connection per lot; the district sets the valve size.</p></li>
 <li class="usa-process-list__item"><h3 class="usa-process-list__heading">Look after your master valve</h3><p>The valve is yours to maintain. Keep it marked and reachable, open over the winter and closed before about April 1.</p></li>
</ol>
${docs([["Service Connection Information (printable)",U("2025/06/Service-Connection-Information.pdf")]])}
<h2>Rules and details</h2><div class="usa-accordion usa-accordion--bordered usa-accordion--multiselectable" data-allow-multiple><h3 class="usa-accordion__heading"><button type="button" class="usa-accordion__button" aria-expanded="false" aria-controls="conn-0">Connections</button></h3><div id="conn-0" class="usa-accordion__content usa-prose" hidden><p>For information on connection permits and related fees for the secondary water system please contact our Connections and Assessment Clerk at <a href="tel:18016224355">801-622-4355</a>.</p>
<ul><li>Before any connection is made for the use of district water or to any district line, it is necessary that a connection permit be obtained from the district office.</li><li>Connections to district lines will be made by district personnel only.</li><li>The district will allow one connection per lot. The size of the valve will be determined by the district according to lot size and pressure available.</li><li>Any unauthorized connection will be disconnected until the connection fee, impact fee and/or other fees have been paid. In addition, the district will also charge a re-connection fee of $500.</li><li>No cross connections will be allowed between district and other water lines.</li><li>It is illegal to extend secondary water lines into any buildings or lay them in the same trench as culinary water lines.</li></ul></div><h3 class="usa-accordion__heading"><button type="button" class="usa-accordion__button" aria-expanded="false" aria-controls="conn-1">Secondary water</button></h3><div id="conn-1" class="usa-accordion__content usa-prose" hidden><ul><li>Secondary water is for use on landscaping only.</li><li>Secondary water should NEVER be consumed.</li><li>Secondary water should not be used in evaporative coolers, water features or swimming pools.</li></ul></div><h3 class="usa-accordion__heading"><button type="button" class="usa-accordion__button" aria-expanded="false" aria-controls="conn-2">Replacing a master valve</button></h3><div id="conn-2" class="usa-accordion__content usa-prose" hidden><ul><li>The master valve is the property owner’s responsibility to maintain or replace.</li><li>Each water user should keep their master valve clearly marked and accessible in case of emergency.</li><li>During water season, a water shut off appointment is necessary for making a repair unless property damage is apparent.</li><li>When replacing a master valve during water season, have all parts and equipment assembled and ready to make the repair as soon as district personnel have turned off the water to your area.</li><li>We require a good, quality brass valve. No plastic valves please.</li><li>The line must be disassembled or cut on property owner’s side of valve. The service line should not be disturbed, as this belongs to the water district.</li></ul>
<p><img src="${LIVE}/wp-content/uploads/2015/10/district-lines.png" alt="Diagram of the district service line and the property owner’s side of the master valve" width="585" height="222"></p>
<ul><li>When making a repair during water season, call the office at <a href="tel:18016216555">801-621-6555</a> when the repair is complete to have the repair inspected and have water turned back on in your area.</li><li>Master valves should be left open during the winter months and closed prior to the start of the water season each spring (approximately April 1).</li><li>If district personnel are required to turn off a master valve to prevent damage or the wasting of water, a service charge of $50 will be charged to the property owner.</li></ul></div><h3 class="usa-accordion__heading"><button type="button" class="usa-accordion__button" aria-expanded="false" aria-controls="conn-3">Pumps</button></h3><div id="conn-3" class="usa-accordion__content usa-prose" hidden><ul><li>Any user who has a booster pump should install a low water cut off switch in case water is not in the system for any reason to avoid damage to the pump.</li></ul></div></div>`,"Building and Development");
const DS=U("2026/10/Pineview-Water-Systems-Design-Standards_Final-10142026.pdf");
R['design-standards']=()=>page([["Building and development","/development"]],"Design criteria and standards","For new development, subdivisions, and improvements connecting to the secondary water system.",`
<p>Pineview Water Systems Design Criteria and Standards apply to new development, subdivisions, and improvements connecting to the secondary water system. Engineers, developers, and contractors should use this document when designing and building facilities that will connect to or be owned by the district.</p>
<p><strong>Current edition:</strong> October 2026</p><p><a class="btn" href="${DS}" target="_blank" rel="noopener">Download the design standards</a> <span class="pv-meta">(PDF, 6 MB)</span></p>
<h2>What’s included</h2><ul><li><strong>Part I: Design Criteria</strong> (concrete lined reservoirs, pump stations, water efficiency standards for new developments)</li><li><strong>Part II: Technical Specifications</strong> (painting and coating, corrosion control and cathodic protection, HDPE and PVC pipe, pipeline testing, valves and fittings)</li><li><strong>Part III: Standard Drawings</strong> (Details 101 through 180, including meter and pit setters, valves, thrust blocks, trench sections, and cathodic protection)</li></ul>
<h2>Questions</h2><p>Daniel Johnson, P.E., Engineering Superintendent<br><a href="mailto:djohnson@pineviewwater.com">djohnson@pineviewwater.com</a></p>
<iframe loading="lazy" src="${DS}" width="100%" height="860" title="Pineview Water Systems Design Criteria and Standards" style="border:1px solid var(--rule)"></iframe>`,"Building and Development",null,{toc:true});
R['projects']=()=>page([["Building and development","/development"]],"Construction projects",null,notices(NOTICES.filter(n=>n.cats.includes('Project'))),"Building and Development");
R['maps']=()=>page([["Building and development","/development"]],"District maps","Service area maps for each district.",`<div class="dmaps">${Object.entries(ENT).map(([k,e])=>`<div class="board ${k}"><h3>${e.name}</h3>${e.map?`<a href="${e.map[0]}" target="_blank" rel="noopener"><img src="${e.map[0]}" alt="Map of ${e.name}" style="border:1px solid var(--rule)"></a><p style="margin-top:8px"><a href="${e.map[0]}" target="_blank" rel="noopener">View map</a> or <a href="${e.map[1]}" target="_blank" rel="noopener">download the PDF</a></p>`:`<p style="color:var(--soft);font-size:.93rem">${e.mapNote}</p>`}</div>`).join('')}</div>`,null);

/* Water data */
R['water-data']=q=>{const g=q.get('g')||'';
 const groups=WATER.filter(x=>!g||x.g==g);
 const b=(k,l)=>`<button type="button" aria-pressed="${g==k}" onclick="window.setQ('g','${k}')">${l}</button>`;
 return page([],"Water data","Live level and flow diagrams for reservoirs, canals and trash racks, with the data workbooks behind them.",
 `<div class="seg" role="group" aria-label="Area">${b('','All')}${WATER.map(x=>b(x.g,x.g)).join('')}</div>
 <label for="wdf" class="seglabel" style="display:block;margin-top:10px">Find a site by name</label><input id="wdf" class="filterbox" placeholder="For example, Perry" oninput="filterWD(this.value)">
 ${groups.map(x=>`<h2>${x.g}</h2><div class="wdgroup">${x.items.map(i=>`<a data-n="${i.t.toLowerCase()}" href="/water-data/${i.s}">${i.t}<small>${i.x.length?'Live diagram and '+i.x.length+' workbook'+(i.x.length>1?'s':''):'Live diagram'}</small></a>`).join('')}</div>`).join('')}`,null)};
globalThis.filterWD=v=>{v=v.toLowerCase();document.querySelectorAll('.wdgroup a').forEach(a=>a.style.display=a.dataset.n.includes(v)?'':'none')};
R['water-data/item']=(q,s)=>{let it,grp;WATER.forEach(x=>x.items.forEach(i=>{if(i.s==s){it=i;grp=x.g}}));if(!it)return R['404']();
  const extra=`<h2 style="margin-top:18px">${grp}</h2>`+WATER.find(x=>x.g==grp).items.map(i=>`<a class="${i.s==s?'on':''}" href="/water-data/${i.s}">${i.t}</a>`).join('');
 return page([["Water data","/water-data"]],it.t,null,`<div class="diagram" id="diagram-${it.d}" data-diagram="${it.d}"><p style="color:var(--soft)">Loading the live diagram.</p></div>
 <p style="font-size:.88rem;color:var(--soft);margin-top:8px">If the diagram doesn’t load, open the <a href="${LIVE}/${s}/" target="_blank" rel="noopener">${it.t} page on the current site</a>.</p>
 ${it.x.length?`<h2>Data workbooks</h2>${docs(it.x.map(([t,u])=>[t,u,'XLSX']))}`:''}`,"Water Data",extra)};
export function loadDiagram(id){const el=document.getElementById('diagram-'+id);if(!el)return;
 const s=document.createElement('script');s.src=`https://app.exactraq.net/diagrams/${id}/embed.js`;
 s.onerror=()=>{el.innerHTML='<p style="color:var(--soft)">The live diagram service couldn’t be reached. Use the link below.</p>'};
 const old=document.write;document.write=h=>{el.insertAdjacentHTML('beforeend',h)};
 s.onload=()=>{setTimeout(()=>{document.write=old;const p=el.querySelector('p');if(el.children.length>1&&p)p.remove()},1500)};
 document.body.appendChild(s)}

/* About, forms, news, contact */
R['about']=()=>page([],"About Pineview Water Systems",null,ABOUT+`<h2>Leadership</h2><p>General Manager: ${GM}. See <a href="/meetings?show=boards">all board members</a>.</p><h2>Our districts</h2>${linklist(Object.entries(ENT).map(([k,e])=>[e.name,e.about,'/meetings/'+k]))}`,"About");
R['forms']=()=>page([["About","/about"]],"Forms and petitions",null,`<h2>Applications</h2>${docs([["Application for employment (online form)","/forms/employment","FORM"]])}
<h2>South Ogden Conservation District</h2>${docs([["Inclusion petition, South Ogden",U("2026/01/South-Ogden-Conservation-District-Inclusion-Application.pdf")],["Exclusion petition, South Ogden",U("2015/10/Exclusion-Petition-South-Ogden.pdf")]])}
<h2>Weber-Box Elder Conservation District</h2>${docs([["Inclusion petition, Weber-Box Elder",U("2026/01/Inclusion-Petition-Weber-Box-Elder.pdf")],["Exclusion petition, Weber-Box Elder",U("2015/10/Exclusion-Petition-Weber-Box-Elder.pdf")]])}`,"About");
R['news']=q=>{const c=q.get('c')||'';const b=(k,l)=>`<button type="button" aria-pressed="${c==k}" onclick="window.setQ('c','${k}')">${l}</button>`;
 return page([],"News and notices",null,`<div class="seg">${b('','Everything')}${b('Notice','Notices')}${b('Meeting','Meetings')}${b('Project','Projects')}</div>${notices(NOTICES.filter(n=>!c||n.cats.includes(c)))}`,"About")};
R['news/item']=(q,id)=>{const n=NOTICES.find(x=>x.id==id);if(!n)return R['404']();return page([["News and notices","/news"]],n.title,`Posted ${fmt(n.date)}`,n.body(),null)};
R['contact']=()=>page([["About","/about"]],"Contact us","Find the right person for what you need.",`<table class="t pv-route"><thead><tr><th scope="col">If you need to…</th><th scope="col">Contact</th></tr></thead><tbody>
<tr><th scope="row">Report a water emergency, or get help after hours</th><td>Call <a href="tel:18017918688">(801) 791-8688</a>, any time</td></tr>
<tr><th scope="row">Get your meter portal login</th><td>Email <a href="mailto:meters@pineviewwater.com">meters@pineviewwater.com</a>. Allow 1 to 2 weeks.</td></tr>
<tr><th scope="row">Ask about a new connection or fees</th><td>Connections and Assessment Clerk, <a href="tel:18016224355">801-622-4355</a></td></tr>
<tr><th scope="row">Ask about the design standards</th><td>Daniel Johnson, P.E., Engineering Superintendent, <a href="mailto:djohnson@pineviewwater.com">djohnson@pineviewwater.com</a></td></tr>
<tr><th scope="row">Request a meeting accommodation (ADA)</th><td>Tamera Martinson, <a href="tel:18016224348">(801) 622-4348</a>, at least three working days ahead</td></tr>
<tr><th scope="row">Report a problem or ask anything else</th><td><a href="tel:18016216555">(801) 621-6555</a>, Monday to Thursday, 7 am to 5 pm, or <a href="mailto:support@pineviewwater.com">support@pineviewwater.com</a></td></tr>
</tbody></table>
<h2>Office</h2><p>471 West 2nd Street, Ogden, UT 84404 (<a href="https://maps.google.com/?q=471+West+2nd+Street+Ogden+UT+84404" target="_blank" rel="noopener">map</a>)<br>Monday to Thursday, 7 am to 5 pm</p>
<p>Outages, notices and season updates are posted first on <a href="${FB}" target="_blank" rel="noopener">Facebook</a>.</p>`,"About");

R['employment']=()=>{
 const t=(n,l,type='text')=>`<div><label for="${n}">${l}</label><input type="${type}" id="${n}" name="${n}"></div>`;
 const ta=(n,l)=>`<label for="${n}">${l}</label><textarea id="${n}" name="${n}" rows="3"></textarea>`;
 const yn=(n,l)=>`<div class="yn"><span>${l}</span><span><label><input type="radio" name="${n}" value="Yes"> Yes</label><label><input type="radio" name="${n}" value="No"> No</label></span></div>`;
 const school=(p,l)=>`<div class="sub"><h3>${l}</h3><div class="row">${t(p+'_name_location','Name and location')}${t(p+'_start_date','From')}${t(p+'_end_date','To')}${t(p+'_gpa','GPA')}${t(p+'_major_subjects','Major subjects')}</div>${yn(p+'_diploma','Diploma / degree received?')}</div>`;
 const emp=(i,l)=>`<div class="sub"><h3>${l}</h3><div class="row">${t(`previous_employer${i}`,'Employer')}${t(`previous_employer${i}_addr`,'Address')}${t(`previous_employer${i}_phone`,'Phone')}${t(`previous_employer${i}_start`,'From')}${t(`previous_employer${i}_end`,'To')}${t(`previous_employer${i}_startpay`,'Starting pay')}${t(`previous_employer${i}_endpay`,'Leaving pay')}${t(`previous_employer${i}_supervisor`,'Supervisor')}</div>${ta(`previous_employer${i}_duties`,'Main duties')}${ta(`previous_employer${i}_likes`,'What did you like about this job?')}${ta(`previous_employer${i}_dislikes`,'What did you dislike about this job?')}${ta(`previous_employer${i}_reason_for_leaving`,'Reason for leaving')}</div>`;
 const radios=(n,max)=>Array.from({length:max},(_,i)=>`<label style="display:inline;font-weight:400;margin-right:10px"><input type="radio" name="${n}" value="${i+1}"> ${i+1}</label>`).join('');
 return page([["About","/about"],["Forms and petitions","/forms"]],"Employment application",null,`<p class="pv-note"><b>Test site:</b> this form shows every field from the current application, but it does not submit. Apply on the <a href="${LIVE}/forms/employment-application/" target="_blank" rel="noopener">current site</a>.</p>
<form class="form" onsubmit="event.preventDefault();alertBox(this)">
<fieldset><legend>Personal identification</legend><div class="row">${t('referred_by','Referred by')}${t('application_date','Date','date')}</div><div class="row">${t('last_name','Last name')}${t('first_name','First name')}${t('middle_name','Middle name')}</div><div class="row">${t('address_street','Street')}${t('address_city','City')}${t('address_state','State')}${t('address_zip','Zip')}${t('phone_number','Phone')}</div></fieldset>
<fieldset><legend>Work preference</legend><div class="row">${t('position_desired','Position desired')}${t('salary_desired','Salary or pay you expect')}${t('date_available','Date available for work')}</div>
<p style="margin:10px 0 0;font-size:.9rem;font-weight:600">What matters most to you in a job?</p><div class="row">${t('most_important','Most important')}${t('second_most_important','2nd most important')}${t('third_most_important','3rd most important')}</div>
${ta('prior_experience_related_to_this_work','Describe your prior experience related to this work')}${ta('liceneses_certificates_pro_affiliations','List any licenses, certificates or professional affiliations')}${ta('special_skills','Special skills')}${ta('hobbies_interests','Hobbies and interests')}
${yn('driver_license','Do you have a driver’s license?')}<div class="row">${t('drivers_license_number','Driver’s license number')}${t('class_of_license','Class of license')}${t('license_state','State')}</div>${yn('driver_license_suspended','Have you had your driver’s license suspended?')}${ta('driver_license_suspended_details','If yes, give details')}</fieldset>
<fieldset><legend>Availability for work</legend>${[['part_time','Part-time'],['full_time','Full-time'],['temp_work','Temporary work'],['day_work','Day shift'],['afternoon_work','Afternoon shift'],['graveyard_work','Graveyard shift'],['rotating_work','Rotating shifts'],['overtime_work','Overtime'],['extra_days','Extra days'],['other_business_employment_or_schooling','Other business, employment or schooling?'],['other_employer_commitments','Commitments to another employer?'],['other_personal_commitments','Other personal commitments?']].map(([n,l])=>yn(n,l)).join('')}</fieldset>
<fieldset><legend>Present employment</legend>${yn('presently_employed','Are you presently employed?')}${yn('need_to_give_notice_to_present_employer','Do you need to give notice to your present employer?')}${yn('may_contact_employer_for_reference','May we contact your employer for a reference?')}</fieldset>
<fieldset><legend>Personal</legend>${yn('will_take_drug_test','Will you take a drug test?')}${yn('at_least_18_years_old','Are you at least 18 years old?')}${yn('eligible_to_work_in_USA','Are you eligible to work in the USA?')}</fieldset>
<fieldset><legend>Prior events</legend>${yn('applied_or_worked_for_this_company_before','Have you applied to or worked for us before?')}${yn('been_discharged','Have you ever been discharged from a job?')}${yn('refused_or_cancelled_bond','Have you been refused a bond or had one cancelled?')}${yn('convicted','Have you been convicted of a crime?')}${yn('absenteeism','Any problems with absenteeism?')}${yn('tardiness','Any problems with tardiness?')}${ta('explanation_to_answers_above','Explanation to answers given above')}</fieldset>
<fieldset><legend>Education and training</legend><p style="margin:4px 0">Highest grade completed:<br>${radios('higest_grade_completed',12)}</p><p style="margin:4px 0">College (years):<br>${radios('college_level',7)}</p>${school('highschool','High school')}${school('college','College')}${school('gradschool','Graduate school')}${school('other_ed','Other education')}</fieldset>
<fieldset><legend>Employment record</legend>${emp(1,'Most recent employer')}${emp(2,'Previous employer 2')}${emp(3,'Previous employer 3')}</fieldset>
<fieldset><legend>Signature</legend><div class="row">${t('signature_date','Date','date')}${t('signature','Type your full name to sign')}</div><p style="font-size:.88rem;color:var(--muted)">You must sign your application. If you leave this blank the current site shows: “You must sign your application. Click ‘back’ and type in your name at the bottom of the form. Then Resubmit.” When it succeeds it shows “Thank you!”</p></fieldset>
<button class="btn" type="submit">Submit application</button></form>`,"About")};
globalThis.alertBox=f=>{const s=f.signature.value.trim();f.insertAdjacentHTML('beforeend',`<div class="${s?'pv-note':'pv-warning'}" style="margin-top:14px">${s?'<strong>Thank you!</strong> (Test site: nothing was sent.)':'<strong>You must sign your application.</strong> Type your name at the bottom of the form, then resubmit.'}</div>`)};


/* Search */
export function index(){const out=[];
 NAV.forEach(n=>{out.push([n.t,n.h,'Section','Pages']);n.kids.forEach(k=>out.push([k[0],k[1],n.t,'Pages']))});
 NOTICES.forEach(n=>out.push([n.title,'/news/'+n.id,n.sum,'News']));
 WATER.forEach(g=>g.items.forEach(i=>out.push([i.t,'/water-data/'+i.s,'Water data, '+g.g+'. reservoir canal level','Water data'])));
 Object.entries(ENT).forEach(([k,e])=>{out.push([e.name,'/meetings/'+k,e.short+' district board map rules','Pages']);
  out.push([e.agenda[0].replace('Dec','December 2026'),e.agenda[1],e.name+' agenda','Agendas']);
  out.push([e.schedule[0],e.schedule[1],e.name+' meeting schedule','Meeting schedules']);
  e.minutes.slice().reverse().forEach(m=>out.push([`${e.short} ${m[0].includes('agenda')?'agenda':'minutes'}, ${m[0].replace(' (agenda)','')}`,U(m[1]),e.name+' minutes '+m[0],'Minutes']));
  if(e.rules)out.push(['Rules and regulations ('+e.short+')',e.rules,'rules regulations use of pineview water','Documents']);});
 [["Design criteria and standards, October 2026",U("2026/10/Pineview-Water-Systems-Design-Standards_Final-10142026.pdf"),"engineer developer specifications drawings","Documents"],["Service connection information",U("2025/06/Service-Connection-Information.pdf"),"connection permit fees valve","Documents"],["Inclusion petition, South Ogden",U("2026/01/South-Ogden-Conservation-District-Inclusion-Application.pdf"),"form petition","Documents"],["Exclusion petition, South Ogden",U("2015/10/Exclusion-Petition-South-Ogden.pdf"),"form petition","Documents"],["Inclusion petition, Weber-Box Elder",U("2026/01/Inclusion-Petition-Weber-Box-Elder.pdf"),"form petition","Documents"],["Exclusion petition, Weber-Box Elder",U("2015/10/Exclusion-Petition-Weber-Box-Elder.pdf"),"form petition","Documents"]].forEach(x=>out.push(x));
 REQUESTS.forEach(r=>out.push([r[0],r[2],r[1],'Pages']));
 [["Meter portal login","/residents/meters","meters email waterscope registration usage leak"],["Employment application","/forms/employment","job jobs apply hiring work"],["Replacing a master valve","/development/connections","valve repair brass shut off permit fee reconnection pump"],["Design standards","/development/design-standards","engineer developer specifications drawings subdivision pdf"],["Contact us","/contact","phone email address hours emergency report a problem"],["Board members","/meetings?show=boards","trustees officers directors general manager"],["Public hearings on the 2027 budget","/meetings?show=hearings","budget fee increase hearing"],["Site map","/site-map","all pages every page"]].forEach(x=>out.push([...x,'Pages']));
 return out}
export function searchHits(term){const words=term.trim().toLowerCase().split(/\s+/).filter(Boolean);if(!words.length)return[];
 const res=index().map((r,ix)=>{const t=r[0].toLowerCase(),d=r[2].toLowerCase(),tw=t.split(/[^a-z0-9]+/);let s=0,all=true;
  words.forEach(w=>{let hit=0;if(t.startsWith(w))hit=6;else if(tw.some(x=>x.startsWith(w)))hit=4;else if(t.includes(w))hit=3;else if(d.split(/[^a-z0-9]+/).some(x=>x.startsWith(w)))hit=1;if(!hit)all=false;s+=hit});
  return{r,ix,s:all?s+2:s*0.5}}).filter(x=>x.s>=1).sort((a,b)=>b.s-a.s||a.ix-b.ix);
 const seen=new Set();return res.filter(x=>!seen.has(x.r[1])&&seen.add(x.r[1]))}
const SORDER=['Pages','News','Agendas','Minutes','Meeting schedules','Documents','Water data'];
export function searchResults(term){const uniq=searchHits(term);const safe=term.trim().replace(/[<>"&]/g,'');
 if(!safe)return `<p>Type a word above, such as meter, minutes, outage or Perry.</p>`;
 const groups=SORDER.map(g=>[g,uniq.filter(x=>x.r[3]==g)]).filter(([g,l])=>l.length);
 const item=x=>{const ext=/\.pdf(\?|$)/i.test(x.r[1]);return `<a href="${x.r[1]}"${ext?' target="_blank" rel="noopener"':''}><b>${x.r[0]}${ext?' <small>(PDF)</small>':''}</b><span>${x.r[2]}</span></a>`};
 const head=`<p class="pv-scount" role="status">${uniq.length} result${uniq.length==1?'':'s'} for “${safe}”</p>`;
 return head+(groups.length?`<p class="pv-jump">${groups.map(([g,l])=>`<a href="#res-${g.replace(/ /g,'-')}">${g} (${l.length})</a>`).join('')}</p>`+groups.map(([g,l])=>`<h2 id="res-${g.replace(/ /g,'-')}">${g}</h2><div class="searchres">${l.slice(0,6).map(item).join('')}${l.length>6?`<details><summary>Show ${l.length-6} more</summary>${l.slice(6).map(item).join('')}</details>`:''}</div>`).join(''):`<p>Nothing matched. Try a shorter word, or see the <a href="/site-map">site map</a>.</p>`)}
R['search']=q=>{const term=(q.get('q')||'');const safe=term.replace(/[<>"&]/g,'');
 return page([],"Search",null,`<form class="usa-search usa-search--big pv-sform" role="search" action="/search/" onsubmit="event.preventDefault()"><label class="usa-sr-only" for="sq">Search the site</label><input class="usa-input" id="sq" type="search" name="q" value="${safe}" autocomplete="off" placeholder="Search for meters, minutes, outages…"><button class="usa-button" type="submit"><span class="usa-search__submit-text">Search</span></button></form><div id="sres">${searchResults(term)}</div>`,null,null,{toc:false})};

export const OLD=[["Home","/"],["Ogden River Water Users’ Association","/meetings/orwua"],["  Minutes","/meetings?e=orwua&show=minutes"],["  Agenda","/meetings?e=orwua&show=agendas"],["  Board Members","/meetings?e=orwua&show=boards"],["  Meeting Schedule","/meetings?e=orwua&show=schedules"],["South Ogden Conservation District","/meetings/socd"],["  Minutes","/meetings?e=socd&show=minutes"],["  Agenda","/meetings?e=socd&show=agendas"],["  Board Members","/meetings?e=socd&show=boards"],["  Meeting Schedule","/meetings?e=socd&show=schedules"],["Weber-Box Elder Conservation District","/meetings/wbecd"],["  Minutes","/meetings?e=wbecd&show=minutes"],["  Agenda","/meetings?e=wbecd&show=agendas"],["  Board Members","/meetings?e=wbecd&show=boards"],["  Meeting Schedule","/meetings?e=wbecd&show=schedules"],["Minutes","/meetings?show=minutes"],["Agendas","/meetings?show=agendas"],["Board of Directors","/meetings?show=boards"],["District Maps","/development/maps"],["Conservation Tips","/residents/conservation"],["Construction Projects","/development/projects"],["Notices","/news?c=Notice"],["Design Criteria and Standards","/development/design-standards"],["Forms","/forms"],["  Employment Application, with its success and error messages","/forms/employment"],["Service Connection Information","/development/connections"],["Meter Information","/residents/meters"],["Water Data","/water-data"]];
R['sitemap']=()=>page([],"Site map","Every page on the current pineviewwater.com, and where to find it here.",`<div style="overflow-x:auto"><table class="t"><thead><tr><th>Page on the current site</th><th>Where it is now</th></tr></thead><tbody>
${OLD.map(([o,n])=>`<tr><td>${o.startsWith('  ')?'<span style="padding-left:1.4em;display:inline-block">'+o.trim()+'</span>':o}</td><td><a href="${n}">${n}</a></td></tr>`).join('')}
${WATER.flatMap(g=>g.items).map(i=>`<tr><td><span style="padding-left:1.4em;display:inline-block">${i.t}${i.newlink?' (not linked from Water Data on the current site)':''}</span></td><td><a href="/water-data/${i.s}">/water-data/${i.s}</a></td></tr>`).join('')}
${NOTICES.map(n=>`<tr><td>Post: ${n.title}</td><td><a href="/news/${n.id}">/news/${n.id}</a></td></tr>`).join('')}
</tbody></table></div>`,null);

R['feedback']=()=>{const all=JSON.parse(localStorage.getItem('pv-feedback')||'[]');
 const c=a=>all.filter(x=>x.found==a).length;const lv=JSON.parse(localStorage.getItem('pv-layoutvotes')||'{}');
 return page([],"Feedback","Feedback is saved in this browser. Use “Copy all feedback” to paste it into an email.",`
 <table class="t" style="max-width:520px"><tbody><tr><th scope="row">Found what they came for</th><td>${c('yes')}</td></tr><tr><th scope="row">Partly</th><td>${c('partly')}</td></tr><tr><th scope="row">Didn’t find it</th><td>${c('no')}</td></tr></tbody></table>
 <h2>Comments</h2>${all.length?`<div style="overflow-x:auto"><table class="t"><thead><tr><th>When</th><th>Page</th><th>Found it?</th><th>Comment</th></tr></thead><tbody>${all.slice().reverse().map(x=>`<tr><td>${new Date(x.at).toLocaleString()}</td><td><a href="${x.page}">${x.page}</a></td><td>${x.found||''}</td><td>${(x.text||'').replace(/</g,'&lt;')}</td></tr>`).join('')}</tbody></table></div>`:'<p>No feedback yet. Use the Feedback tab on the right edge of any page.</p>'}
 <p style="margin-top:16px"><button class="btn" onclick="copyFb()">Copy all feedback</button> <button class="btn" style="background:#fff;color:var(--red);border:1px solid var(--red)" onclick="clearFb()">Delete all feedback</button></p><p id="fbstatus" style="color:var(--green-d)"></p>`,null)};
globalThis.vote=v=>{const lv=JSON.parse(localStorage.getItem('pv-layoutvotes')||'{}');lv[v]=(lv[v]||0)+1;localStorage.setItem('pv-layoutvotes',JSON.stringify(lv));window.rerender()};
globalThis.copyFb=()=>{const all=JSON.parse(localStorage.getItem('pv-feedback')||'[]');const lv=localStorage.getItem('pv-layoutvotes')||'{}';
 navigator.clipboard.writeText(all.map(x=>`${x.at}\t${x.page}\tversion ${x.layout}\t${x.found||''}\t${x.text||''}`).join('\n')).then(()=>{document.getElementById('fbstatus').textContent='Copied.'})};
globalThis.clearFb=()=>{localStorage.removeItem('pv-feedback');localStorage.removeItem('pv-layoutvotes');window.rerender();document.getElementById('fbstatus').textContent='Feedback deleted.'};
R['404']=()=>page([],"Page not found","That page isn’t on the test site.",`<p>Try the <a href="/site-map">site map</a> or search at the top of the page.</p>`,null);

