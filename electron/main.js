const {app,BrowserWindow,Menu}=require('electron');const path=require('path');
function create(){const w=new BrowserWindow({width:1200,height:850,title:'نور الإسلام',icon:path.join(__dirname,'../build/icon.png'),autoHideMenuBar:true,webPreferences:{contextIsolation:true}});
w.webContents.session.setPermissionRequestHandler((_,p,cb)=>cb(['geolocation','notifications','media'].includes(p)));
Menu.setApplicationMenu(null);w.loadFile(path.join(__dirname,'../www/index.html'))}
app.whenReady().then(create);app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit()});
