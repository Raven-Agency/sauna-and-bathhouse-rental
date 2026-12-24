import { NextResponse, type NextRequest } from 'next/server'
import {clientKeys} from './clients/registry'
const allowed = new Set(clientKeys)
export function proxy(request: NextRequest) {
 const raw=request.nextUrl.pathname.slice('/clients/'.length)
 let k:string
 try{k=decodeURIComponent(raw)}catch{return new NextResponse(null,{status:404})}
 if(!raw||raw.includes('/')||!allowed.has(k))return new NextResponse(null,{status:404,headers:{'X-Robots-Tag':'noindex, nofollow'}})
 return NextResponse.next()
}
export const config={matcher:'/clients/:path*'}
