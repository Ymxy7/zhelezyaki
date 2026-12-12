// For estimate-only games use interpolation inside the published range, never extrapolate.
function interpolateEstimates(test,missing,ratings){
 const anchors=Object.entries(test.results).filter(([n,v])=>ratings[n]?.points&&+v>0)
  .map(([n,v])=>[ratings[n].points,+v]).sort((a,b)=>a[0]-b[0])
 if(anchors.length<3)return test
 const predictions={}
 for(const n of missing){
  const score=ratings[n].points
  const i=anchors.findIndex(([p])=>p>=score)
  if(i<1)continue
  const [a,y]=anchors[i-1],[b,z]=anchors[i]
  predictions[n]=String(Math.max(1,Math.round(y+(z-y)*(score-a)/(b-a))))
 }
 if(!Object.keys(predictions).length)return test
 return {...test,original:test,predictions,results:{...test.results,...predictions}}
}
// Fit each measured game, preset, source and resolution separately.
function forecastFPS(test,models,ratings){
 if(test.original||!test.direct||!test.estimate&&!['Notebookcheck','ComputerBase'].includes(test.publisher)||
    /\b(?:rt|rtx|dlss\w*|dxr|fg|ray.?tracing|path.?tracing|frame generation)\b|трассиров/i.test(test.preset))return test
 const missing=models.filter(n=>ratings[n]?.points&&!Object.hasOwn(test.results,n))
 if(!missing.length)return test
 if(test.estimate)return interpolateEstimates(test,missing,ratings)
 const anchors=Object.entries(test.results).filter(([n,v])=>ratings[n]?.points&&+v>0)
  .map(([n,v])=>[Math.log(ratings[n].points),Math.log(+v)])
 if(anchors.length<3)return test
 const predictions={}
 const low=Math.min(...anchors.map(a=>a[0])),high=Math.max(...anchors.map(a=>a[0]))
 const ceiling=Math.exp(Math.max(...anchors.map(a=>a[1])))
 for(const n of missing){
  const x=Math.log(ratings[n].points)
  if(x<low-Math.log(4)||x>high+Math.log(2))continue
  const nearest=anchors.map(([p,y])=>({dx:x-p,y})).sort((a,b)=>Math.abs(a.dx)-Math.abs(b.dx)).slice(0,7)
  const slopes=[]
  for(const a of nearest)for(const b of nearest)if(b.dx-a.dx>0.22)slopes.push((a.y-b.y)/(b.dx-a.dx))
  slopes.sort((a,b)=>a-b)
  const slope=Math.min(1.1,Math.max(0.15,slopes.length>=3?slopes[slopes.length>>1]:0.8))
  const adjusted=nearest.map(({dx,y})=>y+slope*dx).sort((a,b)=>a-b)
  const mid=adjusted.length>>1
  const fps=Math.exp((adjusted[mid]+adjusted[(adjusted.length-1)>>1])/2)
  predictions[n]=String(Math.max(1,Math.round(Math.min(fps,ceiling*(x>high?1.3:1)))))
 }
 if(!Object.keys(predictions).length)return test
 return {...test,original:test,predictions,anchorCount:anchors.length,results:{...test.results,...predictions}}
}
