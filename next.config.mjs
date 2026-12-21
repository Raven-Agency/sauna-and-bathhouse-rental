import {createHash} from 'node:crypto'
import {readFileSync,readdirSync} from 'node:fs'

const directory=new URL('./public/art/',import.meta.url)
const revisions=createHash('sha256')
// The edition covers every existing master and responsive derivative. Hash the
// actual bytes on each build/start, not file mtimes or a manually bumped date.
for(const name of readdirSync(directory,{withFileTypes:true}).filter(x=>x.isFile()).map(x=>x.name).sort()){
 const bytes=readFileSync(new URL(encodeURIComponent(name),directory))
 revisions.update(name+'\0'+bytes.length+'\0').update(bytes)
}
const artEdition=revisions.digest('hex').slice(0,20)

/** @type {import('next').NextConfig} */
const config = {
  experimental:{cpus:2},
  poweredByHeader:false,
  env:{NEXT_PUBLIC_ART_EDITION:artEdition},
  devIndicators:false,
  images:{loader:'custom',loaderFile:'./app/loader.ts',qualities:[75,88,92,96],formats:['image/webp'],deviceSizes:[360,430,640,750,828,960,1080,1200,1440,1600,1920,2250,2560,3072,3840]},
  async headers(){return [
   {source:'/:path*',headers:[{key:'X-Robots-Tag',value:'noindex, nofollow'},{key:'Referrer-Policy',value:'no-referrer'},{key:'X-Content-Type-Options',value:'nosniff'}]},
   // The edition matches only this build. Bare and older URLs keep the
   // original revalidation behavior and still work with old documents.
   {source:'/art/:file',has:[{type:'query',key:'edition',value:artEdition}],
    headers:[{key:'Cache-Control',value:'public, max-age=31536000, immutable'}]}
  ]}
}
export default config
