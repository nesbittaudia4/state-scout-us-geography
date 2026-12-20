export const regionSource='https://www2.census.gov/geo/pdfs/maps-data/maps/reference/us_regdiv.pdf';
export const regions={
 Northeast:['Connecticut','Maine','Massachusetts','New Hampshire','Rhode Island','Vermont','New Jersey','New York','Pennsylvania'],
 Midwest:['Indiana','Illinois','Michigan','Ohio','Wisconsin','Iowa','Kansas','Minnesota','Missouri','Nebraska','North Dakota','South Dakota'],
 South:['Delaware','Florida','Georgia','Maryland','North Carolina','South Carolina','Virginia','District of Columbia','West Virginia','Alabama','Kentucky','Mississippi','Tennessee','Arkansas','Louisiana','Oklahoma','Texas'],
 West:['Arizona','Colorado','Idaho','Montana','Nevada','New Mexico','Utah','Wyoming','Alaska','California','Hawaii','Oregon','Washington']
} as const;
export type Region=keyof typeof regions;
export const stateNames=Object.values(regions).flat().filter(s=>s!=='District of Columbia').sort();
export function regionFor(state:string):Region|undefined{return (Object.keys(regions) as Region[]).find(r=>(regions[r] as readonly string[]).includes(state));}
export const travelPlaces=[
 {id:'greensboro',city:'Greensboro',state:'North Carolina',lat:36.07,lon:-79.79},
 {id:'nashville',city:'Nashville',state:'Tennessee',lat:36.16,lon:-86.78},
 {id:'louisville',city:'Louisville',state:'Kentucky',lat:38.25,lon:-85.76},
 {id:'cincinnati',city:'Cincinnati',state:'Ohio',lat:39.10,lon:-84.51},
 {id:'indianapolis',city:'Indianapolis',state:'Indiana',lat:39.77,lon:-86.16},
 {id:'detroit',city:'Detroit',state:'Michigan',lat:42.33,lon:-83.05},
 {id:'chicago',city:'Chicago',state:'Illinois',lat:41.88,lon:-87.63},
 {id:'omaha',city:'Omaha',state:'Nebraska',lat:41.26,lon:-95.94},
 {id:'rapid-city',city:'Rapid City',state:'South Dakota',lat:44.08,lon:-103.23},
 {id:'red-lodge',city:'Red Lodge',state:'Montana',lat:45.19,lon:-109.25},
 {id:'leavenworth',city:'Leavenworth',state:'Washington',lat:47.60,lon:-120.66},
 {id:'seattle',city:'Seattle',state:'Washington',lat:47.61,lon:-122.33},
 {id:'portland',city:'Portland',state:'Oregon',lat:45.52,lon:-122.68},
 {id:'san-francisco',city:'San Francisco',state:'California',lat:37.77,lon:-122.42},
 {id:'los-angeles',city:'Los Angeles',state:'California',lat:34.05,lon:-118.24}
];
export const photos=[
 {id:'river-city',file:'/learning/river-city.webp',city:'Greenville',state:'South Carolina',alt:'Brandon’s photograph of a waterfall, trees and downtown buildings',caption:'Greenville Falls Park and Skyline',source:'https://imagesbybrandon.com/hotel-artwork'},
 {id:'city-river',file:'/learning/city-river.webp',city:'Columbia',state:'South Carolina',alt:'Brandon’s photograph of a city skyline',caption:'Columbia Skyline from the Parkway',source:'https://imagesbybrandon.com/hotel-artwork'},
 {id:'mountain-city',file:'/learning/mountain-city.webp',city:'Roanoke',state:'Virginia',alt:'Brandon’s panoramic photograph of a city and surrounding landscape',caption:'Roanoke Valley and Blue Ridge Light Trails Panorama',source:'https://imagesbybrandon.com/hotel-artwork'}
];
export const museums=[
 {id:'sitin',name:'International Civil Rights Center and Museum',state:'North Carolina',source:'https://www.sitinmovement.org/'},
 {id:'wright',name:'Charles H. Wright Museum of African American History',state:'Michigan',source:'https://www.thewright.org/'},
 {id:'dusable',name:'DuSable Museum of African American History',state:'Illinois',source:'https://www.dusablemuseum.org/'},
 {id:'lorraine',name:'National Civil Rights Museum (Lorraine Hotel)',state:'Tennessee',source:'https://www.civilrightsmuseum.org/'}
];
export type WorkshopQuestion={id:string;module:'Travel trail'|'Photograph clues'|'Museum geography'|'Map scale'|'Regions';prompt:string;answer:string;options:string[];explanation:string;source?:string;image?:string};
const stateOptions=(answer:string)=>[answer,...['North Carolina','South Carolina','Michigan','Illinois','Tennessee','California','Washington','Virginia','Ohio'].filter(s=>s!==answer).slice(0,3)].sort();
export const workshopQuestions:WorkshopQuestion[]=[
 ...travelPlaces.map(p=>({id:'trail:'+p.id,module:'Travel trail' as const,prompt:'Which state is '+p.city+' in?',answer:p.state,options:stateOptions(p.state),explanation:p.city+' is in '+p.state+', in the Census '+regionFor(p.state)+' region.'})),
 ...photos.map(p=>({id:'photo:'+p.id,module:'Photograph clues' as const,prompt:'This is Brandon’s photograph of '+p.city+'. Which state is this place in?',answer:p.state,options:stateOptions(p.state),explanation:p.caption+' was photographed in '+p.city+', '+p.state+'. A city scene can include buildings, water, trees or mountains.',image:p.file,source:p.source})),
 ...museums.map(m=>({id:'museum:'+m.id,module:'Museum geography' as const,prompt:'Which state is home to '+m.name+'?',answer:m.state,options:stateOptions(m.state),explanation:m.name+' is listed in '+m.state+', part of the Census '+regionFor(m.state)+' region. This lesson does not verify current visitor hours.',source:m.source})),
 {id:'scale:library-museum',module:'Map scale',prompt:'On the practice map, Library to Museum is 3 squares. One square is 10 miles. How far is it?',answer:'30 miles',options:['3 miles','10 miles','30 miles','300 miles'],explanation:'3 squares × 10 miles per square = 30 miles. This is a made-up practice map, not a driving route.'},
 {id:'scale:museum-park',module:'Map scale',prompt:'Museum to Park is 2 squares north. One square is 10 miles. How far is it?',answer:'20 miles',options:['2 miles','10 miles','20 miles','200 miles'],explanation:'2 squares × 10 miles per square = 20 miles.'},
 {id:'scale:east',module:'Map scale',prompt:'On the practice map, which direction is Museum from Library?',answer:'East',options:['North','South','East','West'],explanation:'The north arrow points up. Museum is to the right of Library, so it is east.'},
 ...['North Carolina','Michigan','Illinois','California','Washington','New York','South Dakota','Tennessee'].map(state=>({id:'region:'+state,module:'Regions' as const,prompt:'Which Census region includes '+state+'?',answer:regionFor(state)!,options:Object.keys(regions),explanation:state+' is grouped in the Census '+regionFor(state)+' region. Other regional systems can group states differently.',source:regionSource}))
];
export function questionById(id:string){return workshopQuestions.find(q=>q.id===id);}
export function gradeWorkshop(id:string,given:string){const q=questionById(id);if(!q)throw Error('Unknown workshop question.');if(typeof given!=='string'||given.length>160||!q.options.includes(given))throw Error('Choose one of this question’s answers.');return {question:q,correct:given===q.answer};}
export type Point={lat:number;lon:number};
export function routeLeg(from:Point,to:Point){const rad=(n:number)=>n*Math.PI/180;const p=rad(from.lat),q=rad(to.lat),d=rad(to.lon-from.lon);const h=Math.sin((q-p)/2)**2+Math.cos(p)*Math.cos(q)*Math.sin(d/2)**2;const miles=3958.8*2*Math.atan2(Math.sqrt(h),Math.sqrt(Math.max(0,1-h)));const angle=(Math.atan2(Math.sin(d)*Math.cos(q),Math.cos(p)*Math.sin(q)-Math.sin(p)*Math.cos(q)*Math.cos(d))*180/Math.PI+360)%360;return {miles:Math.round(miles),direction:['North','East','South','West'][Math.round(angle/90)%4]};}
export type LearningAttempt={id:string;student:string;questionId:string;prompt:string;topic:string;given:string;answer:string;correct:boolean;when:string;difficulty:string;xp:number};
export function confusionGroup(a:{correct:boolean;topic:string;given:string;answer:string},neighbors:Record<string,string[]>){if(a.correct)return null;if(/capital/i.test(a.topic))return 'Capital versus state';if(/direction/i.test(a.topic))return 'Compass direction';if(/scale/i.test(a.topic))return 'Map scale and distance';if(/region/i.test(a.topic))return 'Region grouping';if(neighbors[a.answer]?.includes(a.given))return 'Neighboring state location';return 'Place and state connection';}
