export function analyze(input:string,mode:'message'|'url'){
 const reasons:{en:string;bn:string}[]=[];let score=0;
 const add=(n:number,en:string,bn:string)=>{score+=n;reasons.push({en,bn})};
 if(/\b(otp|pin|password|verification code)\b|ওটিপি|পিন|পাসওয়ার্ড/i.test(input))add(35,'Mentions sensitive credentials','গোপন তথ্যের উল্লেখ আছে');
 if(/urgent|immediately|now|blocked|suspended|বন্ধ|এখনই|জরুরি/i.test(input))add(20,'Urgency or pressure language','তাড়াহুড়ো বা চাপের ভাষা');
 if(/prize|reward|lottery|winner|পুরস্কার|লটারি/i.test(input))add(25,'Prize or reward language','পুরস্কারের প্রলোভন');
 const urls=mode==='url'?[input.trim()]:input.match(/https?:\/\/[^\s]+/gi)||[];
 for(const raw of urls.slice(0,10)){try{const u=new URL(raw);if(!['http:','https:'].includes(u.protocol)){add(20,'Unsupported URL scheme','অসমর্থিত লিংক');continue;}if(u.protocol==='http:')add(15,'Unencrypted HTTP link','এনক্রিপশনবিহীন লিংক');if(/claim|reward|verify|login|prize/i.test(u.hostname+' '+u.pathname))add(15,'Link contains sensitive-action keywords','লিংকে সংবেদনশীল কাজের শব্দ');if(u.username||u.password||u.hostname.startsWith('xn--')||/^\d+\.\d+\.\d+\.\d+$/.test(u.hostname))add(25,'Unusual URL structure','অস্বাভাবিক লিংক গঠন');}catch{add(20,'URL could not be parsed','লিংক যাচাই করা যায়নি')}}
 if(!reasons.length)reasons.push({en:'No configured warning patterns matched. This is not a safety verdict.',bn:'নির্ধারিত সতর্কতার প্যাটার্ন পাওয়া যায়নি। এটি নিরাপত্তার নিশ্চয়তা নয়।'});
 return {score:Math.min(100,score),reasons};
}
