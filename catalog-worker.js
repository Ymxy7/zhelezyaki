self.onmessage=async ({data})=>{
 try{
  const stream=new Response(data).body.pipeThrough(new DecompressionStream('gzip'))
  const section=await new Response(stream).json()
  self.postMessage({section})
 }catch{
  self.postMessage({error:true})
 }
}
