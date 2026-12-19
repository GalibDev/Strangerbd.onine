import {slugs,url} from '../data'
export function GET({site}){
return new Response('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+[0,1].flatMap(b=>slugs.map((_,i)=>'<url><loc>'+new URL(url(b,i),site)+'</loc></url>')).join('')+'</urlset>',{headers:{'Content-Type':'application/xml'}})
}