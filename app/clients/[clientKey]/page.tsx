import type {Metadata} from 'next'
import {notFound} from 'next/navigation'
import {findClient,clientKeys} from '../../../clients/registry'
import {Site} from '../../Site'
export const dynamic='force-dynamic'
type Params={params:Promise<{clientKey:string}>}
const paramsByEncoded=new Map(clientKeys.map(k=>[encodeURIComponent(k),k]))
// Proxy already rejects noncanonical decoded input; this adapter handles a framework parameter
// which may arrive in the transport spelling. Never interpret it as a new filesystem path.
function resolve(k:string){return findClient(k)??findClient(paramsByEncoded.get(k)??'')}
export async function generateMetadata({params}:Params):Promise<Metadata>{const p=resolve((await params).clientKey);if(!p)notFound();return {title:p.brand+' | '+p.direction,description:p.lead,robots:{index:false,follow:false},icons:{icon:'/client-art/'+p.slug+'/icon.svg'},openGraph:{title:p.brand,description:p.lead}}}
export default async function ClientPage({params}:Params){const p=resolve((await params).clientKey);if(!p)notFound();return <Site key={p.key} profile={p}/>}
