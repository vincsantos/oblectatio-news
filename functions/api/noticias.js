const AB="https://agenciabrasil.ebc.com.br/rss/";
const FEEDS={Destaques:"ultimasnoticias",Brasil:"geral",Mundo:"internacional",Economia:"economia",Esportes:"esportes"};
const clean=s=>(s||"").replace(/<!\[CDATA\[|\]\]>/g,"")
 .replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/<[^>]*>/g," ")
 .replace(/&quot;/g,'"').replace(/&#0?39;|&apos;/g,"'").replace(/&nbsp;/g," ")
 .replace(/&#(\d+);/g,(m,n)=>String.fromCodePoint(+n)).replace(/&amp;/g,"&").replace(/\s+/g," ").trim();
const tag=(x,t)=>clean((x.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`))||[])[1]);
export async function onRequestGet(){
  const out={};
  await Promise.all(Object.entries(FEEDS).map(async([sec,f])=>{
    try{
      const r=await fetch(AB+f+"/feed.xml",{cf:{cacheTtl:600,cacheEverything:true}});
      if(!r.ok)return;
      const items=(await r.text()).match(/<item[\s>][\s\S]*?<\/item>/g)||[];
      out[sec]=items.slice(0,8).map(x=>{
        let d=tag(x,"description");
        if(d.length>220)d=d.slice(0,220)+"…";
        return [tag(x,"title"),d,"Fonte: Agência Brasil",tag(x,"link")];
      });
    }catch(e){}
  }));
  return Response.json(out,{headers:{"Cache-Control":"public, max-age=600"}});
}
