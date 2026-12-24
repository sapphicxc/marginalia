/* Native bridge only exists inside the Android wrapper. Browser behavior is unchanged. */
const isMarginaliaAndroid=()=>typeof globalThis.MarginaliaAndroid?.beginExport==='function';
const oldDownload=download;
download=async function(blob,name){
 if(!isMarginaliaAndroid())return oldDownload(blob,name);
 let token='';
 try{
  token=MarginaliaAndroid.beginExport(String(name),String(blob.type||'application/octet-stream'),blob.size);
  if(!token)throw Error('Another export is in progress, or the file is too large.');
  for(let i=0;i<blob.size;i+=196608){
   let chunk=await fileToBase64(blob.slice(i,i+196608));
   if(!MarginaliaAndroid.appendExport(token,chunk))throw Error('Could not prepare the file.');
   if(i%(196608*32)===0)notice('Preparing export · '+Math.round(i/Math.max(1,blob.size)*100)+'%');
  }
  if(!MarginaliaAndroid.finishExport(token))throw Error('Could not open the system save dialog.');
  notice('Choose where to save your file.');
 }catch(e){if(token)MarginaliaAndroid.cancelExport(token);notice('Export failed: '+e.message)}
};
globalThis.marginaliaAndroidBack=function(){
 if(modal.open){modal.close();return true}
 if(page==='reader'&&readerFocus){toggleReaderFocus();return true}
 if(page==='reader'){go(returnPage);return true}if(page==='today')return false;
 if(globalThis.history&&history.state?.marginalia&&history.length>1){history.back();return true}
 go('today');return true;
};
const androidOldShelf=showShelf;
showShelf=function(){androidOldShelf();if(isMarginaliaAndroid()){for(const b of main.querySelectorAll('button'))if(b.textContent==='Scan a folder'){b.remove();break}let el=main.querySelector('#scanStatus');if(el)el.textContent='Choose files to select one or several books from Android.'}};
const androidOldSettings=settings;
settings=function(){androidOldSettings();if(isMarginaliaAndroid())main.insertAdjacentHTML('afterbegin','<div class=quiet-panel><h2>Android app · 2.0</h2><p class=muted>Books live on this device. Export a backup before uninstalling or clearing app storage. Your WordNet pack is installed separately on each device.</p></div>')};
