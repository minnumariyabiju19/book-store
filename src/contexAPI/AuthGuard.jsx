import React, { createContext } from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

export const routerContext=createContext()
function AuthGuard({children}) {
    const[role,setRole]=useState("")
    const[authorisedUser,setAuthoriseduser]=useState(false)

    useEffect(()=>{
        if(sessionStorage.getItem("user") && sessionStorage.getItem("token")){
            const user =JSON.parse(sessionStorage.getItem('user'))
            setAuthoriseduser(true)
            setRole(user.role)
        }
    },[role,authorisedUser])
  return (
    <>
    <routerContext.Provider value={{role,setRole,authorisedUser,setAuthoriseduser}}>
      {children} 
    </routerContext.Provider>
    
    </>
  )
}

export default AuthGuard
