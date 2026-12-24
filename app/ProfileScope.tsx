'use client'
import {createContext,useContext,useMemo,type ReactNode} from 'react'
import {catalogue,type Profile} from './profile'
import {createUi} from './store'
const Context=createContext<ReturnType<typeof createUi>|null>(null)
export function ProfileScope({profile,children}:{profile?:Profile;children:ReactNode}){
 const scope=useMemo(()=>createUi(catalogue(profile),profile),[profile])
 return <Context.Provider value={scope}>{children}</Context.Provider>
}
export function useScope(){const s=useContext(Context);if(!s)throw Error('Missing site scope');return s}
