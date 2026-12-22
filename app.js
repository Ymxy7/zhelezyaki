const $=s=>document.querySelector(s)
const icons={
 clock:'M12 2a10 10 0 1 0 .01 0M12 6v6l4 2',
 power:'M13 2 4 14h7l-1 8 10-13h-8z',
 socket:'M3 3h18v18H3z M7 7h10v10H7z M3 12h4m10 0h4',
 threads:'M3 5h18M3 12h18M3 19h18M7 3v4m10 3v4M9 17v4',
 camera:'M2 7h5l2-3h6l2 3h5v13H2z M8 13a4 4 0 1 0 8 0 4 4 0 1 0-8 0',
 battery:'M2 6h18v12H2z M23 10v4 M6 10v4m4-4v4m4-4v4',
 ram:'M2 6h20v11H2z M6 10v3m4-3v3m4-3v3m4-3v3 M6 17v2m4-2v2m4-2v2m4-2v2',
 storage:'M5 4h14l3 11v5H2v-5z M2 15h20M6 17.5h2',
 weight:'M4 20h16l-3-12H7z M9 5a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
 link:'M10 14a5 5 0 0 0 7 0l4-4a5 5 0 0 0-7-7l-2 2 M14 10a5 5 0 0 0-7 0l-4 4a5 5 0 0 0 7 7l2-2',
 filter:'M3 6h18M6 12h12M9 18h6',
 gpu:'M2 5h20v13H2z M5 18v2h9v-2 M6 11.5a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0 M14 11.5a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0',
 cpu:'M5 5h14v14H5z M9 9h6v6H9z M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3M19 9h3m-3 6h3',
 smartphone:'M6 2h12v20H6z M11 19h2',
 soc:'M12 2l10 6-10 6L2 8z M2 12l10 6 10-6 M2 16l10 6 10-6',
 game:'M8 6h8q4 0 5 6l1 5q0 5-6-1H8q-6 6-6 1l1-5q1-6 5-6 M6 11h4m-2-2v4m7-2h.2m2-2h.2',
 search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0 M16 16l6 6',
 arrow:'M4 12h16m-6-6 6 6-6 6',down:'M6 9l6 6 6-6',
 chart:'M4 20v-6h3v6z M11 20V9h3v11z M18 20V3h3v17z',
 swap:'M3 8h17l-4-4M21 16H4l4 4',plus:'M5 12h14M12 5v14'
}
const icon=k=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>'
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const labels={gpu:'Видеокарты',cpu:'Процессоры',smartphone:'Смартфоны',soc:'SoC',game:'Игры'}
const categories=Object.keys(parts)
const names=Object.fromEntries(categories.map(c=>[c,Object.keys(parts[c])]))
names.game=Object.keys(games).sort()
const homePairs=Object.fromEntries(categories.map(c=>[c,['','']]))
let pairs=homePairs
let type='gpu',game='Cyberpunk 2077',resolution='1920x1080',limit=12,filter='',ascending=false
let selectedPreset=''
function qualityLabel(label){
 const raw=label.split(' · ')[0].trim()
 const q=raw.replace(/Высокие/i,'High').replace(/Трассировка лучей/i,'RT').replace(/Растеризация/i,'Raster')
  .replace(/\((Very|Ultra)\)/gi,'$1').replace(/\bmed\b/gi,'Medium').replace(/\bmin\b/gi,'Minimum')
  .replace(/\bmax\b(?!\.? FG)/gi,'Maximum')
 const level=q.match(/\b(?:very high|very low|ultra high|ultra low|extra high|favor quality|favor performance|steam deck|atomic|badass|cinematic|epic|extreme|original|ultimate|lowest|highest|low|medium|high|ultra|minimum|maximum|normal|overdrive|extra|performance|all off|all on)\b/i)
 const base=level?level[0].toLowerCase().replace(/\b[a-z]/g,c=>c.toUpperCase()):q.split(/(?:\s+(?:preset|settings|details|\d+x|FXAA|TAA)|,| \+ | \()/i)[0]
 const flags=[]
 if(/ray\s*tracing|\bRT\b/i.test(q)&&!/(ray\s*tracing|\bRT)\s*(off|disabled)/i.test(q))flags.push('RT')
 if(/path\s*tracing/i.test(q))flags.push('PT')
 const scale=q.match(/\b(?:DLSS\/FSR|DLSS|XeSS|FSR)\d*/i)?.[0]
 if(scale&&!/(?:DLSS|XeSS|FSR)\d* off/i.test(q))flags.push(scale)
 if(/\bFG\b|frame generation/i.test(q))flags.push('FG')
 return [base,...flags.filter(f=>!base.includes(f))].join(' ')
}
function presetLabels(items,withSize){
 // Keep the original scaling mode, OS, CPU and game version visible.
 const base=items.map(t=>{
  const [raw,res='']=t.preset.split('|')
  const publisher=t.publisher||(t.estimate?'PCGameBenchmarks':t.direct?'Open GPU':'Chaynikam')
  const quality=raw.replace(/^([a-z])/,(_,c)=>c.toUpperCase())
  const source=quality.toLowerCase().includes(publisher.toLowerCase())?'':' · '+publisher
  return quality+(withSize?' · '+res.replace('x',' x '):'')+source
 })
 const seen=new Map()
 return base.map(label=>{
  const count=(seen.get(label)||0)+1
  seen.set(label,count)
  return count===1?label:label+' ('+count+')'
 })
}
// A known matching CPU is a minimum condition, not proof of an identical test rig.
function fpsComparability(test,models){
 if(models.length!==2||!models.every(n=>Object.hasOwn(test.results,n)))return {matched:false,reason:''}
 if(test.base||test.estimate||models.some(n=>test.predictions?.[n]))return {matched:false,reason:'В паре есть прогноз; проценты не рассчитываются.'}
 if(!test.direct)return {matched:false,reason:'Архив не разделяет замеры и прогнозы для каждой карты.'}
 const cpus=models.map(n=>{
  const alt=test.alternateSources?.[n]
  return String(alt?alt.cpu??'':test.cpu??'').trim()
 })
 const known=cpus.every(cpu=>cpu&&!/не указан|зависит|unknown|n\/a/i.test(cpu))
 if(!known)return {matched:false,reason:'Процессор указан не для всех замеров.'}
 if(cpus[0].toLowerCase()!==cpus[1].toLowerCase())return {matched:false,reason:'Разные процессоры — проценты не рассчитываются.'}
 if(models.some(n=>/FSR|DLSS|XeSS|frame generation/i.test(test.alternateSources?.[n]?.note||'')))return {matched:false,reason:'Есть различия в настройках отдельных замеров.'}
 return {matched:true,reason:'Одинаковый CPU; остальные компоненты стенда могут отличаться.'}
}
const fpsSource=record=>record.direct?(record.url??record.source):
 'https://web.archive.org/web/'+record.stamp+'/'+(record.url??record.source)
const dialog=$('dialog')
const main=$('main')
const encode=encodeURIComponent
const aliases={райзен:'ryzen',интел:'intel',амд:'amd',нвидиа:'nvidia',радеон:'radeon',рх:'rx',ртх:'rtx',джифорс:'geforce',айфон:'iphone',сяоми:'xiaomi',самсунг:'samsung',снапдрагон:'snapdragon',гта:'grand theft auto',gta:'grand theft auto',киберпанк:'cyberpunk'}
const norm=s=>s.toLowerCase().replaceAll('+','plus').replace(/[^\p{L}\p{N}]/gu,'')
function baseName(category,name){
 if(category==='cpu'&&/^AMD Ryzen [357] \( \) PRO (7330|7530|7730)U$/.test(name))return name.replace(' ( )','')
 if(category==='smartphone'&&parts.smartphone[name]?.['Модель смартфона'])return parts.smartphone[name]['Модель смартфона']
 if(category==='smartphone'&&parts.smartphone[name]?.['Название Xiaomi'])return parts.smartphone[name]['Название Xiaomi']
 if(category==='smartphone'&&parts.smartphone[name]?.['Название Samsung'])return parts.smartphone[name]['Название Samsung']
 if(category==='smartphone'&&parts.smartphone[name]?.['Название Huawei'])return parts.smartphone[name]['Название Huawei']
 if(category==='game')return name
 const region='China|Chinese|India|Global|International|Europe|European|Japan|Korea|Russia|USA|US|UK|CN|IN|EU|JP|KR|RU|HK|TW'
 const metadata=new RegExp('^(?:'+region+'|(?:Global|Chinese|Indian|European) (?:ROM|Version)|(?:Single|Dual|Triple|Nano) SIM|eSIM|\\d+(?:[.,]\\d+)?\\s*(?:GB|MB|KB|TB))$','i')
 let result=name.replace(/\s*\(([^()]*)\)/g,(part,content)=>metadata.test(content.trim())?'':part)
  .replace(/\s+#\d+$/,'')
 if(category==='smartphone'){
  result=result.replace(/\s+(?:(?:Dual|Single|Triple) SIM|eSIM)\b.*$/i,'').replace(/\s+(?:TD-LTE|FDD-LTE|TD-SCDMA|CDMA2000)\b.*$/i,'')
  result=result.replace(/\s+(?:Wuthering Waves|Genshin Impact|Harry Potter|Limited|Special|Collector'?s|Anniversary|New|Star Wars|Bespoke|Thom Browne|Olympic|Fan) Edition\b.*$/i,'')
  result=result.replace(new RegExp('\\s+(?:'+region+')(?=\\s+\\d+\\s*(?:GB|TB)\\b|$)','i'),'')
 }else if(category==='gpu'){
  result=result.replace(/\s+[\d.]+\s*(?:GB|MB|KB)$/i,'')
 }
 const label=result.replace(/\s+\d+(?:[.,]\d+)?\s*(?:GB|MB|KB|TB)\b(?:\s*[/+]\s*\d+(?:[.,]\d+)?\s*(?:GB|MB|KB|TB)\b)*/gi,'')
  .replace(/\s+(?:Founders|Green|Black|Accelerated|Limited|Special|Collector'?s|Anniversary|OC|Gaming|Launch|Developer|Signature|Premium|Extreme|New) Edition\b/gi,'')
  .replace(/\s{2,}/g,' ').trim()||name
 return category==='smartphone'?phoneName(label,parts.smartphone[name]?.Разработчик):label
}
const gpuMemoryLabels=new Map()
function prepareGpuLabels(){
const gpuMemoryGroups=new Map()
for(const [name,spec] of Object.entries(parts.gpu)){
 const label=baseName('gpu',name)
 const group=norm(label.replace(/^(?:NVIDIA|AMD|ATI(?: \(AMD\))?|Intel)\s+/i,''))
 const capacity=name.match(/\b(\d+(?:[.,]\d+)?)\s*(GB|MB|TB)\b/i)
  ??String(spec['Объём памяти']??'').match(/^\s*(\d+(?:[.,]\d+)?)\s*(GB|MB|TB)\s*$/i)
 if(!capacity)continue
 const unit=capacity[2].toUpperCase()
 const mb=Number(capacity[1].replace(',','.'))*({MB:1,GB:1024,TB:1048576}[unit])
 if(!(mb>0))continue
 if(!gpuMemoryGroups.has(group))gpuMemoryGroups.set(group,[])
 gpuMemoryGroups.get(group).push({name,label,mb})
}
for(const group of gpuMemoryGroups.values()){
 if(new Set(group.map(entry=>entry.mb)).size<2)continue
 for(const {name,label,mb} of group){
  const capacity=mb>=1024?mb/1024:mb
  gpuMemoryLabels.set(name,label+' '+capacity.toLocaleString('ru',{maximumFractionDigits:4})+(mb>=1024?' ГБ':' МБ'))
 }
}
}
function shortName(category,name){
 return (category==='gpu'?gpuMemoryLabels.get(name):undefined)??baseName(category,name)
}
const hiddenPhoneFields=['Вне списка смартфонов','Другая запись смартфона','Скрытая модификация Xiaomi','Вне каталога Xiaomi','Скрытая модификация Samsung','Вне каталога Samsung','Скрытая модификация Huawei','Вне каталога Huawei']
function vendorLabel(category,name){
 const value=parts[category]?.[name]?.Разработчик?.trim()
 if(value)return ({intel:'Intel',amd:'AMD',nvidia:'NVIDIA',ati:'ATI','ati ( amd )':'ATI',apple:'Apple',qualcomm:'Qualcomm',samsung:'Samsung',mediatek:'MediaTek',huawei:'Huawei',hisilicon:'HiSilicon',vivo:'vivo'})[value.toLowerCase()]||value
 if(category==='gpu'){
  if(/^(Mobility Radeon|Radeon|FirePro)/i.test(name))return 'AMD'
  if(/^(GeForce|Quadro|Titan|NVS )/i.test(name))return 'NVIDIA'
  if(/^Arc /i.test(name))return 'Intel'
 }
 return name.split(' ')[0]
}
const searchIndexes=new Map()
function searchIndex(c){
 if(searchIndexes.has(c))return searchIndexes.get(c)
 const mobileAliases=new Map()
 if(c==='smartphone')for(const [old,spec] of Object.entries(parts.smartphone)){
  const target=spec['Другая запись смартфона']
  if(!target||old.length>65||/\b(?:GB|TB|SIM|LTE-A|TD-LTE|edition)\b/i.test(old))continue
  if(!mobileAliases.has(target))mobileAliases.set(target,new Set())
  mobileAliases.get(target).add(norm(old))
 }
 const entries=names[c].filter(n=>c!=='smartphone'||!hiddenPhoneFields.some(field=>parts[c][n][field])).map(n=>{
  const vendor=c==='game'?'':vendorLabel(c,n)
  const alternate=c==='smartphone'?mobileAliases.get(n):null
  const label=shortName(c,n)
  return {c,n,label,labelKey:norm(label),key:alternate?[norm(n),...alternate].join(' '):norm(n),vendor:norm(vendor)}
 })
 const phonesByLabel=new Map()
 const curatedPhone=entry=>Boolean(entry&&(
  parts.smartphone[entry.n]?.['Модель смартфона']||parts.smartphone[entry.n]?.['Название Samsung']||parts.smartphone[entry.n]?.['Название Xiaomi']||parts.smartphone[entry.n]?.['Название Huawei']
 ))
 for(const entry of entries){
  if(entry.c!=='smartphone')continue
  const key=entry.labelKey
  const preferred=phonesByLabel.get(key)
  if(!preferred||Number(curatedPhone(entry))>Number(curatedPhone(preferred))||
   (curatedPhone(entry)===curatedPhone(preferred)&&entry.n.length<preferred.n.length))phonesByLabel.set(key,entry)
 }
 const catalogEntries=entries.filter(entry=>entry.c!=='smartphone'||phonesByLabel.get(entry.labelKey)===entry)
 const comparePhoneLabels=new Intl.Collator('ru',{numeric:true}).compare
 const phonePickerEntries=entries.filter(entry=>entry.c==='smartphone')
  .sort((a,b)=>comparePhoneLabels(a.label,b.label))
 const index={entries,catalogEntries,phonePickerEntries,phonesByLabel}
 searchIndexes.set(c,index)
 return index
}
function queryScore(query){
 const terms=(query.toLowerCase().match(/[\p{L}]+|\d+|\+/gu)??[]).map(word=>norm(Object.hasOwn(aliases,word)?aliases[word]:word))
 const needle=terms.join('')
 return (key,vendor='')=>{
  if(!needle)return 1
  if(key===needle)return 5
  if(key.startsWith(needle))return 4
  if(key.includes(needle))return 3
  return terms.every(term=>key.includes(term)||vendor===term)?2:0
 }
}
function pick(title,category,choose,exclude){
 const index=category?searchIndex(category):null
 const entries=index?.entries??Object.keys(labels).flatMap(c=>searchIndex(c).entries)
 $('dialog strong').textContent=title
 const input=$('dialog input')
 const list=$('dialog section')
 input.value=''
 const display=()=>{
  const score=queryScore(input.value)
  const buckets=Array.from({length:6},()=>new Set())
  for(const entry of category==='smartphone'?index.phonePickerEntries:entries){
   if((category&&entry.c!==category)||entry.n===exclude)continue
   const bucket=buckets[Math.max(score(entry.key,entry.vendor),score(entry.labelKey,entry.vendor))]
   if(bucket!==buckets[0])bucket.add(entry.c==='smartphone'&&entry.n!==input.value?searchIndex(entry.c).phonesByLabel.get(entry.labelKey):entry)
  }
  const results=[...new Set(buckets.reverse().flatMap(bucket=>[...bucket]))].filter(entry=>entry.n!==exclude)
  let rendered=0
  const appendResults=()=>{
   if(rendered>=results.length)return
   const next=results.slice(rendered,rendered+100)
   list.insertAdjacentHTML('beforeend',next.map(({c,n,label},i)=>`<button data-index="${rendered+i}" title="${esc(n)}">${itemIcon(c,n)}${esc(label)}<small>${labels[c]}</small></button>`).join(''))
   rendered+=next.length
  }
  list.innerHTML=results.length?'':'<p>Ничего не найдено</p>'
  appendResults()
  list.scrollTop=0
  list.onscroll=()=>{
   if(list.scrollHeight-list.scrollTop-list.clientHeight<=240)appendResults()
  }
  list.onfocusin=e=>{
   if(Number(e.target.dataset.index)>=rendered-1)appendResults()
  }
  list.onclick=e=>{
   const b=e.target.closest('button')
   if(b){dialog.close();choose(results[b.dataset.index])}
  }
 }
 input.oninput=display
 input.onkeydown=e=>{
  if(e.key==='Enter')$('dialog section button')?.click()
  if(e.key==='ArrowDown'){e.preventDefault();$('dialog section button')?.focus()}
 }
 display()
 dialog.showModal()
 updatePickerViewport()
 if(!window.matchMedia?.('(pointer: coarse)').matches)input.focus()
}
const updatePickerViewport=()=>{
 const viewport=window.visualViewport
 if(!dialog.open||!viewport)return
 dialog.style.setProperty('--picker-height',viewport.height+'px')
 dialog.style.setProperty('--picker-top',viewport.offsetTop+'px')
}
window.visualViewport?.addEventListener('resize',updatePickerViewport)
window.visualViewport?.addEventListener('scroll',updatePickerViewport)
$('#close').onclick=()=>dialog.close()
const menu=$('#menu')
function setMenu(open){
 menu.setAttribute('aria-expanded',String(open))
 $('#categories').classList.toggle('expanded',open)
}
menu.onclick=()=>setMenu(menu.getAttribute('aria-expanded')!=='true')
$('#categories').onclick=()=>setMenu(false)
$('#search').innerHTML=icon('search')+'<span>Поиск по сайту</span><kbd>/</kbd>'
$('#search').onclick=()=>withSections([...categories,'titles'],()=>pick('Поиск по сайту',null,({c,n})=>go(c,n)))
document.onkeydown=e=>{
 if(e.key==='/'&&!viewer.open&&!dialog.open&&!$('#saved-dialog').open&&e.target.tagName!=='INPUT'){e.preventDefault();$('#search').click()}
}
function go(...args){
 const url='#'+args.map(encode).join('/')
 if(location.hash===url)route()
 else location.hash=url
}
function tabs(){
 return '<div class="tabs">'+categories.map(c=>`<button data-type="${c}" class="${type===c?'active':''}">${icon(c)}${labels[c]}</button>`).join('')+'</div>'
}
function options(){
 return pairs[type].map((n,i)=>`<button class="select" data-slot="${i}"><span>${esc(n?shortName(type,n):'Выберите модель '+(i+1))}</span>${icon('down')}</button>`).join('<button class="vs" title="Поменять местами" data-swap>VS</button>')
}
function hardwareImage(category,name){
 if(typeof hardwareImages==='undefined')return null
 const ref=hardwareImages.pics[category]?.[name]
 return ref?{...hardwareImages.assets[ref[0]],example:ref[1]}:null
}
function devicePhoto(category,name,format='thumb'){
 if(category==='smartphone')return phonePhoto(name,format)
 const photo=hardwareImage(category,name)
 if(!photo||format==='thumb'&&(photo.example||photo.label==='Notebookcheck'))return ''
 const label=photo.example?'Пример · '+photo.example:name
 const img='<img class="phone-photo hardware-photo '+format+'" src="'+esc(photo.url)+'" data-category="'+category+'" alt="'+esc(label)+'" referrerpolicy="no-referrer" decoding="async" loading="'+(format==='thumb'?'lazy':'eager')+'">'
 return img+(photo.example?'<small class="photo-example">'+esc(label)+'</small>':'')
}
function phonePhoto(name,format='thumb'){
 const paths=typeof phoneImages==='undefined'?null:phoneImages[name]
 if(!paths)return ''
 const urls=paths.map(path=>path.startsWith('https://')?path:path.startsWith('db/')?'https://phonedb.net/img/'+path.slice(3):'https://fdn2.gsmarena.com/vv/'+path)
 if(format!=='thumb')urls.reverse()
 const [src,backup]=urls
 return `<img class="phone-photo ${format}" src="${esc(src)}" alt="" referrerpolicy="no-referrer" decoding="async" loading="${format==='thumb'?'lazy':'eager'}" ${backup?'data-backup="'+esc(backup)+'"':''}>`
}
document.addEventListener('error',event=>{
 const image=event.target
 if(!image.matches?.('.phone-photo'))return
 if(image.dataset.backup){
  image.src=image.dataset.backup
  delete image.dataset.backup
  return
 }
 const zoom=image.closest('[data-zoom]')
 if(zoom)zoom.replaceWith(document.createRange().createContextualFragment(deviceArt(image.dataset.category||'smartphone',zoom.dataset.zoom)))
 else if(image.closest('#photo-viewer'))image.replaceWith('Изображение недоступно')
 else image.remove()
},true)
function itemIcon(category,name){
 return devicePhoto(category,name)||icon(category)
}
const viewer=$('#photo-viewer')
viewer.onclick=event=>{
 const tab=event.target.closest('[data-photo]')
 if(tab){showPhoto(tab.dataset.photo);viewer.querySelector('[aria-pressed=true]')?.focus();return}
 if(event.target===viewer||event.target.closest('button'))viewer.close()
}
viewer.onclose=()=>viewer.replaceChildren()
function showPhoto(name){
 const credit=typeof photoCredits==='undefined'?null:photoCredits[name]
 const photo=hardwareImage(type,name)
 const options=pairs[type].filter(n=>type==='smartphone'?phoneImages[n]:hardwareImage(type,n))
 const source=photo?'<small><a target="_blank" rel="noopener" href="'+esc(photo.source)+'">'+esc(photo.label)+' ↗</a>'+(photo.author?' · '+esc(photo.author)+' · '+(photo.licenseUrl?.startsWith('http')?'<a target="_blank" rel="noopener" href="'+esc(photo.licenseUrl)+'">'+esc(photo.license)+'</a>':esc(photo.license)):'')+'</small>':''
 const tabs=options.length>1?'<div class="photo-tabs">'+options.map(n=>'<button data-photo="'+esc(n)+'" aria-pressed="'+(name===n)+'">'+esc(shortName(type,n))+'</button>').join('')+'</div>':''
 const author=credit?'<small><a target="_blank" rel="noopener" href="'+esc(credit[0])+'">Wikimedia Commons · '+esc(credit[1])+'</a> · '+(credit[3]?.startsWith('http')?'<a target="_blank" rel="noopener" href="'+esc(credit[3])+'">'+esc(credit[2])+'</a>':esc(credit[2]))+'</small>':''
 viewer.innerHTML='<div class="line"><strong>'+esc(shortName(type,name))+'</strong><button aria-label="Закрыть">×</button></div>'+devicePhoto(type,name,'zoomed')+tabs+(source||author)
 if(!viewer.open)viewer.showModal()
}
const highlights=[
 ['Экран','smartphone'],['Основная камера','camera','Камера'],['Аккумулятор','battery'],
 ['ОЗУ','ram'],['Встроенная память','storage','Память'],['Вес','weight']
]
const hardwareSections={
 cpu:{
  'Общие сведения':['Дата выхода','Производитель','Сегмент','Сокет'],
  'Архитектура и ядра':['Архитектура','Техпроцесс','Ядра','Потоки','Транзисторов, млн'],
  'Частоты':['Базовая частота','Частота Boost','Свободный множитель'],
  'Кэш':['Кэш L1','Кэш L2','Кэш L3','Кэш L4'],
  'Память и интерфейсы':['Контроллер памяти','Контроллер PCIe','Шина'],
  'Встроенная графика':['iGPU'],
  'Питание и охлаждение':['TDP','Макс. температура'],
  'Технологии':['Набор инструкций','Другие модули']
 },
 gpu:{
  'Общие сведения':['Дата выхода','Дата анонса','Производитель','Тип','Сегмент','Интерфейс'],
  'Графический процессор':['Архитектура','Ядро','Вариант GPU','Варианты GPU','Количество GPU','Техпроцесс','Площадь','Количество транзисторов'],
  'Вычислительные блоки':['Шейдерные блоки','Вычислительные блоки','Исполнительные блоки EU','Исполнительные блоки','Ядра Xe','Ядра XMX','RT-ядра','Поколение RT-ядер','Тензорные ядра','Поколение тензорных ядер','Ускорители ИИ','ROPs','TMUs'],
  'Частоты':['Базовая частота','Игровая частота','Частота Boost','Частота ядра','Графическая частота','Частота шейдерных блоков'],
  'Видеопамять':['Объём памяти','Тип памяти','Частота памяти','Шина памяти','Пропускная способность','Поддержка ECC','Кэш L1','Кэш L2','Кэш Infinity Cache'],
  'Теоретическая производительность':['FP16','FP32','FP64','Pixel Rate','Texture Rate'],
  'Питание и охлаждение':['TDP','Мощность GPU','Мощность графической подсистемы','Мощность БП','Макс. температура'],
  'Корпус':['Форм-фактор','Длина','Ширина платы','Количество слотов','Разъёмы питания','Видеовыходы'],
  'Технологии':['DirectX','Vulkan','OpenGL','OpenCL','Shader Model','Версия CUDA','Код GPU LLVM','HDCP','NVENC','NVDEC','SLI / CrossFireX','Другие технологии','Прочее']
 }
}
function hardwareGroups(category,keys){
 const remaining=new Set(keys)
 const groups={}
 for(const [section,fields] of Object.entries(hardwareSections[category])){
  groups[section]=fields.filter(key=>remaining.delete(key))
 }
 const sources=[]
 for(const key of [...remaining].sort()){
  if(specSections.Источники.test(key))sources.push(key)
  else if(key.startsWith('Частота GPU на '))groups.Частоты.push(key)
  else (groups['Дополнительно']??=[]).push(key)
 }
 groups.Источники=sources
 return groups
}
function hardwareSpec(category,raw){
 const spec={...raw}
 function merge(field,...aliases){
  for(const alias of aliases){
   if(spec[alias]&&!spec[field])spec[field]=spec[alias]
   delete spec[alias]
  }
 }
 merge('Производитель','Разработчик')
 if(/^Integrierte|^Integrated/i.test(spec.Тип))spec.Тип='Встроенная'
 const brand=spec.Производитель
 spec.Производитель=({intel:'Intel',amd:'AMD',nvidia:'NVIDIA',ati:'ATI',apple:'Apple'})[brand?.toLowerCase()]||brand
 merge('Дата выхода','Год выхода')
 if(spec['Дата выхода'])spec['Дата выхода']=gpuReleaseDate(spec['Дата выхода'])
 if(category==='cpu'){
  merge('Частота Boost','Turbo Boost','Turbo Core')
  merge('Макс. температура','Max. temperature')
  merge('Транзисторов, млн','Транзисторы (млн)','Transistors, mil.')
  merge('Кэш L4','L4 Cache')
  for(const level of ['L1','L2','L3']){
   const field='Кэш '+level
   for(const alias of [field+', КБ',level+' Cache, Кb']){
    const value=spec[alias]
    if(value&&!spec[field])spec[field]=/^\d+$/.test(value)&&Number(value)%1024===0?Number(value)/1024+' MB':/\d/.test(value)?value+' KB':value
    delete spec[alias]
   }
  }
  for(const key of Object.keys(spec)){
   if(!key.startsWith('•'))continue
   spec['Набор инструкций']=[spec['Набор инструкций'],key,spec[key]].filter(Boolean).join(' ')
   delete spec[key]
  }
  for(const key of ['Контроллер памяти','Контроллер PCIe']){
   if(spec[key])spec[key]=spec[key].replace(/-Kanal/gi,' кан.').replace(/ Lanes/gi,' линий')
  }
 }else{
  merge('Шина памяти','Шина')
  merge('ROPs','Блоков растеризации (ROP)')
  merge('TMUs','Текстурных блоков (TMU)')
  merge('Частота шейдерных блоков','Frequency of shader blocks')
  merge('Прочее','Other')
  delete spec.Разрешение
  if(spec['Базовая частота']&&spec['Частота Boost']&&/^\d+([.,]\d+)? (GHz|MHz) [–-] \d+([.,]\d+)? (GHz|MHz)$/.test(spec['Частота ядра']))delete spec['Частота ядра']
 }
 for(const field of ['Частота Boost','Базовая частота','Игровая частота']){
  const match=spec[field]?.match(/^([\d.]+)\s*(MHz|GHz)$/i)
  if(match)spec[field]=Number((parseFloat(match[1])*(match[2].toLowerCase()==='ghz'?1:0.001)).toFixed(6)).toLocaleString('ru',{maximumFractionDigits:6})+' ГГц'
 }
 const memory=spec['Объём памяти']?.match(/^([\d,]+) MB$/i)
 if(memory){
  const mb=Number(memory[1].replaceAll(',',''))
  if(mb>=1024&&mb%1024===0)spec['Объём памяти']=mb/1024+' ГБ'
 }
 const bandwidth=spec['Пропускная способность']?.match(/^([\d,.]+) ([MGT])B\/s$/)
 if(bandwidth){
  const rate=Number(bandwidth[1].replaceAll(',',''))*({M:0.001,G:1,T:1000})[bandwidth[2]]
  if(Number.isFinite(rate))spec['Пропускная способность']=String(+rate.toFixed(5)).replace('.',',')+' ГБ/с'
 }
 if(spec.Сегмент==='Mobile')spec.Сегмент='Мобильный'
 if(spec.Сегмент==='Desktop')spec.Сегмент='Настольный'
 for(const [key,value] of Object.entries(spec)){
  if(typeof value!=='string')continue
  spec[key]=value.replace(/^(\d+)W$/,'$1 Вт').replace(/^System Shared$/i,'Системная память').replace(/^(\d+)-bit$/,'$1 бит').replace(/^(\d+)\.0$/,'$1').replace(/^([\d.]+) W$/,'$1 Вт').replace(/^([\d.]+) nm$/,'$1 нм').replace(/^(\d+) GB$/,'$1 ГБ').replace(/^(\d+) MB$/,'$1 МБ').replace(/^(\d+) KB$/,'$1 КБ').replace(/^(\d+) bit$/,'$1 бит').replace(/^System Dependent$/i,'Зависит от системы').replace(/^Portable Device Dependent$/i,'Зависит от устройства')
 }
 return spec
}
const hardwareHighlights={
 cpu:[['Ядра','cpu'],['Потоки','threads'],['Частота Boost','clock','Boost'],['Кэш L3','storage'],['Сокет','socket'],['TDP','power'],['Базовая частота','clock'],['Техпроцесс','soc']],
 gpu:[['Объём памяти','ram','Видеопамять'],['Тип памяти','storage'],['Шина памяти','threads'],['Шейдерные блоки','cpu','Шейдеры'],['Частота Boost','clock','Boost'],['TDP','power'],['Техпроцесс','soc'],['RT-ядра','gpu'],['Базовая частота','clock'],['Архитектура','cpu']]
}
function hardwareBars(models,specs){
 const fields=type==='cpu'?['Ядра','Потоки','Базовая частота','Частота Boost','Кэш L3','TDP']:['Объём памяти','Пропускная способность','Шина памяти','Частота Boost','TDP']
 const blocks=[]
 for(const field of fields){
  const values=specs.map(s=>s[field]?.match(/^(\d+(?:[.,]\d+)?)\s*(ГГц|ГБ|МБ|КБ|Вт|бит|GB\/s|ГБ\/с)?$/))
  if(!values.every(Boolean)||values[0][2]!==values[1][2])continue
  const numbers=values.map(v=>Number(v[1].replace(',','.')))
  if(!numbers.every(n=>n>0))continue
  const max=Math.max(...numbers)
  const lines=models.map((model,i)=>`<div class="measure model-${i}"><span>${esc(shortName(type,model))}</span><b>${esc(values[i][0])}</b><div class="track"><div style="width:${numbers[i]/max*100}%"></div></div></div>`).join('')
  blocks.push('<div><strong>'+specLabel(field)+'</strong>'+lines+'</div>')
 }
 return blocks.length?'<div class="hardware-bars">'+blocks.join('')+'</div>':''
}

function deviceHighlights(spec,specs){
 const fields=hardwareHighlights[type]||highlights
 return '<div class="highlights">'+fields.filter(([key])=>specs.some(x=>x[key])).slice(0,6).map(([key,i,label])=>{
  const raw=String(spec[key]||'—')
  const value=key==='Основная камера'?raw.split(' · ')[0]:raw
  return '<span title="'+esc(raw)+'">'+icon(i)+'<b>'+esc(value)+'</b>'+(label||key)+'</span>'
 }).join('')+'</div>'
}
function deviceArt(category,name=''){
 const spec=parts[category]?.[name]
 const chip=category==='soc'||category==='gpu'&&/^(Встроенная|Integrated|Integrierte)/i.test(spec?.Тип||'')
 const kind=chip?'soc':category
 const brand=spec?.Разработчик||''
 const stamp=kind==='soc'?(category==='gpu'?'iGPU':'SoC'):brand||'CPU'
 return `<i class="device-art art-${kind}" aria-hidden="true"><i>${kind==='cpu'||kind==='soc'?esc(stamp.slice(0,10)):''}</i><i></i></i>`
}
function gpuVendor(model,s){
  const developer = s['Разработчик'] || ''
  return /^NVIDIA$/i.test(developer) || /^(GeForce|Quadro|Titan)\b/i.test(model) ? 'nvidia' :
   /^(AMD|ATI)\b/i.test(developer) || /^(Radeon|FirePro)\b/i.test(model) ? 'amd' :
   /^Intel$/i.test(developer) || /^Arc\b/i.test(model) ? 'intel' : ''
}
const gpuVendorColors = {
 nvidia:['#29751c','#567700','#174916','#91c400'],
 amd:['#bb252c','#a23737','#8d202c','#ef7770'],
 intel:['#215fc6','#176f88','#174695','#59a7e8']
}
const socVendorColors = {
 allwinner:['#976015','#b97427','#754309','#e0a644'],
 amlogic:['#476b30','#647b1c','#314c20','#9cba55'],
 apple:['#49546a','#786483','#30394c','#a899b9'],
 arm:['#087492','#386a9d','#075368','#66bdd4'],
 broadcom:['#9b3b58','#ac526d','#722139','#e58ba3'],
 google:['#13734c','#487a33','#0b5436','#69b784'],
 hisilicon:['#9d283e','#a9474a','#741931','#ec7e8d'],
 huawei:['#c02938','#9b4a32','#922032','#f37e72'],
 marvell:['#3f5994','#645daa','#283e71','#929cdd'],
 mediatek:['#523cad','#7547ba','#38267e','#a88af0'],
 nxp:['#8b4b22','#9e614c','#6a3415','#db9478'],
 qualcomm:['#935305','#a06720','#713900','#e5a331'],
 rockchip:['#5f6e25','#7a6a22','#434d14','#b8bd65'],
 samsung:['#25459e','#375abc','#182f75','#7c9bed'],
 'texas-instruments':['#823943','#a05660','#5f252d','#d48694'],
 unisoc:['#087564','#377762','#005748','#62b9a2'],
 xiaomi:['#ad4400','#a75522','#7c3100','#ff9a54'],
 intel:gpuVendorColors.intel,
 nvidia:gpuVendorColors.nvidia
}
function socVendor(name,spec){
 const developer = spec?.Разработчик?.trim().toLowerCase()
 if(Object.hasOwn(socVendorColors,developer)) return developer
 if(developer) return ''
 if(/^(Qualcomm|Snapdragon)\b/i.test(name)) return 'qualcomm'
 if(/^(MediaTek|Dimensity|Helio)\b/i.test(name)) return 'mediatek'
 if(/^(Samsung|Exynos)\b/i.test(name)) return 'samsung'
 if(/^(HiSilicon|Kirin)\b/i.test(name)) return 'hisilicon'
 if(/^(Unisoc|Spreadtrum)\b/i.test(name)) return 'unisoc'
 return name.split(/\s+/)[0].toLowerCase()
}
const phoneBrand = (name,spec) => (spec?.Разработчик?.trim() || name.split(/\s+/)[0]).toLowerCase()
let phoneVendorColors
function smartphoneColors(){
 if(phoneVendorColors) return phoneVendorColors
 const brands = [...new Set(Object.entries(parts.smartphone).map(([name,spec])=>phoneBrand(name,spec)))].sort()
 const familiarHues = new Map([
  ['apple',17],['samsung',232],['xiaomi',26],['huawei',350],
  ['google',147],['oneplus',8],['oppo',171],['vivo',259]
 ])
 phoneVendorColors = Object.fromEntries(brands.map((brand,i)=>{
  const hue = familiarHues.get(brand) ?? ((i*137.508+41)%360).toFixed(2)
  return [brand,[
   `hsl(${hue} 70% 31%)`,`hsl(${hue} 48% 40%)`,
   `hsl(${hue} 78% 24%)`,`hsl(${hue} 74% 60%)`
  ]]
 }))
 return phoneVendorColors
}
function compareCards(models,specs){
 const stats=['Ядра','Техпроцесс','iGPU'].filter(k=>specs.some(s=>s[k]&&s[k].length<24))
 const cards=models.map((model,i)=>{
  const s=specs[i]
  const photo=devicePhoto(type,model,'portrait')
  const config=(type==='smartphone'?[s.SoC]:hardwareSections[type]?[s.Архитектура,s.Тип||s.Сегмент]:[]).filter(v=>v&&v.length<55)
  const title=esc(shortName(type,model))
  return `<div class="product">
   ${photo?`<button data-zoom="${esc(model)}" aria-label="Увеличить фото ${title}">${photo}</button>`:deviceArt(type,model)}
   <button class="product-name" data-slot="${i}" title="Выбрать модель">${title} ${icon('down')}</button>
   ${config.length?`<small class="configuration">${config.map(esc).join(' · ')}</small>`:''}
   ${type!=="soc"?deviceHighlights(s,specs):`<span class="facts">${stats.map(k=>`<span><b>${esc(s[k]||'—')}</b>${esc(k)}</span>`).join('')}</span>`}
   </div>`
 })
 if(models.length===1)cards.push(`<button class="product add-product" data-other>${icon('plus')}Добавить к сравнению</button>`)
 return `<div class="products">${cards.join(models.length===2?'<button class="swap-models" data-swap title="Поменять местами" aria-label="Поменять местами">'+icon('swap')+'</button>':'')}</div>`
}
function homeRankAccent(category,name){
 const spec = parts[category]?.[name]
 let color
 if(category === 'smartphone') color = smartphoneColors()[phoneBrand(name,spec)]?.[0]
 if(category === 'soc') color = socVendorColors[socVendor(name,spec)]?.[0]
 if(category === 'gpu') color = gpuVendorColors[gpuVendor(name,spec||{})]?.[0]
 if(category === 'cpu'){
  const vendor = spec?.Разработчик?.trim().toLowerCase()
  const brand = vendor === 'intel' || vendor === 'amd' ? vendor : name.match(/^(Intel|AMD)\b/i)?.[0].toLowerCase()
  color = gpuVendorColors[brand]?.[0]
 }
 return color ? 'style="--rank-accent:'+color+'"' : ''
}
function home(){
 watchRankingMore(null)
 pairs=homePairs
 main.innerHTML=`<section class="hero"><div class="intro">
 <div class="hero-art" aria-hidden="true">${deviceArt("smartphone")}${deviceArt("gpu")}${deviceArt("cpu")}</div><h1>Сравнение <em>устройств</em></h1>
 ${tabs()}<div class="compare-action"><div class="pair">${options()}</div>
 <button class="primary" data-compare ${pairs[type].every(Boolean)?'':'disabled'}>${icon('swap')}Сравнить</button></div></div></section>
 <div id="ranking" class="home-ranking"></div>`
 if(type==='gpu')ranking()
 else deviceRanking(type)
}
const rankingPreferences={}
function memoryGB(raw){
 const sizes=Array.from(String(raw).matchAll(/([\d.,]+)\s*(GB|ГБ|МБ|MB|ТБ|TB|КБ|KB)/gi),
  ([,size,unit])=>parseFloat(size.replace(',','.'))*(/^[TТ]/i.test(unit)?1024:/^[MМ]/i.test(unit)?1/1024:/^[KК]/i.test(unit)?1/1048576:1))
 return sizes.length?Math.max(...sizes):NaN
}
const rankingMoreObserver=typeof IntersectionObserver==='function'
 ? new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(!entry.isIntersecting)continue
   rankingMoreObserver.unobserve(entry.target)
   if(entry.target.isConnected)entry.target.click()
  }
 },{rootMargin:'0px 0px 80px 0px'})
 : null
function watchRankingMore(button){
 rankingMoreObserver?.disconnect()
 if(button)rankingMoreObserver?.observe(button)
}
function deviceRanking(category){
 const {catalogEntries}=searchIndex(category)
 const entries=catalogEntries.filter(entry=>entry.c===category)
 const number=v=>parseFloat(String(v).replace(',','.'))
 const year=s=>{
  const y=Number(String(s['Дата выхода']||s['Год выхода']).match(/\b(?:19|20)\d{2}\b/)?.[0])
  return y<=new Date().getFullYear()?y:NaN
 }
 const frequency=v=>number(v)*(/MHz|МГц/i.test(v)?0.001:1)
 const memory=memoryGB
 const process=['Техпроцесс',s=>/^([\d.,]+)\s*nm$/i.test(s.Техпроцесс)?number(s.Техпроцесс):NaN,'нм',true]
 const common=[
  ['Год выпуска',year],
  ['Название',(s,e)=>e.label,'',true],
  ['Производитель',(s,e)=>vendorLabel(category,e.n),'',true]
 ]
 const settings={
  cpu:['Рейтинг процессоров',[
   ['Ядра',s=>number(s.Ядра)],['Потоки',s=>number(s.Потоки)],
   ['Базовая частота',s=>frequency(s['Базовая частота']),'ГГц'],
   ['Частота Boost',s=>Math.max(...['Частота Boost','Turbo Boost','Turbo Core'].map(k=>frequency(s[k])).filter(Number.isFinite)),'ГГц'],
   ['Кэш L3',s=>number(s['Кэш L3']??NaN)||number(s['Кэш L3, КБ']??s['L3 Cache, Кb'])/1024,'МБ'],
   ['TDP',s=>number(s.TDP),'Вт',true],process,
   ['Сокет',s=>s.Сокет,'',true],['Архитектура',s=>s.Архитектура,'',true]
  ]],
  smartphone:['Рейтинг смартфонов',[
   ...[6,7].flatMap(version=>['все ядра','одно ядро'].map(mode=>{
    const key='Geekbench '+version+' · '+mode
    return [key,s=>number(s[key])]
   })),
   ['Ёмкость аккумулятора',s=>number(s.Аккумулятор),'мА·ч'],
   ['Проводная зарядка',s=>number(s['Проводная зарядка']),'Вт'],
   ['ОЗУ · максимум',s=>memory(s.ОЗУ),'ГБ'],
   ['Накопитель · максимум',(s,e)=>memory(e.n==='Acer Liquid M220'?s['Встроенная память']?.replace(' / 2208 ГБ',''):s['Встроенная память']),'ГБ'],
   ['Диагональ экрана',s=>number(s.Экран),'″'],
   ['Частота обновления',s=>s['Частота обновления экрана']==='1440 Гц'?NaN:number(s['Частота обновления экрана']),'Гц'],
   ['Основная камера',s=>number(s['Основная камера']),'Мп'],
   ['Фронтальная камера',s=>number(s['Фронтальная камера']),'Мп'],
   ['Вес',s=>number(s.Вес),'г',true]
  ]],
  soc:['Рейтинг SoC',[process,['Ядра CPU',s=>number(s.Ядра)],
   ['Встроенная графика',s=>s.iGPU,'',true],
   ['Частота графики',s=>number(s.Частота),'МГц'],
   ['Частота памяти',s=>number(s['Частота памяти']),'МГц'],
   ['Шейдерные блоки',s=>number(s.Shaders)],
   ['FP32',s=>number(s['FLOPS (FP32)']),'GFLOPS']
  ]]
 }
 const [title,metrics]=settings[category]
 const ratings=processorRatings[category]
 if(ratings)metrics.unshift(['Общий рейтинг',(s,e)=>ratings[e.n]?.points])
 metrics.push(...common)
 const pref=rankingPreferences[category]??={index:0,asc:!!metrics[0][3]}
 $('#ranking').innerHTML=`<h2 class="heading">${icon('chart')}${title}</h2>
 <div class="box device-ranking"><div class="tools">
 <input id="rank-filter" type="search" placeholder="Найти модель" aria-label="Найти модель">
 <div class="rank-sort"><select class="select" id="rank-metric" aria-label="Критерий рейтинга">${metrics.map(([label],i)=>`<option value="${i}">${label}</option>`).join('')}</select>
 <button class="select" id="rank-order"></button></div>
 </div><div id="device-ranks"></div></div>`
 const filterInput=$('#rank-filter'),metricInput=$('#rank-metric'),rows=$('#device-ranks'),order=$('#rank-order')
 metricInput.value=pref.index
 const compare=new Intl.Collator('ru',{numeric:true,sensitivity:'base'}).compare
 let shown=12,ranked
 function sortRows(){
  const [,read]=metrics[pref.index]
  order.textContent=pref.asc?'↑':'↓'
  order.title=order.ariaLabel=pref.asc?'По возрастанию. Сортировать по убыванию':'По убыванию. Сортировать по возрастанию'
  ranked=[]
  for(const entry of entries){
   const value=read(parts[category][entry.n],entry)
   if(typeof value==='string'?value.trim()&&!/^(?:—|-|нет данных|unknown|n\/a)$/i.test(value):Number.isFinite(value)&&value>0)ranked.push({entry,value})
  }
  ranked.sort((a,b)=>(pref.asc?1:-1)*(typeof a.value==='string'?compare(a.value,b.value):a.value-b.value)||compare(a.entry.label,b.entry.label))
  shown=12
  render()
 }
 function render(){
  const [label,,unit]=metrics[pref.index]
  const search=queryScore(filterInput.value)
  const list=filterInput.value.trim()?ranked.filter(({entry:e})=>search(e.key,e.vendor)||search(e.labelKey,e.vendor)):ranked
  const byName=label==='Название'
  rows.innerHTML=`<div class="row head"><span>№</span><span>Модель</span><span>${byName?'Год выпуска':label}</span><span></span></div>`+
   (list.slice(0,shown).map(({entry:{n,label:name},value},i)=>{
    const text=byName?year(parts[category][n])||'—':label==='Год выпуска'?value:
     typeof value==='string'?value:unit==='ГБ'&&value<1?Math.round(value*1024)+' МБ':
     value.toLocaleString('ru')+(unit?' '+unit:'')
    return `<div class="row" ${homeRankAccent(category,n)}><span>${i+1}</span><a href="#${category}/${encode(n)}">${devicePhoto(category,n)}${esc(name)}</a>
    <span>${label==='Общий рейтинг'&&ratings[n].estimated?'≈ ':''}${esc(text)}</span><button aria-label="Сравнить ${esc(name)}" data-category="${category}" data-catalog-compare="${esc(n)}">${icon('swap')}</button></div>`
   }).join('')||'<p class="empty">Нет результатов по этому критерию.</p>')+
   (list.length>shown?'<button class="more" data-rank-more>Показать ещё</button>':'')
  watchRankingMore(rows.querySelector('[data-rank-more]'))
 }
 filterInput.oninput=()=>{shown=12;render()}
 metricInput.onchange=()=>{pref.index=Number(metricInput.value);pref.asc=!!metrics[pref.index][3];sortRows()}
 order.onclick=()=>{pref.asc=!pref.asc;sortRows()}
 rows.onclick=e=>{if(e.target.closest('[data-rank-more]')){shown+=30;render()}}
 sortRows()
}

const fpsMethod='<details class="fps-method"><summary>≈ Прогноз FPS по рейтингу</summary>Если в игре есть только прогнозы PCGameBenchmarks, берём промежуточное значение между двумя ближайшими картами по баллам. Для недостающих пресетов пересчитываем эту оценку из High 1920 x 1080 по медианным соотношениям FPS в тестах Notebookcheck. Это ориентир, точность зависит от игры. В остальных случаях используем замеры. Для одного разрешения и пресета берём от 3 до 7 ближайших по рейтингу карт с замерами из одного источника. Учитываем, как меняется FPS с ростом баллов, и берём медиану оценок. Прогноз не учитывает конкретный процессор, нехватку видеопамяти и совместимость игры. Запуск не гарантирован.</details>'
let showPredictions=true
function extendTest(entry,test,models){
 if(test.base)return scalePreset(test,models,gpuRatings)
 if(test.estimate&&Object.values(entry.presets).some(t=>!t.estimate))return test
 return forecastFPS(test,models,gpuRatings)
}
function ranking(){
 const entry=games[game]
 const variants=gamePresets(entry)
 const resolutions=[...new Set(variants.map(v=>v.preset.split('|')[1]))].sort((a,b)=>parseInt(a)-parseInt(b))
 const available=variants.filter(v=>v.preset.endsWith('|'+resolution))
 const current=available.find(v=>v.preset===selectedPreset)??available.find(v=>v.preset==='ultra|'+resolution)??available[0]
 const labelsForQuality=presetLabels(available,false)
 $('#ranking').innerHTML=`<div class="line heading"><h2>${icon('chart')}Рейтинг видеокарт</h2>
 <div class="ranking-controls"><button class="select game" data-game>${icon('game')}<span>${esc(game)}</span>${icon('down')}</button>
 <select class="select" id="resolution" aria-label="Разрешение">${resolutions.map(res=>`<option value="${res}" ${res===resolution?'selected':''}>${res.replace('x',' x ')}${variants.some(v=>v.preset.endsWith('|'+res))?'':' · нет данных'}</option>`).join('')}</select>
 <select class="select" id="quality" aria-label="Настройки графики" ${available.length?'':'disabled'}>${available.map((v,i)=>`<option value="${esc(v.preset)}" ${v===current?'selected':''}>${esc(labelsForQuality[i])}</option>`).join('')||'<option>Нет пресетов</option>'}</select></div></div>
 ${current?`
 <p class="selected-preset" aria-live="polite">${esc(labelsForQuality[available.indexOf(current)])}</p>
 <div class="box"><div class="tools"><div class="filter">${icon('search')}<input type="search" placeholder="Найти видеокарту" aria-label="Найти видеокарту" value="${esc(filter)}"></div>
 <span>${current.base?'Расчёт FPS для пресета':current.estimate?'Прогноз · PCGameBenchmarks':current.direct?esc(current.publisher??current.board??'Open GPU Benchmarks'):'Замеры и прогнозы · Chaynikam.info'}</span></div>
 <div class="row head"><span>№</span><span>Видеокарта</span><button data-sort>Средний FPS ${ascending?'↑':'↓'}</button><span></span></div><div id="rows"></div></div>
 <p>${current.base?'Расчёт по оценкам PCGameBenchmarks и замерам Notebookcheck':current.estimate?'Прогноз PCGameBenchmarks · CC BY 4.0':current.direct?esc('Замеры '+(current.publisher??'Open GPU Benchmarks · CC BY 4.0')):'Архив Chaynikam.info · замеры и прогнозы'}. Процессор в источнике: ${esc(current.cpu ?? 'не указан')}. <a class="back" href="${esc(fpsSource(current))}" target="_blank" rel="noopener">Источник</a></p>`:'<div class="box"><p class="empty">Нет результатов для этого разрешения.</p></div>'}`
 if(current&&!$('.hero')){
  const url='#game/'+encode(game)+'/'+encode(current.preset)
  if(location.hash!==url)history.replaceState(null,'',url)
 }
 $('#resolution').onchange=e=>{resolution=e.target.value;limit=12;ranking()}
 $('#quality').onchange=e=>{selectedPreset=e.target.value;limit=12;ranking()}
 if(!current)return
 const extended=extendTest(entry,current,Object.keys(gpuRatings))
 if(extended.predictions){
  $('#ranking .box').insertAdjacentHTML('beforebegin',`<div class="test-controls"><label><input id="show-predictions" type="checkbox" ${showPredictions?'checked':''}> Показать прогнозы по рейтингу</label>${fpsMethod}</div>`)
  $('#show-predictions').onchange=e=>{showPredictions=e.target.checked;limit=12;ranking()}
 }
 const {results,alternateSources,predictions}=showPredictions?extended:current.base?{results:{}}:current
 $('.filter input').oninput=e=>{filter=e.target.value;limit=12;renderRows()}
 const list=Object.entries(results).sort((a,b)=>parseFloat(b[1])-parseFloat(a[1]))
 const max=parseFloat(list[0]?.[1])||1
 const ranked=list.map(([gpu,fps],i)=>({gpu,fps,rank:i+1,key:norm(gpu),vendor:norm(vendorLabel('gpu',gpu))}))
 function renderRows(){
 const score=queryScore(filter)
 const filtered=ranked.filter(x=>score(x.key,x.vendor))
 if(ascending)filtered.reverse()
 $('#rows').innerHTML=filtered.slice(0,limit).map(({gpu,fps,rank})=>`
 <div class="row" ${document.querySelector('.home-ranking') ? homeRankAccent('gpu',gpu) : ''}><span>${rank}</span><a href="#gpu/${encode(gpu)}" title="${esc(gpu)}"><i class="brand ${/Radeon|FirePro/i.test(gpu)?'amd':/GeForce|Quadro|Titan/i.test(gpu)?'nv':'intel'}"></i>${devicePhoto("gpu",gpu)}${esc(shortName("gpu",gpu))}</a>
 <div class="score"><div class="track"><div style="width:${100*parseFloat(fps)/max}%"></div></div>${predictions?.[gpu]?`<b title="Прогноз по рейтингу">≈${fps}</b>`:`<a href="${esc(fpsSource(alternateSources?.[gpu]??current))}" target="_blank" rel="noopener" title="${esc(alternateSources?.[gpu]?.note??'Открыть источник FPS')}">${esc(fps)}${alternateSources?.[gpu]?.note?'*':''}</a>`}</div>
 <button title="Сравнить с другой видеокартой" aria-label="Сравнить ${esc(gpu)}" data-add="${esc(gpu)}">${icon('swap')}</button></div>`).join('')+(filtered.length>limit?'<button class="more" data-more>Показать ещё</button>':'')||'<p class="empty">В этой игре модель не найдена</p>'
 if($('.home-ranking'))watchRankingMore($('#rows [data-more]'))
 }
 renderRows()
 if(current.publisher==='ComputerBase')$('#ranking').insertAdjacentHTML('beforeend','<p>* FSR 3.1. ComputerBase отмечает более низкое качество изображения у этих карт.</p>')
 $('#rows').onclick=e=>{if(e.target.closest('[data-more]')){limit+=30;renderRows()}}
}
function catalog(c){
 const {catalogEntries}=searchIndex(c)
 const spec=n=>parts[c][n]
 const gameInfo=n=>localCatalog?games[n]:gameTitles[n]
 const gameCardCount=n=>{
  if(!localCatalog)return gameTitles[n].cards
  return new Set(Object.values(games[n].presets).flatMap(p=>Object.keys(p.results))).size
 }
 const numeric=(n,field)=>parseFloat(String(spec(n)[field]??'').replace(',','.'))
 const year=n=>Number((spec(n)['Дата выхода']??spec(n)['Год выхода']??'').match(/\b(?:19|20)\d{2}\b/)?.[0])
 const memory=n=>memoryGB(spec(n)['Объём памяти']??'')
 const criteria={
  gpu:[['Общий рейтинг быстродействия',n=>gpuRatings[n]?.points],['Год выпуска',year],['Объём видеопамяти',memory],['TDP',n=>numeric(n,'TDP')],['Техпроцесс',n=>numeric(n,'Техпроцесс')],['Шейдерные блоки',n=>numeric(n,'Шейдерные блоки')],['RT-ядра',n=>numeric(n,'RT-ядра')]],
  cpu:[['Год выпуска',year],['Количество ядер',n=>numeric(n,'Ядра')],['Количество потоков',n=>numeric(n,'Потоки')],['TDP',n=>numeric(n,'TDP')],['Базовая частота',n=>numeric(n,'Базовая частота')*(/ghz/i.test(spec(n)['Базовая частота'])?1000:1)]],
  smartphone:[['Год выпуска',year],['Вес',n=>numeric(n,'Вес')],['Диагональ экрана',n=>numeric(n,'Экран')],['Аккумулятор',n=>numeric(n,'Аккумулятор')],['ОЗУ',n=>memoryGB(spec(n).ОЗУ)]],
  soc:[['Год выпуска',year],['Техпроцесс',n=>numeric(n,'Техпроцесс')],['Количество ядер',n=>numeric(n,'Ядра')]],
  game:[['Год выхода',n=>gameInfo(n).year],['Число видеокарт с FPS',gameCardCount],['Число пресетов',n=>localCatalog?Object.keys(games[n].presets).length:gameTitles[n].count]]
 }[c].filter(([,value])=>names[c].some(n=>Number.isFinite(value(n))))
 if(processorRatings[c])criteria.unshift(['Общий рейтинг быстродействия',n=>processorRatings[c][n]?.points])
 main.innerHTML=`<h2 class="heading">${icon(c)}${labels[c]}</h2><div class="catalog-controls"><input class="catalogSearch" type="search" placeholder="Поиск по названию" aria-label="Поиск по названию">
 <select class="select" id="catalog-sort" aria-label="Сортировка"><option value="az">Название · А–Я</option><option value="za">Название · Я–А</option>${criteria.map(([label],i)=>`<option value="${i}:desc">${label} ↓</option><option value="${i}:asc">${label} ↑</option>`).join('')}</select></div><div class="catalog-tools"></div><p id="catalog-count" aria-live="polite"></p><div class="catalog"></div>`
 const vendorOf=n=>vendorLabel(c,n).toLowerCase()
 if(c!=='game'){
  const vendors=new Map()
  for(const {n:name,c:category} of catalogEntries){
   if(category!==c)continue
   const vendor=vendorOf(name)
   if(vendor&&!vendors.has(vendor))vendors.set(vendor,vendorLabel(c,name))
  }
  $('.catalog-tools').innerHTML=`<select class="select" id="vendor-filter" aria-label="Производитель"><option value="">Все производители</option>${[...vendors].sort(([a],[b])=>a.localeCompare(b)).map(([key,label])=>`<option value="${esc(key)}">${esc(label)}</option>`).join('')}</select>
  ${c==='gpu'?'<select class="select" id="gpu-type" aria-label="Тип видеокарты"><option value="">Все типы</option><option>Дискретная</option><option>Встроенная</option></select>':''}`
 }
 const vendor=c==='game'?null:$('#vendor-filter')
 const gpuType=c==='gpu'?$('#gpu-type'):null
 const sort=$('#catalog-sort')
 if(c==='gpu'||processorRatings[c])sort.value='0:desc'
 const byName=new Intl.Collator('ru',{numeric:true,sensitivity:'base'}).compare
 let items=[],ordered=[],lastSort
 const update=()=>{
 const score=queryScore($('.catalogSearch').value)
 if(lastSort!==sort.value){
 lastSort=sort.value
 ordered=catalogEntries.filter(x=>x.c===c)
 const [index,direction]=sort.value.split(':')
 const value=criteria[Number(index)]?.[1]
 const values=value?new Map(ordered.map(({n})=>[n,value(n)])):null
 ordered.sort(({n:a},{n:b})=>{
  if(!values)return sort.value==='za'?byName(b,a):byName(a,b)
  const left=values.get(a),right=values.get(b)
  if(!Number.isFinite(left)||!Number.isFinite(right))return Number.isFinite(right)-Number.isFinite(left)||byName(a,b)
  return (direction==='asc'?left-right:right-left)||byName(a,b)
 })
 }
 items=ordered.filter(x=>score(x.key,x.vendor)||score(x.labelKey,x.vendor)).map(x=>x.n).filter(n=>
  (!vendor?.value||vendorOf(n)===vendor.value)&&(!gpuType?.value||spec(n).Тип===gpuType.value))
 $('#catalog-count').textContent='Найдено: '+items.length.toLocaleString('ru')
 $('.catalog').replaceChildren()
 appendItems(0)
 }
 function appendItems(start){
 const shown=start+60
 const previewFields={smartphone:['Экран','Аккумулятор','SoC'],gpu:['Архитектура','Объём памяти','TDP'],cpu:['Архитектура','Ядра','Сокет'],soc:['Ядра','Техпроцесс','iGPU']}
 const batch=items.slice(start,shown).map(n=>{
  const title=shortName(c,n)
  const metadata=c==='game'?[gameInfo(n).year]:previewFields[c].flatMap(field=>spec(n)[field]?[displayUnit(spec(n)[field])]:[])
  const rating=c==='gpu'?gpuRatings[n]:processorRatings[c]?.[n]
  if(rating)metadata.unshift(ratingText(rating))
  return `<article class="catalog-item"><a href="#${c}/${encode(n)}" title="${esc(n)}">${itemIcon(c,n)}<span>${esc(title)}<small>${metadata.filter(Boolean).map(esc).join(' · ')}</small></span>${icon('arrow')}</a>
  ${c==='game'?'':`<button data-catalog-compare="${esc(n)}" data-category="${c}" aria-label="Сравнить ${esc(title)}" title="Сравнить">${icon('swap')}</button>`}</article>`
 }).join('')||'<p>Ничего не найдено</p>'
 $('.catalog').insertAdjacentHTML('beforeend',batch)
 if(items.length>shown){
  $('.catalog').insertAdjacentHTML('beforeend',`<button class="more" id="catalog-more">Показать ещё · ${shown} из ${items.length}</button>`)
  $('#catalog-more').onclick=event=>{event.currentTarget.remove();appendItems(shown)}
 }
 }
 const reset=update
 $('.catalogSearch').oninput=reset
 sort.onchange=reset
 if(vendor)vendor.onchange=reset
 if(gpuType)gpuType.onchange=reset
 update()
}
function comparisonSummary(models,specs){
 if(models.length<2)return ''
 const rows=[]
 function scale(label,values,unit){
  if(!values.every(number=>Number.isFinite(number)&&number>0))return
  const max=Math.max(...values)
  rows.push(`<div class="summary-metric"><strong>${esc(label)}</strong>${models.map((model,i)=>`
   <div class="summary-bar model-${i}"><span title="${esc(model)}">${esc(shortName(type,model))}</span>
   <div class="track"><div style="width:${100*values[i]/max}%"></div></div>
   <b>${values[i].toLocaleString('ru',{maximumFractionDigits:1})} ${unit}</b></div>`).join('')}</div>`)
 }
 if(type==='smartphone')return phonePanel(models,specs,scale,rows)
 const fields={gpu:['TDP','Шейдерные блоки'],cpu:['Ядра','Потоки','TDP'],soc:['Ядра','Техпроцесс']}
 for(const field of fields[type]){
  const values=specs.map(s=>s[field]?.match(/^(\d+(?:[.,]\d+)?)\s*([a-zA-Z]*)$/))
  if(values.every(v=>v&&v[2]===values[0][2]))scale(field,values.map(v=>Number(v[1].replace(',','.'))),esc(values[0][2]))
 }
 return rows.length?`<div class="summary-panel">${rows.slice(0,2).join('')}</div>`:''
}
const isEstimate=s=>s.estimated??(s.test!=='Time Spy')
function ratingText(score){
 if(!score)return 'Нет данных'
 const unit=({one:'балл',few:'балла',many:'баллов'})[new Intl.PluralRules('ru').select(score.points)]
 return (isEstimate(score)?'≈ ':'')+score.points.toLocaleString('ru')+' '+unit
}
function pricePanel(models,estimated){
 return `<details class="value-panel"><summary>Цена и производительность</summary>
 <p>Введите цены в рублях из выбранных магазинов. ${estimated?'В рейтинге есть расчётные баллы — результат приблизительный.':'Расчёт по баллам рейтинга.'}</p>
 <div class="value-grid">${models.map((model,i)=>`<label>${esc(shortName(type,model))}<input data-price="${i}" type="number" inputmode="decimal" min="1" step="any" placeholder="Цена, ₽" aria-label="Цена ${esc(shortName(type,model))}, ₽"></label>`).join('')}</div>
 <div class="value-result" aria-live="polite">Укажите обе цены для расчёта баллов на 1 000 ₽.</div></details>`
}
function priceValues(scores,prices){
 if(!prices.every(n=>Number.isFinite(n)&&n>0))return null
 const values=scores.map((s,i)=>s.points/prices[i]*1000)
 return values.every(Number.isFinite)?values:null
}
function attachPrice(models){
 const panel=$('.value-panel')
 if(!panel)return
 const scores=models.map(n=>type==='gpu'?gpuRatings[n]:processorRatings[type]?.[n])
 const inputs=[...panel.querySelectorAll('[data-price]')]
 const output=panel.querySelector('.value-result')
 panel.addEventListener('input',()=>{
  const prices=inputs.map(i=>i.valueAsNumber)
  if(!prices.every(n=>Number.isFinite(n)&&n>0)){output.textContent='Укажите обе положительные цены для расчёта.';return}
  const values=priceValues(scores,prices)
  if(!values){output.textContent='Проверьте введённые цены.';return}
  const fmt=n=>n.toLocaleString('ru-RU',{maximumFractionDigits:2})
  const winner=values[0]>values[1]?0:1
  output.textContent=models.map((n,i)=>shortName(type,n)+': '+fmt(values[i])+' балл. / 1 000 ₽').join(' · ')+(Math.abs(values[0]-values[1])<.00001?' · Одинаковая выгода':' · Выгоднее: '+shortName(type,models[winner])+' по этому тесту')
 })
}
function ratingSummary(models,specs){
 const gpu=type==='gpu'
 const scores=models.map(n=>gpu?gpuRatings[n]:processorRatings[type][n])
 const scale=gpu?'3DMark Time Spy Graphics':'Geekbench 6 · все ядра'
 const max=Math.max(...scores.map(s=>s?.points??0))
 const comparable=scores.every(s=>Number.isFinite(s?.points)&&s.points>0)
 const estimated=scores.some(s=>s&&isEstimate(s))
 const peak=gpu?models.map(n=>{
  const m=parts.gpu[n].FP32?.match(/^([\d.,]+) ([MGT])FLOPS$/i)
  return m?Number(m[1].replaceAll(',',''))*({M:0.001,G:1,T:1000})[m[2].toUpperCase()]:0
 }):[]
 const fallback=gpu&&!comparable&&peak.every(Boolean)?`<p>Теоретическая производительность FP32 в порядке моделей · ${peak.map(v=>v.toLocaleString('ru')).join(' и ')} GFLOPS</p>`:''
 const rows=models.map((n,i)=>{
  const score=scores[i]
  const percent=comparable?100*score.points/max:0
  return `<div class="summary-bar model-${i}"><span>${esc(shortName(type,n))}</span>
   <div class="track"><div style="width:${percent}%"></div></div>
   ${score?`<a href="${esc(score.url)}" target="_blank" rel="noopener">${ratingText(score)}${comparable?` <small>(${percent.toLocaleString('ru',{maximumFractionDigits:1})}%)</small>`:''}</a>`:'<b>Нет данных</b>'}</div>`
 }).join('')
 const info=scores.map((s,i)=>s?`<p>${esc(shortName(type,models[i]))} · <a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.test==='Time Spy'?'Time Spy Graphics':s.test)} · ${s.value.toLocaleString('ru')} ↗</a></p>`:'').join('')
 return `<div class="summary-panel gpu-summary">
  <strong>Общий рейтинг быстродействия</strong><div>${rows}</div>
  <small>Шкала ${scale}${estimated?' · ≈ расчёт по другим тестам':''}${comparable?' · 100% у лидера пары':' · Недостаточно данных для сравнения'}</small>
  ${comparable?pricePanel(models,estimated):''}
  ${fallback}<details><summary>Как рассчитаны баллы</summary>${info}
  ${gpu?`<p>Основной результат — округлённый балл графического теста Time Spy по данным Notebookcheck. При его отсутствии используем один доступный результат Steel Nomad, Fire Strike, 3DMark 11, G3D Mark, Chaynikam.info или Cloud Gate.</p>`:`<p>Используем округлённую медиану многоядерного теста Geekbench 6 из Notebookcheck. Для SoC учитываем только процессорные ядра. При отсутствии замера пересчитываем доступный результат из других версий Geekbench, Cinebench, CPU Mark или архива Chaynikam.info.</p>`}
  <p>Для пересчёта берём модели с обоими результатами, группируем по близким баллам и интерполируем между медианами групп. Оценка приблизительная. Игровые FPS и теоретическая мощность FP32 в рейтинг не входят.</p></details>
  ${hardwareSections[type]?hardwareBars(models,specs):''}
 </div>`
}
const specSections={
 'Источники':/^(источник|проверено по)/i,
 'Экран':/экран|диспле|разрешение|яркость|ppi|display|panel|refresh/i,
 'Процессор и графика':/^(soc|igpu|tdp|cpu|gpu)$|geekbench|архитектур|ядр|поток|техпроцесс|частот|сокет|шейдер|directx|vulkan/i,
 'Память':/памят|озу|кэш|memory|storage|cache/i,
 'Камеры':/камер|видеосъ|camera|selfie|megapixel/i,
 'Питание':/ёмкость|аккумулятор|заряд|battery|charging/i,
 'Корпус и размеры':/вес|габариты|размер|корпуса|материал|разъём|защит|weight|dimension/i
}
const phoneSpecSections={
 'Общие сведения':['Дата выхода','Производитель'],
 'Экран':['Размер экрана','Тип дисплея','Частота обновления экрана','Разрешение экрана'],
 'Производительность':['SoC','GPU','Ядра CPU','Geekbench 6 · одно ядро','Geekbench 6 · все ядра'],
 'Память':['Встроенная память','Тип встроенной памяти','ОЗУ','Тип ОЗУ','Наличие слота для карт памяти'],
 'Камеры':['Основная камера','Сверхширокоугольная камера','Перископическая камера','Телекамера','Фронтальная камера'],
 'Аккумулятор и зарядка':['Ёмкость','Тип аккумулятора','Проводная зарядка','Беспроводная зарядка'],
 'Корпус и размеры':['Габариты','Вес','Защита'],
 'Связь и передача данных':['Wi-Fi','Bluetooth','USB'],
 'Программное обеспечение':['ОС при выпуске','ОС','Последняя подтверждённая ОС']
}
const phoneSpecAliases={
 'Производитель':'Разработчик',
 'Размер экрана':'Экран',
 'Разрешение экрана':'Разрешение',
 'Ёмкость':'Аккумулятор',
 'Наличие слота для карт памяти':'Карта памяти'
}
function phoneSpecValue(spec,key){
 const value=spec[key]||spec[phoneSpecAliases[key]]
 if(key==='Ёмкость')return value?.replace(/mAh|мА[·⋅]?ч/gi,'mA·h')
 if(key==='Размер экрана'&&/^\d+[.,]?\d*$/.test(value))return value+' ″'
 if(key==='Наличие слота для карт памяти'){
  if(value)return value
  if(/карта памяти|microSD/i.test(spec.Слоты))return spec.Слоты.split(',').find(part=>/карта памяти|microSD/i.test(part))?.trim()
 }
 if(key==='Телекамера'&&value&&spec['Перископическая камера']){
  const zoom=text=>text.match(/\d+(?:[.,]\d+)?×/)?.[0]
  if(zoom(value)&&zoom(value)===zoom(spec['Перископическая камера']))return undefined
 }
 if(key==='Основная камера'&&value&&spec['Сенсор основной камеры']&&!value.includes(spec['Сенсор основной камеры'])){
  const [resolution,...other]=value.split(' · ')
  return [resolution,spec['Сенсор основной камеры'],...other].join(' · ')
 }
 return value
}
function displayUnit(value){
 if(typeof value!=='string')return value
 return value.replace(/^(\d+(?:[.,]\d+)?)\s*(GB|MB|KB|TB|W|nm|GHz|MHz|mAh|mA·h|g|bit)$/i,(_,n,u)=>n.replace('.',',')+' '+({gb:'ГБ',mb:'МБ',kb:'КБ',tb:'ТБ',w:'Вт',nm:'нм',ghz:'ГГц',mhz:'МГц',mah:'мА·ч','ma·h':'мА·ч',g:'г',bit:'бит'})[u.toLowerCase()])
}
function displaySpec(key,value){
 if(!/^(Дата|Год) выхода$/.test(key)||!/^\d{4}-\d{2}-\d{2}$/.test(value))return displayUnit(value)
 const [year,month,day]=value.split('-').map(Number)
 const months=['Января','Февраля','Марта','Апреля','Мая','Июня','Июля','Августа','Сентября','Октября','Ноября','Декабря']
 return months[month-1]&&day>=1&&day<=31?`${day} ${months[month-1]} ${year} г.`:value
}
function gpuReleaseDate(value){
 const english=value?.match(/^([a-z]{3})[a-z]*\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{4})$/i)
 if(!english)return /^\d{4}$/.test(value)?value+' г.':value
 const month=['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'].indexOf(english[1].toLowerCase())+1
 return month?[english[3],String(month).padStart(2,'0'),english[2].padStart(2,'0')].join('-'):value
}
const explanations={
 FPS:'Frames Per Second — среднее число кадров в секунду. Сравнивайте результаты при одинаковых разрешении и настройках графики.',
 SLI:'Scalable Link Interface и CrossFireX — технологии совместной работы нескольких видеокарт NVIDIA и AMD соответственно.',
 'Тип памяти':'GDDR — видеопамять для графических процессоров. HBM — память с высокой пропускной способностью. DDR и LPDDR — виды оперативной памяти.',
 'Шина памяти':'Ширина канала между процессором и памятью в битах. Пропускная способность также зависит от скорости передачи данных.',
 'Пропускная способность':'Объём данных, который можно передать за секунду. GB/s — гигабайты в секунду.',
 HDCP:'High-bandwidth Digital Content Protection — защита цифрового видео и звука при передаче, например по HDMI или DisplayPort.',
 EU:'Execution Unit — исполнительный блок графического процессора Intel. Выполняет инструкции шейдеров.',
 ROP:'Render Output Unit — блок, который обрабатывает и записывает итоговые значения пикселей.',
 TMU:'Texture Mapping Unit — блок выборки и фильтрации текстур.',
 TDP:'Thermal Design Power — ориентир для подбора охлаждения в ваттах. Фактическое потребление зависит от нагрузки.',
 CUDA:'Compute Unified Device Architecture — платформа параллельных вычислений NVIDIA. Здесь указана вычислительная совместимость GPU.',
 RT:'Ray Tracing — аппаратное ускорение трассировки лучей для расчёта освещения, теней и отражений.',
 XMX:'Xe Matrix Extensions — блоки Intel для матричных вычислений, в том числе для ИИ.',
 FP:'Floating Point — вычисления с плавающей точкой. Число после FP указывает разрядность. FLOPS — число операций в секунду.',
 L:'Level — уровень кэш-памяти. L1 ближе всего к вычислительным ядрам, L2 и L3 обычно вместительнее.',
 CPU:'Central Processing Unit — центральный процессор, выполняющий инструкции программ.',
 GPU:'Graphics Processing Unit — графический процессор, отвечающий за отрисовку и параллельные вычисления.',
 iGPU:'Integrated Graphics Processing Unit — графический процессор, встроенный в основной чип.',
 SoC:'System on a Chip — система на одном кристалле, объединяющая процессор, графику и другие модули.',
 PCIe:'Peripheral Component Interconnect Express — интерфейс подключения устройств. Число после × обозначает количество линий.',
 ECC:'Error-Correcting Code — механизм обнаружения и исправления ошибок в памяти.',
 NVENC:'NVIDIA Encoder — аппаратный блок кодирования видео.',
 NVDEC:'NVIDIA Decoder — аппаратный блок декодирования видео.',
 API:'Application Programming Interface — набор команд для взаимодействия программ с платформой.',
 LLVM:'Название проекта компиляторов. Код GPU в LLVM определяет целевую архитектуру для генерации машинных инструкций.',
 БП:'Блок питания. Здесь указана рекомендуемая мощность для всей системы.',
 ИИ:'Искусственный интеллект. Ускорители ИИ выполняют операции, применяемые в нейронных сетях.',
 ОЗУ:'Оперативное запоминающее устройство — рабочая память для выполняемых программ.',
 'Pixel Rate':'Скорость заполнения пикселей. GPixel/s — миллиарды пикселей в секунду.',
 'Texture Rate':'Скорость обработки текстур. GTexel/s — миллиарды элементов текстуры в секунду.'
}
function specLabel(key){
 const title=type==='gpu'&&key==='Частота памяти'?'Частота видеопамяти':key
 if(type==='smartphone')return esc(title)
 const token=title.match(/FPS|SLI|Тип памяти|Шина памяти|Пропускная способность|FP(?:16|32|64)|L[123]|ROPs?|TMUs?|iGPU|PCIe|HDCP|CUDA|TDP|XMX|NVENC|NVDEC|ECC|LLVM|GPU|CPU|SoC|API|EU|RT|БП|ИИ|ОЗУ|Pixel Rate|Texture Rate/)?.[0]
 if(!token)return esc(title)
 const hint=explanations[token.replace(/s$/,'').replace(/\d+$/,'')]
 return hint?`<button type="button" class="term" data-hint="${esc(hint)}" aria-label="${esc(title)}. Показать пояснение" title="${esc(hint)}">${esc(title)} <span aria-hidden="true">?</span></button>`:esc(title)
}
function attachNotes(){
 const note=document.createElement('aside')
 note.className='term-note'
 note.hidden=true
 note.id='term-note'
 main.append(note)
 let active
 function hide(){
  active?.removeAttribute('aria-describedby')
  active?.setAttribute('aria-expanded','false')
  active=null
  note.hidden=true
 }
 const controller=new AbortController()
 const opts={signal:controller.signal}
 document.addEventListener('click',e=>{
  const button=e.target.closest('.term')
  if(!button||button===active){hide();return}
  hide()
  active=button
  button.setAttribute('aria-expanded','true')
  button.setAttribute('aria-describedby',note.id)
  note.textContent=button.dataset.hint
  note.hidden=false
  const b=button.getBoundingClientRect()
  note.style.left=Math.max(10,Math.min(innerWidth-note.offsetWidth-10,b.left))+'px'
  note.style.top=Math.max(8,b.bottom+note.offsetHeight+12>innerHeight?b.top-note.offsetHeight-8:b.bottom+8)+'px'
 },opts)
 document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()},opts)
 window.addEventListener('scroll',hide,{...opts,capture:true})
 window.addEventListener('resize',hide,opts)
 window.addEventListener('hashchange',()=>controller.abort(),{once:true})
}
function details(models){
 const specs=models.map(n=>{
  const spec=parts[type][n]
  const normalized=hardwareSections[type]?hardwareSpec(type,spec):spec
  if(type==='gpu'&&n==='GeForce RTX 4090 24GB'&&normalized['Дата выхода']==='2022-09-20'){
   normalized['Дата выхода']='2022-10-12'
   normalized['Дата анонса']='2022-09-20'
   normalized['Источник даты выхода']='https://www.nvidia.com/en-gb/geforce/news/geforce-rtx-4090-out-now/'
  }
  return normalized
 })

 const sharedGeekbench7=specs.length===2&&specs.every(spec=>['одно ядро','все ядра'].every(mode=>Number(spec['Geekbench 7 · '+mode])>0))
 const keys=[...new Set(specs.flatMap(Object.keys))].filter(key=>
  ![...hiddenPhoneFields,'Модель смартфона','Название Xiaomi','Название Samsung','Название Huawei','Процессор в Geekbench 7'].includes(key)&&(sharedGeekbench7||!key.includes('Geekbench 7')))
 const properties=type==='soc'?keys.filter(k=>!/^\d+ .+ GHz /.test(k)):type==='gpu'?keys.filter(key=>!specs.some(spec=>/^\s*[\d.,\s]+\(\s*[\d.,]+\s*%\s*\)\s*$/.test(spec[key]))):keys
 const groups=type==='smartphone'
  ? {...phoneSpecSections,'Источники':properties.filter(key=>specSections.Источники.test(key))}
  : hardwareSections[type]?hardwareGroups(type,properties):properties.reduce((result,key)=>{
   const group=Object.entries(specSections).find(([,pattern])=>pattern.test(key))?.[0]??'Общие сведения'
   ;(result[group]??=[]).push(key)
   return result
  },{})
 const row=(key,values)=>`<tr class="spec-row${values.length===2&&(type==='smartphone'||values.every(Boolean))&&values[0]===values[1]?' same-spec':''}"><th scope="row">${specLabel(key)}</th>${values.map(v=>'<td>'+(/^https?:\/\//.test(v)?`<a href="${esc(v)}" target="_blank" rel="noopener">Открыть источник ↗</a>`:esc(displaySpec(key,v)??'—'))+'</td>').join('')}</tr>`
 const sections=(type!=='soc'?Object.keys(groups):['Общие сведения',...Object.keys(specSections).slice(1),'Связь и передача данных','Программное обеспечение','Технологии','Источники']).filter(group=>groups[group]?.length)
 const table=`<table class="spec-grid"><thead><tr><th scope="col">Параметр</th>${models.map(n=>`<th scope="col" title="${esc(n)}">${devicePhoto(type,n)}${esc(shortName(type,n))}</th>`).join('')}</tr></thead>
 ${sections.map((group,index)=>
  `<tbody id="group-${index}"><tr class="spec-group"><th colspan="${models.length+1}" scope="rowgroup">${esc(group)}</th></tr>
  ${groups[group].map(key=>row(key,specs.map(spec=>type==='smartphone'?phoneSpecValue(spec,key):spec[key]))).join('')}</tbody>`).join('')}</table>`
 const priority=t=>t.base?-3:t.estimate?-2:t.predictions?1-Object.keys(t.predictions).length:t.direct?3:2
 const tests=type==='gpu'?Object.keys(games).sort().flatMap(name=>Object.values(games[name].presets)
  .map(test=>extendTest(games[name],test,models))
  .filter(test=>models.some(n=>Object.hasOwn(test.results,n))).map(test=>({name,test}))).sort((a,b)=>priority(b.test)-priority(a.test)):[]
 const vendorColors = type === 'smartphone' ? smartphoneColors() : type === 'soc' ? socVendorColors : gpuVendorColors
 const vendors = models.map(name=>{
  if(type === 'smartphone') return phoneBrand(name,parts.smartphone[name])
  if(type === 'soc') return socVendor(name,parts.soc[name])
  if(type === 'gpu') return gpuVendor(name,parts.gpu[name]||{})
  if(type !== 'cpu') return ''
  const developer = parts.cpu[name]?.Разработчик?.trim().toLowerCase()
  if(developer === 'intel' || developer === 'amd') return developer
  return name.match(/^(Intel|AMD)\b/i)?.[0].toLowerCase() || ''
 })
 const sharedVendor = vendors.length === 2 && Object.hasOwn(vendorColors,vendors[0]) && vendors[0] === vendors[1]
 const palette = vendors.map((vendor,i)=>{
  const color = vendorColors[vendor]?.[sharedVendor ? i : 0]
  return color ? '--'+(i===0?'a':'b')+':'+color : ''
 }).filter(Boolean).concat(sharedVendor ? [
  '--gpu-second-tint:14%',
  '--gpu-first-bar:'+vendorColors[vendors[0]][2],
  '--gpu-second-bar:'+vendorColors[vendors[0]][3]
 ] : []).join(';')
 main.innerHTML=`<article class="comparison comparison-${type}" ${palette ? 'style="'+palette+'"' : ''}><div class="crumb"><a href="#home">Главная</a> / <a href="#${type}">${labels[type]}</a> / ${models.length===2?'Сравнение':'Характеристики'}</div>
 <div class="compare-intro" id="overview"><h1>${models.map(n=>esc(shortName(type,n))).join(' <em>vs</em> ')}</h1>
 <div class="compare-tools">
 ${models.length===2&&keys.length?'<button data-diff>'+icon('filter')+'Только различия</button>':''}
 <button data-copy>${icon('link')}Скопировать ссылку</button>
 <button data-save aria-pressed="${savedPages.some(item=>item.hash===location.hash)}">${savedPages.some(item=>item.hash===location.hash)?'★ В избранном':'☆ В избранное'}</button>
 </div>
 ${compareCards(models,specs)}
 ${models.some(model=>shortName(type,model)!==model)?`<details class="model-variants"><summary>Исходные названия моделей</summary><ul>${models.map(model=>'<li>'+esc(model)+'</li>').join('')}</ul></details>`:''}
 </div>
 <nav class="section-links" aria-label="Разделы сравнения"><strong>Сравнить по разделам</strong><button data-section="overview">${icon(type)}Обзор</button>${models.length===2?'<button data-section="performance">'+icon('chart')+(type==='smartphone'?'Аккумулятор':'Быстродействие')+'</button>':''}${type==='smartphone'&&models.length===2?'<button data-section="chips">Процессоры</button><button data-section="bodies">Размеры</button>':' '}${keys.length?'<button data-section="specs">Характеристики</button>':''}${sections.map((g,i)=>`<button class="sub-link" data-section="group-${i}">${esc(g)}</button>`).join('')}${tests.length?'<button data-section="game-fps">FPS в играх</button>':''}</nav>
 ${type!=='smartphone'&&models.length===2?ratingSummary(models,specs):comparisonSummary(models,specs)}
 ${keys.length?`<section id="specs"><div class="section-head"><h2>Характеристики</h2>${models.length===2?'<label><input id="differences" type="checkbox"> Только различия</label>':''}</div>
 ${table}</section>`:''}
 ${tests.length?`<section id="game-fps"><div class="section-head"><h2>${specLabel("FPS в играх")}</h2></div>
 <p>Полосы сравнивают модели в пределах одного пресета и источника. Проценты показываются только у прямых замеров с известным одинаковым CPU.</p>
 ${tests.some(x=>x.test.predictions)?fpsMethod:''}
 <div class="test-controls"><label class="shared-toggle" ${models.length===1?'hidden':''}><input id="shared-tests" type="checkbox" ${models.length===2?'checked':''}> Только общие результаты</label>
 ${models.length===2?'<label><input id="matched-cpu" type="checkbox"> Только замеры с одинаковым CPU</label>':''}
 <select class="select" id="test-type" aria-label="Источник результатов"><option value="">Все источники</option><option value="archive">Chaynikam.info</option><option value="direct">Открытые замеры</option><option value="forecast">Прогноз по рейтингу</option><option value="estimate">Прогнозы PCGameBenchmarks</option></select></div>
 <div class="game-settings">
 <label>Разрешение<select id="fps-size" class="select"></select></label>
 <label>Настройки графики<select id="fps-quality" class="select"></select></label>
 </div>
 <input id="game-filter" type="search" placeholder="Найти игру" aria-label="Найти игру">
 <div class="game-cards"></div></section>`:''}</article>`
 const panel=$('.summary-panel')
 if(panel)panel.id='performance'
 else document.querySelector('[data-section=performance]')?.remove()
 attachPrice(models)
 const differences=$('#differences')

 if(type!=='smartphone'&&($('#specs')||tests.length))attachNotes()
 if(differences)differences.onchange=()=>{
  $('#specs').classList.toggle('only-differences',differences.checked)
  for(const button of document.querySelectorAll('.sub-link'))button.hidden=!document.getElementById(button.dataset.section).getClientRects().length
 }
 if(tests.length){
  const search=$('#game-filter')
  const shared=$('#shared-tests'), matchedCpu=$('#matched-cpu')
  const sourceFilter=$('#test-type')
  const size=$('#fps-size'),qualityFilter=$('#fps-quality')
  const choices=new Map()
  function describe(preset){
   const [label,res]=preset.split('|')
   const displayQuality=qualityLabel(label)
   return {res,quality:displayQuality.toLowerCase(),displayQuality}
  }
  const extraModes=Object.keys(presetFactors).map(describe)
  const filters=tests.map(({name,test})=>({
   name,test,key:norm(name),...describe(test.preset),
   expandable:test.estimate&&isPresetBase(test)&&Object.values(games[name].presets).every(t=>t.estimate)
  }))
  const levels=['minimum','ultra low','very low','low','medium','high','very high','ultra','ultra high','maximum','extreme','atomic']
  function populate(select,entries,label){
   const current=select.value
   select.replaceChildren(new Option(label,''),...entries.map(([value,text])=>new Option(text,value)))
   if(entries.some(([value])=>value===current))select.value=current
  }
  let visible=24
  const renderGames=()=>{
   if(matchedCpu?.checked)sourceFilter.value='direct'
   const score=queryScore(search.value)
   const mode=sourceFilter.value
   const eligible=[]
   const expandable=[]
   for(const item of filters){
    if(search.value&&!score(item.key))continue
    const test=(mode==='direct'||matchedCpu?.checked)&&item.test.original?item.test.original:item.test
    if(matchedCpu?.checked&&!fpsComparability(test,models).matched)continue
    if(shared.checked&&!models.every(n=>Object.hasOwn(test.results,n)))continue
    if(mode==='direct'&&!models.some(n=>Object.hasOwn(test.results,n)))continue
    if(item.expandable&&(!mode||mode==='forecast'||mode==='estimate'))expandable.push(item)
    const source=test.estimate?'estimate':test.direct?'direct':'archive'
    if(!mode||(mode==='forecast'?test.predictions:mode===source)){
     eligible.push(test===item.test?item:{...item,test})
    }
   }
   // The same preset choices apply to every eligible estimate-only game.
   const modes=expandable.length?eligible.concat(extraModes):eligible
   const sizes=[...new Set(modes.map(x=>x.res))].sort((a,b)=>parseInt(a)-parseInt(b))
   populate(size,sizes.map(r=>[r,r.replace('x',' x ')]),'Все разрешения')
   const fitsSize=x=>!size.value||x.res===size.value
   const qualityNames=new Map(modes.filter(fitsSize).map(x=>[x.quality,x.displayQuality]))
   const qualities=[...qualityNames.keys()]
   const order=q=>levels.includes(q)?levels.indexOf(q):100
   qualities.sort((a,b)=>order(a)-order(b)||a.localeCompare(b,'ru'))
   populate(qualityFilter,qualities.map(q=>[q,qualityNames.get(q)]),'Все настройки')
   const fits=x=>fitsSize(x)&&(!qualityFilter.value||x.quality===qualityFilter.value)
   const grouped=new Map()
   for(const item of eligible){
    if(!fits(item))continue
    if(!grouped.has(item.name))grouped.set(item.name,{items:[]})
    grouped.get(item.name).items.push(item.test)
   }
   if(extraModes.some(fits)){
    for(const {name,test} of expandable){
     if(!grouped.has(name))grouped.set(name,{items:[]})
     grouped.get(name).anchor=test
    }
   }
   const matches=[...grouped].slice(0,visible).map(([name,{items,anchor}])=>{
    if(anchor){
     for(const variant of gamePresets(games[name])){
      if(variant.base&&fits(describe(variant.preset)))items.push(scalePreset(variant,models,gpuRatings,anchor))
     }
    }
    return [name,items]
   })
   const renderCard=([name,items],index)=>{
    const test=items.find(t=>t.preset===choices.get(name))??items[0]
    const {results,preset}=test
    const optionLabels=presetLabels(items,true)
    const [quality]=preset.split('|')
    const scale=Math.max(1,...models.map(model=>parseFloat(results[model])||0))
    const values=models.map(model=>/^\d+(?:\.\d+)?$/.test(results[model])?Number(results[model]):NaN)
    const comparison=fpsComparability(test,models)
    const delta=comparison.matched&&values.length===2&&values.every(v=>Number.isFinite(v)&&v>0)?(Math.max(...values)/Math.min(...values)-1)*100:0
    return `<article class="game-card"><div class="game-card-head"><a href="#game/${encode(name)}/${encode(preset)}">${esc(name)}</a></div>
    <select class="select game-preset" data-index="${index}" aria-label="Пресет для ${esc(name)}">${items.map((item,i)=>{
     const [q]=item.preset.split('|')
     return `<option value="${i}" title="${esc(q)}" ${item===test?'selected':''}>${esc(optionLabels[i])}</option>`
    }).join('')}</select>
    <div class="test-meta"><span title="${esc(quality)}">${esc(test.publisher||(test.estimate?'PCGameBenchmarks':test.direct?'Open GPU Benchmarks':'Chaynikam.info'))}</span> <a href="${esc(fpsSource(test))}" target="_blank" rel="noopener">${test.base?'Основа расчёта ↗':test.estimate?'Прогноз ↗':test.predictions?'База прогноза ↗':test.direct?'Замер':'Архив'}</a></div>
    ${models.map((model,i)=>`<div class="fps-model model-${i}"><span>${esc(shortName(type,model))}</span><strong>${test.predictions?.[model]?`≈ ${results[model]} FPS`:results[model]?(test.alternateSources?.[model]?.url?`<a href="${esc(test.alternateSources[model].url)}" target="_blank" rel="noopener">${esc(results[model])} FPS ↗</a>`:esc(results[model])+' FPS'):'Нет данных'}</strong>
     ${test.predictions?.[model]?`<small>Прогноз по рейтингу · ${test.base?'пересчёт из High 1920 x 1080':test.estimate?'по оценкам PCGameBenchmarks, низкая точность':'база из '+test.anchorCount+' карт'}</small>`:results[model]&&(test.alternateSources?.[model]?.note||test.cpu&&test.publisher!=='Notebookcheck')?`<small>${esc(test.alternateSources?.[model]?.note||test.cpu)}</small>`:''}<div class="track" aria-hidden="true"><div style="width:${100*(parseFloat(results[model])||0)/scale}%"></div></div></div>`).join('')}
     ${delta>=0.1?`<p class="fps-delta">${esc(shortName(type,models[values.indexOf(Math.max(...values))]))} · +${delta.toFixed(1)}%</p>`:''}${comparison.reason?`<small class="fps-context ${comparison.matched?'matched':'caution'}">${esc(comparison.reason)}</small>`:''}</article>`
   }
   const cards=$('.game-cards')
   cards.onchange=e=>{
    if(!e.target.matches('.game-preset'))return
    const index=Number(e.target.dataset.index)
    const [name,items]=matches[index]
    choices.set(name,items[Number(e.target.value)].preset)
    const article=e.target.closest('article')
    article.outerHTML=renderCard(matches[index],index)
    cards.querySelector('[data-index="'+index+'"]').focus({preventScroll:true})
   }
   cards.innerHTML=matches.map(renderCard).join('')||'<p>Подходящих результатов нет. Измените поиск или снимите фильтр общих результатов.</p>'
   if(grouped.size>visible){
    $('.game-cards').insertAdjacentHTML('beforeend','<button class="more" id="more-tests">Показать ещё</button>')
    $('#more-tests').onclick=()=>{visible+=24;renderGames()}
   }
  }
  const changeFilters=()=>{visible=24;renderGames()}
  search.oninput=shared.onchange=sourceFilter.onchange=size.onchange=qualityFilter.onchange=changeFilters
  if(matchedCpu)matchedCpu.onchange=changeFilters
  renderGames()
 }
}
const prepared=new Set()
async function prepareSection(key){
 if(prepared.has(key))return
 await requireSection(key)
 if(prepared.has(key))return
 if(key==='titles')names.game=Object.keys(localCatalog?games:gameTitles).sort()
 if(categories.includes(key))names[key]=Object.keys(parts[key])
 if(key==='gpu')prepareGpuLabels()
 prepared.add(key)
}
let navigationId=0
async function withSections(keys,render){
 const request=++navigationId
 const pending=keys.some(key=>!prepared.has(key))
 const indicator=originalLoading.cloneNode(true)
 indicator.classList.add('loading-notice')
 const timer=setTimeout(()=>{
  if(request===navigationId&&!document.getElementById('catalog-loading'))main.prepend(indicator)
 },180)
 try{
  if(pending){
   await Promise.all([...keys.map(prepareSection),...keys.filter(key=>categories.includes(key)).map(loadPictures)])
  }
  if(request!==navigationId)return
  render()
 }catch(error){
  if(request===navigationId){console.error(error);catalogError()}
 }finally{clearTimeout(timer);indicator.remove()}
}
function dependencies(category,details){
 if(category==='gpu')return details?['gpu','game']:['gpu']
 if(category==='smartphone'&&details)return ['smartphone','soc']
 if(category==='game')return details?['titles','gpu','game']:['titles']
 return [category]
}
function homeSections(category){
 return category==='gpu'?['gpu',game==='Cyberpunk 2077'?'featured':'game']:[category]
}
function route(){
 watchRankingMore(null)
 if(dialog.open)dialog.close()
 if(viewer.open)viewer.close()
 setMenu(false)
 let path
 try{path=location.hash.slice(1).split('/').map(decodeURIComponent)}
 catch{
  history.replaceState(null,'','#home')
  path=['home']
 }
 const [category,...namesInPath]=path
 const c=Object.hasOwn(labels,category)?category:'home'
 const keys=c==='gpu'&&namesInPath[0]==='boards'?['gpu']:c==='home'?homeSections(type):dependencies(c,!!namesInPath.length)
 $('#search').disabled=true
 main.setAttribute('aria-busy','true')
 const task=withSections(keys,()=>renderRoute(c,namesInPath))
 const id=navigationId
 task.finally(()=>{
  if(id===navigationId){
   $('#search').disabled=false
   main.removeAttribute('aria-busy')
  }
 })
}
function renderRoute(c,models){

 document.querySelector("header").dataset.section = Object.hasOwn(labels,c) ? c : 'home'
 if(c==='gpu'&&typeof gpuAliases!=='undefined')models.forEach((name,i)=>{
  if(Object.hasOwn(gpuAliases,name))models[i]=gpuAliases[name]
 })
 if(c==='smartphone')models.forEach((name,i)=>{
  const phone=parts.smartphone[name]
  models[i]=phone?.['Другая запись смартфона']||phone?.['Скрытая модификация Xiaomi']||phone?.['Скрытая модификация Samsung']||phone?.['Скрытая модификация Huawei']||name
 })
 $('nav').innerHTML=Object.entries({home:'Главная',...labels}).map(([k,v])=>`<a class="${(c||'home')===k?'current':''}" href="#${k}">${v}</a>`).join('')
 document.title=(models.length?models.join(' vs '):labels[c]||'Сравнение устройств')+' — Silicore'
 if(c==='gpu'&&models[0]==='boards')boardView(models.slice(1))
 else if(!Object.hasOwn(labels,c))home()
 else if(c==='game'&&Object.hasOwn(games,models[0])){
  game=models[0];selectedPreset=gamePresets(games[game]).some(test=>test.preset===models[1])?models[1]:games[game].preset
  resolution=selectedPreset.split('|')[1];filter='';limit=12;ascending=false
  main.innerHTML='<a class="back" href="#game">← Игры</a><div id="ranking"></div>'
  ranking()
 }
 else if(!models.length||models.some(n=>!names[c].includes(n))) {
  catalog(c)
  if(c==='gpu')main.querySelector('h2').insertAdjacentHTML('afterend',boardTabs(false))
 }
 else{
  type=c
  if(models.length>2||models[0]===models[1]){
   models=[...new Set(models)].slice(0,2)
   history.replaceState(null,'','#'+[c,...models].map(encode).join('/'))
  }
  pairs={[c]:models}
  details(models)
  if(c==='gpu')for(const model of models.filter(n=>boardModels.includes(n)))main.querySelector('.compare-tools').insertAdjacentHTML('beforeend','<a class="board-jump" href="#gpu/boards/'+encode(model)+'">Сравнить исполнения '+esc(shortName(c,model))+'</a>')
 }
 window.scrollTo(0,0)
}
main.onclick=e=>{
 if(main.hasAttribute('aria-busy'))return
 const b=e.target.closest('button')
 if(!b)return
 const a=b.dataset
 if(a.zoom)return showPhoto(a.zoom)
 if('save' in a){
  const hash=location.hash
  const index=savedPages.findIndex(item=>item.hash===hash)
  if(index>=0)savedPages.splice(index,1)
  else savedPages.push({hash,title:main.querySelector('h1')?.textContent||'Сравнение'})
  persistSaved()
  const exists=index<0
  b.textContent=exists?'★ В избранном':'☆ В избранное'
  b.setAttribute('aria-pressed',String(exists))
  return
 }
 if('diff' in a){
  const check=$('#differences')
  if(!check.checked)check.click()
  $('#specs').scrollIntoView()
  return
 }
 if('copy' in a){
  navigator.clipboard?.writeText(location.href).then(()=>{
   const text=b.innerHTML
   b.textContent='Ссылка скопирована'
   setTimeout(()=>b.innerHTML=text,1800)
  },()=>window.prompt('Скопируйте ссылку',location.href))
  if(!navigator.clipboard)window.prompt('Скопируйте ссылку',location.href)
  return
 }
 if(a.catalogCompare)pick('Сравнить с…',a.category,({n})=>go(a.category,a.catalogCompare,n),a.catalogCompare)
 if(a.body!==undefined){
  document.querySelectorAll('.body-view').forEach((view,i)=>view.toggleAttribute('hidden',i!==Number(a.body)))
  document.querySelectorAll('[data-body]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn===b)))
 }
 if(a.section){
  const rail=b.parentElement
  if(rail.scrollWidth>rail.clientWidth)rail.scrollLeft+=b.getBoundingClientRect().left-rail.getBoundingClientRect().left-12
  document.getElementById(a.section)?.scrollIntoView()
  for(const link of document.querySelectorAll('[data-section]'))link.classList.toggle('selected',link===b)
 }
 const refresh=()=>{
  if($('.hero'))home()
  else go(type,...pairs[type])
 }
 if(a.type)withSections(homeSections(a.type),()=>{type=a.type;home()})
 if('slot' in a)pick(labels[type],type,({n})=>{pairs[type][a.slot]=n;refresh()},pairs[type][1-a.slot])
 if('swap' in a){pairs[type].reverse();refresh()}
 if('compare' in a&&pairs[type].every(Boolean))go(type,...pairs[type])
 if('game' in a)withSections(['titles','game'],()=>pick('Выберите игру','game',({n})=>{
  if(!$('.hero'))return go('game',n)
  game=n;selectedPreset='';resolution=games[n].preset.split('|')[1];limit=12;filter='';ascending=false;ranking()
 }))
 if('sort' in a){ascending=!ascending;ranking()}
 if(a.add||'other' in a){
  const first=a.add||decodeURIComponent(location.hash.split('/')[1])
  const c=a.add?'gpu':type
  pick('Сравнить с…',c,({n})=>go(c,first,n),first)
 }
}
let savedPages=[]
try{
 const parsed=JSON.parse(localStorage.getItem('silicore.saved.v1')||'[]')
 if(Array.isArray(parsed))savedPages=parsed.filter(item=>item&&typeof item.title==='string'&&typeof item.hash==='string'&&/^#(?:gpu|cpu|smartphone|soc)\//.test(item.hash))
}catch{}
function persistSaved(){
 try{localStorage.setItem('silicore.saved.v1',JSON.stringify(savedPages))}catch{}
 const picked=savedPages.some(item=>item.hash===location.hash)
 const button=main.querySelector('[data-save]')
 if(button){button.textContent=picked?'★ В избранном':'☆ В избранное';button.setAttribute('aria-pressed',String(picked))}
}
const savedDialog=$('#saved-dialog')
function renderSaved(){
 const items=$('#saved-items')
 items.innerHTML=savedPages.map((item,i)=>`<div class="saved-entry"><a href="${esc(item.hash)}">${esc(item.title)}</a><button type="button" data-remove="${i}" aria-label="Удалить ${esc(item.title)}">×</button></div>`).join('')||'<p>Сохранённые устройства и сравнения появятся здесь.</p>'
}
$('#saved').onclick=()=>{renderSaved();savedDialog.showModal()}
$('#saved-close').onclick=()=>savedDialog.close()
$('#saved-items').onclick=e=>{
 const b=e.target.closest('[data-remove]')
 if(b){savedPages.splice(Number(b.dataset.remove),1);persistSaved();renderSaved()}
 else if(e.target.closest('a'))savedDialog.close()
}
window.onhashchange=()=>{if(savedDialog.open)savedDialog.close();route()}
route()
