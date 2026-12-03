export type Asset = {
  id: string; name: string; deps: string[]; service: boolean;
  criticality: number; exposure: number; vulnerability: number;
  controls: number; backup: 'verified' | 'pending'; rto: number;
  rpo: number; restore: number; x: number; y: number;
};
export const assets: Asset[] = [
  {id:'dc',name:'Data Center',deps:[],service:false,criticality:5,exposure:1,vulnerability:2,controls:4,backup:'verified',rto:60,rpo:0,restore:20,x:410,y:55},
  {id:'backup',name:'Backup Server',deps:[],service:false,criticality:5,exposure:1,vulnerability:1,controls:5,backup:'verified',rto:30,rpo:15,restore:15,x:680,y:55},
  {id:'customer',name:'Customer Database',deps:['dc'],service:false,criticality:5,exposure:1,vulnerability:2,controls:4,backup:'verified',rto:60,rpo:15,restore:25,x:145,y:155},
  {id:'transaction',name:'Transaction Database',deps:['dc'],service:false,criticality:5,exposure:2,vulnerability:4,controls:3,backup:'pending',rto:45,rpo:5,restore:35,x:410,y:155},
  {id:'auth',name:'Authentication Server',deps:['dc','customer'],service:false,criticality:5,exposure:3,vulnerability:2,controls:4,backup:'verified',rto:45,rpo:15,restore:15,x:675,y:155},
  {id:'core',name:'Core Banking System',deps:['transaction','customer','auth'],service:true,criticality:5,exposure:2,vulnerability:3,controls:4,backup:'verified',rto:60,rpo:5,restore:20,x:410,y:255},
  {id:'api',name:'API Gateway',deps:['core','auth'],service:false,criticality:4,exposure:5,vulnerability:3,controls:3,backup:'verified',rto:75,rpo:15,restore:15,x:410,y:355},
  {id:'mobile',name:'Mobile Banking',deps:['api'],service:true,criticality:4,exposure:5,vulnerability:2,controls:4,backup:'verified',rto:90,rpo:15,restore:10,x:110,y:475},
  {id:'internet',name:'Internet Banking',deps:['api'],service:true,criticality:4,exposure:5,vulnerability:3,controls:3,backup:'verified',rto:90,rpo:15,restore:10,x:310,y:475},
  {id:'atm',name:'ATM Network',deps:['core'],service:true,criticality:5,exposure:3,vulnerability:2,controls:4,backup:'verified',rto:90,rpo:15,restore:15,x:510,y:475},
  {id:'payment',name:'Payment Gateway',deps:['api'],service:true,criticality:5,exposure:4,vulnerability:3,controls:4,backup:'verified',rto:90,rpo:5,restore:15,x:710,y:475},
];
export const scenarios = [
  {id:'ransomware',name:'Ransomware incident',target:'transaction',description:'Simulate transaction database unavailability.'},
  {id:'ddos',name:'DDoS incident',target:'api',description:'Model loss of API gateway availability.'},
  {id:'outage',name:'Data center outage',target:'dc',description:'Model failure of the primary data center.'},
  {id:'api',name:'API compromise',target:'api',description:'Model precautionary isolation of an API gateway.'},
  {id:'insider',name:'Insider threat',target:'customer',description:'Model isolation of a database pending integrity review.'},
] as const;
export function assetRisk(a: Asset) {
  return Math.round(100*(a.criticality*.25+a.exposure*.2+a.vulnerability*.25+(6-a.controls)*.2+(a.backup==='pending'?5:1)*.1)/5);
}
export function level(score:number){return score>=75?'Critical':score>=50?'High':score>=25?'Medium':'Low';}
export function simulate(target:string, backupVerified:boolean) {
  const root=assets.find(a=>a.id===target); if(!root) throw new Error('Unknown fictional asset');
  const impacted=new Set([target]);
  let changed=true;
  while(changed){changed=false;for(const a of assets){if(!impacted.has(a.id)&&a.deps.some(d=>impacted.has(d))){impacted.add(a.id);changed=true;}}}
  const affected=assets.filter(a=>impacted.has(a.id));
  const pending=[...affected], ordered:Asset[]=[];
  while(pending.length){const ready=pending.filter(a=>a.deps.every(d=>!impacted.has(d)||ordered.some(b=>b.id===d))).sort((a,b)=>b.criticality-a.criticality||a.rto-b.rto||a.id.localeCompare(b.id));if(!ready.length)throw new Error('Dependency cycle');ordered.push(ready[0]);pending.splice(pending.indexOf(ready[0]),1);}
  let elapsed=25;
  const blockedIds=new Set<string>();
  const steps=ordered.map(a=>{elapsed+=a.restore;const blocked=(!backupVerified&&a.backup==='pending')||a.deps.some(d=>blockedIds.has(d));if(blocked)blockedIds.add(a.id);return {asset:a,finish:elapsed,blocked,reason:a.id===target?'Restore isolated component after containment and integrity checks.':'Verify upstream dependencies before service restoration.'};});
  const blocked=steps.some(s=>s.blocked);
  return {target,affected,services:affected.filter(a=>a.service),steps,minutes:elapsed+10,blocked,backupVerified};
}
