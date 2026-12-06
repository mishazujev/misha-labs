// All browser evidence stays inside this chemistry checkout.
const {mkdirSync,mkdtempSync}=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const day=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Tallinn'}).format(new Date());
function localDirectory(value){const resolved=path.resolve(value);const relative=path.relative(root,resolved);if(!relative||relative==='..'||relative.startsWith('..'+path.sep)||path.isAbsolute(relative))throw new Error('Chemistry artifacts must stay inside '+root);mkdirSync(resolved,{recursive:true});return resolved;}
const base=localDirectory(path.join(root,'artifacts','chemistry'));
const screenshots=localDirectory(process.env.LAB_SCREENSHOT_DIR||path.join(base,'screenshots',day));
const runtimeDir=mkdtempSync(path.join(localDirectory(path.join(base,'runtime',day)),'browser-'));
const downloads=localDirectory(path.join(runtimeDir,'downloads'));
module.exports={screenshots,runtimeDir,downloads};
