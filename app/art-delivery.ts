/** Local artwork only. The edition is computed from all original and derived bytes. */
export function editioned(path:string){
 const edition=process.env.NEXT_PUBLIC_ART_EDITION
 return edition?path+'?edition='+edition:path
}
