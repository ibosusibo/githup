// Güneşin konumu (NOAA yaklaşık formülleri). Saatler Türkiye saati (UTC+3).
// Konum bilerek yuvarlandı; saatlere etkisi yarım dakikadan azdır.
const ENLEM=40.3,BOYLAM=32.8,RAD=Math.PI/180;
const AYLAR=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
function gunVeri(ay){ // her ayın 21'i
 const n=Math.round((Date.UTC(2026,ay,21)-Date.UTC(2026,0,1))/864e5)+1,g=2*Math.PI/365*(n-1+.5);
 const eot=229.18*(.000075+.001868*Math.cos(g)-.032077*Math.sin(g)-.014615*Math.cos(2*g)-.040849*Math.sin(2*g));
 const dek=.006918-.399912*Math.cos(g)+.070257*Math.sin(g)-.006758*Math.cos(2*g)+.000907*Math.sin(2*g)-.002697*Math.cos(3*g)+.00148*Math.sin(3*g);
 const ogle=12+(45-BOYLAM)*4/60-eot/60,f=ENLEM*RAD;
 const H=Math.acos((Math.sin(-.833*RAD)-Math.sin(f)*Math.sin(dek))/(Math.cos(f)*Math.cos(dek)))/RAD/15;
 // yükseklik ve kuzeyden saat yönünde açı, derece
 const konum=s=>{const h=(s-ogle)*15*RAD,x=-Math.cos(dek)*Math.sin(h),y=Math.sin(f)*Math.sin(dek)+Math.cos(f)*Math.cos(dek)*Math.cos(h),k=Math.cos(f)*Math.sin(dek)-Math.sin(f)*Math.cos(dek)*Math.cos(h);
  return {yuk:Math.asin(y)/RAD,aci:(Math.atan2(x,k)/RAD+360)%360,v:[x,y,-k]}}; // v: doğu, yukarı, güney
 return {dogus:ogle-H,batis:ogle+H,ogle,konum}}
const saatYaz=s=>{const d=Math.round(s*60);return String(Math.floor(d/60)).padStart(2,'0')+':'+String(d%60).padStart(2,'0')};
const yonAd=a=>['kuzey','kuzeydoğu','doğu','güneydoğu','güney','güneybatı','batı','kuzeybatı'][Math.round(a/45)%8];
