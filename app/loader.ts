'use client'
import type {ImageLoaderProps} from 'next/image'
import {artSizes} from './art-sizes'

export default function loader({src,width}:ImageLoaderProps){
 const at=src.indexOf('?')
 const path=at===-1?src:src.slice(0,at)
 const suffix=at===-1?'':src.slice(at)
 const sizes=artSizes[path.slice(5,-5)]
 const found=sizes?.slice(2).find(w=>w>=width)
 return found?path.slice(0,-5)+'-'+found+'w'+path.slice(-5)+suffix:src
}
