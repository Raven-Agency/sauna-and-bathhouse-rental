import { NextResponse, type NextRequest } from 'next/server'
import { clientKeys, legacyRoutes } from './clients/registry'
const allowed = new Set(clientKeys)
const unavailable = () => new NextResponse(null, {status:404,headers:{'X-Robots-Tag':'noindex, nofollow'}})
export function proxy(request: NextRequest) {
 const raw=request.nextUrl.pathname.slice('/clients/'.length)
 if(!raw||raw.includes('/')) return unavailable()
 let key:string
 try { key=decodeURIComponent(raw) } catch { return unavailable() }
 const canonical=legacyRoutes.get(key)
 if(canonical){
  const destination=request.nextUrl.clone()
  destination.pathname='/clients/'+canonical
  return NextResponse.redirect(destination,308)
 }
 if(!allowed.has(key)) return unavailable()
 return NextResponse.next()
}
export const config={matcher:'/clients/:path*'}
