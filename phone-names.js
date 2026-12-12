function phoneName(name, brand) {
 const brands = {alcatel:'Alcatel',asus:'ASUS',blackview:'Blackview',blu:'BLU',honor:'Honor',htc:'HTC',
  huawei:'Huawei',lg:'LG',nokia:'Nokia',oneplus:'OnePlus',oppo:'OPPO',poco:'POCO',realme:'realme',
  samsung:'Samsung',tcl:'TCL',vivo:'vivo',xiaomi:'Xiaomi',zte:'ZTE',iqoo:'iQOO'}
 if(!brand)return name
 const key = brand.toLowerCase()
 const compact = s=>s.toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')
 if(compact(name).startsWith(compact(brand)))return name
 const label = Object.hasOwn(brands,key)?brands[key]:brand.replace(/(^|[-\s])\p{L}/gu,letter=>letter.toUpperCase()).replaceAll('-',' ')
 return label+' '+name
}
