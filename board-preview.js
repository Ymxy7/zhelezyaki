const furmark='iXBT · FurMark · микрофон в 50 см'
const gaming='NoobFeed · игры · в помещении около 22 °C'
const boardTests={
 'G5070-12V2C':{method:gaming,gpuTemp:'≈ 70 °C',noise:'≈ на 2 дБ громче ASUS Prime RTX 5070 OC в Performance',url:'https://www.noobfeed.com/hardware/rtx5070-two-fan-vs-three-fan-comparion'},
 'G5070-12GTC':{method:furmark,gpuTemp:'68 °C',memoryTemp:'92 °C',noise:'25,7 дБА',url:'https://www.ixbt.com/3dv/msi-geforce-rtx-5070-12g-gaming-trio-oc-review.html'},
 'G507T-16V3C':{method:'GPUreport · 3DMark Steel Nomad · 4K, 20 мин',gpuTemp:'66 °C',memoryTemp:'66 °C',noise:'≈ 45 дБА · расчёт по оборотам вентиляторов',url:'https://www.gpureport.cz/recenze/542/msi-rtx-5070-ti-16g-ventus-3x-oc-testy-provoznich-vlastnosti.aspx?article=542&page=4'},
 'G507T-16GTC':{method:furmark,mode:'Gaming',gpuTemp:'69 °C',memoryTemp:'66 °C',noise:'25,4 дБА',quiet:'Silent',quietTemp:'70 °C',quietNoise:'23,6 дБА',url:'https://www.ixbt.com/3dv/msi-geforce-rtx-5070-ti-gaming-trio-oc-review.html'},
 'PRIME-RTX5070-O12G':{method:gaming,mode:'Performance',gpuTemp:'≈ 63 °C',noise:'≈ 39–40 дБ',quiet:'Quiet',quietTemp:'≈ 70 °C',quietNoise:'На 1–2 дБ тише Performance',url:'https://www.noobfeed.com/hardware/rtx5070-two-fan-vs-three-fan-comparion'},
 'PRIME-RTX5070TI-O16G':{method:furmark,mode:'Performance',gpuTemp:'70 °C',memoryTemp:'68 °C',noise:'30,4 дБА',quiet:'Quiet',quietTemp:'73 °C',quietNoise:'25,8 дБА',url:'https://www.ixbt.com/3dv/asus-prime-geforce-rtx-5070-ti-oc-review.html'}
}
function boardPhoto(board){
 return `<img class="board-photo" loading="lazy" decoding="async" src="${board.photo}" alt="${board.name} · ${board.gpu}">`
}
const boardSources=[
  "https://www.msi.com/Graphics-Card/GeForce-RTX-5070-12G-VENTUS-2X-OC/Specification",
  "https://www.msi.com/Graphics-Card/GeForce-RTX-5070-12G-GAMING-TRIO-OC/Specification",
  "https://www.msi.com/Graphics-Card/GeForce-RTX-5070-Ti-16G-VENTUS-3X-OC/Specification",
  "https://www.msi.com/Graphics-Card/GeForce-RTX-5070-Ti-16G-GAMING-TRIO-OC/Specification",
  "https://www.asus.com/motherboards-components/graphics-cards/prime/prime-rtx5070-o12g/techspec/",
  "https://www.asus.com/motherboards-components/graphics-cards/prime/prime-rtx5070ti-o16g/techspec/"
]
const desktop5070='GeForce RTX 5070 12GB'
const desktopTi='GeForce RTX 5070 Ti 16GB'
const boards=[
 [desktop5070,'MSI Ventus 2X OC','G5070-12V2C',236,126,50,2542,650,774,250],
 [desktop5070,'MSI Gaming Trio OC','G5070-12GTC',338,140,50,2610,650,1187,250],
 [desktopTi,'MSI Ventus 3X OC','G507T-16V3C',303,121,49,2482,750,1073,300],
 [desktopTi,'MSI Gaming Trio OC','G507T-16GTC',338,140,50,2572,750,1296,300],
 [desktop5070,'ASUS Prime OC','PRIME-RTX5070-O12G',304,126,50,2557,750],
 [desktopTi,'ASUS Prime OC','PRIME-RTX5070TI-O16G',304,126,50,2497,750]
].map(([gpu,name,id,length,height,thickness,boost,psu,weight,power],i)=>({
 gpu,name,id,length,height,thickness,boost,psu,weight,power,source:boardSources[i],
 photo:'board-photos/'+i+'.png',test:boardTests[id]
}))
const coolingTests={
 6:[57,84,"24",67,92,"21,4",'https://www.ixbt.com/3dv/amd-radeon-rx-9070-review.html'],
 8:[54,68,"33,3",60,81,"18,9",'https://tweakers.net/reviews/13466/radeon-rx-9060-xt-zeven-amd-instappers-met-genoeg-geheugen.html'],
 1:[62,66,"42,0",70,74,"34,3",'https://www.gpureport.cz/recenze/482/asus-tuf-rtx-5080-o16g-gaming-testy-provoznich-vlastnosti.aspx?article=482&page=4'],
 2:[65,64,"25,3",71,70,"20,3",'https://www.ixbt.com/3dv/asus-prime-geforce-rtx-5060-ti-oc-review.html'],
 4:[55,85,"38,4",61,90,"34,7",'https://www.gpureport.cz/recenze/487/asus-prime-rx-9070-xt-o16g-testy-provoznich-vlastnosti.aspx?article=487&page=4'],
 5:[58,84,"32,7",62,90,"26,8",'https://www.ixbt.com/3dv/asus-tuf-gaming-radeon-rx-9070-xt-oc-review.html'],
 7:[47,80,"34,8",55,86,"33,5",'https://www.gpureport.cz/recenze/512/asus-tuf-rx-9070-o16g-gaming-testy-provoznich-vlastnosti.aspx?article=512&page=4'],
 11:[60,65,"37,6",65,70,"34,0",'https://www.gpureport.cz/recenze/496/asus-tuf-rtx-5070-ti-o16g-gaming-testy-provoznich-vlastnosti.aspx?article=496&page=4'],
 12:[50,70,"38,4",56,78,"33,9",'https://www.gpureport.cz/recenze/510/asus-tuf-rx-9060-xt-o16g-gaming-testy-provoznich-vlastnosti.aspx?article=510&page=4'],
 13:[59,60,"35,8",66,68,"33,5",'https://www.gpureport.cz/recenze/493/asus-tuf-rtx-5060-ti-o16g-gaming-testy-provoznich-vlastnosti.aspx?article=493&page=4'],
 14:[61,88,"41,5",65,92,"38,3",'https://www.gpureport.cz/recenze/543/asus-dual-rx-9060-xt-16g-testy-provoznich-vlastnosti.aspx?article=543&page=4']
}
function coolingResult(index){
 if(index===0)return {url:'https://www.notebookcheck.net/Asus-Prime-GeForce-RTX-5080-OC-Edition-Review-13-gains-over-the-RX-7900-XTX-for-30-increased-pricing-over-the-RTX-5080-FE.962110.0.html',method:'Notebookcheck · FurMark 1280 × 720 без сглаживания · лимит 100 %',
  mode:'Performance',gpuTemp:'74,6 °C в среднем · профиль BIOS для температуры не указан',noise:'45,26 дБА',quiet:'Quiet',quietNoise:'40,01 дБА'}
 if(index===10)return {url:'https://pausehardware.com/test-asus-tuf-gaming-geforce-rtx-5070-oc-edition/',method:'Pause Hardware · высокая нагрузка · в помещении 21 °C',gpuTemp:'64 °C',memoryTemp:'60–62 °C'}
 const test=coolingTests[index]
 if(!test)return {}
 const [core,memory,sound,qCore,qMemory,qSound,url]=test
 const estimated=url.includes('gpureport.cz')
 const noise=n=>estimated?'≈ '+n+' дБА · расчёт по оборотам вентиляторов':n+' дБА'
 const method=index===8?'Tweakers · игровая нагрузка · микрофон в 50 см':estimated?'GPUreport · 3DMark Steel Nomad · 4K, 20 мин':furmark
 return {url,method,
  mode:'Performance',gpuTemp:core+' °C',memoryTemp:memory+' °C',noise:noise(sound),
  quiet:'Quiet',quietTemp:qCore+' °C',quietMemory:qMemory+' °C',quietNoise:noise(qSound)}
}
const extraBoards=[
 [0,'GeForce RTX 5080 16GB','ASUS Prime OC','PRIME-RTX5080-O16G',304,126,50,2655,850,2.5,16],
 [1,'GeForce RTX 5080 16GB','ASUS TUF Gaming OC','TUF-RTX5080-O16G-GAMING',348,146,72,2700,850,3.6,16],
 [2,'GeForce RTX 5060 Ti 16GB','ASUS Prime OC','PRIME-RTX5060TI-O16G',304,120,50,2617,550,2.5,8],
 [3,'GeForce RTX 5060 Ti 16GB','ASUS Dual OC','DUAL-RTX5060TI-O16G',229,120,50,2602,550,2.5,8],
 [4,'Radeon RX 9070 XT 16GB','ASUS Prime OC','PRIME-RX9070XT-O16G',312,130,50,3010,750,2.5,8,3,2460],
 [5,'Radeon RX 9070 XT 16GB','ASUS TUF Gaming OC','TUF-RX9070XT-O16G-GAMING',330,140,62.5,3060,850,3.125,8,3,2520],
 [6,'Radeon RX 9070 16GB','ASUS Prime OC','PRIME-RX9070-O16G',312,130,50,2590,650,2.5,8,2,2120],
 [7,'Radeon RX 9070 16GB','ASUS TUF Gaming OC','TUF-RX9070-O16G-GAMING',330,140,62.5,2650,750,3.125,8,2,2170],
 [8,'Radeon RX 9060 XT 16 GB','ASUS Prime OC','PRIME-RX9060XT-O16G',304,126,50,3310,550,2.5,8,1,2740],

 [10,'GeForce RTX 5070 12GB','ASUS TUF Gaming OC','TUF-RTX5070-O12G-GAMING',329,140,62.5,2610,750,3.125,16],
 [11,'GeForce RTX 5070 Ti 16GB','ASUS TUF Gaming OC','TUF-RTX5070TI-O16G-GAMING',329,140,62.5,2588,850,3.125,16],
 [12,'Radeon RX 9060 XT 16 GB','ASUS TUF Gaming OC','TUF-RX9060XT-O16G-GAMING',304,126,50,3320,550,2.5,8,1,2780],
 [13,'GeForce RTX 5060 Ti 16GB','ASUS TUF Gaming OC','TUF-RTX5060TI-O16G-GAMING',302,133.5,62,2662,550,3.1,16],
 [14,'Radeon RX 9060 XT 16 GB','ASUS Dual','DUAL-RX9060XT-16G',202,120,49,3230,550,2.5,8,1,2620],
]
for(const [index,gpu,name,id,length,height,thickness,boost,psu,slots,pins,count=1,gameClock] of extraBoards){
 const family=id.startsWith('TUF')?'tuf-gaming':id.split('-')[0].toLowerCase()
 const source='https://www.asus.com/motherboards-components/graphics-cards/'+family+'/'+id.toLowerCase()+'/techspec/'
 const dp=gpu.includes('9060')?2:3
 const hdmi=[1,10,11].includes(index)?2:1
 const outputs=dp+' × DisplayPort '+(gpu.startsWith('Radeon')?'2.1a':'2.1b')+', '+hdmi+' × HDMI 2.1b'
 boards.push({gpu,name,id,length,height,thickness,boost,psu,slots,gameClock,source,outputs,
  connector:count+' × '+pins+'-pin',photo:'board-photos/asus-'+index+'.png',test:coolingResult(index)})
}
const partnerBoards = [
{
  "name": "ZOTAC Gaming SOLID OC",
  "id": "ZT-B50800J-10P",
  "gpu": "GeForce RTX 5080 16GB",
  "length": 329.7,
  "height": 137.8,
  "thickness": 67.8,
  "boost": 2640,
  "psu": 850,
  "slots": 3.5,
  "power": 360,
  "connector": "1 × 16-pin",
  "outputs": "3 × DisplayPort 2.1b, 1 × HDMI 2.1b",
  "photo": "board-photos/zotac-5080-solid-oc.jpg",
  "source": "https://www.zotac.com/us/product/graphics_card/zotac-gaming-geforce-rtx-5080-solid-oc",
  "test": {
    "method": "GamersNexus · 3DMark Port Royal 4K · 21 °C",
    "gpuTemp": "61,1 °C",
    "memoryTemp": "65,3 °C",
    "noise": "31,1 дБА",
    "url": "https://gamersnexus.net/gpus/zotac-rtx-5080-solid-overclocking-thermals-noise-gaming-vs-founders-edition-review"
  }
},
{
  "name": "Palit GamingPro OC",
  "id": "NE75070T19K9-GB2050A",
  "gpu": "GeForce RTX 5070 12GB",
  "length": 331.9,
  "height": 127.1,
  "thickness": 60,
  "boost": 2572,
  "psu": 650,
  "slots": 3,
  "power": 250,
  "connector": "1 × 16-pin",
  "outputs": "3 × DisplayPort 2.1b, 1 × HDMI 2.1b",
  "photo": "board-photos/palit-5070-gamingpro-oc.png",
  "source": "https://www.palit.com/palit/vgapro.php?id=5445&lang=en&tab=sp",
  "test": {
    "method": "iXBT · FurMark · микрофон в 50 см",
    "mode": "Performance",
    "gpuTemp": "66 °C",
    "memoryTemp": "68 °C",
    "noise": "31,2 дБА",
    "quiet": "Silent",
    "quietTemp": "71 °C",
    "quietMemory": "72 °C",
    "quietNoise": "27,7 дБА",
    "url": "https://www.ixbt.com/3dv/palit-geforce-rtx-5070-gamingpro-oc-review.html"
  }
},
{
  "name": "Palit Infinity 3",
  "id": "NE75070019K9-GB2050S",
  "gpu": "GeForce RTX 5070 12GB",
  "length": 291.9,
  "height": 116.6,
  "thickness": 41.3,
  "boost": 2512,
  "psu": 650,
  "slots": 2,
  "power": 250,
  "connector": "1 × 16-pin",
  "outputs": "3 × DisplayPort 2.1b, 1 × HDMI 2.1b",
  "photo": "board-photos/palit-5070-infinity3.png",
  "source": "https://www.palit.com/palit/vgapro.php?id=5455&lang=en&tab=sp",
  "test": {
    "method": "iXBT · FurMark · микрофон в 50 см",
    "gpuTemp": "74 °C",
    "memoryTemp": "72 °C",
    "noise": "39,3 дБА",
    "url": "https://www.ixbt.com/3dv/palit-geforce-rtx-5070-infinity3-review.html"
  }
},
{
  "name": "Palit GamingPro OC",
  "id": "NE7507TS19T2-GB2031A",
  "gpu": "GeForce RTX 5070 Ti 16GB",
  "length": 331.9,
  "height": 127.1,
  "thickness": 60,
  "boost": 2482,
  "psu": 750,
  "slots": 3,
  "power": 300,
  "connector": "1 × 16-pin",
  "outputs": "3 × DisplayPort 2.1b, 1 × HDMI 2.1b",
  "photo": "board-photos/palit-5070ti-gamingpro-oc.png",
  "source": "https://www.palit.com/palit/vgapro.php?id=5415&lang=en&pn=NE7507TS19T2-GB2031A&tab=sp",
  "test": {
    "method": "iXBT · FurMark · микрофон в 50 см",
    "mode": "Performance",
    "gpuTemp": "73 °C",
    "memoryTemp": "72 °C",
    "noise": "40,0 дБА",
    "quiet": "Silent",
    "quietTemp": "81 °C",
    "quietMemory": "78 °C",
    "quietNoise": "28,5 дБА",
    "url": "https://www.ixbt.com/3dv/palit-geforce-rtx-5070-ti-gamingpro-oc-review.html"
  }
},
{
  "name": "MSI SUPRIM SOC",
  "id": "G5080-16SPS",
  "gpu": "GeForce RTX 5080 16GB",
  "length": 359,
  "height": 150,
  "thickness": 76,
  "boost": 2745,
  "psu": 850,
  "power": 360,
  "weight": 2614,
  "connector": "1 × 16-pin",
  "outputs": "3 × DisplayPort 2.1b, 1 × HDMI 2.1b",
  "photo": "board-photos/msi-5080-suprim-soc.jpg",
  "source": "https://www.msi.com/Graphics-Card/GeForce-RTX-5080-16G-SUPRIM-SOC/Specification",
  "test": {
    "method": "iXBT · FurMark · микрофон в 50 см",
    "mode": "Gaming",
    "gpuTemp": "64 °C",
    "memoryTemp": "64 °C",
    "noise": "30,1 дБА",
    "quiet": "Silent",
    "quietTemp": "67 °C",
    "quietMemory": "68 °C",
    "quietNoise": "24,4 дБА",
    "url": "https://www.ixbt.com/3dv/msi-geforce-rtx-5080-suprim-soc-review.html"
  }
},
{
  "name": "Gigabyte Gaming OC",
  "id": "GV-N507TGAMING OC-16GD",
  "gpu": "GeForce RTX 5070 Ti 16GB",
  "length": 342,
  "height": 142,
  "thickness": 70,
  "boost": 2588,
  "psu": 750,
  "connector": "1 × 16-pin",
  "outputs": "3 × DisplayPort 2.1b, 1 × HDMI 2.1b",
  "photo": "board-photos/gigabyte-5070ti-gaming-oc.jpg",
  "source": "https://www.gigabyte.com/eu/Graphics-Card/GV-N507TGAMING-OC-16GD/sp",
  "test": {
    "method": "Tweakers · игровая нагрузка · микрофон в 50 см",
    "mode": "Performance",
    "gpuTemp": "58 °C",
    "memoryTemp": "62 °C",
    "noise": "31,5 дБА",
    "quiet": "Тихий профиль",
    "quietTemp": "61 °C",
    "quietMemory": "64 °C",
    "quietNoise": "27,9 дБА",
    "url": "https://tweakers.net/reviews/12958/geforce-rtx-5070-ti-round-up-8-kaarten-van-asus-gigabyte-inno3d-en-msi.html"
  }
},
{
  "name": "Gigabyte Gaming OC",
  "id": "GV-R9070XTGAMING OC-16GD",
  "gpu": "Radeon RX 9070 XT 16GB",
  "length": 288,
  "height": 132,
  "thickness": 56,
  "boost": 3060,
  "psu": 850,
  "gameClock": 2520,
  "connector": "3 × 8-pin",
  "outputs": "2 × DisplayPort 2.1a, 2 × HDMI 2.1b",
  "photo": "board-photos/gigabyte-9070xt-gaming-oc.jpg",
  "source": "https://www.gigabyte.com/us/Graphics-Card/GV-R9070XTGAMING-OC-16GD/sp",
  "test": {
    "method": "Tweakers · игровая нагрузка · микрофон в 50 см",
    "mode": "Performance",
    "gpuTemp": "59 °C",
    "memoryTemp": "88 °C",
    "noise": "30,5 дБА",
    "quiet": "Тихий профиль",
    "quietTemp": "63 °C",
    "quietMemory": "91 °C",
    "quietNoise": "28,7 дБА",
    "url": "https://tweakers.net/reviews/13234/13x-radeon-rx-9070-xt-mega-round-up-de-slimste-koop-is-niet-de-duurste.html"
  }
},
{
  "name": "Sapphire PULSE",
  "id": "11348-03-20G",
  "gpu": "Radeon RX 9070 XT 16GB",
  "length": 320,
  "height": 120.25,
  "thickness": 61.6,
  "boost": 2970,
  "psu": 750,
  "slots": 3,
  "power": 304,
  "gameClock": 2400,
  "connector": "2 × 8-pin",
  "outputs": "2 × DisplayPort 2.1a, 2 × HDMI",
  "photo": "board-photos/sapphire-9070xt-pulse.jpg",
  "source": "https://www.sapphiretech.com/en/consumer/pulse-radeon-rx-9070-xt-16g-gddr6",
  "test": {
    "method": "Tweakers · игровая нагрузка · микрофон в 50 см",
    "gpuTemp": "55 °C",
    "memoryTemp": "77 °C",
    "noise": "22,1 дБА",
    "url": "https://tweakers.net/reviews/13234/13x-radeon-rx-9070-xt-mega-round-up-de-slimste-koop-is-niet-de-duurste.html"
  }
},
{
  "name": "Sapphire NITRO+",
  "id": "11348-01-20G",
  "gpu": "Radeon RX 9070 XT 16GB",
  "length": 330.8,
  "height": 128.5,
  "thickness": 65.68,
  "boost": 3060,
  "psu": 850,
  "slots": 3.2,
  "power": 330,
  "gameClock": 2520,
  "connector": "1 × 16-pin",
  "outputs": "2 × DisplayPort 2.1a, 2 × HDMI",
  "photo": "board-photos/sapphire-9070xt-nitro.jpg",
  "source": "https://www.sapphiretech.com/en/consumer/nitro-radeon-rx-9070-xt-16g-gddr6",
  "test": {
    "method": "Tweakers · игровая нагрузка · микрофон в 50 см",
    "gpuTemp": "54 °C",
    "memoryTemp": "75 °C",
    "noise": "26,6 дБА",
    "url": "https://tweakers.net/reviews/13234/13x-radeon-rx-9070-xt-mega-round-up-de-slimste-koop-is-niet-de-duurste.html"
  }
},
{
  "name": "Sapphire PURE",
  "id": "11348-02-20G",
  "gpu": "Radeon RX 9070 XT 16GB",
  "length": 320,
  "height": 120.25,
  "thickness": 61.6,
  "boost": 3010,
  "psu": 750,
  "slots": 3,
  "power": 317,
  "gameClock": 2460,
  "connector": "2 × 8-pin",
  "outputs": "2 × DisplayPort 2.1a, 2 × HDMI",
  "photo": "board-photos/sapphire-9070xt-pure.jpg",
  "source": "https://www.sapphiretech.com/en/consumer/pure-radeon-rx-9070-xt-16g-gddr6",
  "test": {
    "method": "Tweakers · игровая нагрузка · микрофон в 50 см",
    "gpuTemp": "55 °C",
    "memoryTemp": "74 °C",
    "noise": "23,5 дБА",
    "url": "https://tweakers.net/reviews/13234/13x-radeon-rx-9070-xt-mega-round-up-de-slimste-koop-is-niet-de-duurste.html"
  }
},
{
  "name": "PowerColor Red Devil",
  "id": "RX9070XT 16G-E/OC",
  "gpu": "Radeon RX 9070 XT 16GB",
  "length": 352,
  "height": 149,
  "thickness": 69,
  "boost": 3060,
  "psu": 900,
  "slots": 3,
  "gameClock": 2520,
  "connector": "3 × 8-pin",
  "outputs": "3 × DisplayPort 2.1a, 1 × HDMI 2.1b",
  "photo": "board-photos/powercolor-9070xt-red-devil.webp",
  "source": "https://www.powercolor.com/product-detail210.htm",
  "test": {
    "method": "Tweakers · игровая нагрузка · микрофон в 50 см",
    "mode": "OC",
    "gpuTemp": "55 °C",
    "memoryTemp": "84 °C",
    "noise": "23,1 дБА",
    "quiet": "Silent",
    "quietTemp": "60 °C",
    "quietMemory": "88 °C",
    "quietNoise": "20,0 дБА",
    "url": "https://tweakers.net/reviews/13234/13x-radeon-rx-9070-xt-mega-round-up-de-slimste-koop-is-niet-de-duurste.html"
  }
},
{
  "name": "PowerColor Hellhound",
  "id": "RX9070XT 16G-L/OC",
  "gpu": "Radeon RX 9070 XT 16GB",
  "length": 340,
  "height": 142,
  "thickness": 49,
  "boost": 3010,
  "psu": 800,
  "slots": 2.5,
  "gameClock": 2460,
  "connector": "2 × 8-pin",
  "outputs": "3 × DisplayPort 2.1a, 1 × HDMI 2.1b",
  "photo": "board-photos/powercolor-9070xt-hellhound.webp",
  "source": "https://www.powercolor.com/product-detail211.htm",
  "test": {
    "method": "Tweakers · игровая нагрузка · микрофон в 50 см",
    "mode": "OC",
    "gpuTemp": "56 °C",
    "memoryTemp": "86 °C",
    "noise": "22,9 дБА",
    "quiet": "Silent",
    "quietTemp": "59 °C",
    "quietMemory": "88 °C",
    "quietNoise": "20,2 дБА",
    "url": "https://tweakers.net/reviews/13234/13x-radeon-rx-9070-xt-mega-round-up-de-slimste-koop-is-niet-de-duurste.html"
  }
},
{
  "name": "PowerColor Reaper",
  "id": "RX9070XT 16G-A",
  "gpu": "Radeon RX 9070 XT 16GB",
  "length": 304,
  "height": 127,
  "thickness": 42,
  "boost": 2970,
  "psu": 750,
  "slots": 2,
  "gameClock": 2400,
  "connector": "2 × 8-pin",
  "outputs": "3 × DisplayPort 2.1a, 1 × HDMI 2.1b",
  "photo": "board-photos/powercolor-9070xt-reaper.webp",
  "source": "https://www.powercolor.com/product-detail212.htm",
  "test": {
    "method": "Tweakers · игровая нагрузка · микрофон в 50 см",
    "gpuTemp": "56 °C",
    "memoryTemp": "86 °C",
    "noise": "35,0 дБА",
    "url": "https://tweakers.net/reviews/13234/13x-radeon-rx-9070-xt-mega-round-up-de-slimste-koop-is-niet-de-duurste.html"
  }
},
{
  "name": "XFX Mercury OC Magnetic Air RGB",
  "id": "RX-97TMARGB9",
  "gpu": "Radeon RX 9070 XT 16GB",
  "length": 360,
  "height": 155,
  "thickness": 72,
  "boost": 3100,
  "psu": 850,
  "gameClock": 2570,
  "connector": "3 × 8-pin",
  "outputs": "3 × DisplayPort 2.1, 1 × HDMI 2.1",
  "photo": "board-photos/xfx-9070xt-mercury.jpg",
  "source": "https://www.xfxforce.com/shop/xfx-mercury-amd-radeon-rx-9070xt-oc-magnetic-air-edition-with-rgb",
  "test": {
    "method": "Tweakers · игровая нагрузка · микрофон в 50 см",
    "mode": "Performance",
    "gpuTemp": "48 °C",
    "memoryTemp": "80 °C",
    "noise": "34,5 дБА",
    "quiet": "Тихий профиль",
    "quietTemp": "48 °C",
    "quietMemory": "80 °C",
    "quietNoise": "35,8 дБА",
    "url": "https://tweakers.net/reviews/13234/13x-radeon-rx-9070-xt-mega-round-up-de-slimste-koop-is-niet-de-duurste.html"
  }
},
{
  "name": "XFX Quicksilver White Magnetic Air",
  "id": "RX-97TMAQKW9",
  "gpu": "Radeon RX 9070 XT 16GB",
  "length": 350,
  "height": 140,
  "thickness": 67,
  "boost": 2970,
  "psu": 850,
  "gameClock": 2400,
  "connector": "2 × 8-pin",
  "outputs": "3 × DisplayPort 2.1, 1 × HDMI 2.1",
  "photo": "board-photos/xfx-9070xt-quicksilver.jpg",
  "source": "https://www.xfxforce.com/shop/xfx-quicksilver-amd-radeon-rx-9070xt-white-magnetic-air-edition",
  "test": {
    "method": "Tweakers · игровая нагрузка · микрофон в 50 см",
    "mode": "Performance",
    "gpuTemp": "53 °C",
    "memoryTemp": "80 °C",
    "noise": "31,7 дБА",
    "quiet": "Тихий профиль",
    "quietTemp": "53 °C",
    "quietMemory": "80 °C",
    "quietNoise": "31,7 дБА",
    "url": "https://tweakers.net/reviews/13234/13x-radeon-rx-9070-xt-mega-round-up-de-slimste-koop-is-niet-de-duurste.html"
  }
}
]
boards.push(...partnerBoards)
if(typeof reviewedBoards!=='undefined')boards.push(...reviewedBoards)
const boardVendor=g=>g.startsWith('Radeon')?'amd':g.includes('Arc ')?'intel':'nvidia'
const boardColors={amd:['#911535','#bc3a26'],intel:['#164590','#0674bc'],nvidia:['#21612d','#608105']}
const boardModels=[...new Set(boards.map(b=>b.gpu))].sort((a,b)=>{
 const family=g=>g.startsWith('Radeon')?1:g.includes('Arc ')?2:0
 const number=g=>Number(g.match(/\d{3,4}/)?.[0]||0)
 return family(a)-family(b)||number(b)-number(a)||b.localeCompare(a,'en',{numeric:true})
})
function boardLabel(b){return b.review?b.gpu:b.id}
const boardTabs=active=>`<div class="board-tabs"><a href="#gpu" class="${active?'':'chosen'}">Модели</a><a href="#gpu/boards" class="${active?'chosen':''}">Исполнения</a></div>`
let caseLength='',onlyChanges=true
function boardView(ids){
 const pair=ids.slice(0,2).map(id=>boards.find(b=>b.id===id))
 if(pair[0]&&pair[0]===pair[1])pair[1]=undefined
 const gpu=pair[0]?.gpu||boardModels.find(g=>g===ids[0])||desktop5070
 const selected=[gpu,pair[1]?.gpu||gpu]
 main.innerHTML=`<article class="comparison comparison-gpu board-preview" style="--a:#21612d;--b:#608105">
 <h2 class="heading">${icon('gpu')}Видеокарты</h2>${boardTabs(true)}
 <div class="board-head"><h1>Сравнение исполнений <small>(пока в разработке)</small></h1></div>
 <div class="board-pair">${selected.map((model,i)=>`<section class="board-slot">
 <label>Модель GPU ${i+1}<select class="select" data-gpu-index="${i}">${boardModels.map(g=>`<option ${g===model?'selected':''}>${g}</option>`).join('')}</select></label>
 <div class="board-options"></div></section>`).join('')}</div>
 <div id="board-results"></div></article>`
 const slots=document.querySelectorAll('.board-slot')
 function showOptions(i,editing=false){
  const vendor=boardVendor(selected[i])
  const second=i===1&&vendor===boardVendor(selected[0])
  slots[i].parentElement.parentElement.style.setProperty(i?'--b':'--a',boardColors[vendor][second?1:0])
  const block=slots[i].querySelector('.board-options')
  const board=pair[i]
  if(board&&!editing){
   block.innerHTML=`<a class="board-picture" href="${board.photo}" target="_blank" rel="noopener" title="Открыть фото">${boardPhoto(board)}</a>
    <button class="board-choice" type="button"><strong>${board.name}</strong>${icon('down')}<small>${boardLabel(board)}</small></button>
    <div class="board-metrics"><b>${board.length} мм</b><b>${board.boost?board.boost+' МГц':board.test.gpuTemp||'—'}</b><span>Длина</span><span>${board.boost?'Boost':'Температура GPU'}</span></div>`
   block.querySelector('button').onclick=()=>showOptions(i,true)
   return
  }
  block.innerHTML=`<input type="search" aria-label="Поиск исполнения ${i+1}" placeholder="Бренд, серия, артикул">
  <div class="board-list"></div>${board?'<button class="cancel-board">Отмена</button>':''}`
  const input=block.querySelector('input')
  const list=block.querySelector('.board-list')
  function filterBoards(){
   const matches=boards.filter(b=>b.gpu===selected[i]&&b!==pair[1-i]&&norm(b.name+" "+b.id).includes(norm(input.value)))
   list.innerHTML=matches.map(b=>`<button data-part="${b.id}">${boardPhoto(b)}<strong>${b.name}</strong><small>${boardLabel(b)}</small><span>${b.length} мм</span></button>`).join('')||'<p>Совпадений нет</p>'
  }
  filterBoards()
  input.oninput=filterBoards
  if(editing)input.focus()
  if(board)block.querySelector('.cancel-board').onclick=()=>showOptions(i)
  list.onclick=e=>{
   const id=e.target.closest('button')?.dataset.part
   if(!id)return
   pair[i]=boards.find(b=>b.id===id)
   if(pair[0]&&pair[1])go('gpu','boards',pair[0].id,pair[1].id)
   else{
    showOptions(i)
    showOptions(1-i)
   }
  }
 }
 slots.forEach((slot,i)=>{
  showOptions(i)
  slot.querySelector('select').onchange=e=>{
   selected[i]=e.target.value
   pair[i]=undefined
   if(!pair[1-i]){
    selected[1-i]=selected[i]
    slots[1-i].querySelector('select').value=selected[i]
   }
   history.replaceState(null,'','#gpu/boards/'+encode(selected[0]))
   showOptions(0)
   showOptions(1)
   results()
  }
 })
 function results(){
  const target=$('#board-results')
  target.replaceChildren()
  const [a,b]=pair
  if(!a||!b)return
  const rows=[
   ['Общие сведения'],['Модель GPU',x=>x.gpu],['Артикул',x=>x.review?undefined:x.id],
   ['Корпус'],['Длина',x=>x.length,'мм'],['Высота',x=>x.height,'мм'],['Толщина',x=>x.thickness,'мм'],['Толщина в слотах',x=>x.slots],['Вес',x=>x.weight,'г'],
   ['Температура и шум под нагрузкой'],['Условия теста',x=>x.test.method],['Режим',x=>x.test.mode],
   ['Температура GPU',x=>x.test.gpuTemp],['Температура Hot Spot',x=>x.test.hotspot],['Температура памяти',x=>x.test.memoryTemp],['Уровень шума',x=>x.test.noise],
   ['Тихий режим'],['Профиль BIOS',x=>x.test.quiet],['Температура GPU',x=>x.test.quietTemp],['Температура памяти',x=>x.test.quietMemory],['Уровень шума',x=>x.test.quietNoise],
   ['Производительность'],['Частота Boost',x=>x.boost,'МГц'],['Частота GPU в обзоре',x=>x.frequency,'МГц'],['Игровая частота',x=>x.gameClock,'МГц'],['Тип видеопамяти',x=>x.memory||parts.gpu[x.gpu]?.['Тип памяти']],['Шина памяти',x=>x.bus||parts.gpu[x.gpu]?.['Шина памяти']],
   ['Питание и разъёмы'],['Потребление',x=>x.power,'Вт'],['Рекомендуемый БП',x=>x.psu,'Вт'],['Питание',x=>x.connector||'1 × 16-pin'],['Видеовыходы',x=>x.outputs||'3 × DisplayPort 2.1b, 1 × HDMI 2.1b'],
   ['Источники'],['Спецификация',x=>x.review?undefined:x.source],['Источник частоты Boost',x=>x.clockSource],[a.review||b.review?'Обзор и тест охлаждения':'Тест охлаждения',x=>x.test.url]
  ]
  target.innerHTML=`<div class="compare-tools"><button id="flip-board">${icon('swap')}Поменять местами</button><button data-copy>${icon('link')}Скопировать ссылку</button></div>
  <section class="case-test"><div class="board-head"><h2>Длина видеокарты</h2><label>Лимит корпуса, мм <input type="number" step="1" min="1" max="2000" placeholder="Например, 320" value="${esc(caseLength)}"></label></div>
  ${pair.map((x,i)=>`<div class="board-bar"><span>${x.name} · ${x.gpu.replace(/^(GeForce|Radeon) /,'')}</span><b>${x.length} мм</b><div><i style="width:${100*x.length/Math.max(a.length,b.length)}%;background:var(--${i?'b':'a'})"></i></div><output></output></div>`).join('')}</section>
  <div class="board-head"><h2>Характеристики</h2><label><input type="checkbox" ${onlyChanges?'checked':''}> Только различия</label></div>
  ${a.test.method&&b.test.method&&a.test.method!==b.test.method?'<p class="board-method">Условия тестов различаются. Температуру и шум этих карт нельзя сравнивать напрямую.</p>':''}
  ${a.review||b.review?'<p class="board-method">Размеры и замеры iXBT относятся к протестированным экземплярам. Для карт с жидкостным охлаждением отдельно учитывайте место под радиатор.</p>':''}
  <table class="spec-grid"><thead><tr><th>Параметр</th>${pair.map(x=>`<th>${x.name}<br>${x.gpu.replace(/^(GeForce|Radeon) /,'')}</th>`).join('')}</tr></thead><tbody></tbody></table>`
  $('#flip-board').onclick=()=>go('gpu','boards',b.id,a.id)
  const limitInput=target.querySelector('input[type=number]')
  function checkCase(){
   caseLength=limitInput.value
   target.querySelectorAll('output').forEach((el,i)=>{
    const remaining=Number(caseLength)-pair[i].length
    el.textContent=!caseLength||!limitInput.validity.valid?'':remaining>=0?'Запас по длине — '+remaining+' мм':'Не хватает '+(-remaining)+' мм'
    el.style.color=remaining<0?'#ab2635':'#21612d'
   })
  }
  checkCase()
  limitInput.oninput=checkCase
  function table(){
   let heading='',html=''
   for(const [label,get,unit=''] of rows){
    if(!get){heading=label;continue}
    const values=pair.map(get)
    if(values.every(v=>v==null))continue
    if(onlyChanges&&values[0]===values[1]&&label!=='Условия теста'&&label!=='Тест охлаждения'&&label!=='Уровень шума'&&label!=='Температура GPU'&&label!=='Температура памяти')continue
    if(heading)html+=`<tr class="spec-group"><th colspan="3">${heading}</th></tr>`
    heading=''
    html+=`<tr class="spec-row"><th>${label}</th>${values.map(v=>`<td>${v==null?'—':String(v).startsWith('https://')?`<a href="${v}" target="_blank" rel="noopener">Открыть источник ↗</a>`:esc(typeof v==='number'?String(v).replace('.',','):v)+' '+unit}</td>`).join('')}</tr>`
   }
   target.querySelector('tbody').innerHTML=html
  }
  target.querySelector('[type=checkbox]').onchange=e=>{onlyChanges=e.target.checked;table()}
  table()
 }
 results()
}
