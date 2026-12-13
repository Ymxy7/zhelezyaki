function loadScript(path){
 return new Promise((resolve,reject)=>{
  const script=document.createElement('script')
  script.onload=resolve
  script.onerror=reject
  script.src=path
  document.head.append(script)
 })
}

async function startCatalog(){
 try{
  if(location.protocol==='file:'||!window.DecompressionStream){
   await loadScript('data.js?v=fields-6')
  }else{
   const response=await fetch('catalog.bin?v=fields-6')
   if(!response.ok)throw Error('Catalog unavailable')
   const decoded=response.body.pipeThrough(new DecompressionStream('gzip'))
   const catalog=await new Response(decoded).json()
   if(!catalog.parts||!catalog.games)throw Error('Invalid catalog')
   Object.assign(window,catalog)
  }
 }catch(error){
  await loadScript('data.js?v=fields-6')
 }
 await loadScript('app.js?v=section-headers-2')
}
function catalogError(){
 const status=document.getElementById('catalog-loading')
 if(!status)return
 status.querySelector('span').textContent='Не удалось загрузить каталог.'
 status.querySelector('a').hidden=false
}
startCatalog().then(()=>{
 if(document.getElementById('catalog-loading'))catalogError()
}).catch(catalogError)
