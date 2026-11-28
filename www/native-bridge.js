(function(){const C=window.Capacitor,LN=C&&C.Plugins&&C.Plugins.LocalNotifications;if(!LN||window.AndroidNative)return;
async function plan(m){try{const p=await LN.getPending();if(p.notifications.length)await LN.cancel({notifications:p.notifications});
if(!m){localStorage.removeItem('salawat_min');return}localStorage.setItem('salawat_min',m);const t=Date.now(),l=[];
for(let i=1;i<=60;i++)l.push({id:1000+i,title:'نور الإسلام',body:'صلِّ على النبي ﷺ',schedule:{at:new Date(t+i*m*60000),allowWhileIdle:true}});await LN.schedule({notifications:l})}catch(e){}}
window.AndroidNative={setReminderMinutes:plan,requestAllPerms:()=>LN.requestPermissions()};
const m=+localStorage.getItem('salawat_min');if(m)plan(m)})();
