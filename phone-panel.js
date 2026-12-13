function phonePanel(models,specs,scale,rows){
 const titles=models.map(n=>esc(shortName('smartphone',n)))
 const duo=render=>'<div class="phone-duo">'+specs.map((s,i)=>`<div class="handset handset-${i}"><strong>${titles[i]}</strong>${render(s,i)}</div>`).join('')+'</div>'
 const mah=specs.map(s=>Number(s.Аккумулятор?.match(/^(\d+)\s*mAh$/i)?.[1]))
 const fmt=n=>n.toLocaleString('ru',{maximumFractionDigits:2})
 scale('Ёмкость аккумулятора',mah,'мА·ч')
 const battery=rows.pop()||'<strong>Ёмкость аккумулятора</strong>'+duo((s,i)=>mah[i]?fmt(mah[i])+' мА·ч':'Нет данных')
 const chips=duo(s=>{
  const chip=parts.soc[s.SoC]
  const info=[s['Ядра CPU']?'Ядра CPU · '+s['Ядра CPU']:chip?.Ядра?'Ядер · '+chip.Ядра:chip?.Архитектура||s.CPU,s.GPU||chip?.iGPU].filter(Boolean)
  return `<b>${esc(s.SoC||s.CPU||'Нет данных')}</b><small>${info.map(esc).join('<br>')}</small>`
 })
 const versions=[6,7,5,4]
 const version=versions.find(v=>specs.every(s=>s['Источник Geekbench '+v]))
 let benchmarks='<small>Для этой пары нет результатов одной версии Geekbench.</small>'
 if(version){
  const title='Geekbench '+version
  for(const key of ['одно ядро','все ядра']){
   const label=title+' · '+key
   scale(label,specs.map(s=>Number(s[label])),'баллов')
  }
  const sources=[...new Set(specs.map(s=>s['Источник '+title]))]
  benchmarks=rows.join('')+sources.map((url,i)=>
   `<a href="${esc(url)}" target="_blank" rel="noopener">${sources.length===1?'Источник '+title:titles[i]+' · '+title} ↗</a>`).join('')
  if(version<=5)benchmarks+='<small>Отдельные прогоны из базы Geekbench.</small>'
 }else if(specs.some(s=>versions.some(v=>s['Источник Geekbench '+v]))){
  benchmarks+=duo(s=>{
   const available=versions.find(v=>s['Источник Geekbench '+v])
   if(!available)return 'Нет результатов'
   const title='Geekbench '+available
   return `<b>${title}</b><small>Одно ядро · ${fmt(Number(s[title+' · одно ядро']))}<br>Все ядра · ${fmt(Number(s[title+' · все ядра']))}</small>
   <a href="${esc(s['Источник '+title])}" target="_blank" rel="noopener">Источник ↗</a>`
  })
 }
 const bodies=specs.map(s=>s.Габариты?.match(/[\d.]+/g)?.map(Number))
 function sizes(){
  if(!bodies.every(d=>d?.length===3&&d.every(v=>v>0)))return duo((s,i)=>bodies[i]?bodies[i].map(fmt).join(' × ')+' мм':'Нет данных о габаритах')
  const h=Math.max(...bodies.map(b=>b[0]))
  const modes=['Рядом','Наложение','Сбоку']
  const pictures=modes.map((label,mode)=>{
   const side=mode===2,over=mode===1
   const gap=h*.14
   const width=bodies[0][1]+bodies[1][1]+gap
   return `<svg class="body-view" ${mode?'hidden':''} viewBox="-3 -3 ${width+6} ${h+6}" role="img" aria-label="Сравнение корпусов · ${label}">
    <path d="M-3 ${h} H${width+3}" stroke="#b6cbde" stroke-width=".6"/>
    ${bodies.map(([height,w,t],i)=>{
     const x=side?width/2+(i?gap:-gap-t):over?(width-w)/2:i?width-w:0
     const model=models[i]
     const angular=/Galaxy (?:S2[234] Ultra|Note(?:20 Ultra|10\+?))\b/i.test(model)
     const modernIphone=/iPhone (?:X[RS]?|1[1-8]e?|Air)\b/i.test(model)
     const pill=/iPhone (?:14 Pro|1[5-8]|Air)\b/i.test(model)
     let r=Math.min(w*.11,9)
     if(angular)r=2
     if(/Galaxy S25 Ultra/i.test(model))r=5
     if(/iPhone (?:6s?|7|8|SE)\b/i.test(model))r=10
     if(modernIphone)r=Math.min(w*.19,15)
     if(side)r=Math.min(t/2,1.6)
     const color=i?'var(--gpu-second-bar,var(--b,#62d1ff))':'var(--gpu-first-bar,var(--a,#b2ed59))'
     return `<g transform="translate(${x} ${h-height})">
      <rect width="${side?t:w}" height="${height}" rx="${r}" fill="${over?color:'#101e2b'}" fill-opacity="${over?.1:1}" stroke="color-mix(in srgb,${color} 68%,white)" stroke-width="1" ${over&&i?'stroke-dasharray="3 1"':''}/>
      ${side||over?'':`<rect x="1.6" y="1.6" width="${w-3.2}" height="${height-3.2}" rx="${Math.max(1,r-1.6)}" fill="url(#wall${i})"/>
      ${pill?`<rect x="${w/2-10}" y="3.2" width="20" height="5.6" rx="3" fill="#0c1521"/>`:modernIphone?`<rect x="${w/2-11}" y="1.6" width="22" height="5" rx="2.5" fill="#0c1521"/>`:/Galaxy S2[2-6]/.test(model)?`<circle cx="${w/2}" cy="5" r="1.65" fill="#0c1521"/>`:''}
      <text x="${w/2}" y="${height/2}" text-anchor="middle" fill="white" font-size="${Math.min(7,w/7)}" font-weight="600">${fmt(height)}</text>
      <text x="${w/2}" y="${height-10}" text-anchor="middle" fill="white" font-size="${Math.min(6,w/8)}">↔ ${fmt(w)}</text>`}
     </g>`
    }).join('')}
   </svg>`
  }).join('')
  const delta=['Высота','Ширина','Толщина'].map((l,i)=>l+' · '+fmt(Math.abs(bodies[0][i]-bodies[1][i]))+' мм')
  return `<div class="body-modes">${modes.map((m,i)=>`<button data-body="${i}" aria-pressed="${!i}">${m}</button>`).join('')}</div>
  <div class="body-stage"><svg width="0" height="0" aria-hidden="true" style="position:absolute"><defs>${['var(--gpu-first-bar,var(--a,#7fae35))','var(--gpu-second-bar,var(--b,#299ed4))'].map((c,i)=>`<linearGradient id="wall${i}" x2=".85" y2="1"><stop stop-color="${c}"/><stop offset=".48" stop-color="#173149"/><stop offset=".5" stop-color="#101f33"/><stop offset="1" stop-color="${c}"/></linearGradient>`).join('')}</defs></svg>${pictures}</div>
  ${duo((s,i)=>bodies[i].map(fmt).join(' × ')+' мм')}
  <small>Разница в размерах</small><div class="body-delta">${delta.map(t=>'<span>'+t+'</span>').join('')}</div>
  <small>Высота × ширина × толщина. Масштаб общий для обеих моделей. Форма углов и рамки показаны условно.</small>`
 }
 return `<div class="summary-panel phones-panel"><div class="phone-stats">
 <div>${battery}<small>Ёмкость не определяет время работы.${specs.some(s=>s['Минимальная ёмкость'])?' Для Samsung указана типичная ёмкость.':''}</small></div>
 <div id="chips"><strong>Процессоры</strong>${chips}${benchmarks}</div></div>
 <div id="bodies"><strong>Размеры корпуса</strong>${sizes()}</div></div>`
}


