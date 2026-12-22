const catalogTimeout=30000
const pendingSections=new Map()
const originalLoading=document.querySelector('#catalog-loading').cloneNode(true)
const localCatalog=location.protocol==='file:' || !window.DecompressionStream

function loadScript(path){
 return new Promise((resolve,reject)=>{
  const script=document.createElement('script')
  const timer=setTimeout(()=>{script.remove();reject(Error('Script timeout'))},catalogTimeout)
  script.onload=()=>{clearTimeout(timer);resolve()}
  script.onerror=()=>{clearTimeout(timer);reject(Error('Script unavailable'))}
  script.src=path
  document.head.append(script)
 })
}

async function unpackCatalog(buffer){
 if(window.Worker){
  let worker,timer
  try{
   worker=new Worker('catalog-worker.js?v=1')
   return await new Promise((resolve,reject)=>{
    timer=setTimeout(()=>reject(Error('Decoder timeout')),catalogTimeout)
    worker.onmessage=({data})=>data.error?reject(Error('Invalid catalog')):resolve(data.section)
    worker.onerror=reject
    worker.onmessageerror=reject
    worker.postMessage(buffer)
   })
  }catch{
   // Browsers can restrict workers independently of normal scripts.
  }finally{clearTimeout(timer);worker?.terminate()}
 }
 const stream=new Response(buffer).body.pipeThrough(new DecompressionStream('gzip'))
 return new Response(stream).json()
}

async function readSection(key){
 const controller=new AbortController()
 const timer=setTimeout(()=>controller.abort(),catalogTimeout)
 const url=catalogFiles[key]
 try{
  const response=await fetch(url,{cache:'force-cache',signal:controller.signal})
  if(!response.ok)throw Error('Catalog unavailable')
  const data=await unpackCatalog(await response.arrayBuffer())
  if(!data || !Object.keys(data).length)throw Error('Empty catalog')
  if(key==='titles')window.gameTitles=data
  else if(key==='game'||key==='featured'){
   if(key==='game'||!window.games['Cyberpunk 2077'])window.games=data
  }else{
   if(!data.items)throw Error('Missing category')
   window.parts[key]=data.items
   if(data.ratings)window.processorRatings[key]=data.ratings
   if(key==='gpu'){
    const {items,...scores}=data
    Object.assign(window,scores)
   }
  }
 }finally{clearTimeout(timer)}
}
function requireSection(key){
 if(localCatalog)return Promise.resolve()
 if(!pendingSections.has(key)){
  const request=readSection(key).catch(error=>{
   pendingSections.delete(key)
   throw error
  })
  pendingSections.set(key,request)
 }
 return pendingSections.get(key)
}
const imageScripts=new Map()
function loadPictures(key){
 const path=key==='smartphone'?'phone-images.js?v=iphone18':'hardware-images.js?v=images-7'
 if(!imageScripts.has(path))imageScripts.set(path,loadScript(path).catch(()=>imageScripts.delete(path)))
 return imageScripts.get(path)
}
function catalogError(){
 const status=originalLoading.cloneNode(true)
 status.querySelector('span').textContent='Не удалось загрузить каталог.'
 status.querySelector('a').hidden=false
 document.querySelector('main').replaceChildren(status)
}
async function startCatalog(){
 if(localCatalog){
  await loadScript('data.js?v=iphone-specs')
 }else{
  window.parts={gpu:{},cpu:{},smartphone:{},soc:{}}
  window.processorRatings={}
  window.games={}
 }
 await loadScript('app.js?v=compare-value-1')
 if(typeof route!=='function')throw Error('Application unavailable')
}
startCatalog().catch(catalogError)
